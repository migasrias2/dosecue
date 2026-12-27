"""Build web/samples.js (saved Run 5 drafts) and web/engine.json (rules engine for in-browser use)."""
import json, sys
from pathlib import Path
import yaml
HERE = Path(__file__).parent; PKG = HERE.parent / "dosecue"
sys.path.insert(0, str(HERE.parent))
from dosecue import api

TITLES = {"messy-044": "GI bleed on a blood thinner", "messy-013": "Hallucinations with Parkinson's", "messy-014": "Sedation and unsteady gait"}
cases = {c["id"]: c["prompt"] for c in json.load(open(HERE / "samples/cases.json"))}
out = []
for cid, title in TITLES.items():
    text, draft = cases[cid], (HERE / f"samples/{cid}.md").read_text().strip()
    out.append({"id": cid, "title": title, "text": text, "draft": draft, "facts": api.facts(text), "check": api.check(text, draft)})
(HERE / "samples.js").write_text("window.SAMPLES = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")

files = {}
for m in ["__init__", "api", "pipeline", "engine", "safety", "extract", "kb", "renal", "validate", "dataio", "targeted_check", "tapers"]:
    files[f"dosecue/{m}.py"] = (PKG / f"{m}.py").read_text()
for y in ["drugs", "rules"]:  # JSON is valid YAML; the browser uses the small shim below instead of PyYAML
    files[f"dosecue/data/{y}.yaml"] = json.dumps(yaml.safe_load(open(PKG / f"data/{y}.yaml")), ensure_ascii=False)
files["yaml.py"] = "import json\ndef safe_load(s):\n    return json.loads(s if isinstance(s, str) else s.read())\n"
(HERE / "engine.json").write_text(json.dumps(files, ensure_ascii=False, indent=0))
for o in out:
    print(o["id"], [(m["written"], m["dose"], m["level"], o["check"]["suggestions"].get(m["drug"], {}).get("full")) for m in o["facts"]["meds"]], o["facts"]["missing"], o["check"]["extra"], o["check"]["review"], sep="\n  ")
