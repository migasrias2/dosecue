"""Clinical safety checks beyond the Beers tables.

Beers lists drugs to avoid; it does not catch omissions (AF with no anticoagulant), dangers that depend on
the presenting problem (an anticoagulant during an active bleed) or dose-dependent renal limits. These checks
came out of the blind pharmacist-style review of model answers (December 2026). Each one is a prompt for the
pharmacist to weigh, not an order. DEMO RULES: verify against current guidelines before clinical use.
"""
from __future__ import annotations

from .extract import Patient
from .kb import KB

SRC = "DoseCue safety check (clinical consensus; verify locally)"

# max total daily dose by CrCl band: [(crcl_min, max_mg_per_day), ...] highest band first
RENAL_MAX = {
    "gabapentin": [(60, 3600), (30, 1400), (15, 700), (0, 300)],
    "pregabalin": [(60, 600), (30, 300), (15, 150), (0, 75)],
}


def _cls(kb: KB, meds, *classes):
    return [d for d in meds if kb.classes_of(d) & set(classes)]


def _f(rid, drugs, criterion, evidence, severity="high", action="review"):
    return dict(rule_id=rid, category="safety_check", drugs=sorted(drugs), criterion=criterion,
                evidence=evidence, severity=severity, action=action, source=SRC)


def cha2ds2_vasc(p: Patient) -> int:
    c = set(p.conditions)
    s = 0
    if p.age:
        s += 2 if p.age >= 75 else (1 if p.age >= 65 else 0)
    s += p.sex == "female"
    s += "heart_failure" in c
    s += "hypertension" in c
    s += "diabetes" in c
    s += 2 if "ascvd" in c else 0  # stroke/TIA and vascular disease share one keyword group here: approximate
    return s


def run_checks(p: Patient, kb: KB, crcl: float | None) -> list[dict]:
    meds = list(dict.fromkeys(p.meds))
    conds = set(p.conditions)
    dose = p.daily_mg or {}
    out = []

    anticoag = _cls(kb, meds, "anticoagulant")
    antiplatelet = _cls(kb, meds, "antiplatelet")
    nsaid = _cls(kb, meds, "nsaid")
    steroid = _cls(kb, meds, "systemic_corticosteroid")
    ppi = _cls(kb, meds, "ppi")
    bleeding = "gi_bleed" in conds or (p.hemoglobin is not None and p.hemoglobin < 8)

    # 1. anticoagulant / antiplatelet during active bleeding
    if bleeding and (anticoag or antiplatelet):
        out.append(_f("S-BLEED-ANTITHROMB", anticoag + antiplatelet,
                      "Active bleeding on an anticoagulant/antiplatelet: do NOT simply continue - hold and urgently weigh "
                      "bleeding vs. stroke/clot risk with the prescriber; restart decision after the source is controlled",
                      "bleeding reported" + (f", Hb {p.hemoglobin:g} g/dL" if p.hemoglobin else "")))
    # 2. GI protection
    if not ppi and (bleeding or (nsaid and (steroid or anticoag or antiplatelet))):
        why = "active GI bleeding" if bleeding else "NSAID combined with " + ", ".join(steroid + anticoag + antiplatelet)
        out.append(_f("S-GI-PPI", nsaid + steroid, "No gastroprotection: start a PPI (and stop the NSAID)",
                      why, severity="high" if bleeding else "moderate", action="start"))
    # 3. AF with no anticoagulant (omission)
    if "atrial_fibrillation" in conds and not anticoag:
        score = cha2ds2_vasc(p)
        if score >= 2:
            out.append(_f("S-AF-NO-OAC", [], "Atrial fibrillation with no anticoagulant: consider a DOAC (dose by age, "
                          "weight, renal function) unless a documented contraindication; falls alone are not one",
                          f"CHA2DS2-VASc about {score} (approximate, from age/sex/conditions in the note)", action="start"))
    # 3b. apixaban dose for AF: 2.5 mg BID only with >= 2 of 3 criteria
    if "atrial_fibrillation" in conds and ("apixaban" in meds or not anticoag):
        crit, unknown = [], []
        for label, val, hit in (("age >= 80", p.age, p.age is not None and p.age >= 80),
                                ("weight <= 60 kg", p.weight_kg, p.weight_kg is not None and p.weight_kg <= 60),
                                ("serum creatinine >= 1.5 mg/dL", p.scr, p.scr is not None and p.scr >= 1.5)):
            if val is None:
                unknown.append(label)
            elif hit:
                crit.append(label)
        n = len(crit)
        right = "2.5 mg BID" if n >= 2 else ("5 mg BID" if n + len(unknown) < 2 else
                                             "5 mg BID unless " + " or ".join(unknown) + " is confirmed (then 2.5 mg BID) - check it")
        met = ", ".join(crit) if crit else "none"
        text = (f"Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL "
                f"(one criterion alone is not enough); this patient meets {n} ({met}) -> correct dose {right}")
        if unknown:
            text += f"; not given: {', '.join(unknown)}"
        sev, act = "low", "monitor"
        # apixaban is always BID in AF, so the strength written is the dose per BID
        strength = (p.dose_strength or {}).get("apixaban")
        cur_bid = f"{strength:g} mg BID" if strength else None
        if right in ("2.5 mg BID", "5 mg BID") and cur_bid and cur_bid != right:
            sev, act = "high", "review"
            text += f"; CURRENT DOSE {cur_bid} IS WRONG"
        ev = f"age {p.age:g}" + (f", weight {p.weight_kg:g} kg" if p.weight_kg else "") + (f", SCr {p.scr:g}" if p.scr else "")
        out.append(_f("S-APIXABAN-DOSE", ["apixaban"] if "apixaban" in meds else [], text, ev, severity=sev, action=act))
    # 4. hypoglycemia / over-treatment on insulin or sulfonylurea
    hypo_drugs = _cls(kb, meds, "insulin", "basal_insulin", "prandial_insulin", "sulfonylurea")
    low_a1c = p.a1c is not None and p.a1c < 7.0
    hypo = "hypoglycemia" in conds or (p.glucose is not None and p.glucose < 70)
    if hypo_drugs and (hypo or low_a1c):
        ev = ", ".join(x for x in [f"A1c {p.a1c:g}%" if p.a1c else "", f"glucose {p.glucose:g}" if p.glucose else "",
                                   "hypoglycemia reported" if "hypoglycemia" in conds else ""] if x)
        out.append(_f("S-HYPO-OVERTREAT", hypo_drugs, "Over-treated diabetes: stop the sulfonylurea AND reduce insulin "
                      "(often 10-20%); older-adult A1c target about 7-8%", ev, action="dose_reduce"))
    elif hypo and not hypo_drugs and _cls(kb, meds, "biguanide", "thiazolidinedione", "dpp4i", "sglt2i"):
        out.append(_f("S-HYPO-CAUSE", [], "Hypoglycemia without insulin or a sulfonylurea: metformin, TZDs, DPP-4 and "
                      "SGLT2 drugs rarely cause it alone - look for another cause (intake, alcohol, renal/liver, other drugs)",
                      "hypoglycemia with no insulin/sulfonylurea listed", severity="moderate"))
    # 5. opioids with buprenorphine or substance-use history
    bup = [d for d in meds if "opioid_partial_agonist" in kb.classes_of(d)]
    full = [d for d in _cls(kb, meds, "opioid") if d not in bup]
    if bup and full:
        out.append(_f("S-BUP-PLUS-OPIOID", bup + full, "Full opioid on top of buprenorphine: blunted analgesia, overdose and "
                      "misuse risk; coordinate with the buprenorphine prescriber; co-prescribe naloxone",
                      f"{', '.join(full)} with {', '.join(bup)}", action="taper"))
    elif "substance_use" in conds and full:
        out.append(_f("S-SUD-OPIOID", full, "Opioid in a patient with substance-use history: co-prescribe naloxone, "
                      "single prescriber, prefer non-opioid options", "substance-use history in note"))
    # 6. Parkinson disease: the antipsychotics Beers allows
    pd_ap = [d for d in meds if "pd_safer_antipsychotic" in kb.classes_of(d)]
    if "parkinson" in conds and pd_ap:
        out.append(_f("S-PD-ANTIPSYCHOTIC", pd_ap, "Parkinson disease: quetiapine, clozapine and pimavanserin are the "
                      "antipsychotics Beers allows; for psychosis, first reduce anticholinergics/dopaminergic triggers, then "
                      "use the lowest effective dose - KEEP it (reduce, do not taper to zero) unless psychosis has fully resolved after triggers are removed", "Parkinson disease with " + ", ".join(pd_ap),
                      severity="moderate"))
    # 7. dose-aware renal limits (gabapentinoids)
    if crcl is not None:
        for d, bands in RENAL_MAX.items():
            if d not in meds:
                continue
            limit = next(mx for lo, mx in bands if crcl >= lo)
            if d in dose and dose[d] > limit:
                out.append(_f("S-RENAL-MAX", [d], f"{d} above the renal maximum: reduce to <= {limit} mg/day",
                              f"{dose[d]:g} mg/day with CrCl {crcl:g}", severity="moderate", action="dose_reduce"))
            elif d in dose:
                out.append(_f("S-RENAL-OK", [d], f"{d} dose is within the renal maximum ({limit} mg/day) - no renal "
                              "reduction needed; review only for sedation/falls", f"{dose[d]:g} mg/day with CrCl {crcl:g}",
                              severity="low", action="monitor"))
    # 8. digoxin with bradycardia or dose above 0.125 mg/day
    if "digoxin" in meds:
        dg = dose.get("digoxin")
        if "bradycardia" in conds or (p.heart_rate is not None and p.heart_rate < 55):
            out.append(_f("S-DIGOXIN-BRADY", ["digoxin"], "Digoxin with bradycardia: check digoxin level, potassium and "
                          "ECG; hold if HR < 50-55; reassess need", "bradycardia reported"))
        if dg is not None:
            ok = dg <= 0.125
            out.append(_f("S-DIGOXIN-DOSE", ["digoxin"], f"Digoxin {dg:g} mg/day: " + (
                "at or below the Beers ceiling of 0.125 mg/day (not above it)" if ok else "above the Beers ceiling of 0.125 mg/day"),
                f"{dg:g} mg/day", severity="low" if ok else "moderate", action="monitor" if ok else "dose_reduce"))
    # 9. opioid without bowel regimen
    if full and not _cls(kb, meds, "laxative"):
        out.append(_f("S-OPIOID-BOWEL", full, "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is "
                      "standard care, not a prescribing cascade", "no laxative listed", severity="moderate", action="start"))
    # 10. two alpha-1 blockers
    alpha = _cls(kb, meds, "alpha1_blocker_nonselective", "alpha1_blocker_uroselective")
    if len(alpha) >= 2:
        out.append(_f("S-ALPHA-DUP", alpha, "Two alpha-1 blockers: duplicate therapy, orthostatic hypotension and falls; keep one "
                      "(tamsulosin if BPH is the indication)", " + ".join(alpha), severity="high", action="deprescribe"))
    # 11. Z-drug above geriatric dose
    if dose.get("zolpidem", 0) > 5:
        out.append(_f("S-ZOLPIDEM-DOSE", ["zolpidem"], "Zolpidem above the 5 mg geriatric maximum (IR)",
                      f"{dose['zolpidem']:g} mg/day", severity="moderate", action="dose_reduce"))
    # 12. TCA for neuropathy + depression: duloxetine covers both
    tca = _cls(kb, meds, "tca")
    if tca and "neuropathy" in conds:
        ok = crcl is None or crcl >= 30
        out.append(_f("S-TCA-NEURO-SWITCH", tca, "If switching the TCA: duloxetine treats neuropathic pain and depression"
                      + (" (CrCl >= 30)" if ok else " - but CrCl < 30, avoid duloxetine; consider topical options"),
                      "TCA with neuropathy", severity="low", action="substitute"))
    # 13. several CNS-active drugs to taper: one at a time
    cns_taper = [d for d in meds if "cns_active" in kb.classes_of(d) and kb.taper_level(d) == "required"
                 and "opioid_partial_agonist" not in kb.classes_of(d)
                 and not ("parkinson" in conds and d in pd_ap)]
    if len(cns_taper) >= 2:
        out.append(_f("S-ONE-AT-A-TIME", cns_taper, "Two or more CNS-active drugs need tapering: taper ONE at a time "
                      "(finish or pause one taper before starting the next); say which goes first and why",
                      f"{len(cns_taper)} drugs need tapering", severity="moderate", action="taper"))
    return out
