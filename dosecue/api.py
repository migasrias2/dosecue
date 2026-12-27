"""JSON view of one review, used by the web app (server and in-browser)."""
from __future__ import annotations

import re

from . import tapers
from .extract import SLOT
from .kb import default_kb
from .pipeline import DELIM, postcheck, prepare

SEV = {"high": 0, "moderate": 1, "low": 2}


def _as_written(text: str, kb) -> dict:
    out = {}
    for drug, start, end in kb.find_drugs(text):
        tail = re.split(r"[,;\n]|\band\b|\. ", text[end:end + 60])[0].strip(" .:-")
        dose = tail if re.search(r"\d|prn", tail, re.I) else ""
        if drug not in out:
            out[drug] = {"name": text[start:end], "dose": dose}
        elif dose and SLOT.search(dose) and SLOT.search(out[drug]["dose"]) and dose not in out[drug]["dose"]:
            out[drug]["dose"] += " + " + dose
    return out


def facts(text: str) -> dict:
    """Everything the rules engine knows about the case, before any model runs."""
    kb = default_kb()
    prompt, info = prepare(text)
    from .pipeline import fix_typos
    written = _as_written(fix_typos(text, kb)[0], kb)
    p, audit = info["patient"], info["audit"]
    meds = []
    for d in info["meds"]:
        fs = [f for f in audit.findings if d in f.drugs and f.category != "cascade"]
        fs.sort(key=lambda f: (f.category != "safety_check", SEV.get(f.severity, 3)))
        flags = [{"severity": f.severity, "text": f.criterion, "evidence": f.evidence,
                  "source": "Safety check" if f.category == "safety_check" else "Beers 2023 / renal"} for f in fs]
        worst = min((SEV.get(f.severity, 3) for f in fs), default=3)
        w = written.get(d, {})
        meds.append({"drug": d, "written": w.get("name", d), "dose": w.get("dose", ""), "flags": flags,
                     "level": ["high", "moderate", "low", "none"][worst], "taper": kb.taper_level(d) == "required",
                     "daily": (p.daily_mg or {}).get(d)})
    meds.sort(key=lambda m: ["high", "moderate", "low", "none"].index(m["level"]))
    r = audit.renal
    missing = [label for label, v in (("age", p.age), ("weight", p.weight_kg)) if v is None]
    if r.egfr is None and r.crcl is None:
        missing.append("kidney function")
    return {
        "prompt": prompt,
        "patient": {"age": p.age, "sex": p.sex, "weight": p.weight_kg, "conditions": p.conditions},
        "kidney": {"egfr": r.egfr, "stage": r.ckd_stage, "crcl": r.crcl, "calculated": bool(r.egfr_source and "comput" in r.egfr_source)},
        "meds": meds,
        "general": [{"severity": f.severity, "text": f.criterion, "evidence": f.evidence}
                    for f in audit.findings if f.category == "safety_check" and not f.drugs],
        "cascades": [{"text": f.criterion.replace("Possible prescribing cascade: ", ""), "drugs": f.drugs}
                     for f in audit.findings if f.category == "cascade"],
        "missing": missing,
        "stopped": [{"drug": d, "listed": d in info["meds"]} for d in p.stopped],
        "read_as": [{"from": w, "to": g} for w, g in info["typos"]
                    if not w.lower().startswith(g.lower())],
    }


_VERBS = (r"(?:discontinue|stop|taper|reduce|decrease|lower|hold|pause|continue|maintain|switch|replace|start|initiate|add|avoid|"
          r"increase|adjust|change|limit|substitute|deprescribe|confirm|verify|re-?evaluate|reassess|do not|consider|monitor|keep|cap)\b")
_ADVICE = re.compile(_VERBS, re.I)
_HEAD = re.compile(r"(?:\d+\.\s+\*\*(.+?)\*\*:?\s*(.*)|\*\*\d+\.\s+(.+?)\*\*:?\s*(.*))$")
_BULLET = re.compile(r"[*\-]\s+\*\*([^*]+?)\*\*:?\s*(.+)$")


def _items(answer: str) -> list[dict]:
    """Plan items of the draft with the points below each: "1. **Drug**", "**1. Drug**" and "* **Drug:** Continue".

    A bullet counts only when its text opens with advice, so a summary such as "**Diazepam:** High risk" is skipped."""
    items, cur, loose = [], None, False
    for line in answer.splitlines():
        m = _HEAD.match(line)
        b = None if m else _BULLET.match(line)
        if m:
            loose = m.group(1) is None  # "**1. Drug**" headings have plain paragraphs and top-level bullets below them
            cur = {"title": (m.group(1) or m.group(3)).strip(" :."), "text": _clean(m.group(2) or m.group(4) or "")}
            items.append(cur)
        elif cur and re.match(r"\s+\S", line):
            cur["text"] += " " + _clean(re.sub(r"^\s+(?:[*\-]\s+)?", "", line))
        elif cur and loose and line.strip() and not re.match(r"\*\*|#", line):
            cur["text"] += " " + _clean(re.sub(r"^[*\-]\s+", "", line))
        elif b and _ADVICE.match(_clean(b.group(2))):
            cur, loose = None, False
            items.append({"title": b.group(1).strip(" :."), "text": _clean(b.group(2)), "bullet": True})
        elif line.strip():
            cur = None
    for it in items:
        it["text"] = it["text"].strip()
    return items


def _clean(s: str) -> str:
    return re.sub(r"\s+", " ", s.replace("*", "")).strip()


def _first_sentence(s: str) -> str:
    return re.split(r"(?<=[a-z)])\.\s", s)[0].rstrip(".") + "."


_ACTION = re.compile(r"(?:^|(?<=[.;)\s]))(?:Recommended action|Recommendation|Action|Plan)s?:\s*", re.I)


_SCHEDULE = re.compile(r"(?:^|(?<=[.;)\s]))(?=(?:Taper schedule|Schedule):)", re.I)


def _action_first(text: str) -> str:
    """Drafts often explain first and advise under "Action:". Put the advice first; every word is kept."""
    if _ADVICE.match(text):  # it already leads with the advice
        return text
    m = _ACTION.search(text) or _SCHEDULE.search(text)
    if not m or not text[:m.start()].strip() or not text[m.end():].strip():
        return _ACTION.sub("", text, count=1) if m and not text[:m.start()].strip() else text
    advice = text[m.end():].strip()
    return f"{advice[0].upper()}{advice[1:].rstrip('.')}. Reason: {text[:m.start()].strip()}"


def _suggestions(answer: str, drugs: list[str], kb) -> tuple[dict, list[dict]]:
    """Per drug: a headline and the full wording (with any taper steps). Plus items about nothing on the list."""
    out, extra, col = {}, [], None
    in_table = False
    for line in answer.splitlines():
        if line.count("|") < 3:
            in_table = False
            continue
        cells = [_clean(c) for c in line.strip().strip("|").split("|")]
        if not in_table:  # header row: only a column that holds advice may be shown as the suggestion
            in_table = True
            col = next((i for i, c in enumerate(cells) if i and re.search(r"action|recommend|plan|change|intervention", c, re.I)), None)
            continue
        if col is None or col >= len(cells) or not cells[col].strip("-: "):
            continue
        for d in kb.drug_set(cells[0]):
            if d in drugs:
                out.setdefault(d, {"short": cells[col], "full": cells[col]})
    for it in _items(answer):
        it["text"] = _action_first(it["text"])
        hit = [d for d in kb.drug_set(it["title"]) if d in drugs]
        for d in hit:
            if d in out:
                short, text = out[d]["short"], it["text"]
                same = text[:12].lower() == short[:12].lower()
                out[d]["full"] = text if same else f"{short.rstrip('.')}. {text}".strip()
            elif it["text"]:
                out[d] = {"short": _first_sentence(it["text"]), "full": it["text"]}
        if not hit and it["text"] and not it.get("bullet"):
            extra.append(it)
    return out, extra


def check(text: str, answer: str) -> dict:
    """Post-check a draft: automatic corrections, things to look at, and per-drug suggestions."""
    from .targeted_check import check_answer
    kb = default_kb()
    f = facts(text)
    fixed, issues = postcheck(f["prompt"], answer)
    corrected = [i for i in issues if not i.startswith("needs review")]
    review = []
    for i in (i.replace("needs review: ", "") for i in issues if i.startswith("needs review")):
        code, _, rest = i.partition(": ")
        names = sorted({d for g in re.findall(r"\[(.*?)\]", rest) for d in g.split("+")})
        review.append("The draft may not deal with every flag on: " + ", ".join(names) if code.startswith("missed") and names
                      else code.replace("_", " ").capitalize() + ". " + rest)
    review += check_answer(f["prompt"], fixed)
    if f["patient"]["weight"] is None and re.search(r"weight\s*(?:is\s*)?(?:>|≥|<|≤|above|over|under|below)\s*\d+\s*kg", fixed, re.I) \
            and not re.search(r"(confirm|verify|check)[^.\n]{0,40}weight|(if|unless)[^.\n]{0,20}weight", fixed, re.I):
        review.append("The draft states the patient's weight, but no weight is in the note. Confirm it before using the dose.")
    sugg, extra = _suggestions(fixed, [m["drug"] for m in f["meds"]], kb)
    warn = tapers.warnings(fixed, {m["drug"]: m["daily"] for m in f["meds"] if m["daily"]}, [m["drug"] for m in f["meds"]], kb)
    return {"answer": fixed, "extra": extra, "tapers": warn, "corrected": corrected, "review": list(dict.fromkeys(review)),
            "suggestions": sugg}
