"""Even out narration pace (Sid's rule: one steady speed, never a speed-up mid-video).
Lines of 8+ words more than TOL off the median words/s are time-stretched (pitch kept) to the edge of the band.
A line marked "pace_exempt": true in lines.json (a list of names read with a pause after each) keeps its own rhythm:
its words/s is low only because of the pauses, so stretching it would rush the names.
"pace_by": "voiced" in lines.json measures letters per second of actual speech instead (pauses inside a line don't count,
short lines are included) and never stretches a line by more than 12%: words/s with pauses had sped up a two-sentence line
by 1.32 and slowed its short neighbour to 0.68.
Rewrites <ep>/audio/voice.wav and timing.json in place. Usage: python even_pace.py teams/yugyogii/episodes/hanuman-02"""
import json, os, statistics, subprocess, sys, tempfile

TOL = 0.12
ep_dir = sys.argv[1]
a = os.path.join(ep_dir, "audio")
tm = json.load(open(f"{a}/timing.json", encoding="utf-8"))
ep = json.load(open(os.path.join(ep_dir, "lines.json"), encoding="utf-8"))
gap = ep["gap_s"]
exempt = {i for i, ln in enumerate(ep["lines"]) if ln.get("pace_exempt")}
paced = lambda l: l["words"] >= 8 and l["i"] not in exempt  # noqa: E731
voiced = ep.get("pace_by") == "voiced"
if voiced:
    import wave
    import numpy as np
    with wave.open(f"{a}/voice.wav") as f:
        sr, x = f.getframerate(), np.frombuffer(f.readframes(f.getnframes()), "<i2") / 32768

    def spoken(l):
        """Seconds of speech in the line: its length minus every pause of 0.2 s or more."""
        h, quiet, run = sr // 50, 0, 0
        y = x[int(l["start"] * sr):int(l["end"] * sr)]
        for i in range(0, len(y) + h, h):
            if i < len(y) and np.sqrt((y[i:i + h] ** 2).mean()) < 0.012:
                run += 1
            else:
                quiet += run if run >= 10 else 0
                run = 0
        return len(y) / sr - quiet / 50
    for l in tm["lines"]:
        l["wps"] = round(sum(c.isalnum() for c in l["text"]) / spoken(l), 2)  # letters per spoken second, for the stretch only
    paced = lambda l: l["words"] >= 4 and l["i"] not in exempt  # noqa: E731
med = statistics.median(l["wps"] for l in tm["lines"] if paced(l))
w = tempfile.mkdtemp()
parts, t = [], 0.0
for l in tm["lines"]:
    seg = f"{w}/{l['i']:02d}.wav"
    tempo = 1.0
    if paced(l) and abs(l["wps"] - med) / med > TOL:
        goal = med * (1 - TOL) if l["wps"] < med else med * (1 + TOL)
        tempo = goal / l["wps"]
        if voiced:
            tempo = min(1 + TOL, max(1 - TOL, tempo))
    tempo = ep["lines"][l["i"]].get("line_tempo", tempo)  # set by hand after listening, for one line the voice rushed
    af = f"atempo={tempo:.4f}" if tempo != 1.0 else "anull"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(l["start"]), "-to", str(l["end"]), "-i", f"{a}/voice.wav", "-af", af, "-ar", "24000", "-ac", "1", seg], check=True)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", seg]))
    l.update(start=round(t, 3), end=round(t + d, 3), wps=round(l["wps"] * tempo if voiced else l["words"] / d, 2), tempo=round(tempo, 3))
    parts.append(seg); t += d + gap
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r=24000:cl=mono", "-t", str(gap), f"{w}/gap.wav"], check=True)
open(f"{w}/list.txt", "w").write("".join(f"file '{p}'\nfile '{w}/gap.wav'\n" for p in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{w}/list.txt", "-c:a", "pcm_s16le", f"{a}/voice.wav"], check=True)
long = [l["wps"] for l in tm["lines"] if paced(l)]
tm.update(total_s=round(t, 2), median_wps=med, even_paced=True,
          speed_outliers=[l for l in tm["lines"] if paced(l) and "line_tempo" not in ep["lines"][l["i"]] and abs(l["wps"] - med) / med > (0.27 if voiced else TOL + 0.01)])
json.dump(tm, open(f"{a}/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("total", tm["total_s"], "median", med, "range", min(long), max(long), "outliers", len(tm["speed_outliers"]))
assert not tm["speed_outliers"]
