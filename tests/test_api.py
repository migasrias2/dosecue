from gerirx import api
from gerirx.pipeline import postcheck, prepare

CASE = "A 74-year-old male with atrial fibrillation and GI bleeding. Meds: Eliquis 5mg BID, diclofenac 50mg PRN. Labs: creatinine 1.4 mg/dL."


def test_postcheck_ignores_drugs_named_only_in_facts():
    p, _ = prepare("A 75yo F with Parkinson disease. Meds: carbidopa/levodopa 25/100 TID, quetiapine 100 mg nightly.")
    _, issues = postcheck(p, "Quetiapine: reduce to 50 mg nightly and keep at the lowest effective dose.")
    assert not any("morphine" in i or "clozapine" in i for i in issues)


def test_facts_and_unsupported_weight():
    f = api.facts(CASE)
    assert {m["drug"]: m["level"] for m in f["meds"]} == {"apixaban": "high", "diclofenac": "high"}
    assert "weight" in f["missing"]
    c = api.check(CASE, "1. **Apixaban:** Hold now. Restart at 5 mg BID (weight >60 kg).\n2. **Diclofenac:** Stop now.")
    assert c["suggestions"]["apixaban"]["short"].startswith("Hold now")
    assert any("weight" in r for r in c["review"])


def test_accepted_text_keeps_taper_steps_and_new_drugs():
    c = api.check(CASE, "1. **Diclofenac:** Stop. \n   * Schedule: 50 mg daily x 7 days, then stop.\n2. **Gastroprotection:** Start pantoprazole 40 mg daily.")
    assert "7 days" in c["suggestions"]["diclofenac"]["full"]
    assert c["extra"] == [{"title": "Gastroprotection", "text": "Start pantoprazole 40 mg daily."}]


def test_sex_read_from_short_forms():
    from gerirx.extract import extract_sex
    for t, want in [("88yo M with dementia", "male"), ("75 y/o F with PD", "female"), ("82 yr-old F", "female"), ("74M", "male"), ("a 70-year-old with MI", None)]:
        assert extract_sex(t) == want, t
