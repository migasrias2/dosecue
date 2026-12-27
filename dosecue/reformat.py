"""Step 2 — rewrite every completion into the single canonical format.

Modes
  skeleton  no model: JSON block built by the rules engine + the original text
            under "## Summary". Instant; use for inspection or as a fallback.
  llm       call an OpenAI-compatible endpoint (Ollama, vLLM, LM Studio, a
            hosted API) to rewrite each row, then check it against the engine.
            Rows that fail after retries go to failed.jsonl.
  requests  only write the chat requests (requests.jsonl) to run elsewhere,
            e.g. a batch job; re-import with `--mode import --responses file`.
  import    read responses (jsonl with "idx" and "content") and check them.

Usage:
  python -m dosecue.reformat out/validate/clean.jsonl --mode llm \
      --base-url http://localhost:11434/v1 --model qwen3.5:122b-a10b --workers 4
"""
from __future__ import annotations

import argparse
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from . import engine, schema
from .dataio import load_rows, save_jsonl
from .extract import extract_patient
from .kb import default_kb
from .structured import audit_to_json, build_messages, check


def skeleton(prompt: str, original: str, audit: engine.Audit) -> str:
    md = (
        "## Summary\n" + original.strip() +
        "\n\n## Prioritized plan\nSee summary.\n\n## Monitoring and follow-up\nSee summary.\n"
    )
    return schema.render(audit_to_json(audit), md)


def rewrite_one(idx: int, row: dict, args, llm) -> dict:
    kb = default_kb()
    prompt, original = str(row[args.prompt_col]), str(row[args.completion_col])
    audit = engine.run(extract_patient(prompt, kb), kb)
    messages = build_messages(prompt, audit, original)
    errors: list[str] = []
    content = ""
    for attempt in range(args.retries + 1):
        msgs = messages if attempt == 0 else messages + [
            {"role": "assistant", "content": content},
            {"role": "user", "content": "Fix these problems and output the full corrected audit:\n- " + "\n- ".join(errors)},
        ]
        content = llm(msgs)
        errors, warnings, _ = check(content, audit, kb)
        if not errors:
            out = dict(row)
            out[args.completion_col] = content.strip()
            out["_original_completion"] = original
            out["_reformat"] = {"attempts": attempt + 1, "warnings": warnings}
            return {"ok": True, "row": out}
    return {"ok": False, "row": {"idx": idx, "errors": errors, "last": content, **row}}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("input")
    ap.add_argument("--mode", choices=["skeleton", "llm", "requests", "import"], default="skeleton")
    ap.add_argument("--out", default="out/reformat")
    ap.add_argument("--prompt-col", default="enhanced_prompt")
    ap.add_argument("--completion-col", default="enhanced_completion")
    ap.add_argument("--base-url", default="http://localhost:11434/v1")
    ap.add_argument("--model", help="model name on the endpoint (required for --mode llm)")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--retries", type=int, default=2)
    ap.add_argument("--limit", type=int)
    ap.add_argument("--responses", help="for --mode import")
    args = ap.parse_args(argv)

    rows = load_rows(args.input)[: args.limit]
    out = Path(args.out)
    kb = default_kb()

    if args.mode == "skeleton":
        res = []
        for r in rows:
            audit = engine.run(extract_patient(str(r[args.prompt_col]), kb), kb)
            n = dict(r)
            n["_original_completion"] = r[args.completion_col]
            n[args.completion_col] = skeleton(r[args.prompt_col], str(r[args.completion_col]), audit)
            res.append(n)
        save_jsonl(res, out / "skeleton.jsonl")
        print(f"wrote {len(res)} rows -> {out / 'skeleton.jsonl'}")
        return

    if args.mode == "requests":
        reqs = []
        for i, r in enumerate(rows):
            audit = engine.run(extract_patient(str(r[args.prompt_col]), kb), kb)
            reqs.append({"idx": i, "messages": build_messages(r[args.prompt_col], audit, str(r[args.completion_col]))})
        save_jsonl(reqs, out / "requests.jsonl")
        print(f"wrote {len(reqs)} requests -> {out / 'requests.jsonl'}")
        return

    if args.mode == "import":
        responses = {int(x["idx"]): x["content"] for x in load_rows(args.responses)}
        llm_for = lambda i: (lambda _msgs: responses[i])
        results = [rewrite_one(i, r, argparse.Namespace(**{**vars(args), "retries": 0}), llm_for(i))
                   for i, r in enumerate(rows) if i in responses]
    else:
        from .llm import ChatClient

        if not args.model:
            ap.error("--model is required for --mode llm")
        llm = ChatClient(args.base_url, args.model)
        with ThreadPoolExecutor(args.workers) as ex:
            results = list(ex.map(lambda ir: rewrite_one(ir[0], ir[1], args, llm), enumerate(rows)))

    ok = [r["row"] for r in results if r["ok"]]
    bad = [r["row"] for r in results if not r["ok"]]
    save_jsonl(ok, out / "reformatted.jsonl")
    save_jsonl(bad, out / "failed.jsonl")
    print(json.dumps({"ok": len(ok), "failed": len(bad)}))


if __name__ == "__main__":
    main()
