"""Minimal OpenAI-compatible chat client (stdlib only).

Works with Ollama (http://localhost:11434/v1), vLLM (http://host:8000/v1),
LM Studio, llama.cpp server, or any hosted OpenAI-compatible endpoint.
Set DOSECUE_API_KEY if the endpoint needs a key.
"""
from __future__ import annotations

import json
import os
import time
import urllib.request


class ChatClient:
    def __init__(self, base_url: str, model: str, temperature: float = 0.2, max_tokens: int = 4000, timeout: int = 600):
        self.url = base_url.rstrip("/") + "/chat/completions"
        self.model, self.temperature, self.max_tokens, self.timeout = model, temperature, max_tokens, timeout
        self.key = os.environ.get("DOSECUE_API_KEY")

    def __call__(self, messages: list[dict], temperature: float | None = None) -> str:
        body = json.dumps({
            "model": self.model, "messages": messages,
            "temperature": self.temperature if temperature is None else temperature,
            "max_tokens": self.max_tokens,
        }).encode()
        headers = {"Content-Type": "application/json"}
        if self.key:
            headers["Authorization"] = f"Bearer {self.key}"
        for attempt in range(4):
            try:
                req = urllib.request.Request(self.url, data=body, headers=headers)
                with urllib.request.urlopen(req, timeout=self.timeout) as r:
                    return json.loads(r.read())["choices"][0]["message"]["content"]
            except Exception:
                if attempt == 3:
                    raise
                time.sleep(2 ** attempt)
        raise RuntimeError("unreachable")
