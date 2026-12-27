"""Read the taper schedules in a draft and flag the ones a pharmacist should not accept as written.

Three checks: a schedule for a drug whose dose is not in the note, a stop from a high last step,
and benzodiazepine cuts faster than 25% every 2 weeks (Joint Clinical Practice Guideline on
Benzodiazepine Tapering, 2025, for people who take them regularly).
Wording the reader can't parse gives no warning, so silence is not approval.
"""
from __future__ import annotations

import re

from .extract import FREQ_PER_DAY
from .kb import KB, default_kb

_DOSE = re.compile(r"(?<![\d.–-])(\d+(?:\.\d+)?)\s*(mg|mcg)\b", re.I)
_STOP = re.compile(r"\b(?:stop(?:ped)?|discontinued?|off)\b", re.I)
_COND = re.compile(r"\b(?:if|unless|until|do not|don't|not|once(?! (?:daily|a day|per day|nightly|weekly|every))|after|consider|alternative|instead|rather)\b", re.I)
_SPAN = re.compile(r"\b(day|week)s?\s*(\d+)\s*(?:[-–—]|to)\s*(\d+)", re.I)
_FOR = re.compile(r"(?:\bfor|x|×)\s*(\d+)\s*(day|week)s?", re.I)
_LABEL = re.compile(r"\b(?:(?:day|week)s?\s*\d|reduce(?:d)?\b|decrease\b|lower\b|taper\b|then\b|step down\b)", re.I)


def _daily(clause: str) -> float | None:
    """mg per day in one step of a schedule; the dose after 'to' wins in 'from 10 mg to 5 mg'."""
    total = re.search(r"\((\d+(?:\.\d+)?)\s*mg/day", clause)
    if total:
        return float(total.group(1))
    hits = list(_DOSE.finditer(clause))
    to = re.search(r"\bto\s+(?=\d)", clause)
    if to:
        hits = [h for h in hits if h.start() >= to.end()] or hits
    if not hits:
        return None
    amt = float(hits[0].group(1)) / (1000 if hits[0].group(2).lower() == "mcg" else 1)
    tail = clause[hits[0].end():]
    if re.search(r"every other (?:day|night)|alternate (?:day|night)s?|\bqod\b", tail, re.I):
        return amt / 2
    m = re.search(r"\bq\s?(\d+)\s?h|every (\d+) hours", tail, re.I)
    if m:
        return amt * 24 / int(m.group(1) or m.group(2))
    return amt * next((n for pat, n in FREQ_PER_DAY if re.search(pat, tail, re.I)), 1)


def read(answer: str, drugs: list[str], kb: KB | None = None) -> dict[str, dict]:
    """{drug: {"steps": [(mg per day, days or None)], "stops": bool}} for each schedule the draft gives."""
    kb = kb or default_kb()
    out, cur = {}, None
    for line in answer.splitlines():
        plain = re.sub(r"[*_`]", "", line).strip()
        if not plain or plain.startswith("|"):
            cur = None if plain.startswith("|") else cur
            continue
        # a heading (bold start, number or "Step 1:") names the drug that the lines below are about
        title = re.match(r"\s*(?:[*\-]\s+)?(?:\d+\.\s*)?\*\*(.+?)\*\*", line)
        if title and not re.match(r"(?:day|week)s?\b", title.group(1), re.I):
            named = [d for d in dict.fromkeys(x[0] for x in kb.find_drugs(title.group(1))) if d in drugs]
            if named:
                cur = named[0] if len(named) == 1 else None
            elif not re.match(r"\s", line) and not re.search(r"schedule|taper|action|plan|recommend|current|note", title.group(1), re.I):
                cur = None
        here = cur  # a line that names its drug once keeps it for the clauses after it
        for clause in re.split(r"(?<=[a-z\d)])\.\s+|;|→|,?\s*\bthen\b|,\s*(?=\d+(?:\.\d+)?\s*mg)", plain):
            named = [d for d in dict.fromkeys(x[0] for x in kb.find_drugs(clause)) if d in drugs]
            here = here or (named[0] if len(named) == 1 else None)
            drug = here
            if drug is None or (named and named != [drug]):
                continue
            s = out.setdefault(drug, {"steps": [], "stops": False})
            mg = _daily(clause)
            if _COND.search(clause):
                continue
            if mg is None:
                s["stops"] = s["stops"] or bool(s["steps"] and _STOP.search(clause))
                continue
            if s["stops"] or re.search(r"\bby\s+\d|\bcurrent\b|\bmax\b|\bcontinue\b|\bmaintain\b", clause, re.I):
                continue
            if not (_LABEL.search(clause) or s["steps"] or re.search(r"schedule", plain, re.I)):
                continue
            span, dur = _SPAN.search(clause), _FOR.search(clause)
            days = None
            if span:
                days = (int(span.group(3)) - int(span.group(2)) + 1) * (7 if span.group(1).lower() == "week" else 1)
            elif dur:
                days = int(dur.group(1)) * (7 if dur.group(2).lower() == "week" else 1)
            s["steps"].append((round(mg, 4), days))
    return {d: s for d, s in out.items() if s["steps"]}


def _n(x: float) -> str:
    return f"{x:g}"


def warnings(answer: str, doses: dict[str, float], drugs: list[str], kb: KB | None = None) -> dict[str, list[str]]:
    """Per drug that needs a taper. `doses` holds the mg per day that the note states."""
    kb = kb or default_kb()
    out = {}
    for d, s in read(answer, [x for x in drugs if kb.taper_level(x) == "required"], kb).items():
        w, steps = [], s["steps"]
        start = doses.get(d)
        if start is None:
            w.append("The note gives no dose for this drug, so the draft assumed one. Confirm the real dose before using this schedule.")
        base = max([start or 0] + [mg for mg, _ in steps])
        last = steps[-1][0]
        if s["stops"] and last > 0.5 * base:
            w.append(f"The schedule stops from {_n(last)} mg a day" + (f", more than half of the {_n(base)} mg it starts from" if last < base else ", with no lower step first")
                     + ". Check that this isn't an abrupt stop.")
        if "benzodiazepine" in kb.drugs[d].classes:
            seq = ([(start, None)] if start and start > steps[0][0] else []) + steps
            pairs = [(a[0], b[0], a[1] if i or a is steps[0] else None) for i, (a, b) in enumerate(zip(seq, seq[1:]))]
            fast = any(a and (a - b) / a > 0.25 * max(1, (days or 14) / 14) + 1e-6 for a, b, days in pairs)
            if fast:
                w.append("Some cuts are bigger than 25% in 2 weeks, the 2025 joint guideline's limit for people who take a benzodiazepine regularly. Consider a slower taper.")
        if w:
            out[d] = w
    return out
