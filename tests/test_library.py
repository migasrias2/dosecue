"""The practice cases must be readable by the rules, or a learner compares against nothing."""
import re
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parent.parent / "web"))
import library  # noqa: E402
from dosecue import api  # noqa: E402

CASES = library.cases()


def test_there_are_enough_and_each_is_unique():
    assert len(CASES) >= 97  # plus the 3 with saved drafts
    assert len({c["id"] for c in CASES}) == len({c["text"] for c in CASES}) == len(CASES)


@pytest.mark.parametrize("case", CASES, ids=lambda c: c["id"])
def test_rules_can_read_the_case(case):
    f = api.facts(case["text"])
    text = case["text"]
    starts = list(re.finditer(r"(?:[Mm]eds|list|home)[^:.\n]*: |Takes (?=[A-Z])", text))
    listed = re.split(r"\.(?:\s|$)", text[starts[-1].end():])[0]
    assert len(f["meds"]) == len(re.split(r",\s+", listed)), "a listed drug was not read"
    assert f["patient"]["age"] and f["patient"]["sex"] and not f["missing"] and not f["read_as"]
    assert any(m["level"] in ("high", "moderate") for m in f["meds"]) or f["cascades"] or f["general"] or case["title"].startswith("Diarrhea")
