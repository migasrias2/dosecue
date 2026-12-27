"""Make clean case text look like real notes: brand names, abbreviations, informal asks, typos."""
import random, re
import yaml
from .kb import default_kb
from pathlib import Path

kb = default_kb()
BRAND = {g: d["brands"][0] for g, d in yaml.safe_load(open(Path(__file__).parent / "data" / "drugs.yaml"))["drugs"].items() if d.get("brands")}
ABBR = {"hydrochlorothiazide": "HCTZ", "acetaminophen": "APAP", "aspirin": "ASA", "metoprolol tartrate": "metoprolol tart",
        "levothyroxine": "LT4", "potassium chloride": "KCl", "nitroglycerin": "NTG", "furosemide": "lasix"}
FREQ = [(r"\btwice daily\b|\bBID\b", "b.i.d."), (r"\bthree times daily\b|\bTID\b", "t.i.d."), (r"\bonce daily\b|\bdaily\b", "qd"),
        (r"\bat bedtime\b|\bnightly\b", "qhs"), (r"\bas needed\b", "prn")]
TASK = re.compile(r"(?:^|(?<=[.\n]))\s*(?:Perform|Conduct|Apply|Analy[sz]e|Evaluate|Assess|Review|Using|Identify|Provide|Develop|Create|Generate|Audit|As (?:the|a) )[^\n]*$", re.I | re.S)
ASKS = [
    "can u look over her meds? anything we should cut, and how do we come off it safely?",
    "Pt keeps falling. Any meds to blame? What would you stop first + how?",
    "Family asking if she can take fewer pills. Pls review and give a plan.",
    "Consultant pharmacist review requested before care conference Thurs. Prioritized recs pls.",
    "Doc wants a quick deprescribing plan. What's inappropriate here and what's the taper?",
    "Monthly MRR due. Flag issues (Beers, kidney dosing, cascades) and recommend changes.",
]
HEADS = ["From: night RN\nRe: rm 214\n\n", "MRR request - unit 3B\n", "Pharmacy consult note (draft)\n", "", "", "Hi,\n"]


def roughen(text, rng):
    t = text
    meds = sorted({g for g, _, _ in kb.find_drugs(t)}, key=len, reverse=True)
    for g in meds:
        r = rng.random()
        if g in ABBR and r < 0.6:
            t = re.sub(rf"\b{re.escape(g)}\b", ABBR[g], t, flags=re.I)
        elif g in BRAND and r < 0.45:
            t = re.sub(rf"\b{re.escape(g)}\b", BRAND[g].capitalize(), t, flags=re.I)
        elif r < 0.75:
            t = re.sub(rf"\b{re.escape(g)}\b", g.lower(), t, flags=re.I)
    for pat, rep in FREQ:
        if rng.random() < 0.6:
            t = re.sub(pat, rep, t, flags=re.I)
    t = re.sub(r"\b(\d+)\s*mg\b", lambda m: m.group(1) + ("mg" if rng.random() < .5 else " mg"), t)
    if rng.random() < 0.5:
        t = re.sub(r"(?i)\b(\d{2,3})[- ]year[- ]old (female|woman|lady)", lambda m: f"{m.group(1)}yo F", t)
        t = re.sub(r"(?i)\b(\d{2,3})[- ]year[- ]old (male|man|gentleman)", lambda m: f"{m.group(1)}yo M", t)
    if rng.random() < 0.35 and re.search(r"creatinine|scr", t, re.I) and re.search(r"\b(female|male|woman|man|F|M)\b", t):
        t = re.sub(r"(?i),?\s*eGFR\s*(?:of\s*)?[<>]?\s*\d+(?:\.\d+)?\s*(?:mL/min(?:/1\.73\s?m(?:2|²))?)?", "", t, count=1)
    m = TASK.search(t)
    if m and m.start() > 0.3 * len(t) and len(kb.drug_set(t[: m.start()])) >= len(kb.drug_set(t)) and rng.random() < 0.8:
        t = t[: m.start()].rstrip() + "\n\n" + rng.choice(ASKS)
    if rng.random() < 0.5:
        t = re.sub(r"Medications?:", rng.choice(["Meds:", "MAR:", "Current meds -", "Meds (per MAR):"]), t, count=1)
    words = re.findall(r"\b[a-z]{6,}\b", t)
    for w in rng.sample(words, min(2, len(words))):
        if not kb.drug_set(w):
            i = rng.randrange(1, len(w) - 1)
            t = t.replace(w, w[:i] + w[i + 1] + w[i] + w[i + 2:], 1)
    return rng.choice(HEADS) + t


