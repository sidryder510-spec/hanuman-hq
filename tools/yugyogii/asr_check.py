#!/usr/bin/env python3
"""Listen check for narration (free Gemini key, text model, not the TTS quota).

    python tools/yugyogii/asr_check.py <episode-id> [...]

Sends each episode's audio/voice.wav with its expected lines (timing.json) to a Gemini Flash model and writes
teams/yugyogii/reviews/asr/<episode-id>.md: what is actually heard per line, and any line whose words are cut,
missing or extra. Used by the Independent Reviewer on re-cuts (recut.py), because a cut in the wrong place can
drop a word that the waveform alone doesn't show. Reads only; posts nothing.
"""
import base64
import json
import os
import pathlib
import sys

import requests

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from linkreader.read_link import gemini_model  # noqa: E402  (picks the newest Flash text model)

ROOT = pathlib.Path(__file__).resolve().parents[2]
PROMPT = """You are checking a Hindi narration track against its script. Listen carefully.
Expected lines (index, start-end seconds, text):
{lines}

Answer in plain text, two parts:
1. HEARD: for every expected line index, the exact words you hear in that time span, in Devanagari.
2. CHECK: for every line, "OK" if the heard words match the expected text (small spelling differences are fine), otherwise
   say exactly what differs: a word cut off at the start or end, a missing word, an extra word, a word from another line,
   or a click/jump in the audio. End with one line "VERDICT: PASS" if every line is OK, else "VERDICT: FIX lines ...".
"""


def check(ep: str, key: str, model: str) -> str:
    d = ROOT / "teams/yugyogii/episodes" / ep
    t = json.loads((d / "audio/timing.json").read_text())
    lines = "\n".join(f"{x['i']}: {x['start']:.2f}-{x['end']:.2f} {x['text']}" for x in t["lines"])
    audio = base64.b64encode((d / "audio/voice.wav").read_bytes()).decode()
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/wav", "data": audio}},
                                    {"text": PROMPT.format(lines=lines)}]}],
            "generationConfig": {"temperature": 0.1}}
    r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                      headers={"x-goog-api-key": key}, json=body, timeout=300).json()
    if "error" in r:
        return f"ERROR {model}: {r['error'].get('message', '')[:300]}"
    return "\n".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]).strip()


def models(key):
    ms = requests.get("https://generativelanguage.googleapis.com/v1beta/models", timeout=60,
                      headers={"x-goog-api-key": key}, params={"pageSize": 200}).json().get("models", [])
    bad = ("tts", "image", "live", "audio", "embedding", "robotics", "computer")
    ok = [m["name"].split("/", 1)[1] for m in ms if "flash" in m["name"] and "generateContent" in m.get("supportedGenerationMethods", [])
          and not any(b in m["name"] for b in bad)]
    first = gemini_model(key)
    return ([first] if first else []) + [m for m in ok if m != first and "lite" not in m][:3]


def main(eps):
    key = os.environ["GEMINI_API_KEY"].strip()
    cands = models(key)
    out = ROOT / "teams/yugyogii/reviews/asr"
    out.mkdir(parents=True, exist_ok=True)
    for ep in eps:
        assert ep.replace("-", "").isalnum(), ep
        for model in cands:  # a busy model answers "high demand": try the next one
            res = check(ep, key, model)
            if not res.startswith("ERROR"):
                break
        (out / f"{ep}.md").write_text(f"# Listen check: {ep} ({model})\n\n{res}\n")
        print(f"== {ep}\n{res[-400:]}")


if __name__ == "__main__":
    main(sys.argv[1:])
