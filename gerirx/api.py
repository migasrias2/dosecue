"""JSON view of one review, used by the web app (server and in-browser)."""
from __future__ import annotations

import re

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
                     "level": ["high", "moderate", "low", "none"][worst], "taper": kb.taper_level(d) == "required"})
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


def _items(answer: str) -> list[dict]:
    """Numbered plan items of the draft, each with its indented sub-points."""
    items, cur = [], None
    for line in answer.splitlines():
        m = re.match(r"\d+\.\s+\*\*(.+?)\*\*:?\s*(.*)", line)
        if m:
            cur = {"title": m.group(1).strip(" :"), "text": _clean(m.group(2))}
            items.append(cur)
        elif cur and re.match(r"\s+[*\-]\s+", line):
            cur["text"] += " " + _clean(re.sub(r"^\s+[*\-]\s+", "", line))
        elif line.strip():
            cur = None
    return items


def _clean(s: str) -> str:
    return re.sub(r"\s+", " ", s.replace("*", "")).strip()


def _first_sentence(s: str) -> str:
    return re.split(r"(?<=[a-z)])\.\s", s)[0].rstrip(".") + "."


def _suggestions(answer: str, drugs: list[str], kb) -> tuple[dict, list[dict]]:
    """Per drug: a headline and the full wording (with any taper steps). Plus items about nothing on the list."""
    out, extra = {}, []
    for line in answer.splitlines():
        if line.count("|") >= 4:
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            for d in kb.drug_set(cells[0].replace("*", "")):
                if d in drugs and len(cells) >= 3:
                    out.setdefault(d, {"short": _clean(cells[-1]), "full": _clean(cells[-1])})
    for it in _items(answer):
        hit = [d for d in kb.drug_set(it["title"]) if d in drugs]
        for d in hit:
            if d in out:
                short, text = out[d]["short"], it["text"]
                same = text[:12].lower() == short[:12].lower()
                out[d]["full"] = text if same else f"{short.rstrip('.')}. {text}".strip()
            elif it["text"]:
                out[d] = {"short": _first_sentence(it["text"]), "full": it["text"]}
        if not hit and it["text"]:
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
    return {"answer": fixed, "extra": extra, "corrected": corrected, "review": list(dict.fromkeys(review)),
            "suggestions": sugg}
