"""Pull structured patient facts out of free-text case prompts.

The extractor is regex/dictionary based on purpose: it is deterministic,
auditable and has no model in the loop. Tune the patterns once you have
seen the real `enhanced_prompt` style (see README, "Adapting to your data").
"""
from __future__ import annotations

import re
from dataclasses import asdict, dataclass, field

from .kb import KB, default_kb

NUM = r"(\d{1,3}(?:\.\d+)?)"

MED_HEADER = re.compile(
    r"(?im)^\s*(?:#+\s*|\*\*)?\s*(?:current\s+|active\s+|home\s+)?(?:medications?|meds|medication\s+list|drug\s+list|prescriptions)"
    r"(?:\s*\([^)]*\))?\s*(?:\*\*)?\s*:?(?:\*\*)?"
)
OTHER_HEADER = re.compile(
    r"(?im)^\s*(?:#+\s*|\*\*)?\s*(?:labs?|laboratory|lab\s+values|vitals?|vital\s+signs|assessment|symptoms?|presenting|"
    r"history|pmh|past\s+medical|problem\s+list|diagnos[ie]s|allergies|social|clinical\s+(?:question|context)|"
    r"chief\s+complaint|hpi|plan|task|request|question|recent|geriatric|functional|notes?)\b[^\n]{0,40}:"
)
NEGATION = re.compile(r"\b(no|denies|denied|without|negative for|not|nor|never)\b[\w\s,/-]{0,25}$", re.I)


@dataclass
class Patient:
    age: float | None = None
    sex: str | None = None  # "female" | "male"
    weight_kg: float | None = None
    scr: float | None = None
    egfr: float | None = None
    crcl_given: float | None = None
    sodium: float | None = None
    a1c: float | None = None
    glucose: float | None = None
    hemoglobin: float | None = None
    inr: float | None = None
    heart_rate: float | None = None
    daily_mg: dict = field(default_factory=dict)  # generic -> total daily dose (mg or units) when parsable
    dose_strength: dict = field(default_factory=dict)  # generic -> strength per dose in mg
    meds: list[str] = field(default_factory=list)
    prn: list[str] = field(default_factory=list)  # as-needed only
    conditions: list[str] = field(default_factory=list)
    med_section_found: bool = False
    stopped: list[str] = field(default_factory=list)  # the note says these were stopped

    def to_dict(self):
        return asdict(self)


def _first(pattern: str, text: str, flags=re.I) -> float | None:
    m = re.search(pattern, text, flags)
    return float(m.group(1)) if m else None


def extract_age(text: str) -> float | None:
    for p in [
        r"\b(\d{2,3})[\s-]*(?:year|yr)s?[\s-]*old\b",
        r"\bage[d]?\s*[:=]?\s*(\d{2,3})\b",
        r"\b(\d{2,3})\s*(?:yo|y/o|y\.o\.)\b",
        r"\b(\d{2,3})\s*-?\s*(?:F|M)\b",
    ]:
        m = re.search(p, text, re.I if "F|M" not in p else 0)
        if m and 40 <= int(m.group(1)) <= 115:
            return float(m.group(1))
    return None


def extract_sex(text: str) -> str | None:
    t = text.lower()
    f = len(re.findall(r"\b(female|woman|lady|she|her|mrs\.?|ms\.?)\b", t))
    m = len(re.findall(r"\b(male|man|gentleman|he|his|him|mr\.?)\b", t))
    if re.search(r"\bsex\s*[:=]\s*f", t) or re.search(r"\b\d{2,3}\s*-?\s*(?:y\s?/?\s?o|(?:yrs?|years?)(?:[\s-]*old)?)?\s*-?\s*F\b", text):
        return "female"
    if re.search(r"\bsex\s*[:=]\s*m", t) or re.search(r"\b\d{2,3}\s*-?\s*(?:y\s?/?\s?o|(?:yrs?|years?)(?:[\s-]*old)?)?\s*-?\s*M\b", text):
        return "male"
    if f > m:
        return "female"
    if m > f:
        return "male"
    return None


def extract_weight(text: str) -> float | None:
    kg = _first(r"\b" + NUM + r"\s*kg\b", text)
    if kg:
        return kg
    lb = _first(r"\b" + NUM + r"\s*(?:lb|lbs|pounds)\b", text)
    return round(lb * 0.453592, 1) if lb else None


def _fix_lab_typos(text: str) -> str:
    """Misspelled lab names in real notes ("creatinien", "craetinine") would hide the value."""
    import difflib

    def fix(m):
        w = m.group(0)
        return "creatinine" if difflib.SequenceMatcher(None, w.lower(), "creatinine").ratio() >= 0.8 else w
    return re.sub(r"\b[cC][a-zA-Z]{7,10}\b", fix, text)


def extract_labs(text: str) -> dict:
    text = _fix_lab_typos(text)
    out = {}
    out["egfr"] = _first(r"\be?gfr\b[^0-9\n]{0,25}" + NUM, text)
    out["crcl_given"] = _first(r"\b(?:crcl|creatinine clearance)\b[^0-9\n]{0,25}" + NUM, text)
    # Serum creatinine: avoid matching "creatinine clearance".
    scr = None
    for m in re.finditer(r"\b(?:serum\s+creatinine|creatinine|scr|cr)\b(?!\s*clearance)[^0-9\n]{0,15}(\d{1,2}(?:\.\d+)?)\s*(mg/dl)?", text, re.I):
        val = float(m.group(1))
        if m.group(2) or val < 15:
            scr = val
            break
    out["scr"] = scr
    out["sodium"] = _first(r"\b(?:sodium|na\+?)\b[^0-9\n]{0,10}(1[0-6]\d)\b", text)
    out["a1c"] = _first(r"\b(?:hba1c|a1c|hemoglobin a1c)\b[^0-9\n]{0,10}(\d{1,2}(?:\.\d)?)\s*%?", text)
    out["glucose"] = _first(r"\b(?:fasting\s+)?(?:glucose|blood sugar|bg|fbg)\b[^0-9\n]{0,12}(\d{2,3})\b", text)
    hb = _first(r"\b(?:hemoglobin|haemoglobin|hgb|hb)\b(?!\s*a1c)[^0-9\n]{0,10}(\d{1,2}(?:\.\d)?)\b", text)
    out["hemoglobin"] = hb if hb is not None and 3 <= hb <= 20 else None
    out["inr"] = _first(r"\binr\b[^0-9\n]{0,10}(\d{1,2}(?:\.\d+)?)", text)
    out["heart_rate"] = _first(r"\b(?:hr|heart rate|pulse)\b[^0-9\n]{0,10}(\d{2,3})\b", text)
    return out


FREQ_PER_DAY = [
    (r"\bq\s?4\s?h\b", 6), (r"\bq\s?6\s?h\b", 4), (r"\bq\s?8\s?h\b", 3), (r"\bq\s?12\s?h\b", 2),
    (r"\b(?:qid|q\.i\.d\.?|four times)", 4), (r"\b(?:tid|t\.i\.d\.?|three times)", 3),
    (r"\b(?:bid|b\.i\.d\.?|twice)", 2), (r"\bweekly\b", 1 / 7),
]


def extract_strengths(text: str, kb: KB) -> dict:
    """Strength per dose in mg ('apixaban 2.5 mg BID' -> 2.5), first mention wins."""
    out = {}
    for drug, start, end in kb.find_drugs(text):
        if drug in out:
            continue
        tail = re.split(r"[,;\n]|\band\b|\. ", text[end:end + 60])[0]
        m = re.search(r"(\d+(?:\.\d+)?)\s*(mg|mcg)\b", tail, re.I)
        if m:
            out[drug] = float(m.group(1)) / (1000 if m.group(2).lower() == "mcg" else 1)
    return out


def extract_doses(text: str, kb: KB) -> dict:
    """Total daily dose per drug from '<drug> <n> mg <frequency>' (first mention wins, unless doses are split by time of day)."""
    out = {}
    slots = {}
    for drug, start, end in kb.find_drugs(text):
        tail = re.split(r"[,;\n]|\band\b|\. ", text[end:end + 60])[0]
        slot = SLOT.search(tail)
        slot = slot.group(0).lower() if slot else None
        # a second mention adds up only when both name a different time of day ("25 mg AM, 50 mg PM")
        split = drug in out and slot and slots.get(drug) and slot not in slots[drug]
        if drug in out and not split:
            continue
        m = re.search(r"(\d+(?:\.\d+)?)\s*(mg|mcg|units?)\b", tail, re.I)
        if not m:
            continue
        if slot:
            slots.setdefault(drug, set()).add(slot)
        amt = float(m.group(1)) / (1000 if m.group(2).lower() == "mcg" else 1)
        per = 1
        for pat, n in FREQ_PER_DAY:
            if re.search(pat, tail, re.I):
                per = n
                break
        out[drug] = round(out.get(drug, 0) + amt * per, 4)
    return out


PAST_STOP = r"(?:stopped|discontinued|d/c['\u2019]?e?d|dc['\u2019]d|no longer (?:takes|taking|on|using|uses)|came off)"
_BEFORE = re.compile(rf"(?P<neg>\b(?:not|never|nor|if|n['\u2019]t)\s+(?:been\s+|yet\s+)*)?\b{PAST_STOP}\s+(?P<gap>[^.;:,\n]*)$", re.I)
_AFTER = re.compile(rf"^[^,.;:\n]{{0,30}}?(?:\b(?:was|were|has been|had been|have been)\s+|\(\s*){PAST_STOP}\b(?!\s+(?:and|then)\s+(?:re)?(?:started|resumed))", re.I)
_FILLER = re.compile(r"\b(?:taking|using|his|her|their|the|both|and|or|home|otc|daily|bid|tid|qhs|prn|mg|mcg)\b|[\d\s/&.]+", re.I)


def stopped_mentions(text: str, kb: KB) -> list[tuple[str, bool]]:
    """(drug, clearly said to be stopped) for each mention. Unclear wording counts as current: dropping a drug
    the patient still takes is the worse mistake."""
    found = kb.find_drugs(text)
    out = []
    for drug, start, end in found:
        m = _BEFORE.search(text[max(0, start - 90): start])
        before = False
        if m and not m.group("neg"):
            gap = m.group("gap")
            for _, a, b in sorted(kb.find_drugs(gap), key=lambda x: -x[1]):
                gap = gap[:a] + " " + gap[b:]
            before = not _FILLER.sub("", gap).strip()
        out.append((drug, before or bool(_AFTER.search(text[end: end + 70]))))
    return out


SLOT = re.compile(r"\b(?:am|a\.m\.|qam|morning|noon|pm|p\.m\.|qpm|evening|night(?:ly)?|bedtime|qhs|hs)\b", re.I)


def med_section(text: str) -> str | None:
    m = MED_HEADER.search(text)
    if not m:
        return None
    rest = text[m.end():]
    n = OTHER_HEADER.search(rest)
    return rest[: n.start()] if n else rest


def extract_conditions(text: str, kb: KB) -> list[str]:
    found = []
    low = text.lower()
    for cond, words in kb.condition_keywords.items():
        for w in words:
            for m in re.finditer(rf"(?<![a-z0-9]){re.escape(w.lower())}(?![a-z0-9])", low):
                window = low[max(0, m.start() - 40): m.start()]
                # stop the negation window at sentence/list boundaries
                window = re.split(r"[.;\n]", window)[-1]
                if NEGATION.search(window):
                    continue
                found.append(cond)
                break
            if cond in found:
                break
    return sorted(set(found))


def extract_patient(text: str, kb: KB | None = None) -> Patient:
    kb = kb or default_kb()
    labs = extract_labs(text)
    section = med_section(text)
    meds_text = section if section and kb.drug_set(section) else text
    prn = set()
    for drug, start, end in kb.find_drugs(meds_text):
        tail = re.split(r"[,;\n]|\band\b", meds_text[end:end + 45])[0]
        if re.search(r"\b(prn|as needed|as-needed|when needed)\b", tail, re.I):
            prn.add(drug)
    mentions = stopped_mentions(meds_text, kb)
    current = {d for d, s in mentions if not s}
    p = Patient(
        stopped=sorted({d for d, s in stopped_mentions(text, kb) if s}),
        age=extract_age(text),
        sex=extract_sex(text),
        weight_kg=extract_weight(text),
        meds=sorted(d for d in kb.drug_set(meds_text) if d in current or d not in {x for x, _ in mentions}),
        prn=sorted(prn),
        conditions=extract_conditions(text, kb),
        daily_mg=extract_doses(meds_text, kb),
        dose_strength=extract_strengths(meds_text, kb),
        med_section_found=bool(section and kb.drug_set(section)),
        **labs,
    )
    return p
