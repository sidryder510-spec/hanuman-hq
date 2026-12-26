#!/usr/bin/env python3
"""Word times for a take, for when the Gemini listen check is out of free quota or a line boundary looks wrong.

    python tools/yugyogii/word_times.py [--take] <episode-id> [...]      (on a GitHub runner; no key, no cost)

Writes teams/yugyogii/reviews/asr/<episode-id>.words.json: [[start, end, word], ...] as heard, without showing the
model the script. Reads only. --take reads the raw take (audio/take.wav) into <episode-id>.take-words.json instead: use it
to set split.cuts_s in lines.json, then run voice.py again (no new request).
"""
import json
import pathlib
import subprocess
import sys

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[2]
SR = 16000


def chunks(x, least=10.0, pause=0.3):
    """Cut at real pauses into pieces of about `least` seconds: on a whole take the model skips sentences."""
    h = SR // 50
    quiet = np.array([np.sqrt((x[i:i + h] ** 2).mean()) < 0.012 for i in range(0, len(x), h)])
    out, a = [], 0
    for i, q in enumerate(quiet):
        if not q and i and quiet[i - 1]:
            k = i - 1
            while k > 0 and quiet[k - 1]:
                k -= 1
            mid = (k + i) // 2
            if (i - k) * 0.02 >= pause and (mid - a) * 0.02 >= least:
                out.append((a * h, mid * h))
                a = mid
    out.append((a * h, len(x)))
    return out


def main():
    from faster_whisper import WhisperModel
    model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
    take = "--take" in sys.argv
    for ep in [a for a in sys.argv[1:] if a != "--take"]:
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ROOT / "teams/yugyogii/episodes" / ep / "audio" / ("take.wav" if take else "voice.wav")),
                              "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], check=True, capture_output=True).stdout
        x = np.frombuffer(pcm, np.float32)
        words = []
        for a, b in chunks(x):
            segs, _ = model.transcribe(x[a:b], language="hi", word_timestamps=True, condition_on_previous_text=False)
            words += [[round(w.start + a / SR, 2), round(w.end + a / SR, 2), w.word.strip()] for s in segs for w in s.words]
        assert words, f"{ep}: nothing heard"
        out = ROOT / "teams/yugyogii/reviews/asr" / f"{ep}.{'take-' if take else ''}words.json"
        out.write_text("[" + ",\n".join(json.dumps(w, ensure_ascii=False) for w in words) + "]\n")
        print(ep, len(words), "words, last ends", words[-1][1], flush=True)


if __name__ == "__main__":
    main()
