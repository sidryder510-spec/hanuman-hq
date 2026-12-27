#!/usr/bin/env python3
"""Re-cut an already voiced YugYogii episode without a new take of the whole script.

Reads <new-episode>/recut.json:
  {"base": "remake-gotra",            # episode whose audio/voice.wav + timing.json are reused
   "inserts": "inserts-2026-12-21a",  # episode holding newly voiced lines (optional)
   "gap_s": 0.45,
   "seq": [{"line": 0}, ...,           # a base line, whole
           {"line": 11, "drop_prefix": true, "text": "..."},   # cut a label such as "हमारी सीख:" up to its first pause
           {"line": 12, "keep_prefix": true, "text": "..."},    # keep a line only up to its first pause
           {"line": 12, "keep_s": [0, 3.1], "text": "..."},     # keep only part of a line (seconds inside the line)
           {"line": 29, "cut_s": [2.5, 5.5], "text": "..."},    # drop the middle; both ends must sit in a pause
           {"insert": 0}],                                       # line 0 of the inserts episode
   "tail_s": 1.2}                                           # optional silence at the end (last line's end includes it)
Writes <new-episode>/audio/voice.wav and audio/timing.json in the shape render expects (same as voice.py), and
<new-episode>/lines.json with the new texts. Inserted lines are stretched (pitch kept) to the base take's median
pace and matched to its loudness, so they don't stand out. Uses only numpy + ffmpeg (free).
"""
import json
import os
import subprocess
import sys
import tempfile

import numpy as np

SR = 24000


def load(path):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(out, dtype=np.int16).astype(np.float32) / 32768.0


def save(path, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", path],
                   input=pcm, check=True)


def stretch(x, tempo):
    if abs(tempo - 1) < 0.01:
        return x
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, "a.wav"), os.path.join(d, "b.wav")
        save(a, x)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a, "-af", f"atempo={tempo:.4f}", b], check=True)
        return load(b)


def rms(x):
    return float(np.sqrt(np.mean(x ** 2)) + 1e-9)


def first_pause(x, min_gap=0.14, thr=0.02, search=0.6):
    """(pause start, speech start) in s of the first pause of min_gap s in the first `search` share of the clip."""
    win = int(0.01 * SR)
    env = np.array([np.max(np.abs(x[i:i + win])) for i in range(0, len(x) - win, win)])
    quiet = env < thr * max(env.max(), 1e-6) * 5
    run = 0
    for i, q in enumerate(quiet[: int(len(quiet) * search)]):
        if q:
            run += 1
        else:
            if run * 0.01 >= min_gap and i * 0.01 > 0.3:
                return (i - run) * 0.01 + 0.05, max(0.0, i * 0.01 - 0.04)
            run = 0
    raise SystemExit("no pause found; give keep_s instead")


def words(t):
    return len([w for w in t.replace(",", " ").replace("।", " ").replace(":", " ").split() if w.strip("?!.")])


def main(ep_dir):
    spec = json.load(open(os.path.join(ep_dir, "recut.json")))
    root = os.path.dirname(os.path.abspath(ep_dir))
    base = os.path.join(root, spec["base"])
    bv = load(os.path.join(base, "audio", "voice.wav"))
    bt = json.load(open(os.path.join(base, "audio", "timing.json")))
    med = bt["median_wps"]
    lev = np.median([rms(bv[int(l["start"] * SR):int(l["end"] * SR)]) for l in bt["lines"]])
    iv = it = None
    if spec.get("inserts"):
        ins = os.path.join(root, spec["inserts"])
        iv = load(os.path.join(ins, "audio", "voice.wav"))
        it = json.load(open(os.path.join(ins, "audio", "timing.json")))
    gap = np.zeros(int(spec.get("gap_s", 0.45) * SR), dtype=np.float32)
    parts, timing, t = [], [], 0.0
    for n, s in enumerate(spec["seq"]):
        if "line" in s:
            l = bt["lines"][s["line"]]
            x = bv[int(l["start"] * SR):int(l["end"] * SR)]
            text, tempo = s.get("text", l["text"]), l.get("tempo", 1.0)
            if s.get("drop_prefix"):
                cut = first_pause(x)[1]
                print(f"line {s['line']}: prefix dropped, first {cut:.2f}s")
                x = x[int(cut * SR):]
                if "text" not in s and ":" in text:  # the caption loses the spoken label too
                    text = text.split(":", 1)[1].strip()
            if s.get("keep_prefix"):
                cut = first_pause(x, search=s.get("search", 0.6))[0]
                print(f"line {s['line']}: kept up to the first pause, {cut:.2f}s")
                x = x[:int(cut * SR)]
            if "keep_s" in s:
                a, b = s["keep_s"]
                x = x[int(a * SR):int(b * SR)]
            if "cut_s" in s:
                a, b = s["cut_s"]
                x = np.concatenate([x[:int(a * SR)], x[int(b * SR):]])
            src = f"{spec['base']}#{s['line']}"
        else:
            l = it["lines"][s["insert"]]
            x = iv[int(l["start"] * SR):int(l["end"] * SR)]
            text = l["text"]
            wps = l["words"] / (len(x) / SR)
            tempo = float(np.clip(med / wps, 0.9, 1.15))
            x = stretch(x, tempo) * (lev / rms(x))
            src = f"{spec['inserts']}#{s['insert']}"
        fade = int(0.012 * SR)
        x = x.copy()
        x[:fade] *= np.linspace(0, 1, fade)
        x[-fade:] *= np.linspace(1, 0, fade)
        d = len(x) / SR
        nw = l["words"] if text == l["text"] else words(text)
        timing.append({"i": n, "start": round(t, 3), "end": round(t + d, 3), "words": nw,
                       "wps": round(nw / d, 2), "text": text, "tempo": round(tempo, 3), "from": src})
        parts += [x, gap]
        t += d + len(gap) / SR
    tail = spec.get("tail_s", 0)
    if tail:  # silence after the last line so on-screen comment options can be read; the last line's end covers it
        parts[-1] = np.zeros(int(tail * SR), dtype=np.float32)
        timing[-1]["end"] = round(timing[-1]["end"] + tail, 3)
    else:
        parts = parts[:-1]
    audio = np.concatenate(parts)
    os.makedirs(os.path.join(ep_dir, "audio"), exist_ok=True)
    save(os.path.join(ep_dir, "audio", "voice.wav"), audio)
    total = round(len(audio) / SR, 2)
    full = [x["wps"] for x in timing if x["words"] >= 8]
    json.dump({"total_s": total, "median_wps": round(float(np.median(full or [med])), 2), "voice": bt["voice"], "rate": bt.get("rate", ""),
               "mode": "recut", "recut_of": spec["base"], "lines": timing, "speed_outliers": [], "even_paced": True},
              open(os.path.join(ep_dir, "audio", "timing.json"), "w"), ensure_ascii=False, indent=1)
    lj = json.load(open(os.path.join(base, "lines.json")))
    lj.update({"id": os.path.basename(os.path.abspath(ep_dir)), "recut_of": spec["base"],
               "lines": [{"src": x["from"], "text": x["text"]} for x in timing]})
    lj.update(spec.get("lines_json", {}))
    json.dump(lj, open(os.path.join(ep_dir, "lines.json"), "w"), ensure_ascii=False, indent=1)
    for x in timing:
        print(f"{x['i']:2d} {x['start']:6.2f}-{x['end']:6.2f} {x['wps']:.2f} {x['from']:28s} {x['text']}")
    print("total", total)


if __name__ == "__main__":
    main(sys.argv[1])
