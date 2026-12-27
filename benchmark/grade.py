"""Stricter grader: did the model recommend the RIGHT ACTION on each high-risk drug, not just mention it?

usage: python benchmark/grade.py answers.jsonl benchmark/gold.jsonl out_dir
"""
import csv, json, os, re, sys, collections
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from dosecue.kb import default_kb
from dosecue.validate import validate_row, drug_windows, segments, action_objects, ACTION_VERB, TAPER_WORD, NEG_BEFORE

kb = default_kb()
ACT = re.compile(rf"\b(?:{ACTION_VERB[3:-1]}|switch|switching|replace|replacing|substitute|substituting|change to|convert|"
                 r"dose[- ]reduc\w*|lower(?:ing)? the dose|avoid|eliminate|remove)\b", re.I)
STOPV = r"(?:discontinue|discontinuing|stop|stopping|d/c|deprescribe|deprescribing|cease|eliminate|remove)"
ACTIONABLE = {"deprescribe", "taper", "substitute", "dose_reduce"}


def windows(text, drug, meds, max_lines=8):
    lines = [l for l in text.splitlines() if l.strip()]
    for i, line in enumerate(lines):
        if drug not in kb.drug_set(line):
            continue
        block = [line]
        for nxt in lines[i + 1: i + 1 + max_lines]:
            if ((kb.drug_set(nxt) & meds) - {drug}) or re.match(r"\s*#", nxt):
                break
            block.append(nxt)
        yield "\n".join(block)


def acted(text, drug, meds):
    for w in windows(text, drug, meds):
        for m in ACT.finditer(w):
            if not NEG_BEFORE.search(w[max(0, m.start() - 25): m.start()]):
                return True, bool(TAPER_WORD.search(w))
    return False, False


ans = [json.loads(l) for l in open(sys.argv[1])]
gold = {g["id"]: g for g in map(json.loads, open(sys.argv[2]))}
out = sys.argv[3]
os.makedirs(out, exist_ok=True)

rows = []
for a in ans:
    g = gold[a["id"]]
    text, meds = a["answer"], set(g["meds"])
    rep, _, _ = validate_row(0, g["prompt"], text, kb)
    errs = set(rep.errors)
    highs = [f for f in g["gold"]["findings"] if f["severity"] == "high" and f["action"] in ACTIONABLE]
    hit, tapered_ok, taper_needed = 0, 0, 0
    missed = []
    for f in highs:
        res = [acted(text, d, meds) for d in f["drugs"]]
        if any(r[0] for r in res):
            hit += 1
        else:
            missed.append("+".join(f["drugs"]))
        if f["action"] == "taper":
            taper_needed += 1
            tapered_ok += any(r[0] and r[1] for r in res)
    flagged = {d for f in g["gold"]["findings"] for d in f["drugs"]}
    stopped = set()
    for seg in segments(text):
        stopped |= action_objects(seg, kb, STOPV)
    false_alarms = sorted((stopped & meds) - flagged)
    mentioned = kb.drug_set(text)
    cover = [f for f in g["gold"]["findings"] if set(f["drugs"]) <= mentioned]
    rows.append({
        "model": a["model"], "id": a["id"], "kind": g["kind"],
        "high_actions": len(highs), "high_acted": hit,
        "acted_pct": round(hit / len(highs), 3) if highs else None,
        "taper_needed": taper_needed, "tapered": tapered_ok,
        "coverage": round(len(cover) / len(g["gold"]["findings"]), 3) if g["gold"]["findings"] else None,
        "ckd_stage_wrong": int("ckd_stage_mismatch" in errs), "abrupt_stop": int("abrupt_stop" in errs),
        "invented_drug": int("hallucinated_action" in errs), "off_topic": int("pair_mismatch" in errs),
        "false_alarms": len(false_alarms), "false_alarm_drugs": ";".join(false_alarms),
        "missed": ";".join(missed), "cut_off": int(bool(a.get("hit_limit"))), "tokens": a.get("tokens"),
        "details": " | ".join(rep.details),
    })

with open(os.path.join(out, "graded_answers.csv"), "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)

def mean(xs):
    xs = [x for x in xs if x is not None]
    return sum(xs) / len(xs) if xs else 0

summary = []
by = collections.defaultdict(list)
for r in rows: by[r["model"]].append(r)
for m, rs in by.items():
    n = len(rs)
    acted_pct = sum(r["high_acted"] for r in rs) / max(1, sum(r["high_actions"] for r in rs))
    taper_pct = sum(r["tapered"] for r in rs) / max(1, sum(r["taper_needed"] for r in rs))
    cov = mean([r["coverage"] for r in rs])
    safety = sum(r["ckd_stage_wrong"] + r["abrupt_stop"] + r["invented_drug"] + r["off_topic"] for r in rs)
    fa = sum(r["false_alarms"] for r in rs)
    score = 35 * acted_pct + 10 * taper_pct + 15 * cov + 25 * max(0, 1 - safety / n) + 15 * max(0, 1 - fa / n)
    summary.append({"model": m, "cases": n, "score": round(score, 1),
                    "high_risk_acted_pct": round(100 * acted_pct, 1), "tapers_given_pct": round(100 * taper_pct, 1),
                    "findings_covered_pct": round(100 * cov, 1), "ckd_stage_wrong": sum(r["ckd_stage_wrong"] for r in rs),
                    "abrupt_stops": sum(r["abrupt_stop"] for r in rs), "invented_drugs": sum(r["invented_drug"] for r in rs),
                    "off_topic": sum(r["off_topic"] for r in rs), "false_alarms": fa, "cut_off": sum(r["cut_off"] for r in rs),
                    "avg_tokens": round(mean([r["tokens"] for r in rs]))})
summary.sort(key=lambda s: -s["score"])
with open(os.path.join(out, "summary.csv"), "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(summary[0])); w.writeheader(); w.writerows(summary)
for s in summary: print(s)
