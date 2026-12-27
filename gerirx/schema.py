"""Canonical output contract for every training completion.

Every completion = one fenced ```json block (machine-checkable) followed by a
fixed set of markdown sections (human-readable). One format, no tables, so the
model stops splitting itself between two styles.
"""
from __future__ import annotations

import json
import re

import jsonschema

CATEGORIES = ["beers_avoid", "beers_disease", "beers_caution", "beers_ddi", "beers_renal", "cascade", "safety_check", "other"]
SEVERITIES = ["high", "moderate", "low"]
ACTIONS = ["deprescribe", "taper", "dose_reduce", "substitute", "monitor", "review", "continue", "start"]
SECTIONS = ["## Summary", "## Prioritized plan", "## Monitoring and follow-up"]

AUDIT_SCHEMA = {
    "type": "object",
    "required": ["renal", "findings", "plan"],
    "additionalProperties": False,
    "properties": {
        "renal": {
            "type": "object",
            "required": ["egfr", "ckd_stage", "crcl"],
            "additionalProperties": False,
            "properties": {
                "egfr": {"type": ["number", "null"]},
                "ckd_stage": {"type": ["string", "null"], "pattern": "^G(1|2|3a|3b|4|5)$"},
                "crcl": {"type": ["number", "null"]},
                "crcl_method": {"type": ["string", "null"]},
            },
        },
        "findings": {
            "type": "array",
            "items": {
                "type": "object",
                "required": ["drugs", "category", "severity", "criterion", "evidence", "action"],
                "additionalProperties": False,
                "properties": {
                    "drugs": {"type": "array", "items": {"type": "string"}, "minItems": 1},
                    "rule_id": {"type": ["string", "null"]},
                    "category": {"enum": CATEGORIES},
                    "severity": {"enum": SEVERITIES},
                    "criterion": {"type": "string"},
                    "evidence": {"type": "string"},
                    "action": {"enum": ACTIONS},
                },
            },
        },
        "plan": {
            "type": "array",
            "items": {
                "type": "object",
                "required": ["priority", "drug", "action", "how"],
                "additionalProperties": False,
                "properties": {
                    "priority": {"type": "integer", "minimum": 1},
                    "drug": {"type": "string"},
                    "action": {"enum": ACTIONS},
                    "how": {"type": "string"},
                    "replacement": {"type": ["string", "null"]},
                    "monitor": {"type": ["string", "null"]},
                },
            },
        },
    },
}

_JSON_BLOCK = re.compile(r"```json\s*(\{.*?\})\s*```", re.S)


def dumps_compact(obj: dict) -> str:
    """One line per finding / plan step: readable, and far fewer tokens than indent=2."""
    d = lambda x: json.dumps(x, ensure_ascii=False)
    parts = ['{"renal": ' + d(obj.get("renal")) + ","]
    for key in ("findings", "plan"):
        items = obj.get(key, [])
        if not items:
            parts.append(f' "{key}": [],')
        else:
            parts.append(f' "{key}": [')
            parts += ["  " + d(it) + ("," if i < len(items) - 1 else "") for i, it in enumerate(items)]
            parts.append(" ],")
    parts[-1] = parts[-1].rstrip(",")
    return "\n".join(parts) + "\n}"


def render(audit_json: dict, sections_md: str) -> str:
    return "```json\n" + dumps_compact(audit_json) + "\n```\n\n" + sections_md.strip() + "\n"


def parse(completion: str) -> tuple[dict | None, str, list[str]]:
    """Return (json_obj, markdown_rest, errors)."""
    m = _JSON_BLOCK.search(completion)
    if not m:
        return None, completion, ["no_json_block"]
    try:
        obj = json.loads(m.group(1))
    except json.JSONDecodeError as e:
        return None, completion, [f"json_decode: {e.msg}"]
    rest = completion[m.end():].strip()
    errs = []
    v = jsonschema.Draft202012Validator(AUDIT_SCHEMA)
    for err in sorted(v.iter_errors(obj), key=lambda e: list(e.path)):
        errs.append(f"schema: {'/'.join(map(str, err.path))}: {err.message[:120]}")
    for s in SECTIONS:
        if s.lower() not in rest.lower():
            errs.append(f"missing_section: {s}")
    if re.search(r"^\s*\|.*\|\s*$", rest, re.M):
        errs.append("markdown_table_in_sections")
    return obj, rest, errs
