"""Deterministic kidney-function calculations.

- eGFR: CKD-EPI 2021 creatinine equation (race-free), mL/min/1.73m2
- CrCl: Cockcroft-Gault with actual body weight, mL/min (Beers Table 6 uses CrCl)
- Staging: KDIGO GFR categories G1-G5
"""
from __future__ import annotations

STAGES = [  # (lower bound inclusive, label)
    (90, "G1"),
    (60, "G2"),
    (45, "G3a"),
    (30, "G3b"),
    (15, "G4"),
    (0, "G5"),
]


def ckd_epi_2021(scr_mg_dl: float, age: float, female: bool) -> float:
    kappa = 0.7 if female else 0.9
    alpha = -0.241 if female else -0.302
    r = scr_mg_dl / kappa
    egfr = 142 * min(r, 1) ** alpha * max(r, 1) ** -1.200 * 0.9938 ** age
    if female:
        egfr *= 1.012
    return round(egfr, 1)


def cockcroft_gault(scr_mg_dl: float, age: float, weight_kg: float, female: bool) -> float:
    crcl = (140 - age) * weight_kg / (72 * scr_mg_dl)
    if female:
        crcl *= 0.85
    return round(crcl, 1)


def gfr_stage(egfr: float) -> str:
    for lower, label in STAGES:
        if egfr >= lower:
            return label
    return "G5"


def stage_number(label: str) -> str:
    """'G3b' -> '3b'."""
    return label[1:]


def near_boundary(egfr: float, tol: float = 2.0) -> bool:
    return any(abs(egfr - lower) <= tol for lower, _ in STAGES if lower > 0)


def adjacent_stages(egfr: float, tol: float = 2.0) -> set[str]:
    """Stages acceptable when eGFR was *computed* (not given) and sits near a cut-off."""
    out = {gfr_stage(egfr)}
    out.add(gfr_stage(egfr + tol))
    out.add(gfr_stage(max(egfr - tol, 0)))
    return out
