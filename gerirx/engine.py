"""Rules engine: patient facts -> renal status + findings with rule IDs."""
from __future__ import annotations

from dataclasses import asdict, dataclass, field

from . import renal
from .extract import Patient
from .kb import KB, default_kb
from .safety import run_checks

SEV_ORDER = {"high": 0, "moderate": 1, "low": 2}


@dataclass
class Finding:
    rule_id: str
    category: str  # beers_avoid | beers_disease | beers_caution | beers_ddi | beers_renal | cascade
    drugs: list[str]
    criterion: str
    evidence: str
    severity: str
    action: str
    source: str
    possible: bool = False  # cascades: co-occurrence only, timeline unknown


@dataclass
class Renal:
    egfr: float | None = None
    egfr_source: str | None = None  # "given" | "computed_ckd_epi_2021"
    ckd_stage: str | None = None  # KDIGO G category
    crcl: float | None = None
    crcl_source: str | None = None  # "given" | "cockcroft_gault" | None
    stage_tolerance: list[str] = field(default_factory=list)


@dataclass
class Audit:
    patient: dict
    renal: Renal
    findings: list[Finding]
    strong_anticholinergics: list[str]
    cns_active: list[str]
    taper_required: list[str]
    rules_version: str

    def to_dict(self):
        d = asdict(self)
        return d

    def high(self) -> list[Finding]:
        return [f for f in self.findings if f.severity == "high"]


def compute_renal(p: Patient) -> Renal:
    r = Renal()
    female = p.sex == "female"
    if p.egfr is not None:
        r.egfr, r.egfr_source = p.egfr, "given"
    elif p.scr and p.age and p.sex:
        r.egfr, r.egfr_source = renal.ckd_epi_2021(p.scr, p.age, female), "computed_ckd_epi_2021"
    if r.egfr is not None:
        r.ckd_stage = renal.gfr_stage(r.egfr)
        r.stage_tolerance = sorted(
            {r.ckd_stage} if r.egfr_source == "given" else renal.adjacent_stages(r.egfr)
        )
    if p.crcl_given is not None:
        r.crcl, r.crcl_source = p.crcl_given, "given"
    elif p.scr and p.age and p.weight_kg and p.sex:
        r.crcl, r.crcl_source = renal.cockcroft_gault(p.scr, p.age, p.weight_kg, female), "cockcroft_gault"
    return r


def run(p: Patient, kb: KB | None = None) -> Audit:
    kb = kb or default_kb()
    rules = kb.rules
    meds = list(dict.fromkeys(p.meds))
    conds = set(p.conditions)
    rn = compute_renal(p)
    findings: list[Finding] = []

    def add(rule, category, drugs, evidence, possible=False):
        findings.append(Finding(
            rule_id=rule["id"], category=category, drugs=sorted(drugs),
            criterion=rule["criterion"], evidence=evidence,
            severity=rule.get("severity", "moderate"), action=rule.get("action", "review"),
            source=rule.get("source", "AGS Beers 2023"), possible=possible,
        ))

    # Table 2: avoid
    for rule in rules["avoid"]:
        if conds & set(rule.get("except_conditions") or []):
            continue
        for d in meds:
            if rule["id"] == "B2-ANTIPSYCH" and "parkinson" in conds and "pd_safer_antipsychotic" in kb.classes_of(d):
                continue  # handled by S-PD-ANTIPSYCHOTIC: Beers allows these in Parkinson disease
            if kb.match(d, rule):
                add(rule, "beers_avoid", [d], f"{d} on medication list")

    # Table 3: disease-drug
    for rule in rules["disease"]:
        if rule["condition"] not in conds:
            continue
        for d in meds:
            if kb.match(d, rule):
                add(rule, "beers_disease", [d], f"{d} with {rule['condition'].replace('_', ' ')}")

    # Table 4: caution (conditional)
    sodium_low = p.sodium is not None and p.sodium < 135
    for rule in rules.get("caution", []):
        if rule["condition"] == "hyponatremia" and not (sodium_low or "hyponatremia" in conds):
            continue
        for d in meds:
            if kb.match(d, rule):
                ev = f"{d} with sodium {p.sodium:g}" if sodium_low else f"{d} with hyponatremia"
                add(rule, "beers_caution", [d], ev)

    # Table 5: interactions
    for rule in rules["ddi"]:
        req = rule.get("require") or {}
        if "egfr_lt" in req and not (rn.egfr is not None and rn.egfr < req["egfr_lt"]):
            continue
        if "sex" in req and p.sex != req["sex"]:
            continue
        if "min_count" in rule:
            hits = [d for d in meds if kb.classes_of(d) & set(rule["count_classes"])]
            if len(hits) >= rule["min_count"]:
                add(rule, "beers_ddi", hits, f"{len(hits)} drugs: {', '.join(sorted(hits))}")
            continue
        a = [d for d in meds if kb.match(d, rule["a"])]
        b = [d for d in meds if kb.match(d, rule["b"])]
        for x in a:
            for y in b:
                if x != y:
                    add(rule, "beers_ddi", [x, y], f"{x} + {y}")

    # Table 6: renal (CrCl preferred; eGFR fallback, flagged in evidence)
    for rule in rules["renal"]:
        if "egfr_lt" in rule:
            val, label = rn.egfr, "eGFR"
            lo, hi = 0, rule["egfr_lt"]
        else:
            val, label = (rn.crcl, "CrCl") if rn.crcl is not None else (rn.egfr, "eGFR (CrCl unavailable)")
            lo, hi = rule.get("crcl_gte", 0), rule["crcl_lt"]
        if val is None or not (lo <= val < hi):
            continue
        for d in meds:
            if rule["id"] == "B6-GABAPENTINOID" and d in (p.daily_mg or {}) and (rn.crcl is not None or rn.egfr is not None):
                continue  # dose known: S-RENAL-MAX / S-RENAL-OK decide against the real limit
            if kb.match(d, rule):
                add(rule, "beers_renal", [d], f"{d} with {label} {val:g}")

    # Cascades (possible: co-occurrence only)
    for c in rules["cascades"]:
        idx = [d for d in meds if kb.match(d, c["index"])]
        mk = [d for d in meds if kb.match(d, c["marker"])]
        for x in idx:
            for y in mk:
                if x == y:
                    continue
                rule = {"id": c["id"], "criterion": f"Possible prescribing cascade: {c['mechanism']}",
                        "severity": "low" if c.get("weak") else "moderate",
                        "action": "review", "source": "Prescribing-cascade literature"}
                add(rule, "cascade", [x, y], f"{x} ({c['effect']}) -> {y}", possible=True)

    for sf in run_checks(p, kb, rn.crcl if rn.crcl is not None else rn.egfr):
        findings.append(Finding(**sf))

    findings = _dedupe(findings)
    findings.sort(key=lambda f: (SEV_ORDER[f.severity], f.category, f.drugs))
    return Audit(
        patient=p.to_dict(),
        renal=rn,
        findings=findings,
        strong_anticholinergics=sorted(d for d in meds if "strong_anticholinergic" in kb.classes_of(d)),
        cns_active=sorted(d for d in meds if "cns_active" in kb.classes_of(d)),
        taper_required=sorted(d for d in meds if kb.taper_level(d) == "required"),
        rules_version=rules.get("version", "?"),
    )


def _dedupe(findings: list[Finding]) -> list[Finding]:
    seen, out = set(), []
    for f in findings:
        key = (f.rule_id, tuple(f.drugs))
        if key not in seen:
            seen.add(key)
            out.append(f)
    return out


def flagged_drugs(audit: Audit, severities=("high", "moderate", "low")) -> set[str]:
    return {d for f in audit.findings if f.severity in severities for d in f.drugs}
