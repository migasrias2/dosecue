"""Shared helpers: engine audit -> JSON contract, LLM prompts, and the
structured-output checker used by both the reformatter and the generator."""
from __future__ import annotations

import json

from . import engine, schema
from .kb import KB, default_kb
from .validate import TAPER_WORD, abrupt_stops, hallucinated_actions


def audit_to_json(audit: engine.Audit) -> dict:
    rn = audit.renal
    return {
        "renal": {
            "egfr": rn.egfr,
            "ckd_stage": rn.ckd_stage,
            "crcl": rn.crcl,
            "crcl_method": {"cockcroft_gault": "Cockcroft-Gault, actual body weight", "given": "as reported"}.get(rn.crcl_source),
        },
        "findings": [
            {
                "drugs": f.drugs,
                "rule_id": f.rule_id,
                "category": f.category,
                "severity": f.severity,
                "criterion": f.criterion,
                "evidence": f.evidence + (" (possible; confirm timeline)" if f.possible else ""),
                "action": f.action,
            }
            for f in audit.findings
        ],
        "plan": [],
    }


SYSTEM_PROMPT = """You are a board-certified geriatric consultant pharmacist writing a medication regimen review for an older adult.

Output format (exactly this, nothing before or after):
1. One fenced ```json block that follows the JSON contract below.
2. Then three markdown sections, in this order: "## Summary", "## Prioritized plan", "## Monitoring and follow-up". Use short paragraphs and numbered or bulleted lists. Never use markdown tables.

JSON contract:
{"renal": {"egfr": number|null, "ckd_stage": "G1|G2|G3a|G3b|G4|G5"|null, "crcl": number|null, "crcl_method": string|null},
 "findings": [{"drugs": [generic names], "rule_id": string|null, "category": "beers_avoid|beers_disease|beers_caution|beers_ddi|beers_renal|cascade|other", "severity": "high|moderate|low", "criterion": string, "evidence": string, "action": "deprescribe|taper|dose_reduce|substitute|monitor|review|continue"}],
 "plan": [{"priority": int, "drug": generic name, "action": same enum, "how": string, "replacement": string|null, "monitor": string|null}]}

Hard rules:
- Copy the renal values from VERIFIED FACTS exactly. Do not recompute them.
- Include every finding listed in VERIFIED FACTS and keep its rule_id. If you merge several findings about the same drug(s) into one, list all their rule_ids comma-separated. You may add a finding with category "other" only for a drug on the medication list and only with a clear clinical reason.
- Only drugs on the medication list may appear in "findings" or as plan "drug". New drugs may appear only as "replacement".
- Every drug in TAPER_REQUIRED that you stop or reduce gets action "taper" and a concrete schedule in "how" (step size and interval). Never stop these abruptly.
- Cascades marked "possible" must be described as possible, with a recommendation to confirm the timeline.
- Order the plan by clinical priority: high-severity safety problems first.
- Use generic drug names. Be specific and concise; no disclaimers."""


def build_messages(prompt: str, audit: engine.Audit, original: str | None = None) -> list[dict]:
    facts = audit_to_json(audit)
    facts.pop("plan")
    user = (
        f"PATIENT CASE:\n{prompt}\n\n"
        f"MEDICATION LIST (generic): {', '.join(audit.patient['meds'])}\n"
        f"TAPER_REQUIRED: {', '.join(audit.taper_required) or 'none'}\n\n"
        f"VERIFIED FACTS (deterministic rules engine):\n{json.dumps(facts, indent=1)}\n"
    )
    if original:
        user += (
            "\nORIGINAL AUDIT (rewrite it into the required format; keep its clinical plan where it agrees "
            f"with the verified facts, follow the facts where it does not):\n{original}\n"
        )
    else:
        user += "\nWrite the full audit."
    return [{"role": "system", "content": SYSTEM_PROMPT}, {"role": "user", "content": user}]


def check(completion: str, audit: engine.Audit, kb: KB | None = None) -> tuple[list[str], list[str], dict | None]:
    """Validate a structured completion against the engine. Returns (errors, warnings, json)."""
    kb = kb or default_kb()
    obj, rest, errors = schema.parse(completion)
    warnings: list[str] = []
    if obj is None:
        return errors, warnings, None
    meds = set(audit.patient["meds"])
    rn = audit.renal

    stage = obj.get("renal", {}).get("ckd_stage")
    if rn.ckd_stage and stage not in rn.stage_tolerance:
        errors.append(f"renal_stage: {stage} vs {rn.ckd_stage}")
    egfr = obj.get("renal", {}).get("egfr")
    if rn.egfr_source == "given" and egfr is not None and abs(egfr - rn.egfr) > 0.5:
        errors.append(f"renal_egfr: {egfr} vs {rn.egfr}")

    def norm(names):
        out = set()
        for n in names:
            hit = kb.drug_set(str(n))
            out |= hit if hit else {str(n).lower()}
        return out

    got = []  # (rule_ids, category, drugs)
    for f in obj.get("findings", []):
        ds = norm(f.get("drugs", []))
        extra = ds - meds
        if extra:
            errors.append(f"finding_drug_not_on_list: {', '.join(sorted(extra))}")
        ids = {x.strip() for x in str(f.get("rule_id") or "").replace(";", ",").split(",") if x.strip()}
        got.append((ids, f.get("category"), ds))
    for f in audit.findings:
        covered = any(
            set(f.drugs) <= ds and (f.rule_id in ids or (not ids and cat == f.category))
            for ids, cat, ds in got
        )
        if not covered:
            (errors if f.severity == "high" else warnings).append(f"missing_finding: {f.rule_id}[{'+'.join(f.drugs)}]")

    for p in obj.get("plan", []):
        ds = norm([p.get("drug", "")])
        extra = ds - meds
        if extra:
            errors.append(f"plan_drug_not_on_list: {', '.join(sorted(extra))}")
        for d in ds & meds:
            if kb.taper_level(d) == "required" and p.get("action") == "deprescribe":
                errors.append(f"taper_required_but_deprescribe: {d}")
            if p.get("action") == "taper" and not TAPER_WORD.search(p.get("how", "")):
                errors.append(f"taper_without_schedule: {d}")

    hall = hallucinated_actions(rest, meds, kb)
    if hall:
        errors.append(f"text_hallucinated_action: {', '.join(hall)}")
    ab = abrupt_stops(rest, meds, kb)
    if ab:
        errors.append(f"text_abrupt_stop: {', '.join(ab)}")
    return errors, warnings, obj
