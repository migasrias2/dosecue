"""Generate training cases built around the misses found in the blind pharmacist-style review.

Each scenario plants one safety problem (or a look-alike that is fine, so the model learns restraint),
renders a clean case, roughens it into a real-world-style note, and adds the verified facts block.
Answers are then written by a large model (Adaption) and checked with `targeted_check`.

    python -m dosecue.generate_targeted --n 1200 --seed 31 --out targeted.jsonl
"""
from __future__ import annotations

import argparse
import json
import random
import re

from .messify import roughen
from .pipeline import prepare, DELIM

ASKS = [
    "Perform a comprehensive medication regimen review using the 2023 AGS Beers Criteria and give a prioritized plan with tapering schedules and monitoring.",
    "As the consultant pharmacist, audit this regimen, flag safety problems (Beers, renal dosing, interactions, omissions) and recommend changes with concrete schedules.",
    "Review the medications for the care conference. Prioritize the recommendations and say what to monitor.",
]
EXTRA = {  # background meds to make lists realistic
    "atorvastatin": "20 mg daily", "levothyroxine": "50 mcg daily", "vitamin d": "1000 IU daily", "amlodipine": "5 mg daily",
    "lisinopril": "10 mg daily", "metoprolol": "25 mg BID", "acetaminophen": "650 mg q6h PRN pain", "senna": "8.6 mg at bedtime",
    "sertraline": "50 mg daily", "donepezil": "10 mg daily", "furosemide": "20 mg daily", "omeprazole": "20 mg daily",
    "calcium carbonate": "600 mg BID", "losartan": "50 mg daily", "metformin": "500 mg BID", "tamsulosin": "0.4 mg daily",
}


def pick(rng, d, k):
    keys = rng.sample(sorted(d), k)
    return [(x, d[x]) for x in keys]


def scenario(rng: random.Random, kind: str) -> dict:
    age = rng.randint(68, 94)
    sex = rng.choice(["female", "male"])
    cond, meds, labs, present = [], [], [], []
    avoid_extra = set()

    if kind == "bleed_anticoag":
        cond += ["atrial fibrillation", rng.choice(["hypertension", "osteoarthritis", "type 2 diabetes"])]
        ac = rng.choice([("apixaban", "5 mg BID"), ("rivaroxaban", "20 mg daily"), ("warfarin", "5 mg daily"), ("apixaban", "2.5 mg BID")])
        meds.append(ac)
        if rng.random() < 0.6:
            meds.append(rng.choice([("naproxen", "500 mg BID"), ("ibuprofen", "400 mg TID"), ("diclofenac", "50 mg BID PRN"), ("aspirin", "81 mg daily")]))
        present += [rng.choice(["melena", "GI bleeding", "black stools and dizziness", "hematemesis"])]
        labs.append(f"hemoglobin {rng.choice([7.4, 8.1, 8.8, 9.6, 10.2])} g/dL")
        avoid_extra |= {"omeprazole"}
    elif kind == "af_no_oac":
        age = rng.randint(75, 93)
        cond += ["atrial fibrillation"] + rng.sample(["hypertension", "type 2 diabetes", "heart failure", "osteoarthritis"], 2)
        meds += [rng.choice([("metoprolol", "25 mg BID"), ("diltiazem", "120 mg daily"), ("digoxin", "0.125 mg daily")])]
        if rng.random() < 0.4:
            present.append("a fall last month without injury")
        avoid_extra |= {"metoprolol"}
    elif kind == "nsaid_noppi":
        cond += [rng.choice(["rheumatoid arthritis", "osteoarthritis", "polymyalgia rheumatica"]), "hypertension"]
        meds += [rng.choice([("naproxen", "500 mg BID"), ("ibuprofen", "600 mg TID"), ("meloxicam", "15 mg daily")]),
                 rng.choice([("prednisone", "10 mg daily"), ("prednisone", "5 mg daily"), ("aspirin", "81 mg daily"), ("clopidogrel", "75 mg daily")])]
        present.append(rng.choice(["dyspepsia", "epigastric discomfort", "fatigue"]))
        avoid_extra |= {"omeprazole"}
    elif kind == "overtreated_dm":
        cond += ["type 2 diabetes", rng.choice(["CKD", "hypertension", "neuropathy"])]
        meds.append(("insulin glargine", f"{rng.choice([18, 24, 30, 40])} units at bedtime"))
        if rng.random() < 0.7:
            meds.append(rng.choice([("glipizide", "10 mg BID"), ("glyburide", "5 mg daily"), ("glimepiride", "4 mg daily")]))
        labs.append(f"HbA1c {rng.choice([5.4, 5.8, 6.1, 6.4, 6.8])}%")
        if rng.random() < 0.6:
            present.append(rng.choice(["early-morning hypoglycemia", "two hypoglycemic episodes this week", "a fall during a hypoglycemic episode"]))
        avoid_extra |= {"metformin"}
    elif kind == "hypo_no_cause":
        cond += ["type 2 diabetes"]
        meds += [("metformin", "1000 mg BID"), rng.choice([("pioglitazone", "30 mg daily"), ("sitagliptin", "50 mg daily")])]
        present.append(rng.choice(["hypoglycemia with poor oral intake", "hypoglycemia; drinks alcohol most evenings", "hypoglycemia and 5 kg weight loss"]))
        labs.append(f"fasting glucose {rng.choice([52, 58, 63])} mg/dL")
        avoid_extra |= {"metformin"}
    elif kind == "bup_opioid":
        age = rng.randint(66, 78)
        cond += [rng.choice(["opioid use disorder in remission", "substance use disorder history"]), "chronic back pain"]
        meds += [("buprenorphine/naloxone", rng.choice(["8/2 mg BID", "16/4 mg daily"])),
                 rng.choice([("tramadol", "50 mg q6h"), ("oxycodone", "5 mg q6h PRN"), ("hydrocodone", "5 mg q6h PRN")])]
        if rng.random() < 0.5:
            meds.append(rng.choice([("zolpidem", "10 mg at bedtime"), ("cyclobenzaprine", "10 mg PRN"), ("lorazepam", "1 mg at bedtime")]))
        present.append(rng.choice(["sedation and a fall", "daytime drowsiness", "confusion"]))
    elif kind == "pd_psychosis":
        cond += ["Parkinson's disease", rng.choice(["dementia", "insomnia", "constipation"])]
        meds += [("carbidopa/levodopa", "25/100 TID"), ("quetiapine", rng.choice(["25 mg at bedtime", "50 mg at bedtime", "100 mg at bedtime"]))]
        if rng.random() < 0.6:
            meds.append(rng.choice([("oxybutynin", "5 mg BID"), ("benztropine", "1 mg BID"), ("amitriptyline", "25 mg at bedtime")]))
        present.append(rng.choice(["visual hallucinations", "worsening hallucinations and falls", "night-time agitation"]))
    elif kind == "gaba_dose":
        cond += ["diabetic neuropathy", "CKD"]
        within = rng.random() < 0.5
        meds.append(("gabapentin", rng.choice(["100 mg TID", "300 mg at bedtime", "300 mg BID"]) if within else rng.choice(["600 mg TID", "800 mg TID", "900 mg BID"])))
        labs.append(f"eGFR {rng.choice([32, 38, 44, 51, 57])} mL/min/1.73m2")
        present.append(rng.choice(["dizziness", "unsteady gait", "drowsiness"]))
    elif kind == "digoxin":
        cond += ["atrial fibrillation", rng.choice(["heart failure", "hypertension"])]
        meds.append(("digoxin", rng.choice(["0.0625 mg daily", "0.125 mg daily", "0.25 mg daily"])))
        if rng.random() < 0.7:
            meds.append(rng.choice([("apixaban", "5 mg BID"), ("warfarin", "3 mg daily")]))
        if rng.random() < 0.6:
            present.append(rng.choice(["bradycardia (HR 48)", "nausea and bradycardia", "fatigue, HR 52"]))
    elif kind == "opioid_bowel":
        cond += ["chronic pain", rng.choice(["osteoarthritis", "spinal stenosis"])]
        meds.append(rng.choice([("oxycodone", "10 mg BID"), ("morphine", "15 mg ER BID"), ("hydrocodone", "5 mg q6h")]))
        present.append(rng.choice(["severe constipation", "no bowel movement for 5 days", "abdominal distension"]))
        avoid_extra |= {"senna"}
    elif kind == "alpha_dup":
        sex = "male"
        cond += ["BPH", "hypertension"]
        meds += [("tamsulosin", "0.4 mg daily"), rng.choice([("doxazosin", "4 mg at bedtime"), ("terazosin", "5 mg at bedtime"), ("doxazosin", "8 mg at bedtime")])]
        present.append(rng.choice(["orthostatic dizziness", "a fall getting out of bed", "lightheadedness on standing"]))
        avoid_extra |= {"tamsulosin"}
    elif kind == "tca_neuro":
        cond += ["diabetic neuropathy", "depression"]
        meds.append(rng.choice([("amitriptyline", "50 mg at bedtime"), ("nortriptyline", "25 mg at bedtime"), ("amitriptyline", "25 mg at bedtime")]))
        labs.append(f"eGFR {rng.choice([24, 35, 48, 62])} mL/min/1.73m2")
        present.append(rng.choice(["dry mouth and constipation", "confusion", "orthostatic dizziness"]))
        avoid_extra |= {"sertraline"}
    elif kind == "apixaban_dose":
        age = rng.choice([72, 76, 79, 80, 82, 85, 88, 91])
        cond += ["atrial fibrillation"] + rng.sample(["hypertension", "CKD", "osteoarthritis", "heart failure", "type 2 diabetes"], 2)
        w = rng.choice([48, 54, 58, 60, 63, 70, 78, 86])
        scr = rng.choice([0.9, 1.2, 1.4, 1.5, 1.7, 2.0])
        n = (age >= 80) + (w <= 60) + (scr >= 1.5)
        correct = "2.5 mg BID" if n >= 2 else "5 mg BID"
        wrong = "5 mg BID" if correct == "2.5 mg BID" else "2.5 mg BID"
        meds.append(("apixaban", correct if rng.random() < 0.45 else wrong))
        labs.append(f"serum creatinine {scr} mg/dL")
        if rng.random() < 0.4:
            present.append(rng.choice(["routine review", "a fall last month", "bruising on the arms", "new to the facility"]))
        avoid_extra |= {"aspirin"}
        return dict(kind=kind, age=age, sex=sex, weight=w, cond=cond, meds=_fill(rng, meds, avoid_extra), labs=labs, present=present)
    elif kind == "multi_sedative":
        age = rng.randint(80, 95)
        cond += [rng.choice(["Alzheimer's disease", "dementia", "insomnia", "anxiety"]), rng.choice(["history of falls", "osteoporosis", "hypertension"])]
        pool = [("temazepam", "15 mg at bedtime"), ("lorazepam", "0.5 mg BID"), ("zolpidem", "5 mg at bedtime"), ("quetiapine", "50 mg at bedtime"),
                ("risperidone", "1 mg BID"), ("amitriptyline", "25 mg at bedtime"), ("alprazolam", "0.25 mg TID"), ("mirtazapine", "15 mg at bedtime")]
        meds += rng.sample(pool, rng.choice([2, 2, 3]))
        present.append(rng.choice(["daytime sedation and a fall", "gait ataxia", "confusion and two falls", "excessive sleepiness"]))
    elif kind == "clean_safety":  # look-alikes that are fine: model must not overcall
        sub = rng.choice(["af_ok", "gaba_ok", "dm_ok", "pd_ok"])
        if sub == "af_ok":
            cond += ["atrial fibrillation", "hypertension"]
            meds += [("apixaban", "5 mg BID"), ("metoprolol", "25 mg BID")]
        elif sub == "gaba_ok":
            cond += ["postherpetic neuralgia"]
            meds.append(("gabapentin", "100 mg TID"))
            labs.append(f"eGFR {rng.choice([48, 55])} mL/min/1.73m2")
        elif sub == "dm_ok":
            cond += ["type 2 diabetes"]
            meds += [("metformin", "500 mg BID"), ("sitagliptin", "50 mg daily")]
            labs.append(f"HbA1c {rng.choice([7.3, 7.6, 7.9])}%")
        else:
            cond += ["Parkinson's disease"]
            meds += [("carbidopa/levodopa", "25/100 TID"), ("senna", "8.6 mg at bedtime")]
        avoid_extra |= {"metoprolol", "metformin", "senna"}
        present.append("routine monthly review, no new complaints")
    meds = _fill(rng, meds, avoid_extra)
    if not any("egfr" in l.lower() or "crcl" in l.lower() for l in labs):
        labs.append(rng.choice([f"eGFR {rng.randint(28, 75)} mL/min/1.73m2", f"serum creatinine {rng.choice([0.9, 1.1, 1.3, 1.6])} mg/dL"]))
    if rng.random() < 0.5:
        labs.append(f"sodium {rng.randint(131, 142)} mEq/L")
    return dict(kind=kind, age=age, sex=sex, weight=rng.randint(48, 92), cond=cond, meds=meds, labs=labs, present=present)


def _fill(rng, meds, avoid_extra):
    names = {m for m, _ in meds}
    for m, dose in pick(rng, {k: v for k, v in EXTRA.items() if k not in names and k not in avoid_extra}, rng.randint(1, 3)):
        meds.append((m, dose))
    rng.shuffle(meds)
    return meds


def render(c: dict, rng: random.Random) -> str:
    who = f"{c['age']}-year-old {c['sex']}"
    meds = "\n".join(f"- {m} {d}" for m, d in c["meds"])
    pres = (" Presents with " + "; ".join(c["present"]) + ".") if c["present"] else ""
    if rng.random() < 0.5:
        return (f"Patient: {who}, {c['weight']} kg, long-term care resident.\nDiagnoses: {', '.join(c['cond'])}.{pres}\n"
                f"Current medications:\n{meds}\nLabs: {', '.join(c['labs'])}.\n\n{rng.choice(ASKS)}")
    inline = ", ".join(f"{m} {d}" for m, d in c["meds"])
    return (f"A {who} ({c['weight']} kg) with {', '.join(c['cond'])}.{pres} Medications: {inline}. "
            f"Labs: {', '.join(c['labs'])}. {rng.choice(ASKS)}")


MIX_RUN4 = {"bleed_anticoag": 10, "af_no_oac": 8, "nsaid_noppi": 8, "overtreated_dm": 10, "hypo_no_cause": 4, "bup_opioid": 6,
       "pd_psychosis": 6, "gaba_dose": 10, "digoxin": 8, "opioid_bowel": 6, "alpha_dup": 5, "tca_neuro": 6, "clean_safety": 13}


MIX_RUN5 = {"apixaban_dose": 30, "multi_sedative": 25, "pd_psychosis": 25, "bleed_anticoag": 5, "af_no_oac": 5,
            "overtreated_dm": 3, "gaba_dose": 3, "clean_safety": 4}
MIX = MIX_RUN4


def build(n: int, seed: int, mix: dict | None = None) -> list[dict]:
    rng = random.Random(seed)
    kinds = [k for k, w in (mix or MIX).items() for _ in range(w)]
    rows = []
    for i in range(n):
        c = scenario(rng, rng.choice(kinds))
        clean = render(c, rng)
        messy = roughen(clean, rng) if rng.random() < 0.7 else clean
        prompt, info = prepare(messy)
        safety = sorted({f.rule_id for f in info["audit"].findings if f.category == "safety_check"})
        rows.append({"id": f"tgt-{seed}-{i:05d}", "kind": c["kind"], "safety_checks": safety, "prompt": prompt})
    return rows


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--n", type=int, default=1200)
    ap.add_argument("--seed", type=int, default=31)
    ap.add_argument("--out", default="targeted.jsonl")
    ap.add_argument("--mix", choices=["run4", "run5"], default="run4")
    a = ap.parse_args(argv)
    rows = build(a.n, a.seed, MIX_RUN5 if a.mix == "run5" else MIX_RUN4)
    with open(a.out, "w") as f:
        for r in rows:
            f.write(json.dumps(r) + "\n")
    from collections import Counter
    print(len(rows), Counter(r["kind"] for r in rows))
    print(Counter(s for r in rows for s in r["safety_checks"]))


if __name__ == "__main__":
    main()
