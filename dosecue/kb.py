"""Knowledge base: drug dictionary, rule tables and text matching helpers."""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

import yaml

DATA_DIR = Path(__file__).parent / "data"


@dataclass
class Drug:
    name: str
    classes: set[str]
    brands: list[str] = field(default_factory=list)
    note: str | None = None


class KB:
    def __init__(self, drugs_path: Path | None = None, rules_path: Path | None = None):
        d = yaml.safe_load(open(drugs_path or DATA_DIR / "drugs.yaml"))
        self.rules = yaml.safe_load(open(rules_path or DATA_DIR / "rules.yaml"))
        self.drugs: dict[str, Drug] = {}
        for name, spec in d["drugs"].items():
            self.drugs[name] = Drug(name, set(spec.get("classes", [])), spec.get("brands", []) or [], spec.get("note"))
        self.combos: dict[str, list[str]] = d.get("combos", {}) or {}

        # alias -> list of generics. Longest aliases first so "tylenol pm" wins over "tylenol".
        alias: dict[str, list[str]] = {}
        for name, drug in self.drugs.items():
            alias[_norm(name)] = [name]
            for b in drug.brands:
                alias.setdefault(_norm(str(b)), [name])
        for combo, parts in self.combos.items():
            alias[_norm(combo)] = list(parts)
        self.alias = alias
        ordered = sorted(alias, key=len, reverse=True)
        pattern = "|".join(_alias_regex(a) for a in ordered)
        self._re = re.compile(rf"(?<![a-z0-9])({pattern})(?![a-z0-9])", re.IGNORECASE)

        self.condition_keywords: dict[str, list[str]] = self.rules["condition_keywords"]
        self.taper_required = set(self.rules["taper"]["required"])
        self.taper_recommended = set(self.rules["taper"]["recommended"])

    # ------------------------------------------------------------------ drugs
    def find_drugs(self, text: str) -> list[tuple[str, int, int]]:
        """Return (generic, start, end) for every drug mention, combos expanded."""
        out = []
        for m in self._re.finditer(text):
            for g in self.alias[_norm(m.group(1))]:
                out.append((g, m.start(), m.end()))
        return out

    def drug_set(self, text: str) -> set[str]:
        return {g for g, _, _ in self.find_drugs(text)}

    def classes_of(self, drug: str) -> set[str]:
        d = self.drugs.get(drug)
        return d.classes if d else set()

    def names_for(self, drug: str) -> list[str]:
        """All surface forms that refer to a generic (generic, brands, combos containing it)."""
        names = [drug] + [str(b) for b in self.drugs[drug].brands] if drug in self.drugs else [drug]
        names += [c for c, parts in self.combos.items() if drug in parts]
        return names

    def mentions(self, text: str, drug: str) -> bool:
        return drug in self.drug_set(text)

    def match(self, drug: str, spec: dict, conditions: set[str] | None = None) -> bool:
        """Does `drug` satisfy a rule spec with classes/drugs and except_* keys?"""
        cls = self.classes_of(drug)
        hit = drug in (spec.get("drugs") or []) or bool(cls & set(spec.get("classes") or []))
        if not hit:
            return False
        if drug in (spec.get("except_drugs") or []):
            return False
        if cls & set(spec.get("except_classes") or []):
            return False
        return True

    def taper_level(self, drug: str) -> str | None:
        cls = self.classes_of(drug)
        if cls & self.taper_required:
            return "required"
        if cls & self.taper_recommended:
            return "recommended"
        return None


def _norm(s: str) -> str:
    return re.sub(r"[\s\-/]+", " ", s.strip().lower())


def _alias_regex(alias: str) -> str:
    # Allow "-", "/" and spaces to vary inside multi-word names.
    parts = re.split(r"[\s\-/]+", alias.strip())
    return r"[\s\-/]+".join(re.escape(p) for p in parts)


@lru_cache(maxsize=1)
def default_kb() -> KB:
    return KB()
