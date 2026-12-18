#!/usr/bin/env python3
"""Automated QA for a rendered YugYogii Short. Prints PASS/FAIL per check, exits 1 on any FAIL.

  python tools/yugyogii/qa.py out/<id>.mp4 teams/yugyogii/episodes/<id> [--selftest]

Reads <mp4 minus .mp4>.report.json written by render.py.
"""
import argparse, glob, json, os, re, statistics, subprocess, sys
import numpy as np, cv2

W, H, FPS = 1080, 1920, 30
SAFFRON = np.array((255, 153, 51))


def phash(path):
    g = cv2.resize(cv2.imread(path, cv2.IMREAD_GRAYSCALE), (32, 32), interpolation=cv2.INTER_AREA).astype(np.float32)
    d = cv2.dct(g)[:8, :8].flatten()[1:]
    return d > np.median(d)


def frame_at(mp4, t):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", mp4, "-frames:v", "1", "-f", "rawvideo",
                          "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(H, W, 3).astype(np.int16)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mp4"); ap.add_argument("episode_dir"); ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args()
    rep = json.load(open(os.path.splitext(a.mp4)[0] + ".report.json", encoding="utf-8"))
    ep = json.load(open(os.path.join(a.episode_dir, "episode.json"), encoding="utf-8"))
    results = []
    check = lambda name, ok, info="": results.append((name, bool(ok), info))

    # 1. container: duration, resolution, fps, pixel format, codec
    pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", a.mp4],
                                   capture_output=True, check=True).stdout)
    v = next(s for s in pr["streams"] if s["codec_type"] == "video")
    dur = float(pr["format"]["duration"])
    num, den = map(int, v["r_frame_rate"].split("/"))
    lim = min(float(ep.get("max_s", 60)), 180.0)  # Shorts default 60 s; a long YouTube cut sets max_s (fix 1: 120-170 s)
    check(f"duration < {lim:g} s", dur < lim, f"{dur:.2f} s")
    check("resolution 1080x1920", (v["width"], v["height"]) == (W, H), f"{v['width']}x{v['height']}")
    check("fps 30", abs(num / den - FPS) < 0.01, f"{num}/{den}")
    check("H.264 yuv420p", v["codec_name"] == "h264" and v["pix_fmt"] == "yuv420p", f"{v['codec_name']} {v['pix_fmt']}")
    check("audio stream present", any(s["codec_type"] == "audio" for s in pr["streams"]))

    # 2. loudness on the delivered file
    err = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", a.mp4, "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    summ = err[err.rfind("Summary:"):]
    li = float(re.search(r"I:\s+(-?[\d.]+) LUFS", summ).group(1))
    tp = float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", summ).group(1))
    check("loudness -14 ±1 LUFS", abs(li + 14) <= 1.0, f"{li} LUFS")
    check("true peak <= -1 dBTP", tp <= -1.0, f"{tp} dBTP")

    # 3. no duplicate images (perceptual hash, this episode and every other episode's images)
    imgs = [os.path.join(a.episode_dir, "images", s["image"]) for s in rep["shots"] if s["image"]]
    hs = {p: phash(p) for p in imgs}
    close = [(os.path.basename(p), os.path.basename(q), int((hs[p] != hs[q]).sum()))
             for i, p in enumerate(imgs) for q in imgs[i + 1:] if (hs[p] != hs[q]).sum() < 10]
    check("no repeated image in episode (pHash distance >= 10)", not close, str(close) if close else f"{len(imgs)} images")
    own = os.path.abspath(a.episode_dir)
    archive = [p for p in glob.glob(os.path.join(os.path.dirname(own), "*", "images", "*"))
               if not os.path.abspath(p).startswith(own + os.sep) and p.lower().endswith((".png", ".jpg", ".jpeg", ".webp"))]
    reused = [(os.path.basename(p), q) for p in imgs for q in archive if (hs[p] != phash(q)).sum() < 10]
    check("no image reused from earlier episodes", not reused, str(reused[:5]) if reused else f"{len(archive)} archived images checked")

    # 4. steady speed: one rate for the episode, no line much faster than the median (words/s)
    paced = [ln for ln in rep["lines"] if not ln.get("short")] or rep["lines"]  # Charon: even_pace gates lines of 8+ words
    med = statistics.median(ln["wps"] for ln in paced)
    worst = max(paced, key=lambda ln: ln["wps"] / med - 1)
    check("one TTS rate for every line", not any("rate" in ln for ln in ep["lines"]), rep["rate"])
    check(f"no line over {rep['speed_tol']:.0%} faster than median", worst["wps"] / med - 1 <= rep["speed_tol"],
          f"median {med:.2f} words/s, fastest line {worst['id']} {worst['wps'] / med - 1:+.1%}")
    check("real voice (Gemini Charon or edge-tts)", rep["tts"] in ("gemini-charon", "edge-tts") or a.selftest, rep["tts"])

    # 5. first frame is not static
    diff = np.abs(frame_at(a.mp4, 0.0) - frame_at(a.mp4, 0.5)).mean()
    check("motion from frame 0 (mean abs diff 0 s vs 0.5 s > 2.0)", diff > 2.0, f"{diff:.2f}")

    # 6. captions are on screen when the report says they are (active word saffron, white text, in the caption band)
    caps = rep["captions"]
    sample = caps[:: max(1, len(caps) // 8)][:8]
    seen = 0
    for c in sample:
        band = frame_at(a.mp4, (c["t0"] + c["t1"]) / 2)[1100:1450]
        sat = (np.abs(band - SAFFRON).max(2) < 30).sum()
        white = (band.min(2) > 235).sum()
        seen += sat > 150 and white > 300
    lines_capped = {ln["id"] for ln in rep["lines"] if any(ln["start"] - .01 <= c["t0"] < ln["end"] for c in caps)}
    check("captions drawn on screen", sample and seen >= 0.75 * len(sample), f"{seen}/{len(sample)} sampled frames")
    check("every line after the hook has captions", len(lines_capped) >= len(rep["lines"]) - 1, f"{len(lines_capped)}/{len(rep['lines'])}")

    # 7. AI disclosure in the description
    check("AI disclosure in description", "AI" in ep.get("description", ""))

    for name, ok, info in results:
        print(f"{'PASS' if ok else 'FAIL'}  {name}  {info}")
    failed = [n for n, ok, _ in results if not ok]
    print(f"\nQA {'PASSED' if not failed else 'FAILED'}: {len(results) - len(failed)}/{len(results)}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
