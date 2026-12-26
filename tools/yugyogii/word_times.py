#!/usr/bin/env python3
"""Word times for a take, for when the Gemini listen check is out of free quota or a line boundary looks wrong.

    python tools/yugyogii/word_times.py <episode-id> [...]      (on a GitHub runner; no key, no cost)

Writes teams/yugyogii/reviews/asr/<episode-id>.words.json: [[start, end, word], ...] as heard, without showing the
model the script. Reads only.
"""
import json
import pathlib
import sys

from faster_whisper import WhisperModel

ROOT = pathlib.Path(__file__).resolve().parents[2]
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
for ep in sys.argv[1:]:
    segs, _ = model.transcribe(str(ROOT / "teams/yugyogii/episodes" / ep / "audio/voice.wav"), language="hi",
                               word_timestamps=True, condition_on_previous_text=False)
    words = [[round(w.start, 2), round(w.end, 2), w.word.strip()] for s in segs for w in s.words]
    assert words, f"{ep}: nothing heard"
    out = ROOT / "teams/yugyogii/reviews/asr" / f"{ep}.words.json"
    out.write_text("[" + ",\n".join(json.dumps(w, ensure_ascii=False) for w in words) + "]\n")
    print(ep, len(words), "words, last ends", words[-1][1], flush=True)
