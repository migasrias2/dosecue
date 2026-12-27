"""Load and save rows from JSONL / JSON / CSV / Parquet."""
from __future__ import annotations

import csv
import json
from pathlib import Path


def load_rows(path: str | Path) -> list[dict]:
    path = Path(path)
    suf = path.suffix.lower()
    if suf == ".jsonl":
        with open(path, encoding="utf-8") as f:
            return [json.loads(line) for line in f if line.strip()]
    if suf == ".json":
        data = json.load(open(path, encoding="utf-8"))
        if isinstance(data, dict):  # {"data": [...]} or {"train": [...]}
            for key in ("data", "rows", "train", "examples"):
                if isinstance(data.get(key), list):
                    return data[key]
            raise ValueError(f"Can't find a list of rows in {path}")
        return data
    if suf == ".csv":
        csv.field_size_limit(10**9)
        with open(path, encoding="utf-8", newline="") as f:
            return list(csv.DictReader(f))
    if suf == ".parquet":
        import pandas as pd  # optional dependency

        return pd.read_parquet(path).to_dict("records")
    raise ValueError(f"Unsupported file type: {suf}")


def save_jsonl(rows: list[dict], path: str | Path) -> None:
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")


def save_csv(rows: list[dict], path: str | Path, fields: list[str]) -> None:
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        for r in rows:
            w.writerow(r)
