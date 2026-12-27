"""DoseCue web server. The page, the rules engine and the model all run on this one machine.

    python web/server.py                      # rules engine only (no GPU needed)
    DOSECUE_ADAPTER=path/to/run5 python web/server.py   # with the model

From a notebook that already has a model loaded: create_app(generate) where generate(prompt) -> str.
"""
import os, re, sys, threading
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
sys.path.insert(0, str(Path(__file__).parent.parent))
from dosecue import api

class Case(BaseModel):
    text: str = Field(min_length=1, max_length=12000)

def load_model(adapter: str, base="Qwen/Qwen3.5-4B"):
    import torch
    from peft import PeftModel
    from transformers import AutoModelForImageTextToText, AutoTokenizer
    dev = "cuda" if torch.cuda.is_available() else "cpu"
    dtype = torch.float16 if dev == "cuda" else torch.float32
    tok = AutoTokenizer.from_pretrained(base)
    model = PeftModel.from_pretrained(AutoModelForImageTextToText.from_pretrained(base, dtype=dtype, device_map=dev), adapter).eval()
    def generate(prompt: str) -> str:
        chat = tok.apply_chat_template([{"role": "user", "content": prompt}], tokenize=False, add_generation_prompt=True, enable_thinking=False)
        enc = tok([chat], return_tensors="pt").to(dev)
        with torch.inference_mode():
            out = model.generate(**enc, max_new_tokens=2000, do_sample=False, repetition_penalty=1.05, pad_token_id=tok.pad_token_id or tok.eos_token_id)
        return re.sub(r"<think>.*?</think>", "", tok.decode(out[0, enc["input_ids"].shape[1]:], skip_special_tokens=True), flags=re.S).strip()
    return generate

def create_app(generate=None) -> FastAPI:
    app, lock = FastAPI(title="DoseCue"), threading.Lock()

    @app.get("/api/health")
    def health(): return {"dosecue": True, "model": generate is not None}

    @app.post("/api/facts")
    def facts(c: Case): return api.facts(c.text)

    @app.post("/api/review")
    def review(c: Case):
        if generate is None: raise HTTPException(503, "No model is loaded on this server.")
        with lock:  # one GPU, one review at a time
            draft = generate(api.facts(c.text)["prompt"])
        return api.check(c.text, draft)

    app.mount("/", StaticFiles(directory=Path(__file__).parent, html=True))
    return app

if __name__ == "__main__":
    import uvicorn
    a = os.environ.get("DOSECUE_ADAPTER")
    uvicorn.run(create_app(load_model(a) if a else None), host="127.0.0.1", port=int(os.environ.get("PORT", 7860)))
