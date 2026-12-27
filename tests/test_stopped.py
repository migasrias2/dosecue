"""Drugs the note says were stopped, and doses split by time of day."""
import pytest

from dosecue import api
from dosecue.extract import extract_patient

NOTE = "74-year-old male, 70 kg, eGFR 65.\nMeds: metoprolol 25 mg AM, metoprolol 50 mg PM. Stopped diclofenac last month."


def test_stopped_drug_is_not_current_and_split_doses_add_up():
    f = api.facts(NOTE)
    assert [(m["drug"], m["dose"]) for m in f["meds"]] == [("metoprolol", "25 mg AM + 50 mg PM")]
    assert f["stopped"] == [{"drug": "diclofenac", "listed": False}]
    assert "already stopped" in f["prompt"] and extract_patient(NOTE).daily_mg["metoprolol"] == 75


@pytest.mark.parametrize("text,current,stopped", [
    ("Meds: lisinopril 10 mg. Discontinued ibuprofen and naproxen in May.", ["lisinopril"], ["ibuprofen", "naproxen"]),
    ("Meds: lisinopril 10 mg, naproxen (stopped).", ["lisinopril"], ["naproxen"]),
    ("Meds: lisinopril 10 mg. Naproxen was discontinued last week.", ["lisinopril"], ["naproxen"]),
    ("Meds: lisinopril 10 mg. No longer takes naproxen.", ["lisinopril"], ["naproxen"]),
    # anything unclear stays on the list
    ("Meds: lisinopril 10 mg, naproxen 500 mg. Can naproxen be discontinued?", ["lisinopril", "naproxen"], []),
    ("Meds: lisinopril 10 mg, naproxen 500 mg. Should we stop naproxen?", ["lisinopril", "naproxen"], []),
    ("Meds: naproxen 500 mg. Has not stopped lisinopril.", ["lisinopril", "naproxen"], []),
    ("Meds: naproxen 500 mg. Stopped smoking, takes lisinopril 10 mg.", ["lisinopril", "naproxen"], []),
    ("Meds: naproxen 500 mg. Bleeding stopped after lisinopril 10 mg.", ["lisinopril", "naproxen"], []),
    ("Meds: stopped naproxen, lisinopril 10 mg daily.", ["lisinopril"], ["naproxen"]),
    ("Meds: stopped naproxen and started lisinopril 10 mg.", ["lisinopril"], ["naproxen"]),
    ("Meds: naproxen was stopped and restarted, lisinopril 10 mg.", ["lisinopril", "naproxen"], []),
])
def test_only_clear_wording_counts_as_stopped(text, current, stopped):
    p = extract_patient(text)
    assert (p.meds, p.stopped) == (current, stopped)


def test_listed_and_stopped_is_a_conflict_not_a_removal():
    f = api.facts("Meds: naproxen 500 mg BID. Stopped naproxen last month.")
    assert f["stopped"] == [{"drug": "naproxen", "listed": True}] and f["meds"][0]["drug"] == "naproxen"
