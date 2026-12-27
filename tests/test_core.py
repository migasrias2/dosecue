import json

import pytest

from dosecue import engine, renal
from dosecue.extract import extract_patient
from dosecue.generate import build
from dosecue.schema import render
from dosecue.structured import audit_to_json, check
from dosecue.validate import find_stage_claims, validate_row

CASE = """Patient: 84-year-old female, weight 58 kg, long-term care resident.
Diagnoses: Alzheimer's dementia, hypertension, prior MI with stent.
Current symptoms: two falls in the past 3 months; increased confusion.
Current medications:
- Lorazepam 0.5 mg BID
- Oxycodone 5 mg q6h PRN pain
- Gabapentin 300 mg TID
- Amlodipine 10 mg daily
- Furosemide 40 mg daily
- Oxybutynin 5 mg BID
- Donepezil 10 mg at bedtime
- Aspirin 81 mg daily
Labs: Serum creatinine 1.3 mg/dL, eGFR 30 mL/min/1.73m2, sodium 139 mEq/L."""


# ------------------------------------------------------------------ renal
def test_ckd_epi_2021_reference():
    assert renal.ckd_epi_2021(1.0, 80, True) == pytest.approx(57, abs=1)
    assert renal.ckd_epi_2021(1.0, 60, False) == pytest.approx(86, abs=1)


def test_cockcroft_gault():
    assert renal.cockcroft_gault(1.0, 80, 60, True) == pytest.approx(42.5, abs=0.1)
    assert renal.cockcroft_gault(1.0, 80, 60, False) == pytest.approx(50.0, abs=0.1)


@pytest.mark.parametrize("egfr,stage", [(90, "G1"), (89.9, "G2"), (60, "G2"), (59, "G3a"), (45, "G3a"),
                                        (44.9, "G3b"), (30, "G3b"), (29.9, "G4"), (15, "G4"), (14, "G5")])
def test_staging_boundaries(egfr, stage):
    assert renal.gfr_stage(egfr) == stage


# ------------------------------------------------------------------ extraction + engine
def test_extraction():
    p = extract_patient(CASE)
    assert (p.age, p.sex, p.weight_kg, p.scr, p.egfr) == (84, "female", 58, 1.3, 30)
    assert set(p.meds) == {"lorazepam", "oxycodone", "gabapentin", "amlodipine", "furosemide",
                           "oxybutynin", "donepezil", "aspirin"}
    assert {"dementia", "falls", "delirium", "ascvd"} <= set(p.conditions)


def test_negation():
    p = extract_patient("78-year-old man. No history of falls. Denies confusion. Medications: sertraline 50 mg daily.")
    assert "falls" not in p.conditions and "delirium" not in p.conditions


def test_engine_key_findings():
    a = engine.run(extract_patient(CASE))
    ids = {(f.rule_id, tuple(f.drugs)) for f in a.findings}
    assert ("B5-OPIOID-BZD", ("lorazepam", "oxycodone")) in ids
    assert ("B5-OPIOID-GABA", ("gabapentin", "oxycodone")) in ids
    assert ("C-ACHEI-INCONT", ("donepezil", "oxybutynin")) in ids
    assert {("B6-GABAPENTINOID", ("gabapentin",)), ("S-RENAL-MAX", ("gabapentin",)), ("S-RENAL-OK", ("gabapentin",))} & ids  # CrCl 29.5: dose-aware when dose known
    assert not any(f.rule_id == "B2-ASPIRIN-PRIMARY" for f in a.findings)  # secondary prevention decoy
    assert a.renal.ckd_stage == "G3b"


def test_aspirin_primary_flagged_without_ascvd():
    a = engine.run(extract_patient("80-year-old woman with hypertension. Medications: aspirin 81 mg daily, lisinopril 10 mg."))
    assert any(f.rule_id == "B2-ASPIRIN-PRIMARY" for f in a.findings)


def test_combo_product():
    p = extract_patient("Medications: Tylenol PM nightly, metoprolol 25 mg BID")
    assert {"acetaminophen", "diphenhydramine", "metoprolol"} <= set(p.meds)


# ------------------------------------------------------------------ validator
def test_stage_fixed_and_general_statement_ignored():
    comp = ("eGFR 30 places her in CKD Stage 4. Avoid NSAIDs in CKD stage 4 or higher. Taper lorazepam by 25% every 2 weeks. "
            "Review oxycodone, gabapentin, oxybutynin, donepezil, amlodipine and furosemide.")
    rep, fixed, _ = validate_row(0, CASE, comp)
    assert "ckd_stage_mismatch" in rep.errors
    assert "ckd stage 3b" in fixed.lower() and "stage 4 or higher" in fixed


def test_general_statement_only_not_flagged():
    assert find_stage_claims("Nitrofurantoin is avoided if CrCl <30 (CKD stage 4).") == []


def test_hallucination_and_abrupt_stop():
    comp = "Discontinue lorazepam. Taper zolpidem over 4 weeks. Oxycodone with gabapentin: reduce gabapentin."
    rep, _, _ = validate_row(0, CASE, comp)
    assert "hallucinated_action" in rep.errors and "abrupt_stop" in rep.errors
    assert rep.status == "drop"


def test_replacement_not_hallucination():
    comp = "Stop oxybutynin and replace with mirabegron. Taper lorazepam by 25% every 2 weeks, then discontinue lorazepam."
    rep, _, _ = validate_row(0, CASE, comp)
    assert "hallucinated_action" not in rep.errors and "abrupt_stop" not in rep.errors


# ------------------------------------------------------------------ structured check
def _good_completion(audit):
    obj = audit_to_json(audit)
    obj["plan"] = [{"priority": 1, "drug": "lorazepam", "action": "taper",
                    "how": "Reduce by 25% every 2 weeks", "replacement": None, "monitor": "sleep, anxiety"}]
    md = "## Summary\nHigh-risk sedative burden.\n\n## Prioritized plan\n1. Taper lorazepam by 25% every 2 weeks.\n\n## Monitoring and follow-up\n- Falls, sleep."
    return obj, render(obj, md)


def test_structured_check_passes_good():
    a = engine.run(extract_patient(CASE))
    _, comp = _good_completion(a)
    errors, _, _ = check(comp, a)
    assert errors == []


def test_structured_check_catches_problems():
    a = engine.run(extract_patient(CASE))
    obj, _ = _good_completion(a)
    obj["renal"]["ckd_stage"] = "G4"
    obj["findings"] = [f for f in obj["findings"] if f["rule_id"] != "B5-OPIOID-BZD"]
    obj["plan"].append({"priority": 2, "drug": "zolpidem", "action": "deprescribe", "how": "stop", "replacement": None, "monitor": None})
    obj["plan"].append({"priority": 3, "drug": "gabapentin", "action": "deprescribe", "how": "stop", "replacement": None, "monitor": None})
    comp = render(obj, "## Summary\nx\n\n## Prioritized plan\nx\n\n## Monitoring and follow-up\nx")
    errors, _, _ = check(comp, a)
    joined = " ".join(errors)
    for e in ["renal_stage", "missing_finding: B5-OPIOID-BZD", "plan_drug_not_on_list: zolpidem", "taper_required_but_deprescribe: gabapentin"]:
        assert e in joined, e


# ------------------------------------------------------------------ generator
def test_generator_deterministic_and_clean():
    a, b = build(60, 3, {"clean": 0.5, "mixed": 0.5}), build(60, 3, {"clean": 0.5, "mixed": 0.5})
    assert [r["enhanced_prompt"] for r in a] == [r["enhanced_prompt"] for r in b]
    for r in a:
        assert "extract_mismatch" not in r["tags"]
        if "clean" in r["tags"]:
            assert r["gold"]["findings"] == []


# ------------------------------------------------------------------ tricky phrasing
from dosecue.kb import default_kb
from dosecue.validate import abrupt_stops, hallucinated_actions

MEDS = {"lorazepam", "gabapentin", "metoprolol", "oxybutynin", "diphenhydramine", "haloperidol"}


@pytest.mark.parametrize("text,hall,abrupt", [
    ("Reduce the dose of gabapentin and avoid tramadol.", [], []),
    ("Discontinue diphenhydramine, oxybutynin and zolpidem.", ["zolpidem"], []),
    ("Discontinue lorazepam 0.5 mg, gabapentin 300 mg and zolpidem 5 mg.", ["zolpidem"], ["gabapentin", "lorazepam"]),
    ("Do not stop metoprolol abruptly; continue current dose.", [], []),
    ("Avoid abrupt discontinuation of lorazepam.", [], []),
    ("Avoid adding zolpidem for sleep; use CBT-I.", [], []),
    ("Hold metoprolol if HR <55; discontinue oxybutynin.", [], []),
    ("| haloperidol | Antipsychotic without psychotic-disorder indication | Discontinue haloperidol today. |", [], ["haloperidol"]),
    ("| Lorazepam | BZD | Do not stop abruptly; taper 25% q2wk |", [], []),
])
def test_tricky_phrasing(text, hall, abrupt):
    kb = default_kb()
    assert hallucinated_actions(text, MEDS, kb) == hall
    assert abrupt_stops(text, MEDS, kb) == abrupt


def test_reformat_import_roundtrip(tmp_path):
    from dosecue import reformat
    from dosecue.dataio import save_jsonl, load_rows

    a = engine.run(extract_patient(CASE))
    _, good = _good_completion(a)
    save_jsonl([{"enhanced_prompt": CASE, "enhanced_completion": "old prose audit"}], tmp_path / "in.jsonl")
    save_jsonl([{"idx": 0, "content": good}], tmp_path / "resp.jsonl")
    reformat.main([str(tmp_path / "in.jsonl"), "--mode", "import", "--responses", str(tmp_path / "resp.jsonl"),
                   "--out", str(tmp_path / "o")])
    rows = load_rows(tmp_path / "o" / "reformatted.jsonl")
    assert len(rows) == 1 and rows[0]["enhanced_completion"].startswith("```json")
    assert rows[0]["_original_completion"] == "old prose audit"


def test_pair_mismatch():
    rep, _, _ = validate_row(0, CASE, "Named entities in the discharge summary: naloxone, hypothermia, rhabdomyolysis.")
    assert rep.errors == ["pair_mismatch"] and rep.status == "drop"
