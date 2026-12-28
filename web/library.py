"""Read web/samples/library.txt: the made-up practice cases that ship without a saved model draft."""
import re
from pathlib import Path

SOURCE = Path(__file__).parent / "samples/library.txt"


def cases() -> list[dict]:
    rows = [line.split(" | ", 2) for line in SOURCE.read_text().splitlines() if line.strip() and not line.startswith("#")]
    return [{"id": "case-" + re.sub(r"[^a-z0-9]+", "-", title.lower().replace("'", "")).strip("-"), "topic": topic, "title": title,
             "text": re.sub(r"\s*//\s*", "\n", note).strip()} for topic, title, note in rows]
