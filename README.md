# DoseCue

**Get better at polypharmacy.** DoseCue is practice for doctors and doctors in training. You open a made-up patient with a messy medication list, make your own call on every drug, then compare it with safety rules and a drafted plan.

![DoseCue landing page](docs/screenshot.png)

> [!WARNING]
> **Practice prototype. Not for real patients.** Every case is made up. No doctor or pharmacist has reviewed the model's answers yet. The rules cover part of the 2023 AGS Beers Criteria, were written from memory and still need checking against the published tables.

## Why

Reviewing a long medication list is hard to practise. Real charts are messy, and a textbook question tells you what to look for. DoseCue gives you the mess first: typos, brand names, missing labs, one drug treating another drug's side effect. You decide before you see any flags.

## How a case works

1. **First priority.** Read the note and say what you would deal with first.
2. **Reflection.** A few questions to make you look again. Nothing is marked right or wrong.
3. **Medications.** One drug at a time: how risky is it, what would you do, and why?
4. **Compare.** Your answers appear beside the rules, and the drafted plan if the case has one. Keep yours or change it, then copy a practice note.

There is no score. Neither the rules nor the draft is a verified answer, and finding the draft's mistakes is part of the practice.

## Try it

You need Python 3.10 or newer. There is nothing to install.

```bash
git clone https://github.com/migasrias2/gerirx && cd gerirx
python3 web/dev.py
```

This opens the landing page at `localhost:5173`. The app is at `/app.html`.

There are 100 made-up cases, sorted by topic. All of them have the safety rules, and three also have a saved model draft. The other 97 were written with an AI assistant and checked by the rules engine, not by a clinician. They live in `web/samples/library.txt`.

You can also paste a case you made up under **New patient**. The rules check it in your browser, so the note isn't sent anywhere, but it won't get a draft. That step needs an internet connection the first time, to download the software that runs the rules.

<details>
<summary>Live drafts from the model</summary>

You need a GPU and the trained adapter, which isn't in this repo yet.

```bash
pip install -e ".[model]"
DOSECUE_ADAPTER=path/to/adapter python web/server.py     # localhost:7860
```
</details>

<details>
<summary>The rules from Python</summary>

```bash
pip install -e .
```
```python
from dosecue import api
api.facts("82 yo woman, 54 kg, falls. Meds: Ambien 10 mg qhs, glipizide 5 mg. Creatinine 1.6")
```
</details>

## How it's built

- **Rules read the note.** Code picks out each drug and dose, resolves brand names and typos, works out kidney function and runs the safety rules.
- **A small model writes the draft.** It gets the note plus those checked facts. It is Qwen3.5-4B with an 83 MB LoRA adapter, trained on 6,389 made-up cases with [Adaption](https://adaptionlabs.ai) AutoScientist.
- **Rules check the draft.** They correct slips they know and warn about others.

Kidney stages, dose limits and which drugs need a taper all come from code in `dosecue/`, not from the model. On the website the drafts are saved ones, so no model runs there.

## How good are the drafts?

We tested 50 messy, made-up notes and graded them automatically with `benchmark/grade.py`:

| Setup | Errors found | Tapers given when needed | Answers cut off | Average length |
|---|---|---|---|---|
| Untrained Qwen3.5-4B, no rules | 15 | 22 of 42 | 10 | 1,686 tokens |
| Untrained Qwen3.5-4B + rules | 2 | 38 of 42 | 3 | 1,560 tokens |
| **DoseCue: Run 5 + rules** | **0** | **41 of 42** | **0** | **746 tokens** |

"Errors" are a wrong kidney stage, a sudden stop of a drug that needs a taper, an invented drug, or an answer about the wrong patient.

**What this supports.** Most of the safety gain comes from the rules. What training clearly did was cut the length of the notes by about half, in all 50 cases. The other gaps between the last two rows are too small to be sure of.

**What it doesn't.**

- The grader uses the same rules that feed the model, so it can't see mistakes outside them. We already know the rules miss some emergencies, such as muscle breakdown from simvastatin with clarithromycin.
- In 5 of the 50 notes, DoseCue also stopped a drug the answer key had not flagged.
- Counting a taper says nothing about its quality. We could check 17 benzodiazepine tapers, and 16 cut more than 25% in 2 weeks, the limit in the [2025 joint guideline](https://pmc.ncbi.nlm.nih.gov/articles/PMC12463801/) for people who take them regularly.

The first row was run on 7 December on the raw notes. The other two were run on 27 December with the current rules. Details are in the [model card](docs/model-card.md) and `benchmark/results/`.

## Known limits

- "No flag found" doesn't mean safe.
- Some tapers are too fast. The app warns about the ones it can read, which isn't all of them.
- The model can state something the note never said, such as a weight. The app tries to catch this.
- Without an account, progress stays in the browser tab and is gone when you close it. Signed in, answers on the practice cases are saved to your account. Patients you add always stay in the tab.
- Never paste anything from a real chart.

## What's here

| Folder | What it holds |
|---|---|
| `web/` | Landing page (`index.html`), app (`app.html`), its frame and pages (`shell.css`, `sidebar.js`, `home.js`), saving to an account (`sync.js`), guided tutorial (`tutorial.js`), account page (`login.html`, `login.js`, `auth.js`), profile and settings (`profile.js`) and local servers |
| `supabase/migrations/` | The two database tables, `profiles` and `case_progress`, with rules that limit each person to their own rows |
| `dosecue/` | Rules engine, note reader, draft checker and dataset tools |
| `benchmark/` | The 50 cases, answer key, grader and results |
| `training/` | Settings and writing guideline used for Run 5 |
| `docs/` | [Model card](docs/model-card.md) and [data toolkit guide](docs/data-toolkit.md) |
| `tests/` | `pip install -e ".[dev]" && python -m pytest -q tests` |

## Deploy

The site is plain files in `web/`, with no build step and no secret keys. Accounts use Supabase Auth: the project address and its public key are in `web/auth.js`, and the demo works without an account. On Vercel, import the repo and press Deploy: `vercel.json` has the settings. Any other static host works too if you point it at `web/`.

If you change the rules or the cases, run `python web/build.py` first (it needs `pyyaml`) so the browser gets the new version.

## Licence

Code: [Apache 2.0](LICENSE). Not affiliated with or endorsed by the American Geriatrics Society. "AGS Beers Criteria" is their registered trademark, and this repo contains short paraphrased rules, not their tables.

Built for [Agora EdTech Sprint](https://agora-edtech-sprint-hcm.devpost.com/) and Holiday Hacks 2026.
