# DoseCue

**Every pill needs a reason to stay.** DoseCue helps a consultant pharmacist review an older patient's medication list. It flags what may no longer help, shows the rule behind each flag and drafts the taper. The pharmacist decides on every line.

> [!WARNING]
> **Research prototype. Not for real patients.** Every case here is made up, and no pharmacist has reviewed the model's answers yet. The rules cover part of the 2023 AGS Beers Criteria, were written from memory and still need checking against the published tables.

## How it works

1. **Rules read the note.** Code pulls out each drug and dose, resolves brand names and typos, works out kidney function and runs the safety rules.
2. **A small model writes the draft.** It gets the note plus those checked facts. The model is Qwen3.5-4B with an 83 MB LoRA adapter trained on [Adaption](https://adaptionlabs.ai) AutoScientist.
3. **Rules check the draft.** They correct known slips and warn about the rest.
4. **The pharmacist decides.** Accept, edit or reject each line, then copy the note.

The model never decides a fact: kidney stages, dose limits and taper requirements all come from code in `dosecue/`.

## Try it

No model or GPU needed. The rules run on your machine, and new cases get live flags. Drafts are saved answers for three sample cases.

```bash
git clone https://github.com/migasrias2/gerirx && cd gerirx
pip install -e .
python web/dev.py          # review app at localhost:5173, landing page at /landing.html
```

To get live drafts, you need a GPU and the adapter. It isn't in this repo yet:

```bash
pip install -e ".[model]"
DOSECUE_ADAPTER=path/to/adapter python web/server.py     # localhost:7860
```

Or use the rules from Python:

```python
from dosecue import api
api.facts("82 yo woman, 54 kg, falls. Meds: Ambien 10 mg qhs, glipizide 5 mg. Creatinine 1.6")
```

## Results so far

50 messy, made-up case notes (typos, brand names, missing labs), graded automatically by `benchmark/grade.py`:

| Setup | Errors found | Tapers given when needed | Answers cut off | Average length |
|---|---|---|---|---|
| Untrained Qwen3.5-4B, no rules | 15 | 22 of 42 | 10 | 1,686 tokens |
| Untrained Qwen3.5-4B + rules | 2 | 38 of 42 | 3 | 1,560 tokens |
| **DoseCue: Run 5 + rules** | **0** | **41 of 42** | **0** | **746 tokens** |

"Errors" are a wrong kidney stage, a sudden stop of a drug that needs a taper, an invented drug, or an answer about the wrong patient.

**Read these with care.** The grader uses the same rules that feed the model its facts, so it can't see mistakes outside those rules. It also counts a taper as given without judging how good the schedule is.

**Taper quality.** A later check (`dosecue/tapers.py`) read 17 benzodiazepine tapers in Run 5's 50 answers. 16 made cuts bigger than 25% in 2 weeks, the limit in the [2025 joint guideline](https://pmc.ncbi.nlm.nih.gov/articles/PMC12463801/) for people who take them regularly. The 17th stopped from a high last step, on a dose the note never gave. The app now shows these warnings beside the drug. The check can't read every way of writing a schedule, so no warning doesn't mean the taper is right.

**What the numbers support.** Most of the safety gain comes from the rules. Training's clear effect is notes less than half as long, in all 50 cases. The gaps between the last two rows in tapers (95% interval: -4 to +19 points), errors and cut-off answers are too small to be sure of with 50 cases.

The first row was run on 7 December with the raw notes. The other two were run on 27 December with the current rules (`benchmark/results/run5_vs_untrained.csv`). An earlier version of the rules gave the untrained model 29 of 42 tapers. In a separate blind review of 10 hard cases, Run 5 averaged 4.15 out of 5 against 3.45 for an earlier adapter, but an AI did that scoring.

## What's here

| Folder | What it holds |
|---|---|
| `dosecue/` | Rules engine, note reader, draft checker and dataset tools |
| `web/` | Review app, landing page and servers |
| `benchmark/` | The 50 cases, answer key, grader and earlier results |
| `training/` | Settings and writing guideline used for Run 5 |
| `docs/` | [Model card](docs/model-card.md) and [data toolkit guide](docs/data-toolkit.md) |
| `tests/` | `pip install -e ".[dev]" && python -m pytest -q tests` |

## Known limits

- Some of the model's tapers are too fast, and it can contradict itself.
- It once stated a patient weight that nobody had written down. The app now warns about that.
- "No flag found" doesn't mean safe.
- A drug counts as stopped only when the note says so clearly. Anything unclear stays on the list.
- Remove names and record numbers before pasting a note.

## Licence

Code: [Apache 2.0](LICENSE). Not affiliated with or endorsed by the American Geriatrics Society. "AGS Beers Criteria" is their registered trademark, and this repo contains short paraphrased rules, not their tables.

Built for Holiday Hacks 2026.
