from dosecue import api, tapers

NOTE = "87yo F with insomnia and anxiety, falls. Meds: temazepam 20 mg, Xanax, calcium. eGFR 30 mL/min."


def test_assumed_dose_and_high_last_step_are_flagged_on_the_drug():
    draft = """1. **First Priority: Alprazolam.**
   *Schedule:* Reduce by 0.25 mg every 7 days.
   *   Days 1\u20137: 1.75 mg PO BID
   *   Days 8\u201314: 1.5 mg PO BID
   *   Days 15\u201321: 1.25 mg PO BID
   *   Day 22: Discontinue
"""
    w = api.check(NOTE, draft)["tapers"]["alprazolam"]
    assert "gives no dose" in w[0] and "2.5 mg a day" in w[1] and "3.5 mg" in w[1]


def test_fast_benzodiazepine_cut_is_flagged_and_a_slow_one_is_not():
    fast = "1. **Temazepam:** Taper.\n   * **Schedule:** Reduce to 7.5 mg nightly for 7 days, then stop.\n"
    assert any("25% in 2 weeks" in x for x in api.check(NOTE, fast)["tapers"]["temazepam"])
    slow = "1. **Temazepam:** Taper.\n   * Weeks 1-2: Reduce to 15 mg nightly.\n   * Weeks 3-4: Reduce to 11.25 mg nightly.\n   * Weeks 5-6: Reduce to 8.5 mg nightly.\n"
    assert "temazepam" not in api.check(NOTE, slow)["tapers"]


def test_schedule_parts():
    r = tapers.read("**Paroxetine:** Reduce to 10 mg once daily for 2 weeks, then 10 mg every other day for 2 weeks, then stop.", ["paroxetine"])
    assert r["paroxetine"] == {"steps": [(10.0, 14), (5.0, 14)], "stops": True}
    # advice that depends on something is not a step
    assert tapers.read("**Paroxetine:** If symptoms return, stop at 10 mg.", ["paroxetine"]) == {}
