"""Answer the 50 benchmark cases with a model, then grade them.

    python benchmark/run.py --adapter path/to/adapter --name run5     # needs a GPU
    python benchmark/run.py --adapter path/to/adapter --name run5 --no-rules

Answers are saved one by one, so a stopped run carries on where it left off.
"""
import argparse, json, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent), str(HERE.parent / "web")]


def main(generate=None, argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--adapter"); ap.add_argument("--name", default="model"); ap.add_argument("--out", default="out")
    ap.add_argument("--no-rules", action="store_true", help="give the model the raw note, without the verified facts")
    a = ap.parse_args(argv)
    from dosecue.pipeline import postcheck, prepare
    if generate is None:
        from server import load_model
        generate = load_model(a.adapter)
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    f = out / f"{a.name}.jsonl"
    done = {json.loads(l)["id"] for l in f.open()} if f.exists() else set()
    for c in json.loads((HERE / "cases.json").read_text()):
        if c["id"] in done:
            continue
        prompt = c["prompt"] if a.no_rules else prepare(c["prompt"])[0]
        answer = generate(prompt)
        if not a.no_rules:
            answer = postcheck(prompt, answer)[0]
        with f.open("a") as h:
            h.write(json.dumps({"model": a.name, "id": c["id"], "answer": answer}) + "\n")
        print(c["id"], flush=True)
    subprocess.run([sys.executable, str(HERE / "grade.py"), str(f), str(HERE / "gold.jsonl"), str(out / a.name)], check=True)


if __name__ == "__main__":
    main()
