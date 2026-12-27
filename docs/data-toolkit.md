# Data toolkit

Deterministic tooling for the polypharmacy fine-tuning dataset. It covers three jobs:

1. **Validate**: check every row against a rules engine. It fixes wrong CKD stage labels and drops or flags dangerous rows.
2. **Reformat**: rewrite every completion into one format: a JSON audit block plus three fixed markdown sections, with no tables.
3. **Generate**: create new synthetic cases whose correct answers ("gold labels") are computed by the engine. Use them to grow the dataset (Adaption needs 12k+ rows for DPO) and to build the benchmark.

The model never decides a fact. Kidney function, Beers flags, cascades and taper requirements all come from code in `dosecue/`.

```
pip install pyyaml jsonschema        # pytest for the tests
python -m pytest -q tests
PYTHONPATH=. python tests/inject_eval.py --n 1000   # validator detection test
```

## 1. Validate

```
python -m dosecue.validate data.jsonl --out out/validate \
    --prompt-col enhanced_prompt --completion-col enhanced_completion
```
Input can be `.jsonl`, `.json`, `.csv` or `.parquet`. Outputs:

| file | content |
|---|---|
| `summary.md` / `summary.json` | counts by status, error type and format; finding recall |
| `report.csv` | one line per row: status, errors, details, eGFR, CKD stage, CrCl |
| `clean.jsonl` | rows with status pass / fixed / review, with the stage fix applied |
| `dropped.jsonl` | rows to remove (or repair by hand) |
| `engine_audits.jsonl` | the engine's full audit for every row (the gold labels) |

Checks:

| error | meaning | outcome |
|---|---|---|
| `ckd_stage_mismatch` | patient's stage contradicts the eGFR (e.g. eGFR 30 labelled stage 4; KDIGO says G3b) | auto-fixed when the eGFR is given in the prompt |
| `hallucinated_action` | completion stops, tapers or reduces a drug the patient isn't taking | drop |
| `abrupt_stop` | a drug that needs tapering (benzodiazepine, Z-drug, beta-blocker, gabapentinoid, opioid, antidepressant, antipsychotic, clonidine, steroid…) is stopped and never tapered | drop |
| `missed_high` | a high-severity engine finding is never mentioned | review (drop if 3 or more) |
| `egfr_misquoted`, `crcl_off` | numbers restated differently from the prompt | warning only |

General statements such as "avoid NSAIDs in CKD stage 4 or higher" or "CrCl <30" are recognised as rules, not as claims about the patient, so they aren't flagged.

## 2. Reformat

```
# instant, no model: JSON from the engine + the original text as the summary
python -m dosecue.reformat out/validate/clean.jsonl --mode skeleton

# real rewrite with any OpenAI-compatible endpoint (Ollama, vLLM, LM Studio, hosted API)
python -m dosecue.reformat out/validate/clean.jsonl --mode llm \
    --base-url http://localhost:11434/v1 --model <model-name> --workers 4

# or export requests, run them anywhere, and import the answers ({"idx", "content"} per line)
python -m dosecue.reformat out/validate/clean.jsonl --mode requests
python -m dosecue.reformat out/validate/clean.jsonl --mode import --responses answers.jsonl
```
Every rewritten row is checked again before it's kept. The checks are:
- the schema and the three required sections;
- renal values that match the engine;
- every high-severity finding present, with its rule ID;
- no drug outside the medication list;
- every drug that needs tapering has a taper with a schedule;
- the same text checks as step 1.

When a check fails, the model gets the list of errors and tries again (`--retries`, default 2). Rows that still fail go to `failed.jsonl`.

Use a big **open-weights** model for the rewrite, such as a large Qwen 3.5 or gpt-oss-120b. Many closed APIs' terms forbid using their output to train competing models.

Output format (`dosecue/schema.py`):
````
```json
{"renal": {"egfr": 30.0, "ckd_stage": "G3b", "crcl": 29.5, "crcl_method": "..."},
 "findings": [ {"drugs": [...], "rule_id": "B5-OPIOID-BZD", "category": "beers_ddi", "severity": "high", "criterion": "...", "evidence": "...", "action": "taper"}, ...],
 "plan": [ {"priority": 1, "drug": "lorazepam", "action": "taper", "how": "reduce 25% every 2 weeks", "replacement": null, "monitor": "..."} ]
}
```
## Summary
## Prioritized plan
## Monitoring and follow-up
````

## 3. Generate

```
python -m dosecue.generate --n 3000 --seed 7 --out out/generated          # cases + gold + requests
python -m dosecue.generate --n 3000 --mode llm --base-url ... --model ...  # + completions, checked
```
The default mix is 50% mixed, 15% boundary labs (eGFR exactly 15/29/30/44/45/59/60), 10% clean, 10% decoys and 15% cascades. Change it with `--mix`.
- **Clean** cases have no flags at all, which tests over-flagging.
- **Decoys** look risky but aren't: aspirin with prior MI or stroke, metoclopramide for gastroparesis, an antipsychotic for schizophrenia.

Every case keeps `gold` (the engine's audit) and `tags`, so the same files can serve as the benchmark answer key.

## Adapting to your real data

`dosecue/extract.py` was written without seeing your `enhanced_prompt` text. After the first validate run, check `summary.md`:
- **`unparsed` > 0:** the medication list wasn't found. Add your header wording to `MED_HEADER`.
- **Many `missed_high` on rows that look right:** a drug brand or alias is missing from `data/drugs.yaml`, or a rule is stricter than your data's convention. Read `details` in `report.csv`.

Edit `data/drugs.yaml` to add drugs, brands and combination products. Edit `data/rules.yaml` to add rules. Code changes aren't needed for either.

## Limits (read before training or demoing)

- **The rules are a demo subset of the 2023 AGS Beers Criteria, written from memory.** Check each one against the published tables before relying on it. Clinical behaviour should be signed off by a pharmacist.
- **Licensing:** "AGS Beers Criteria®" is a registered trademark. Check licensing with AGS before you publish the full tables in an open repository.
- **Weak spots:**
  - doses are read from the note for some drugs only, so an unusual wording can be missed;
  - PPI duration is unknown, so PPIs are flagged at low severity "verify duration";
  - cascades are flagged as *possible*, because the data has no prescribing timeline;
  - creatinine clearance uses actual body weight.
- **Recall** in step 1 is a drug-mention proxy (was the drug discussed at all), not proof the finding was explained correctly.
- **Validator test:** on 1,000 synthetic rows with injected errors, it caught 100% of each injected error type, with no false positives on the clean rows. Real model-written text is messier, so spot-check `report.csv` on your data.

## Facts-in-prompt pipeline (`dosecue/pipeline.py`)

The rules engine reads the case before the model does:

```python
from dosecue.pipeline import prepare, postcheck
prompt, info = prepare(case_text)      # adds a verified facts block: brand names -> generics, fixed typos,
                                       # eGFR / CKD stage / CrCl, Beers and renal findings, cascades, taper list
answer = your_model(prompt)
answer, issues = postcheck(case_text, answer)   # fixes "Zestril (losartan)" and wrong CKD stages, lists the rest
```

Command line: `echo "case text" | python -m dosecue.pipeline`
