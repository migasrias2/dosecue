"""Step 1 — validate (and where safe, repair) instruction/response rows.

Checks per row, using the rules engine as ground truth:
  ckd_stage_mismatch   completion labels the patient's CKD stage wrongly      -> auto-fixed
  hallucinated_action  completion tells you to stop/taper/reduce a drug the
                       patient is not taking                                    -> drop
  abrupt_stop          a drug that needs tapering is stopped and never tapered -> drop
  missed_high          a high-severity engine finding is never mentioned       -> review (drop if >=3)
  egfr_misquoted / crcl_off  numbers restated differently from the prompt      -> warning only

Usage:
  python -m dosecue.validate data.jsonl --out out/ \
      --prompt-col enhanced_prompt --completion-col enhanced_completion
"""
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from dataclasses import asdict, dataclass, field
from pathlib import Path

from . import engine
from .extract import extract_patient
from .dataio import load_rows, save_csv, save_jsonl
from .kb import KB, default_kb

STOP_VERB = r"(?:discontinue|discontinuing|discontinuation of|stop|stopping|d/c|deprescribe|deprescribing|cease|eliminate|remove)"
ACTION_VERB = (
    r"(?:discontinue|discontinuing|discontinuation of|stop|stopping|d/c|deprescribe|deprescribing|taper|tapering|wean|weaning|"
    r"reduce|reducing|decrease|decreasing|lower|hold|holding|cut back)"
)
TAPER_WORD = re.compile(
    r"\b(taper|tapering|tapered|wean|weaning|gradual|gradually|step[- ]?down|dose reduction|reduce|reducing|decrease|"
    r"decreasing|half|halve|lowest effective|lower dose|titrate|\d+\s?%|every \d+\s*(?:-\s*\d+\s*)?(?:days?|weeks?)|"
    r"over \d+\s*(?:-\s*\d+\s*)?(?:days?|weeks?|months?))\b",
    re.I,
)
NOT_STOP = re.compile(
    r"\b(?:do not|don't|never|avoid|without|rather than|instead of|not be|should not|must not|abrupt(?:ly)?|"
    r"withdrawal|rebound|avoid(?:ing)? (?:starting|adding|initiating)|do not (?:start|add|initiate))\b", re.I)
NEG_BEFORE = re.compile(r"\b(?:do not|don't|never|avoid|avoiding|without|rather than|instead of|not|abrupt(?:ly)?|no)\b[\w\s-]{0,12}$", re.I)
REPLACEMENT_BRIDGE = re.compile(r"\b(with|to|by|in favou?r of|instead|for|→)\b|->|→", re.I)
GENERAL_STATEMENT = re.compile(
    r"(or (?:higher|worse|above|greater|lower|below|more)|and (?:above|higher|below)|\bif\b|\bwhen\b|\bunless\b|threshold|"
    r"avoid(?:ed)? in|contraindicated in|patients with|>=|≥|<=|≤|<|>|\d\s*\+|\bdefined as\b|\branges?\b|\bfor (?:those|patients)\b)",
    re.I,
)
REPORTED_STAGE = re.compile(r"\b(although|despite|history (?:lists|states|says|of)|listed|documented|previously|labell?ed|charted|"
                            r"reported as|discrepan|inconsisten|reclassif|actually|rather than|not stage)", re.I)
STAGE_PATTERNS = [
    re.compile(r"\bCKD[\s,:-]*(?:stage\s*|G\s*)?([1-5])\s*([ab])?\b", re.I),
    re.compile(r"\bstage\s*G?([1-5])\s*([ab])?\b(?=[^.\n|]{0,40}(?:ckd|chronic kidney|kidney disease|renal))", re.I),
    re.compile(r"(?:chronic kidney disease|kidney disease|renal (?:function|impairment|insufficiency))[^.\n|]{0,25}?\bstage\s*G?([1-5])\s*([ab])?\b", re.I),
    re.compile(r"(?:ckd|kdigo|kidney|gfr category)[^.\n|]{0,25}?\bG([1-5])([ab])?\b", re.I),
]


@dataclass
class RowReport:
    idx: int
    status: str = "pass"  # pass | fixed | review | drop | unparsed
    format: str = "prose"
    errors: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
    details: list[str] = field(default_factory=list)
    n_meds: int = 0
    n_findings: int = 0
    n_high: int = 0
    finding_recall: float | None = None
    high_recall: float | None = None
    ckd_stage: str | None = None
    egfr: float | None = None
    crcl: float | None = None

    def flat(self):
        d = asdict(self)
        for k in ("errors", "warnings", "details"):
            d[k] = "; ".join(d[k])
        return d


# --------------------------------------------------------------------- helpers
def segments(text: str) -> list[str]:
    out = []
    for line in text.splitlines():
        s = line.strip()
        if not s or re.fullmatch(r"\|?[\s:\-|]+\|?", s):
            continue
        if s.startswith("|"):
            out.append(s)
        else:
            out.extend(p for p in re.split(r"(?<=[.!?])\s+(?=[A-Z0-9*_(])", s) if p)
    return out


def detect_format(text: str) -> str:
    if re.search(r"^\s*\|.*\|\s*$\n^\s*\|[\s:\-|]+\|\s*$", text, re.M):
        return "table"
    if text.lstrip().startswith("{") or "```json" in text:
        return "json"
    return "prose"


def find_stage_claims(text: str) -> list[tuple[int, int, str, str]]:
    """Return (start, end, claimed_stage, matched_text) for patient-specific CKD stage labels."""
    claims, taken = [], []
    for pat in STAGE_PATTERNS:
        for m in pat.finditer(text):
            s, e = m.start(1), (m.end(2) if m.group(2) else m.end(1))
            if any(a <= s < b for a, b in taken):
                continue
            sent_start = max(text.rfind(ch, 0, m.start()) for ch in ".\n|") + 1
            ends = [i for i in (text.find(ch, m.end()) for ch in ".\n|") if i != -1]
            sent_end = min(ends) if ends else len(text)
            ctx = text[max(sent_start, m.start() - 30): min(sent_end, m.end() + 30)]
            if GENERAL_STATEMENT.search(ctx):
                continue
            sentence = text[sent_start:sent_end]
            if REPORTED_STAGE.search(sentence):
                continue  # e.g. "Although the history lists CKD stage 3, eGFR 26 indicates..."
            taken.append((s, e))
            claimed = "G" + m.group(1) + (m.group(2) or "").lower()
            claims.append((s, e, claimed, m.group(0)))
    return sorted(claims)


def stage_ok(claimed: str, tolerance: list[str]) -> str:
    """'ok' | 'unspecified' | 'wrong'."""
    if claimed in tolerance:
        return "ok"
    if claimed == "G3" and any(t.startswith("G3") for t in tolerance):
        return "unspecified"
    return "wrong"


def fix_stage(text: str, claims, target: str) -> str:
    """Rewrite wrong stage tokens to the engine's stage, right to left."""
    num = target[1:]  # "3b"
    for s, e, claimed, _ in sorted(claims, reverse=True):
        token = text[s:e]
        if token.strip().lower() == num:
            continue
        new = num.upper() if re.search(r"[AB]", token) else num
        text = text[:s] + new + text[e:]
    return text


FIRST_GAP = re.compile(
    r"^(?:\s+|the|a|an|all|both|either|current|existing|scheduled|prn|nightly|home|dose|doses|of|use|any|"
    r"long-term|chronic|oral|patient's|her|his|their|\(|\)|:|-)*$", re.I)
NEXT_GAP = re.compile(r"^(?:[^.;:|()]|\d\.\d){0,25}?(?:,|\band\b|\bor\b|/|&)\s*(?:and\s+|or\s+)?(?:the\s+)?$", re.I)


def _has_verb(text: str, verbs: str) -> bool:
    """A non-negated occurrence of one of the verbs."""
    for v in re.finditer(rf"\b{verbs}\b", text, re.I):
        if NEG_BEFORE.search(text[max(0, v.start() - 25): v.start()]) or re.match(r"\s*abrupt", text[v.end():], re.I):
            continue
        return True
    return False


def action_objects(seg: str, kb: KB, verbs: str = ACTION_VERB) -> set[str]:
    """Drugs that are the direct object of a stop/taper/reduce verb in a segment."""
    drugs = kb.find_drugs(seg)
    objs = set()
    for v in re.finditer(rf"\b{verbs}\b", seg, re.I):
        if NEG_BEFORE.search(seg[max(0, v.start() - 25): v.start()]) or re.match(r"\s*abrupt", seg[v.end():], re.I):
            continue
        prev_end = v.end()
        first = True
        for drug, start, end in drugs:
            if start < prev_end:
                continue
            gap = seg[prev_end:start]
            if (first and FIRST_GAP.match(gap)) or (not first and NEXT_GAP.match(gap)):
                objs.add(drug)
                prev_end, first = end, False
                continue
            break
    return objs


INTRO = re.compile(r"\b(?:start|starting|initiate|initiating|begin|add|adding|substitute|switch(?:ing)? to|convert(?:ing)? to|"
                   r"change to|replace(?:d)? with|trial|consider|regimen|alternative|transition to)\b|->|→", re.I)


def introduced_drugs(text: str, meds: set[str], kb: KB) -> set[str]:
    """New drugs the completion itself proposes: after start/switch-to language, or written
    with a dose in a sentence where they are not the object of a stop/taper verb."""
    out = set()
    for seg in segments(text):
        objs = action_objects(seg, kb)
        for drug, start, end in kb.find_drugs(seg):
            if drug in meds:
                continue
            before = re.split(r"[.\n|]", seg[max(0, start - 60): start])[-1]
            dosed = re.match(r"[\s*]*\(?\d+(?:\.\d+)?\s*(?:mg|mcg|g|units?|meq|ml)\b", seg[end: end + 25], re.I)
            if INTRO.search(before) or (dosed and drug not in objs):
                out.add(drug)
    return out


def hallucinated_actions(text: str, meds: set[str], kb: KB) -> list[str]:
    bad = set()
    meds = set(meds) | introduced_drugs(text, meds, kb)
    for seg in segments(text):
        if not kb.find_drugs(seg):
            continue
        if seg.startswith("|"):
            cells = [c.strip() for c in seg.strip("|").split("|")]
            first = kb.drug_set(cells[0]) if cells else set()
            rest = " ".join(cells[1:])
            if first and _has_verb(rest, ACTION_VERB):
                bad |= {d for d in first if d not in meds}
            bad |= {d for d in action_objects(" ".join(cells[1:]), kb) if d not in meds}
            continue
        bad |= {d for d in action_objects(seg, kb) if d not in meds}
    return sorted(bad)


def drug_windows(text: str, drug: str, meds: set[str], kb: KB, max_lines: int = 8) -> list[str]:
    """A line naming the drug plus the lines under it (sub-bullets, schedule rows),
    up to the next line that names another current drug or starts a new heading."""
    lines = [l for l in text.splitlines() if l.strip()]
    out = []
    for i, line in enumerate(lines):
        if drug not in kb.drug_set(line):
            continue
        block = [seg for seg in segments(line) if drug in kb.drug_set(seg)]
        for nxt in lines[i + 1: i + 1 + max_lines]:
            others = (kb.drug_set(nxt) & meds) - {drug}
            if others or re.match(r"\s*#", nxt):
                break
            block.append(nxt)
        out.append("\n".join(block))
    return out


def abrupt_stops(text: str, meds: set[str], kb: KB, prn: set[str] | None = None) -> list[str]:
    segs = segments(text)
    out = []
    for drug in meds:
        if kb.taper_level(drug) != "required" or drug in (prn or set()):
            continue
        drug_segs = [s for s in segs if drug in kb.drug_set(s)]
        if not drug_segs:
            continue
        stopped = False
        for s in drug_segs:
            if s.startswith("|"):
                cells = [c.strip() for c in s.strip("|").split("|")]
                if drug in kb.drug_set(cells[0]) and _has_verb(" ".join(cells[1:]), STOP_VERB):
                    stopped = True
            if drug in action_objects(s, kb, STOP_VERB):
                stopped = True
        tapered = any(TAPER_WORD.search(s) for s in drug_segs) or any(
            TAPER_WORD.search(w) for w in drug_windows(text, drug, meds, kb))
        if stopped and not tapered:
            out.append(drug)
    return sorted(out)


def numbers_after(label: str, text: str) -> list[float]:
    """Values stated for the patient (skips thresholds such as 'CrCl <30')."""
    pat = rf"\b(?:{label})\b\s*(?:\((?:CKD-EPI|Cockcroft-Gault|calculated|estimated)\)\s*)?(?:of|is|was|:|=|~|≈|approximately|approx\.?|about|\s)*\**\s*(\d{{1,3}}(?:\.\d+)?)\s*\**\s*(?:mL|ml)"
    return [float(x) for x in re.findall(pat, text, re.I)]


# --------------------------------------------------------------------- per row
def validate_row(idx: int, prompt: str, completion: str, kb: KB | None = None,
                 drop_missed_high_at: int = 3) -> tuple[RowReport, str, engine.Audit]:
    kb = kb or default_kb()
    rep = RowReport(idx=idx, format=detect_format(completion))
    patient = extract_patient(prompt, kb)
    audit = engine.run(patient, kb)
    meds = set(patient.meds)
    rep.n_meds, rep.n_findings, rep.n_high = len(meds), len(audit.findings), len(audit.high())
    rep.ckd_stage, rep.egfr, rep.crcl = audit.renal.ckd_stage, audit.renal.egfr, audit.renal.crcl

    if not meds:
        if len(kb.drug_set(completion)) >= 3:
            rep.status = "unchecked"
            rep.details.append("prompt asks the model to invent the case; nothing to check against")
        else:
            rep.status = "unparsed"
            rep.details.append("no medications recognised in prompt — check extractor patterns")
        return rep, completion, audit

    # 0. does the answer belong to this question at all?
    overlap = len(meds & kb.drug_set(completion)) / len(meds)
    foreign_doc = re.search(r"discharge summary|named entit|the (?:provided )?(?:text|passage|article)\b", completion[:400], re.I) \
        and not re.search(r"discharge summary|named entit|\btext\b|passage|article", prompt, re.I)
    if (len(meds) >= 2 and overlap < 0.3) or foreign_doc:
        rep.errors.append("pair_mismatch")
        rep.details.append(f"completion mentions {overlap:.0%} of the prompt's drugs"
                           + ("; answers a document the prompt never gave" if foreign_doc else "") + " — answer belongs to a different question")
        rep.status = "drop"
        return rep, completion, audit

    fixed = completion
    # 1. CKD stage labels
    if audit.renal.ckd_stage:
        claims = find_stage_claims(completion)
        wrong = []
        for c in claims:
            verdict = stage_ok(c[2], audit.renal.stage_tolerance)
            if verdict == "wrong":
                wrong.append(c)
            elif verdict == "unspecified":
                rep.warnings.append("ckd_substage_unspecified")
        if wrong and audit.renal.egfr_source != "given":
            rep.warnings.append("ckd_stage_vs_computed_egfr")
            rep.details.append(f"stage claimed {sorted({c[2] for c in wrong})}; eGFR not given, computed {audit.renal.egfr:g} -> {audit.renal.ckd_stage}")
            wrong = []
        if wrong:
            rep.errors.append("ckd_stage_mismatch")
            rep.details.append(
                f"stage claimed {sorted({c[2] for c in wrong})} vs engine {audit.renal.ckd_stage} (eGFR {audit.renal.egfr:g}, {audit.renal.egfr_source})")
            prompt_wrong = [c for c in find_stage_claims(prompt) if stage_ok(c[2], audit.renal.stage_tolerance) == "wrong"]
            if prompt_wrong:
                rep.details.append(f"prompt itself states {sorted({c[2] for c in prompt_wrong})}; not auto-fixed")
            elif audit.renal.egfr_source == "given":
                fixed = fix_stage(fixed, wrong, audit.renal.ckd_stage)

    # 2. restated numbers
    if audit.renal.egfr_source == "given":
        for v in numbers_after("eGFR", completion):
            if abs(v - audit.renal.egfr) > 1 and v > 5:
                rep.warnings.append("egfr_misquoted")
                rep.details.append(f"eGFR restated as {v:g}, prompt says {audit.renal.egfr:g}")
                break
    if audit.renal.crcl is not None and audit.renal.crcl_source == "cockcroft_gault":
        for v in numbers_after("CrCl|creatinine clearance", completion):
            if abs(v - audit.renal.crcl) > max(5, 0.15 * audit.renal.crcl):
                rep.warnings.append("crcl_off")
                rep.details.append(f"CrCl stated {v:g}, Cockcroft-Gault (actual weight) {audit.renal.crcl:g}")
                break

    # 3. hallucinated drugs
    hall = hallucinated_actions(completion, meds, kb)
    if hall:
        rep.errors.append("hallucinated_action")
        rep.details.append(f"action on drugs not in med list: {', '.join(hall)}")

    # 4. abrupt stops
    ab = abrupt_stops(completion, meds, kb, set(patient.prn))
    if ab:
        rep.errors.append("abrupt_stop")
        rep.details.append(f"stopped without taper: {', '.join(ab)}")

    # 5. coverage of engine findings
    mentioned = kb.drug_set(completion)
    covered = [f for f in audit.findings if set(f.drugs) <= mentioned]
    rep.finding_recall = round(len(covered) / len(audit.findings), 3) if audit.findings else None
    highs = audit.high()
    missed = [f for f in highs if not set(f.drugs) <= mentioned]
    rep.high_recall = round(1 - len(missed) / len(highs), 3) if highs else None
    if missed:
        rep.errors.append("missed_high")
        rep.details.append("missed: " + ", ".join(f"{f.rule_id}[{'+'.join(f.drugs)}]" for f in missed))

    # status
    hard = {"abrupt_stop"} & set(rep.errors)
    if hard or len(missed) >= drop_missed_high_at:
        rep.status = "drop"
    elif missed or "hallucinated_action" in rep.errors:
        rep.status = "review"
    elif "ckd_stage_mismatch" in rep.errors:
        rep.status = "fixed" if fixed != completion else "review"
    return rep, fixed, audit


# --------------------------------------------------------------------- CLI
def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("input")
    ap.add_argument("--out", default="out/validate")
    ap.add_argument("--prompt-col", default="enhanced_prompt")
    ap.add_argument("--completion-col", default="enhanced_completion")
    ap.add_argument("--drop-missed-high-at", type=int, default=3)
    args = ap.parse_args(argv)

    kb = default_kb()
    rows = load_rows(args.input)
    out = Path(args.out)
    reports, cleaned, audits = [], [], []
    for i, row in enumerate(rows):
        rep, fixed, audit = validate_row(i, str(row.get(args.prompt_col, "")), str(row.get(args.completion_col, "")),
                                         kb, args.drop_missed_high_at)
        reports.append(rep)
        audits.append({"idx": i, "status": rep.status, "audit": audit.to_dict()})
        if rep.status in ("pass", "fixed", "review", "unchecked"):
            new = dict(row)
            new[args.completion_col] = fixed
            new["_validation"] = {"status": rep.status, "errors": rep.errors, "warnings": rep.warnings}
            cleaned.append(new)

    save_csv([r.flat() for r in reports], out / "report.csv", list(RowReport.__dataclass_fields__))
    save_jsonl(cleaned, out / "clean.jsonl")
    save_jsonl([r for r, rep in zip(rows, reports) if rep.status == "drop"], out / "dropped.jsonl")
    save_jsonl(audits, out / "engine_audits.jsonl")
    summary = summarize(reports)
    (out / "summary.json").write_text(json.dumps(summary, indent=2))
    (out / "summary.md").write_text(summary_md(summary, args.input))
    print(summary_md(summary, args.input))


def summarize(reports: list[RowReport]) -> dict:
    n = len(reports)
    status = Counter(r.status for r in reports)
    errs = Counter(e for r in reports for e in r.errors)
    warns = Counter(w for r in reports for w in set(r.warnings))
    fmt = Counter(r.format for r in reports)
    rec = [r.finding_recall for r in reports if r.finding_recall is not None]
    hrec = [r.high_recall for r in reports if r.high_recall is not None]
    return {
        "rows": n,
        "status": dict(status),
        "errors": dict(errs),
        "warnings": dict(warns),
        "formats": dict(fmt),
        "mean_finding_recall": round(sum(rec) / len(rec), 3) if rec else None,
        "mean_high_recall": round(sum(hrec) / len(hrec), 3) if hrec else None,
        "stages": dict(Counter(r.ckd_stage for r in reports)),
    }


def summary_md(s: dict, src: str) -> str:
    n = s["rows"] or 1
    pct = lambda k, d: f"{d.get(k, 0)} ({100 * d.get(k, 0) / n:.1f}%)"
    lines = [f"# Validation summary — {Path(src).name}", "", f"Rows: **{s['rows']}**", "", "## Status"]
    lines += [f"- {k}: {pct(k, s['status'])}" for k in ("pass", "fixed", "review", "drop", "unchecked", "unparsed")]
    lines += ["", "## Errors (rows affected)"] + [f"- {k}: {pct(k, s['errors'])}" for k in sorted(s["errors"])]
    lines += ["", "## Warnings"] + [f"- {k}: {pct(k, s['warnings'])}" for k in sorted(s["warnings"])]
    lines += ["", "## Formats"] + [f"- {k}: {pct(k, s['formats'])}" for k in sorted(s["formats"])]
    lines += ["", f"Mean finding recall (drug-mention proxy): {s['mean_finding_recall']}",
              f"Mean high-severity recall: {s['mean_high_recall']}", ""]
    return "\n".join(lines)


if __name__ == "__main__":
    main()
