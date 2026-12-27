from dosecue.pipeline import prepare, postcheck, DELIM, brand_map, fix_typos
from dosecue.kb import default_kb

kb = default_kb()
CASE = ("78yo F, LTC. Meds: Zestril 20 mg qd, HCTZ 25mg, Restoril 15 mg qhs, Ultram 50 mg q6h prn. "
        "Labs: eGFR 30 mL/min. Pt keeps falling - what can we stop?")


def test_brands_resolved_in_facts():
    p, info = prepare(CASE, kb)
    facts = p.split(DELIM)[1]
    assert "Zestril = lisinopril" in facts and "Ultram = tramadol" in facts and "HCTZ = hydrochlorothiazide" in facts
    assert {"lisinopril", "hydrochlorothiazide", "temazepam", "tramadol"} <= set(info["meds"])


def test_stage_boundary_in_facts():
    p, _ = prepare(CASE, kb)
    assert "KDIGO stage G3b" in p  # 30 is G3b, not G4


def test_typo_fixed_only_near_drugs():
    text, fixes = fix_typos("Meds: sertralin 50 mg, metformin. Plan to restore bowel function.", kb)
    assert ("sertralin", "sertraline") in fixes and "restore" in text


def test_postcheck_fixes_brand_mixup_and_stage():
    ans = "Kidney: CKD stage G4.\n- **Zestril** (losartan): continue.\n- Temazepam: taper by 25% every 2 weeks."
    out, issues = postcheck(CASE, ans, kb)
    assert "Zestril** (lisinopril)" in out
    assert any("brand mix-up" in i for i in issues)
    assert "G3b" in out
