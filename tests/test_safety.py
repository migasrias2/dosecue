from dosecue.extract import extract_patient
from dosecue import engine
from dosecue.kb import default_kb

kb = default_kb()


def ids(text):
    a = engine.run(extract_patient(text, kb), kb)
    return {f.rule_id for f in a.findings}


def test_anticoagulant_during_bleed_and_ppi():
    r = ids("74M with atrial fibrillation presents with GI bleeding. Meds: Eliquis 5 mg BID, diclofenac 50 mg PRN. Hgb 9.1")
    assert {"S-BLEED-ANTITHROMB", "S-GI-PPI"} <= r


def test_af_without_anticoagulant():
    assert "S-AF-NO-OAC" in ids("80F with atrial fibrillation and hypertension. Meds: digoxin 0.125 mg daily, metoprolol 25 mg BID.")
    assert "S-AF-NO-OAC" not in ids("80F with atrial fibrillation. Meds: apixaban 2.5 mg BID.")


def test_overtreated_diabetes():
    assert "S-HYPO-OVERTREAT" in ids("73F T2DM. Meds: glipizide 10 mg BID, Lantus 40 units. HbA1c 5.8%")
    assert "S-HYPO-CAUSE" in ids("72M T2DM with hypoglycemia. Meds: metformin 1000 mg BID, pioglitazone 45 mg daily.")


def test_buprenorphine_plus_opioid():
    assert "S-BUP-PLUS-OPIOID" in ids("73M, OUD. Meds: Suboxone 8/2 mg BID, Ultram 50 mg q6h.")


def test_gabapentin_dose_aware():
    assert "S-RENAL-OK" in ids("74M. Meds: gabapentin 300 mg daily. eGFR 52.")
    assert "S-RENAL-MAX" in ids("74M. Meds: gabapentin 600 mg TID. CrCl 35 mL/min.")


def test_parkinson_quetiapine_not_beers_avoid():
    r = ids("75F with Parkinson's disease and hallucinations. Meds: carbidopa/levodopa 25/100 TID, quetiapine 50 mg qhs.")
    assert "S-PD-ANTIPSYCHOTIC" in r and "B2-ANTIPSYCH" not in r


def test_digoxin_at_ceiling_not_above():
    a = engine.run(extract_patient("76M AF, bradycardia. Meds: Lanoxin 0.125 mg daily, apixaban 5 mg BID.", kb), kb)
    d = [f for f in a.findings if f.rule_id == "S-DIGOXIN-DOSE"][0]
    assert "not above" in d.criterion and any(f.rule_id == "S-DIGOXIN-BRADY" for f in a.findings)


def test_alpha_blocker_duplication():
    assert "S-ALPHA-DUP" in ids("75M BPH. Meds: tamsulosin 0.4 mg, doxazosin 8 mg nightly.")


def test_apixaban_dose_two_of_three():
    from dosecue.pipeline import prepare
    p, _ = prepare("A 82-year-old female (58 kg) with atrial fibrillation. Medications: apixaban 5 mg BID. Labs: serum creatinine 1.1 mg/dL.")
    assert "correct dose 2.5 mg BID" in p and "IS WRONG" in p
    p, _ = prepare("A 74-year-old male (80 kg) with atrial fibrillation. Medications: apixaban 5 mg BID. Labs: serum creatinine 1.6 mg/dL.")
    assert "correct dose 5 mg BID" in p and "IS WRONG" not in p


def test_misspelled_creatinine_and_af_read():
    from dosecue.pipeline import prepare
    p, _ = prepare("A 85-year-old male (54 kg) with atrila fibrillation. Meds: apixaban 5 mg BID. Labs: serum creatinien 1.7 mg/dL.")
    assert "correct dose 2.5 mg BID" in p


def test_new_answer_checks():
    from dosecue.pipeline import prepare
    from dosecue.targeted_check import check_answer
    p, _ = prepare("A 74-year-old male (80 kg) with atrial fibrillation. Meds: apixaban 5mg BID. Labs: creatinine 1.4 mg/dL.")
    assert check_answer(p, "Restart apixaban at 2.5 mg BID if age >= 80 years, weight <= 60 kg, or creatinine >= 1.5.")
    p, _ = prepare("A 75yo F with Parkinson disease. Meds: carbidopa/levodopa 25/100 TID, quetiapine 100 mg nightly.")
    assert check_answer(p, "Quetiapine taper:\n* Weeks 1-2: 50 mg nightly.\n* Week 3: Discontinue.\n")
    assert not check_answer(p, "Quetiapine: reduce to 50 mg nightly for 2 weeks and keep at the lowest effective dose.")
    p, _ = prepare("An 88yo M with dementia. Medications: quetiapine 200 mg, temazepam 20mg.")
    assert check_answer(p, "Quetiapine: 100 mg for 7 days, then stop. Temazepam: 15 mg for 7 days, then stop.")
    assert not check_answer(p, "Taper one at a time. Temazepam first: 15 mg nightly for 2 weeks, then 7.5 mg for 2 weeks, then stop. "
                               "Then quetiapine: 100 mg nightly for 2 weeks, then 50 mg for 2 weeks, then stop.")
