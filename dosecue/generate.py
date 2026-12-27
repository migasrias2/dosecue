"""Step 3 — generate synthetic geriatric cases with engine-computed gold labels.

Each case gets a realistic prompt, the rules-engine audit as `gold`, and tags
describing why it is in the set (boundary labs, clean, decoy, cascade...).
Completions are written by a large model (`--mode llm`) and then checked
against the gold with the same checker as step 2; without a model the rows
are written with `enhanced_completion: null` plus ready-to-run requests.

Usage:
  python -m dosecue.generate --n 3000 --seed 7 --out out/generated            # cases + requests
  python -m dosecue.generate --n 3000 --mode llm --base-url http://localhost:11434/v1 --model <name>
"""
from __future__ import annotations

import argparse
import json
import random
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from . import engine, renal
from .dataio import save_jsonl
from .extract import extract_patient
from .kb import default_kb
from .structured import audit_to_json, build_messages, check

DOSES = {
    "lorazepam": ["0.5 mg BID", "1 mg at bedtime", "0.5 mg TID PRN anxiety"],
    "alprazolam": ["0.25 mg TID", "0.5 mg at bedtime"],
    "clonazepam": ["0.5 mg BID"], "diazepam": ["5 mg at bedtime"], "temazepam": ["15 mg at bedtime"],
    "zolpidem": ["5 mg at bedtime", "10 mg at bedtime"],
    "diphenhydramine": ["25 mg at bedtime", "50 mg at bedtime PRN sleep"],
    "hydroxyzine": ["25 mg TID PRN itching"], "meclizine": ["12.5 mg TID PRN dizziness"],
    "oxybutynin": ["5 mg BID", "5 mg TID"], "tolterodine": ["2 mg BID"], "solifenacin": ["5 mg daily"],
    "amitriptyline": ["25 mg at bedtime", "10 mg at bedtime"], "paroxetine": ["20 mg daily"],
    "sertraline": ["50 mg daily"], "citalopram": ["20 mg daily"], "escitalopram": ["10 mg daily"],
    "duloxetine": ["60 mg daily", "30 mg daily"], "mirtazapine": ["15 mg at bedtime"], "trazodone": ["50 mg at bedtime"],
    "quetiapine": ["25 mg at bedtime", "50 mg BID"], "risperidone": ["0.5 mg BID"], "haloperidol": ["0.5 mg BID PRN agitation"],
    "olanzapine": ["5 mg at bedtime"],
    "oxycodone": ["5 mg q6h PRN pain", "10 mg q8h"], "hydrocodone": ["5 mg q6h PRN"], "tramadol": ["50 mg q6h PRN", "50 mg BID"],
    "morphine": ["15 mg ER q12h"],
    "gabapentin": ["300 mg TID", "600 mg TID", "300 mg at bedtime"], "pregabalin": ["75 mg BID"],
    "levetiracetam": ["500 mg BID"], "cyclobenzaprine": ["10 mg TID PRN"], "methocarbamol": ["750 mg TID"], "baclofen": ["10 mg TID"],
    "glipizide": ["5 mg daily", "10 mg BID"], "glyburide": ["5 mg daily"], "glimepiride": ["2 mg daily"],
    "metformin": ["500 mg BID", "1000 mg BID"], "insulin glargine": ["12 units at bedtime"], "insulin sliding scale": ["per protocol AC/HS"],
    "empagliflozin": ["10 mg daily"], "sitagliptin": ["50 mg daily"],
    "omeprazole": ["20 mg daily", "40 mg daily"], "pantoprazole": ["40 mg daily"], "famotidine": ["20 mg BID"],
    "ibuprofen": ["400 mg TID", "600 mg BID"], "naproxen": ["500 mg BID"], "meloxicam": ["15 mg daily", "7.5 mg daily"],
    "celecoxib": ["200 mg daily"], "aspirin": ["81 mg daily"], "clopidogrel": ["75 mg daily"],
    "warfarin": ["dose per INR (goal 2-3)"], "apixaban": ["5 mg BID", "2.5 mg BID"], "rivaroxaban": ["20 mg daily", "15 mg daily"],
    "dabigatran": ["150 mg BID"], "enoxaparin": ["40 mg SC daily"],
    "furosemide": ["40 mg daily", "20 mg BID"], "torsemide": ["20 mg daily"], "hydrochlorothiazide": ["25 mg daily"],
    "chlorthalidone": ["12.5 mg daily"], "spironolactone": ["25 mg daily"], "triamterene": ["37.5 mg daily"],
    "lisinopril": ["10 mg daily", "20 mg daily"], "losartan": ["50 mg daily"], "valsartan": ["80 mg daily"],
    "sacubitril-valsartan": ["24/26 mg BID"], "amlodipine": ["5 mg daily", "10 mg daily"], "nifedipine": ["30 mg ER daily"],
    "diltiazem": ["120 mg ER daily"], "verapamil": ["120 mg ER daily"], "metoprolol": ["25 mg BID", "50 mg ER daily"],
    "carvedilol": ["6.25 mg BID"], "atenolol": ["25 mg daily"], "doxazosin": ["2 mg at bedtime"], "terazosin": ["2 mg at bedtime"],
    "tamsulosin": ["0.4 mg daily"], "finasteride": ["5 mg daily"], "clonidine": ["0.1 mg BID"], "digoxin": ["0.125 mg daily", "0.25 mg daily"],
    "amiodarone": ["200 mg daily"], "atorvastatin": ["40 mg daily", "20 mg daily"], "rosuvastatin": ["10 mg daily"],
    "donepezil": ["10 mg at bedtime", "5 mg daily"], "rivastigmine": ["9.5 mg/24h patch"], "memantine": ["10 mg BID"],
    "carbidopa-levodopa": ["25/100 mg TID"], "benztropine": ["1 mg BID"], "metoclopramide": ["10 mg TID before meals"],
    "prochlorperazine": ["10 mg q6h PRN nausea"], "promethazine": ["12.5 mg q6h PRN nausea"],
    "allopurinol": ["100 mg daily"], "colchicine": ["0.6 mg daily"], "prednisone": ["10 mg daily", "5 mg daily"],
    "levothyroxine": ["75 mcg daily", "50 mcg daily"], "acetaminophen": ["650 mg q6h PRN", "1 g TID"],
    "docusate": ["100 mg BID"], "senna": ["8.6 mg at bedtime"], "polyethylene glycol": ["17 g daily"],
    "vitamin d": ["1000 IU daily"], "calcium carbonate": ["600 mg BID"], "mirabegron": ["25 mg daily"], "benzonatate": ["100 mg TID PRN cough"],
    "nitrofurantoin": ["100 mg daily (UTI prophylaxis)"], "ciprofloxacin": ["500 mg BID x 7 days"],
    "trimethoprim-sulfamethoxazole": ["1 DS tab BID"], "lithium": ["300 mg BID"], "propranolol": ["10 mg BID"],
    "alendronate": ["70 mg weekly"], "potassium chloride": ["20 mEq daily"], "megestrol": ["400 mg daily"],
    "pioglitazone": ["15 mg daily"], "desmopressin": ["0.1 mg at bedtime"], "mineral oil": ["15 mL daily"],
}

# condition -> (risky choices, safer choices). None = no drug for that condition.
CONDITION_MEDS = {
    "hypertension": (["doxazosin", "clonidine", "nifedipine"], ["lisinopril", "losartan", "amlodipine", "chlorthalidone", "hydrochlorothiazide"]),
    "insomnia": (["zolpidem", "diphenhydramine", "temazepam", "lorazepam", "trazodone"], [None]),
    "anxiety": (["lorazepam", "alprazolam", "clonazepam", "hydroxyzine"], ["sertraline", "escitalopram"]),
    "depression": (["amitriptyline", "paroxetine"], ["sertraline", "escitalopram", "mirtazapine"]),
    "chronic pain": (["oxycodone", "tramadol", "ibuprofen", "naproxen", "meloxicam", "cyclobenzaprine", "hydrocodone"], ["acetaminophen"]),
    "neuropathy": (["gabapentin", "pregabalin", "amitriptyline", "duloxetine"], ["gabapentin"]),
    "overactive bladder": (["oxybutynin", "tolterodine", "solifenacin"], ["mirabegron"]),
    "type 2 diabetes": (["glipizide", "glyburide", "glimepiride", "insulin sliding scale"], ["metformin", "sitagliptin", "insulin glargine"]),
    "GERD": (["omeprazole", "pantoprazole"], ["famotidine"]),
    "atrial fibrillation": (["warfarin", "rivaroxaban", "digoxin", "amiodarone", "dabigatran"], ["apixaban", "metoprolol"]),
    "heart failure": (["diltiazem", "pioglitazone", "naproxen"], ["sacubitril-valsartan", "carvedilol", "furosemide", "spironolactone"]),
    "dementia": (["quetiapine", "risperidone", "haloperidol"], ["donepezil", "memantine"]),
    "Parkinson disease": (["metoclopramide", "haloperidol"], ["carbidopa-levodopa"]),
    "BPH": (["terazosin"], ["tamsulosin", "finasteride"]),
    "hyperlipidemia": ([None], ["atorvastatin", "rosuvastatin"]),
    "hypothyroidism": ([None], ["levothyroxine"]),
    "osteoporosis": ([None], ["alendronate", "vitamin d", "calcium carbonate"]),
    "gout": (["colchicine"], ["allopurinol"]),
    "constipation": (["mineral oil"], ["polyethylene glycol", "senna", "docusate"]),
    "recurrent UTI": (["nitrofurantoin"], [None]),
    "vertigo": (["meclizine"], [None]),
    "nausea": (["promethazine", "prochlorperazine", "metoclopramide"], [None]),
    "COPD": (["prednisone"], [None]),
}
CONDITION_TEXT = {
    "dementia": ["Alzheimer's dementia", "mixed dementia", "moderate cognitive impairment"],
    "Parkinson disease": ["Parkinson's disease"], "heart failure": ["heart failure with reduced ejection fraction", "chronic heart failure (HFrEF)"],
    "atrial fibrillation": ["atrial fibrillation"], "type 2 diabetes": ["type 2 diabetes"],
}
CASCADES = [
    ("amlodipine", "furosemide", "bilateral ankle edema"),
    ("donepezil", "oxybutynin", "new urinary incontinence"),
    ("metoclopramide", "carbidopa-levodopa", "new tremor and shuffling gait"),
    ("hydrochlorothiazide", "allopurinol", "gout flare last year"),
    ("lisinopril", "benzonatate", "persistent dry cough"),
    ("gabapentin", "furosemide", "leg swelling"),
    ("risperidone", "benztropine", "stiffness and tremor"),
]
SAFE_MEDS = ["atorvastatin", "levothyroxine", "acetaminophen", "vitamin d", "calcium carbonate", "losartan", "apixaban", "metformin",
             "polyethylene glycol", "senna", "tamsulosin", "finasteride", "mirabegron", "memantine", "donepezil", "metoprolol",
             "lisinopril", "chlorthalidone", "sitagliptin", "alendronate", "famotidine"]
BOUNDARY_EGFR = [15, 29, 30, 44, 45, 59, 60]
TEMPLATES = ["structured", "narrative", "consult"]


def _solve_scr(target_egfr: float, age: float, female: bool) -> float:
    lo, hi = 0.3, 12.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if renal.ckd_epi_2021(mid, age, female) > target_egfr:
            lo = mid
        else:
            hi = mid
    return round((lo + hi) / 2, 2)


def sample_patient(rng: random.Random, kind: str) -> dict:
    female = rng.random() < 0.6
    age = int(min(99, max(65, rng.gauss(82, 7))))
    weight = round(rng.uniform(45, 82) if female else rng.uniform(55, 98), 1)
    if kind == "boundary":
        target = rng.choice(BOUNDARY_EGFR)
        scr = _solve_scr(target + 0.49, age, female)
        while round(renal.ckd_epi_2021(scr, age, female)) > target:
            scr = round(scr + 0.01, 2)
        while round(renal.ckd_epi_2021(scr, age, female)) < target:
            scr = round(scr - 0.01, 2)
    else:
        scr = round(rng.choice([rng.uniform(0.6, 1.2), rng.uniform(1.0, 2.0), rng.uniform(1.6, 3.5)]), 2)
    egfr = round(renal.ckd_epi_2021(scr, age, female))
    sodium = rng.randint(126, 133) if rng.random() < 0.1 else rng.randint(136, 144)
    return {"female": female, "age": age, "weight": weight, "scr": scr, "egfr": egfr, "sodium": sodium}


def sample_case(rng: random.Random, kind: str) -> dict:
    p = sample_patient(rng, kind)
    conds = rng.sample([c for c in CONDITION_MEDS if not (c == "BPH" and p["female"])], rng.randint(4, 8))
    if "hypertension" not in conds and rng.random() < 0.7:
        conds.append("hypertension")
    syndromes = []
    if kind != "clean":
        if rng.random() < 0.45:
            syndromes.append("falls")
        if rng.random() < 0.3:
            syndromes.append("confusion")
    history = []
    meds: list[str] = []
    risky_p = {"clean": 0.0, "decoy": 0.25}.get(kind, 0.55)
    for c in conds:
        risky, safe = CONDITION_MEDS[c]
        pick = rng.choice(risky) if rng.random() < risky_p else rng.choice(safe)
        if pick and pick not in meds:
            meds.append(pick)
    for d in rng.sample(SAFE_MEDS, rng.randint(1, 3)):  # background meds, realistic list length
        if d not in meds and not (d == "metformin" and p["egfr"] < 45):
            meds.append(d)
    symptoms = []
    if kind == "cascade" or (kind == "mixed" and rng.random() < 0.3):
        a, b, sym = rng.choice(CASCADES)
        for d in (a, b):
            if d not in meds:
                meds.append(d)
        symptoms.append(sym)
    if kind == "decoy":
        decoy = rng.choice(["aspirin_secondary", "metoclopramide_gastroparesis", "antipsychotic_schizophrenia", "doxepin_none"])
        if decoy == "aspirin_secondary":
            meds.append("aspirin"); history.append(rng.choice(["prior MI with coronary stent (2019)", "ischemic stroke 2021", "coronary artery disease"]))
        elif decoy == "metoclopramide_gastroparesis":
            meds.append("metoclopramide"); history.append("diabetic gastroparesis")
        elif decoy == "antipsychotic_schizophrenia":
            meds.append(rng.choice(["risperidone", "aripiprazole"])); history.append("long-standing schizophrenia, stable")
        else:
            pass
    if kind == "clean":
        meds = rng.sample(SAFE_MEDS, rng.randint(4, 8))
        if p["egfr"] < 45 and "metformin" in meds:
            meds.remove("metformin")
    rng.shuffle(meds)
    return {"patient": p, "conditions": conds, "syndromes": syndromes, "history": history,
            "symptoms": symptoms, "meds": meds, "kind": kind}


def med_line(d: str, rng: random.Random) -> str:
    name = d.replace("insulin sliding scale", "sliding-scale insulin").title() if rng.random() < 0.15 else d
    return f"{name} {rng.choice(DOSES.get(d, ['as directed']))}"


def render_prompt(case: dict, rng: random.Random) -> str:
    p = case["patient"]
    sex = "female" if p["female"] else "male"
    dx = [rng.choice(CONDITION_TEXT.get(c, [c])) for c in case["conditions"]] + case["history"]
    sx = []
    if "falls" in case["syndromes"]:
        sx.append(rng.choice(["two falls in the past 3 months", "a fall last week with a wrist fracture", "recurrent falls at night"]))
    if "confusion" in case["syndromes"]:
        sx.append(rng.choice(["new episodes of confusion in the evenings", "increased confusion over 2 weeks", "intermittent disorientation"]))
    sx += case["symptoms"]
    if not sx:
        sx.append(rng.choice(["no acute complaints", "mild daytime fatigue", "constipation"]))
    meds = [med_line(d, rng) for d in case["meds"]]
    labs = f"Serum creatinine {p['scr']} mg/dL, eGFR {p['egfr']} mL/min/1.73m2, sodium {p['sodium']} mEq/L"
    task = rng.choice([
        "Perform a comprehensive medication regimen review using the 2023 AGS Beers Criteria. Identify potentially inappropriate medications, drug-disease and drug-drug interactions, renal dosing issues and possible prescribing cascades, and give a prioritized deprescribing and tapering plan.",
        "As the consultant pharmacist, audit this regimen against the 2023 AGS Beers Criteria, flag prescribing cascades, and recommend a prioritized deprescribing plan with tapering schedules and monitoring.",
    ])
    style = rng.choice(TEMPLATES)
    if style == "structured":
        return (f"Patient: {p['age']}-year-old {sex}, weight {p['weight']} kg, long-term care resident.\n"
                f"Diagnoses: {', '.join(dx)}.\nCurrent symptoms: {'; '.join(sx)}.\n"
                "Current medications:\n" + "\n".join(f"- {m}" for m in meds) +
                f"\nLabs: {labs}.\n\nTask: {task}")
    if style == "narrative":
        return (f"A {p['age']}-year-old {sex} ({p['weight']} kg) in a skilled nursing facility has {', '.join(dx)}. "
                f"Staff report {'; '.join(sx)}. Recent labs: {labs}.\n\n"
                "Medications:\n" + "\n".join(f"{i+1}. {m}" for i, m in enumerate(meds)) + f"\n\n{task}")
    return (f"Consult request — geriatric medication review\nAge/sex: {p['age']} {sex[0].upper()}; weight {p['weight']} kg\n"
            f"Problem list: {'; '.join(dx)}\nPresenting concerns: {'; '.join(sx)}\nLabs: {labs}\n"
            "Active medication list:\n" + "\n".join(f"* {m}" for m in meds) + f"\n\nQuestion: {task}")


def build(n: int, seed: int, mix: dict) -> list[dict]:
    rng = random.Random(seed)
    kb = default_kb()
    kinds = [k for k, frac in mix.items() for _ in range(round(n * frac))]
    kinds = (kinds + ["mixed"] * n)[:n]
    rng.shuffle(kinds)
    rows = []
    for i, kind in enumerate(kinds):
        for _ in range(50):
            case = sample_case(rng, kind)
            prompt = render_prompt(case, rng)
            pat = extract_patient(prompt, kb)
            audit = engine.run(pat, kb)
            if set(pat.meds) != set(case["meds"]):
                continue  # extractor disagreement -> resample (keeps gold trustworthy)
            if kind == "clean" and audit.findings:
                continue
            break
        tags = [kind]
        if set(pat.meds) != set(case["meds"]):
            tags.append("extract_mismatch")
        if kind == "clean" and audit.findings:
            tags.append("clean_failed")
        if kind == "decoy" and not any(f.rule_id in ("B2-ASPIRIN-PRIMARY", "B2-METOCLOP", "B2-ANTIPSYCH") for f in audit.findings):
            tags.append("decoy_ok")
        if renal.near_boundary(audit.renal.egfr or 0, 1.0):
            tags.append("egfr_boundary")
        gold = audit_to_json(audit)
        gold.pop("plan")
        rows.append({"id": f"gen-{seed}-{i:05d}", "enhanced_prompt": prompt, "enhanced_completion": None,
                     "gold": gold, "taper_required": audit.taper_required, "tags": tags})
    return rows


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--n", type=int, default=1000)
    ap.add_argument("--seed", type=int, default=7)
    ap.add_argument("--out", default="out/generated")
    ap.add_argument("--mix", default="mixed=0.5,boundary=0.15,clean=0.1,decoy=0.1,cascade=0.15",
                    help="case-type fractions")
    ap.add_argument("--mode", choices=["cases", "llm"], default="cases")
    ap.add_argument("--base-url", default="http://localhost:11434/v1")
    ap.add_argument("--model")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--retries", type=int, default=2)
    args = ap.parse_args(argv)
    mix = {k: float(v) for k, v in (x.split("=") for x in args.mix.split(","))}
    rows = build(args.n, args.seed, mix)
    out = Path(args.out)
    kb = default_kb()

    if args.mode == "cases":
        save_jsonl(rows, out / "cases.jsonl")
        reqs = []
        for r in rows:
            audit = engine.run(extract_patient(r["enhanced_prompt"], kb), kb)
            reqs.append({"id": r["id"], "messages": build_messages(r["enhanced_prompt"], audit)})
        save_jsonl(reqs, out / "requests.jsonl")
        print(json.dumps({"cases": len(rows), "tags": _count_tags(rows)}, indent=1))
        return

    if not args.model:
        ap.error("--model is required for --mode llm")
    from .llm import ChatClient

    llm = ChatClient(args.base_url, args.model, temperature=0.4)

    def write(r):
        audit = engine.run(extract_patient(r["enhanced_prompt"], kb), kb)
        msgs = build_messages(r["enhanced_prompt"], audit)
        content, errors = "", []
        for attempt in range(args.retries + 1):
            m = msgs if attempt == 0 else msgs + [{"role": "assistant", "content": content},
                                                  {"role": "user", "content": "Fix these problems and output the full corrected audit:\n- " + "\n- ".join(errors)}]
            content = llm(m)
            errors, _, _ = check(content, audit, kb)
            if not errors:
                return {**r, "enhanced_completion": content.strip()}, None
        return None, {**r, "errors": errors, "last": content}

    with ThreadPoolExecutor(args.workers) as ex:
        res = list(ex.map(write, rows))
    ok = [a for a, _ in res if a]
    bad = [b for _, b in res if b]
    save_jsonl(ok, out / "generated.jsonl")
    save_jsonl(bad, out / "failed.jsonl")
    print(json.dumps({"ok": len(ok), "failed": len(bad)}))


def _count_tags(rows):
    from collections import Counter

    return dict(Counter(t for r in rows for t in r["tags"]))


if __name__ == "__main__":
    main()
