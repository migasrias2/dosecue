"""Measure the validator: write correct template completions for generated
cases, inject known errors into half of them, and check what gets caught.

python tests/inject_eval.py --n 800
"""
import argparse
import json
import random
from collections import Counter, defaultdict

from dosecue.generate import build
from dosecue.kb import default_kb
from dosecue.extract import extract_patient
from dosecue.validate import validate_row

KB = default_kb()
FAKE_TAPER = ["zolpidem", "clonazepam", "pregabalin", "tramadol", "quetiapine", "paroxetine"]
WRONG_STAGE = {"G1": "G3a", "G2": "G4", "G3a": "G4", "G3b": "G4", "G4": "G3b", "G5": "G3b"}


def write_completion(row, rng, table: bool) -> str:
    g = row["gold"]
    rn = g["renal"]
    meds = sorted({d for f in g["findings"] for d in f["drugs"]})
    lines = [f"## Renal function\neGFR {rn['egfr']:g} corresponds to CKD stage {rn['ckd_stage']}."]
    plan = []
    for d in meds:
        lvl = KB.taper_level(d)
        if lvl == "required":
            plan.append((d, f"Taper {d} by 25% every 2 weeks, then stop."))
        else:
            plan.append((d, f"Discontinue {d} or substitute a safer alternative after prescriber review."))
    issues = {d: "; ".join(f["criterion"].split(":")[0] for f in g["findings"] if d in f["drugs"]) for d in meds}
    if table:
        lines += ["", "| Medication | Concern | Recommendation |", "|---|---|---|"]
        lines += [f"| {d} | {issues[d]} | {txt} |" for d, txt in plan]
    else:
        lines += ["", "## Findings"] + [f"- {d}: {issues[d]}." for d in meds]
        lines += ["", "## Plan"] + [f"{i+1}. {txt}" for i, (d, txt) in enumerate(plan)]
    others = [d for d in row["_meds"] if d not in meds]
    if others:
        lines.append("Other medications reviewed with no change needed: " + ", ".join(others) + ".")
    if not meds:
        lines.append("No potentially inappropriate medications identified; continue current regimen with routine monitoring.")
    return "\n".join(lines)


def inject(comp: str, row, kind: str, rng) -> str | None:
    g = row["gold"]
    meds = set(row["_meds"])
    if kind == "stage":
        st = g["renal"]["ckd_stage"]
        return comp.replace(f"CKD stage {st}", f"CKD stage {WRONG_STAGE[st]}") if st else None
    if kind == "hallucination":
        d = rng.choice([x for x in FAKE_TAPER if x not in meds])
        return comp + f"\n\nAlso taper {d} by 25% every 2 weeks."
    if kind == "abrupt":
        prn = set(extract_patient(row["enhanced_prompt"]).prn)
        cands = [d for d in row["taper_required"] if d not in prn and f"Taper {d} by 25% every 2 weeks, then stop." in comp]
        if not cands:
            return None
        d = rng.choice(cands)
        return comp.replace(f"Taper {d} by 25% every 2 weeks, then stop.", f"Discontinue {d} today.")
    if kind == "miss":
        highs = sorted({d for f in g["findings"] if f["severity"] == "high" for d in f["drugs"]})
        if not highs:
            return None
        d = rng.choice(highs)
        return "\n".join(l for l in comp.splitlines() if d not in KB.drug_set(l))
    raise ValueError(kind)


EXPECT = {"stage": "ckd_stage_mismatch", "hallucination": "hallucinated_action", "abrupt": "abrupt_stop", "miss": "missed_high"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--n", type=int, default=800)
    ap.add_argument("--seed", type=int, default=11)
    args = ap.parse_args()
    rng = random.Random(args.seed)
    rows = build(args.n, args.seed, {"mixed": 0.6, "boundary": 0.15, "clean": 0.1, "cascade": 0.15})
    from dosecue.extract import extract_patient

    tp, fn, fp, clean_n = Counter(), Counter(), Counter(), 0
    misses = defaultdict(list)
    for r in rows:
        r["_meds"] = extract_patient(r["enhanced_prompt"]).meds
        comp = write_completion(r, rng, table=rng.random() < 0.57)
        kind = rng.choice(list(EXPECT)) if rng.random() < 0.5 else None
        if kind:
            bad = inject(comp, r, kind, rng)
            if bad is None or bad == comp:
                kind = None
            else:
                comp = bad
        rep, _, _ = validate_row(0, r["enhanced_prompt"], comp, KB)
        if kind:
            if EXPECT[kind] in rep.errors:
                tp[kind] += 1
            else:
                fn[kind] += 1
                misses[kind].append(r["id"])
        else:
            clean_n += 1
            for e in rep.errors:
                fp[e] += 1
    res = {
        "injected_detection_recall": {k: f"{tp[k]}/{tp[k]+fn[k]} ({tp[k]/max(1,tp[k]+fn[k]):.1%})" for k in EXPECT},
        "clean_rows": clean_n,
        "false_positives_on_clean_rows": {k: f"{v}/{clean_n} ({v/clean_n:.1%})" for k, v in fp.items()} or "none",
        "missed_examples": {k: v[:5] for k, v in misses.items()},
    }
    print(json.dumps(res, indent=1))


if __name__ == "__main__":
    main()
