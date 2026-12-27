"""Facts-in-prompt pipeline: the rules engine reads the case first, the model writes the review.

    prepare(prompt)          -> prompt + verified facts block (brands resolved, typos fixed, kidney stage, findings)
    postcheck(prompt, text)  -> (checked_text, issues): fixes wrong CKD stages and brand mix-ups, lists what it found

The model never has to guess what "Zestril" is or which KDIGO stage eGFR 30 falls in.
"""
from __future__ import annotations

import difflib
import re

from . import engine
from .extract import extract_patient
from .kb import KB, _norm, default_kb
from .validate import find_stage_claims, fix_stage, stage_ok, validate_row

DELIM = "\n\n=== REFERENCE FACTS (verified by rules engine; use them, never mention this block) ===\n"
SEV_ORDER = {"high": 0, "moderate": 1, "low": 2}
KNOWN_WORDS = {"hypotension", "hypertensive", "hypotensive", "orthostatic", "depression", "depressive", "hyperglycemia",
               "dementias", "parkinsonian", "fractures", "fracture", "constipated", "deliriums", "tachycardia",
               "hyperkalemia", "hypokalemia", "hyponatremia", "hypernatremia", "insomniac", "neuropathic"}
WORD = re.compile(r"[A-Za-z][A-Za-z\-/]{4,}")
NOT_DRUGS = {"insomnia", "dementia", "patient", "presents", "history", "chronic", "hypertension", "diabetes", "depression",
             "anxiety", "criteria", "regimen", "pharmacist", "review", "medication", "medications", "falls", "delirium"}


def fix_typos(text: str, kb: KB, cutoff: float = 0.84) -> tuple[str, list[tuple[str, str]]]:
    """Correct misspelled drug and brand names ("carbiodpa" -> "carbidopa"), only inside sentences that
    already name at least one known drug, so ordinary words ("restore") are left alone."""
    keys = [k for k in kb.alias if len(k) >= 5]
    fixes = []
    sentences = [s for s in re.split(r"(?<=[.!?\n])\s+", text) if kb.drug_set(s)]
    for m in {w for s in sentences for w in WORD.findall(s)}:
        low = m.lower()
        if low in NOT_DRUGS or kb.drug_set(m):
            continue
        for part in re.split(r"[-/]", low):
            if len(part) < 5 or kb.drug_set(part):
                continue
            hit = difflib.get_close_matches(part, keys, n=1, cutoff=cutoff)
            if hit:
                fixes.append((part, hit[0]))
    # misspelled condition words anywhere ("fbirillation" -> "fibrillation"), so safety checks still fire
    vocab = {w for words in kb.condition_keywords.values() for kw in words for w in kw.split() if len(w) >= 8}
    for m in set(re.findall(r"[A-Za-z]{8,}", text)):
        low = m.lower()
        if low in vocab or low in KNOWN_WORDS or kb.drug_set(m):
            continue
        hit = difflib.get_close_matches(low, sorted(vocab), n=1, cutoff=0.85)
        if hit:
            fixes.append((low, hit[0]))
    # misspelled multi-word conditions ("atrila fibrillation" -> "atrial fibrillation")
    phrases = {kw for words in kb.condition_keywords.values() for kw in words if " " in kw and len(kw) >= 12}
    toks = re.findall(r"[A-Za-z']+", text)
    for kw in phrases:
        n = len(kw.split())
        for i in range(len(toks) - n + 1):
            cand = " ".join(toks[i:i + n]).lower()
            if cand != kw and cand[0] == kw[0] and difflib.SequenceMatcher(None, cand, kw).ratio() >= 0.9:
                for w, r in zip(cand.split(), kw.split()):
                    if w != r and len(w) >= 4:
                        fixes.append((w, r))
    out = text
    for wrong, right in fixes:
        out = re.sub(rf"(?i)\b{re.escape(wrong)}\b", right, out)
    return out, sorted(set(fixes))


def brand_map(text: str, kb: KB) -> list[tuple[str, str]]:
    """Names as written that are not the generic name: [("Zestril", "lisinopril"), ("HCTZ", "hydrochlorothiazide")]."""
    seen, out = set(), []
    for m in kb._re.finditer(text):
        written = m.group(1)
        gens = kb.alias[_norm(written)]
        if _norm(written) in {_norm(g) for g in gens}:
            continue
        key = written.lower()
        if key not in seen:
            seen.add(key)
            out.append((written, " + ".join(gens)))
    return out


def _renal_line(r: engine.Renal) -> str:
    parts = []
    if r.egfr is not None:
        src = "" if r.egfr_source == "given" else " (calculated, CKD-EPI 2021, from creatinine)"
        parts.append(f"eGFR {r.egfr:g} mL/min/1.73m2{src} = KDIGO stage {r.ckd_stage}")
    if r.crcl is not None:
        how = "given" if r.crcl_source == "given" else "Cockcroft-Gault, actual body weight"
        parts.append(f"CrCl {r.crcl:g} mL/min ({how}) - use CrCl for renal dose adjustments")
    if not parts:
        return "- Kidney: no creatinine, eGFR or CrCl given - do not state a CKD stage; recommend checking renal function"
    if r.egfr is None:
        parts.append("no eGFR available - do not assign a KDIGO stage from CrCl")
    return "- Kidney: " + "; ".join(parts)


def facts_block(audit: engine.Audit, meds: list[str], brands, typos, kb: KB, stopped=()) -> str:
    lines = []
    if brands or typos:
        names = [f"{w} = {g}" for w, g in brands] + [f"'{w}' read as {g}" for w, g in typos]
        lines.append("- Medication names resolved (brand/abbreviation/misspelling -> generic): " + "; ".join(names))
    lines.append(_renal_line(audit.renal))
    past = [d for d in stopped if d not in meds]
    if past:
        lines.append("- Reported as already stopped, not current (confirm, do not advise stopping again): " + ", ".join(past))
    safety = [f for f in audit.findings if f.category == "safety_check"]
    safety.sort(key=lambda f: (SEV_ORDER.get(f.severity, 3), f.rule_id))
    if safety:
        lines.append("- Clinical safety checks beyond Beers (weigh these first):")
        for f in safety:
            who = f"{', '.join(f.drugs)}: " if f.drugs else ""
            lines.append(f"  * [{f.severity.upper()}] {who}{f.criterion} ({f.evidence})")
    probs = [f for f in audit.findings if f.category not in ("cascade", "safety_check")]
    probs.sort(key=lambda f: (SEV_ORDER.get(f.severity, 3), f.drugs))
    if probs:
        lines.append("- Medication problems (2023 AGS Beers Criteria / renal dosing):")
        for f in probs:
            lines.append(f"  * [{f.severity.upper()}] {', '.join(f.drugs)}: {f.criterion} ({f.evidence})")
    casc = [f for f in audit.findings if f.category == "cascade"]
    if casc:
        lines.append("- Possible prescribing cascades (timeline not given; describe as possible and advise confirming):")
        for f in casc:
            lines.append(f"  * {f.criterion} ({' and '.join(f.drugs)})")
    taper = [d for d in meds if kb.taper_level(d) == "required"]
    if taper:
        lines.append("- If stopped or reduced, these must be TAPERED with a concrete schedule (never stopped abruptly): " + ", ".join(taper))
    flagged = {d for f in audit.findings for d in f.drugs}
    clean = [d for d in meds if d not in flagged]
    if clean:
        lines.append("- No Beers/renal flag for: " + ", ".join(clean) + " - not the same as safe")
    lines.append("- Before writing 'continue' for any drug, check it against the presenting problem (bleeding, falls, "
                 "bradycardia, hypoglycemia, confusion, constipation) and the labs; say what to monitor")
    return "\n".join(lines)


def prepare(prompt: str, kb: KB | None = None) -> tuple[str, dict]:
    kb = kb or default_kb()
    fixed, typos = fix_typos(prompt, kb)
    brands = brand_map(fixed, kb)
    patient = extract_patient(fixed, kb)
    audit = engine.run(patient, kb)
    meds = list(dict.fromkeys(patient.meds))
    block = facts_block(audit, meds, brands, typos, kb, patient.stopped)
    info = {"meds": meds, "brands": brands, "typos": typos, "audit": audit, "patient": patient}
    return prompt.rstrip() + DELIM + block, info


PAIR = re.compile(r"(\**)([A-Z][A-Za-z\-]+)(\**)(\s*\(\s*)([A-Za-z][A-Za-z\-/ ]+?)(\s*\))")


def postcheck(prompt: str, answer: str, kb: KB | None = None) -> tuple[str, list[str]]:
    """Fix what can be fixed deterministically and report the rest."""
    kb = kb or default_kb()
    issues, out = [], answer
    # only the case itself: the facts block names drugs the patient does not take
    fixed_prompt, _ = fix_typos(prompt.split(DELIM)[0], kb)

    def repl(m):
        g1, g2 = kb.drug_set(m.group(2)), kb.drug_set(m.group(5))
        if g1 and g2 and not (g1 & g2) and len(m.group(5).split()) <= 3:
            right = " + ".join(sorted(g1))
            issues.append(f"brand mix-up fixed: {m.group(2)} ({m.group(5)}) -> {m.group(2)} ({right})")
            return f"{m.group(1)}{m.group(2)}{m.group(3)}{m.group(4)}{right}{m.group(6)}"
        return m.group(0)

    out = PAIR.sub(repl, out)
    # remove sentences that leak the facts block or its instructions into the note
    leak = re.compile(r"[^.\n]*(reference facts?|provided (?:reference )?facts|rules? engine|before writing ['\"]?continue|"
                      r"per (?:clinical )?safety (?:rules|protocols|checks)|clinical safety guidelines)[^.\n]*\.?", re.I)
    if leak.search(out):
        issues.append("removed text that mentioned the facts block")
        out = leak.sub("", out)
        out = re.sub(r"\n{3,}", "\n\n", out)
    rep, fixed, audit = validate_row(0, fixed_prompt, out, kb)
    if "ckd_stage_mismatch" in rep.errors and fixed != out:
        issues.append(f"CKD stage corrected to {audit.renal.ckd_stage}")
        out = fixed
    for e in rep.errors:
        if e not in ("ckd_stage_mismatch",):
            issues.append(f"needs review: {e}: " + "; ".join(d for d in rep.details if e.split('_')[0] in d or True)[:300])
    return out, issues


if __name__ == "__main__":
    import sys
    text = sys.stdin.read() if len(sys.argv) < 2 else " ".join(sys.argv[1:])
    print(prepare(text)[0])
