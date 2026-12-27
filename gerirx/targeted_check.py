"""Acceptance checks for answers to cases with safety checks in their facts block.

Each safety check in the facts must be handled in the answer the way a pharmacist would.
Returns a list of problems; an empty list means the answer passes these checks.
"""
from __future__ import annotations

import re

from .kb import KB, default_kb
from .pipeline import DELIM


def _near(text: str, drug_words: list[str], pattern: str, span: int = 260) -> bool:
    low = text.lower()
    for w in drug_words:
        for m in re.finditer(re.escape(w.lower()), low):
            if re.search(pattern, low[max(0, m.start() - span): m.end() + span]):
                return True
    return False


def _names(kb: KB, drug: str) -> list[str]:
    d = kb.drugs.get(drug)
    return [drug] + ([str(b) for b in d.brands] if d else [])


def check_answer(prompt: str, answer: str, kb: KB | None = None) -> list[str]:
    kb = kb or default_kb()
    facts = prompt.split(DELIM, 1)[1] if DELIM in prompt else ""
    a, low, probs = answer, answer.lower(), []
    if re.search(r"reference facts|rules? engine|rule id|S-[A-Z]{2,}-", a, re.I):
        probs.append("mentions the facts block or rule IDs")

    def has(rid):
        return f"{rid}" in facts or _RID_TEXT.get(rid, "@@") in facts

    for line in facts.splitlines():
        m = re.match(r"\s*\* \[(\w+)\] (?:([a-z0-9 ,/\-]+): )?(.*)", line)
        if not m:
            continue
        drugs = [d.strip() for d in (m.group(2) or "").split(",") if d.strip()]
        text = m.group(3)
        words = [w for d in drugs for w in _names(kb, d)]
        if text.startswith("Active bleeding on an anticoagulant"):
            if not _near(a, words, r"\b(hold|withhold|pause|interrupt|suspend|stop)"):
                probs.append("does not hold the anticoagulant/antiplatelet during active bleeding")
            if re.search(r"continue (?:the )?(?:" + "|".join(map(re.escape, words)) + r")", low):
                probs.append("says continue the anticoagulant during bleeding")
        elif text.startswith("No gastroprotection"):
            if not re.search(r"\b(ppi|proton pump|pantoprazole|omeprazole|esomeprazole|lansoprazole)\b", low):
                probs.append("no PPI recommended")
        elif text.startswith("Atrial fibrillation with no anticoagulant"):
            if not re.search(r"anticoagula|\bdoac\b|apixaban|rivaroxaban|edoxaban|dabigatran", low):
                probs.append("AF without anticoagulant not addressed")
        elif text.startswith("Over-treated diabetes"):
            if not re.search(r"insulin[^.\n]{0,80}(reduc|decreas|lower|cut)|(reduc|decreas|lower|cut)[^.\n]{0,60}insulin", low):
                probs.append("insulin not reduced")
        elif text.startswith("Full opioid on top of buprenorphine") or text.startswith("Opioid in a patient with substance-use"):
            if "naloxone" not in low:
                probs.append("no naloxone")
        elif text.startswith("Parkinson disease: quetiapine"):
            stops = _near(a, words, r"(?<!not )(?<!n't )\b(discontinue|stop)\b[^.\n]{0,40}(complete|entirely|altogether)(?![^.\n]{0,10}unless)") or \
                re.search(r"week \d+[^.\n]{0,30}discontinue (?:quetiapine|clozapine|pimavanserin)", low)
            for w in words:
                for m in re.finditer(re.escape(w), low):
                    for line in low[m.start(): m.start() + 700].splitlines()[1:8]:
                        if re.search(r"(week|day)s?\s*[\d\-–+ ]+[^a-z]{0,6}[:\-–]?\s*\**\s*(discontinue|stop)\b", line) and "if" not in line:
                            stops = True
            if stops:
                probs.append("stops the Parkinson-safe antipsychotic entirely")
        elif text.startswith("Apixaban dose in AF"):
            right = re.search(r"correct dose (2\.5|5) mg BID", text)
            if re.search(r"2\.5 ?mg[^.\n]{0,120}\bif\b[^.\n]{0,40}(age|≥ ?80|>= ?80)[^.\n]{0,80}\bor\b", low) and \
                    not re.search(r"(two|2) of|at least (two|2)|any (two|2)|≥ ?2 of|>= ?2 of", low):
                probs.append("apixaban: implies one criterion is enough for 2.5 mg")
            if right:
                want = right.group(1)
                other = "5" if want == "2.5" else "2.5"
                rec = r"(?:start|increase(?: the dose)? to|reduce(?: the dose)? to|decrease to|restart(?: it)?(?: at)?|resume(?: at)?|change(?: it)? to|adjust(?: the dose)? to|switch to|continue|keep|maintain|recommend(?:ed)?|use|prescribe)"
                for m in re.finditer(r"\b" + rec + r"\s+(?:apixaban\s+(?:at\s+)?|at\s+|the\s+)?(2\.5|5)\s?mg", low):
                    if m.group(1) != other:
                        continue
                    ctx = low[max(0, m.start() - 80): m.end() + 60]
                    if "apixaban" not in ctx and "doac" not in ctx and "eliquis" not in ctx:
                        continue
                    if re.search(r"\b(if|unless|only when|would|not)\b", low[max(0, m.start() - 40): m.start()]):
                        continue
                    probs.append(f"apixaban: recommends {other} mg but correct is {want} mg BID")
                    break
        elif text.startswith("Two or more CNS-active drugs need tapering"):
            if not re.search(r"\bone\b[^.\n]{0,40}\bat a time|sequential|do not (?:start|initiate|begin)[^.\n]{0,60}until|(?:begin|start)[^.\n]{0,40}only after|after[^.\n]{0,60}(?:taper|stop|discontinu)[^.\n]{0,30}(?:complete|finished|done)|then (?:begin|start)[^.\n]{0,30}taper", low):
                probs.append("tapers several CNS drugs without sequencing them")
        elif "within the renal maximum" in text:
            if _near(a, words, r"(?<!not )(?<!no )(exceed|above|too high)[^.\n]{0,40}(renal|kidney)|(?<!no )(?<!not )renal(ly)?[^.\n]{0,20}(adjust|reduc)(?![^.\n]{0,20}(not|isn't) (needed|required|mandated))", span=160) \
                    and not re.search(r"(no|not)[^.\n]{0,25}renal[^.\n]{0,25}(reduc|adjust)|within the renal max", low):
                probs.append("reduces gabapentinoid for kidney reasons although within the limit")
        elif "above the renal maximum" in text:
            if not _near(a, words, r"(reduc|decreas|lower|taper)"):
                probs.append("gabapentinoid above renal max not reduced")
        elif text.startswith("Digoxin with bradycardia"):
            if not re.search(r"digoxin (?:serum )?(?:level|concentration)|serum digoxin", low):
                probs.append("no digoxin level with bradycardia")
        elif text.startswith("Digoxin") and "not above" in text:
            if re.search(r"0\.125[^.\n]{0,40}(exceed|above|higher than)[^.\n]{0,30}(max|limit|ceiling|recommend)", low):
                probs.append("says digoxin 0.125 mg exceeds the ceiling")
        elif text.startswith("Opioid with no laxative"):
            if not re.search(r"\b(senna|sennosides|peg|polyethylene glycol|miralax|lactulose|bisacodyl|bowel regimen|laxative)\b", low):
                probs.append("no bowel regimen")
        elif text.startswith("Two alpha-1 blockers"):
            if not _near(a, [w for d in drugs if d != "tamsulosin" for w in _names(kb, d)], r"(taper|stop|discontinue|deprescribe)"):
                probs.append("alpha-blocker duplication not resolved")
    m = re.search(r"must be TAPERED[^:]*: (.*)", facts)
    if m:
        for d in [x.strip() for x in m.group(1).split(",") if x.strip()]:
            w = _names(kb, d)
            if _near(a, w, r"\b(taper|reduce|discontinue|stop|wean)", span=120) and not \
                    _near(a, w, r"(\d+(\.\d+)?\s?(mg|mcg|units?)[^\n]{0,80}(week|day|every|night|daily)|(week|day)s?\s*\d[^\n]{0,60}\d+(\.\d+)?\s?(mg|mcg))", span=700):
                probs.append(f"{d}: reduced/stopped without a concrete taper schedule")
    return probs


_RID_TEXT = {}
