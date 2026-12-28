#!/usr/bin/env python3
"""AI listen of finished soundtracks (voice + music + effects), free Gemini key. Reads only; posts nothing.

    python tools/yugyogii/listen_mix.py listen/<dir>

Every *.m4a in the folder gets one blind listen (the model isn't told what to expect), written to <name>.report.md.
If timing.json is there too, each narration line is also cut out of the mix and transcribed blind, then compared with
the script (asr_check.py), so a wrong or missing phrase shows up. asr_check.py alone hears only the bare voice.
28 Dec 2026 trial on the Kaushalya pilot: the word check finds wrong or missing phrases (not cut or drowned words, it fills those in), and the free listen missed a planted click, a burst of
loud music and a two second drop in the voice, and named sounds that aren't there. Faults come from sound_check.py; treat the
listen as an opinion on voice, music and mood only.
An AI listen is not a person's ear.
"""
import base64
import json
import os
import pathlib
import subprocess
import sys
import tempfile
import threading
import time
from concurrent.futures import ThreadPoolExecutor

import requests

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import asr_check  # noqa: E402

LOCK = threading.Lock()
PROMPT = """You are a strict sound engineer and a native Hindi speaker. Listen to this whole soundtrack of a short
Hindi story video: a narrator, music and sound effects. Report only what you really hear. If you are not sure, say so.
If something is fine, say it is fine; do not invent faults. Give times as seconds from the start (for example 63.5).

1. FAULTS: every click, pop, sudden jump in level, cut-off word, missing piece, or place where music or effects cover the
   voice. Time, what you hear, how serious (small / clear / bad). Write "none" if there are none.
2. WORDS: any word a Hindi listener would find wrongly pronounced or hard to understand. Time, the word, what it sounds like.
3. VOICE: does it sound like a person telling a story? Energy, emotion, pauses, pace. Name the flattest and the liveliest
   stretch with times. Is the first sentence gripping?
4. MUSIC: what instruments and mood; does it fit and change with the story; is it too loud, too quiet or repetitive?
5. EFFECTS: list each effect you hear with its time, what it sounds like, and whether it sounds real or cheap/synthetic.
6. SCORE 0-10 for voice, music, effects, balance, and overall, each with one reason. 9 = as good as the best channels.
7. THE THREE CHANGES that would help most, most important first.
"""


def ask(key, models, parts):
    err = ""
    for _ in range(3):  # a busy model answers "high demand" or hangs: go round the list
        for model in models:
            try:
                r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                                  headers={"x-goog-api-key": key}, timeout=150,
                                  json={"contents": [{"parts": parts}], "generationConfig": {"temperature": 0.1}}).json()
                if "error" in r:
                    raise RuntimeError(r["error"].get("message", "")[:160])
                return model, "\n".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]).strip()
            except Exception as e:  # noqa: BLE001
                err = f"{model}: {type(e).__name__} {e}"[:220]
                print(err, flush=True)
        time.sleep(20)
    raise SystemExit(f"no model answered ({err})")


def words(audio, timing, key, models):
    """Blind per-line transcript of the mix; borrows asr_check by giving it a throwaway episode folder."""
    with LOCK, tempfile.TemporaryDirectory() as tmp:  # asr_check.ROOT is shared, so one file at a time
        d = pathlib.Path(tmp) / "teams/yugyogii/episodes/mix/audio"
        d.mkdir(parents=True)
        (d / "timing.json").write_text(timing.read_text())
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(audio), "-ac", "1", "-ar", "24000", str(d / "voice.wav")], check=True)
        asr_check.ROOT = pathlib.Path(tmp)
        for m in models:
            heard = asr_check.safe("mix", key, m)
            if not heard.startswith("ERROR"):
                return f"({m})\n" + asr_check.compare("mix", heard)
        return heard


def main(folder):
    key = os.environ["GEMINI_API_KEY"].strip()
    folder, models = pathlib.Path(folder), asr_check.models(key)
    timing = folder / "timing.json"

    def one(f):
        model, text = ask(key, models, [{"inline_data": {"mime_type": "audio/mp4", "data": base64.b64encode(f.read_bytes()).decode()}},
                                        {"text": PROMPT}])
        rep = f"# AI listen: {f.stem} ({model})\n\n{text}\n"
        if timing.exists():
            rep += f"\n## Words heard through the music, line by line {words(f, timing, key, models)}\n"
        (folder / f"{f.stem}.report.md").write_text(rep)
        print(rep, flush=True)

    with ThreadPoolExecutor(4) as pool:
        list(pool.map(one, sorted(folder.glob("*.m4a"))))


if __name__ == "__main__":
    main(sys.argv[1])
