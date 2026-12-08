#!/usr/bin/env python3
"""Offline self-test: two generated images, silent fake voice, full render + qa.py. No network needed.

  python tools/yugyogii/selftest.py --font <Devanagari .ttf> [--depth-model model.onnx]
"""
import argparse, json, os, subprocess, sys, tempfile
import numpy as np, cv2

here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
import render  # noqa: E402

ap = argparse.ArgumentParser(); ap.add_argument("--font", required=True); ap.add_argument("--depth-model")
a = ap.parse_args()

# unit: the steady-rate gate catches a line spoken 20% faster
mk = lambda i, text, dur: {"id": i, "text": text, "words": [{"start": 0, "end": dur}]}
_, bad = render.speed_report([mk("1", "क" * 20, 2.0), mk("2", "क" * 20, 2.0), mk("3", "क" * 20, 1.6)])
assert bad == ["3"], bad
_, bad = render.speed_report([mk("1", "क" * 20, 2.0), mk("2", "क" * 20, 2.05), mk("3", "क" * 20, 1.95)])
assert bad == [], bad
_, bad = render.speed_report([mk("1", "क" * 20, 2.0), mk("2", "क" * 20, 2.0), mk("3", "क" * 20, 2.6)])
assert bad == [], bad  # a slower line is allowed; only speeding up fails

d = tempfile.mkdtemp(prefix="yy_selftest_"); ep_dir = os.path.join(d, "episodes", "selftest")
os.makedirs(os.path.join(ep_dir, "images"))
yy, xx = np.mgrid[0:1536, 0:864]
sky = np.dstack([40 + 120 * yy / 1536, 60 + 60 * yy / 1536, 140 - 80 * yy / 1536]).astype(np.uint8)  # BGR
a_img = sky.copy(); cv2.circle(a_img, (300, 300), 120, (120, 220, 255), -1)  # sun
cv2.rectangle(a_img, (250, 900), (620, 1536), (30, 60, 120), -1)              # near block
b_img = np.full_like(sky, 20); cv2.ellipse(b_img, (432, 1000), (300, 420), 0, 0, 360, (40, 120, 200), -1)
for i in range(0, 864, 48):
    cv2.line(b_img, (i, 0), (864 - i, 1536), (200, 200, 230), 3)
cv2.imwrite(os.path.join(ep_dir, "images", "a.png"), a_img); cv2.imwrite(os.path.join(ep_dir, "images", "b.png"), b_img)
ep = {"id": "selftest", "hook_text": "इंद्र ने वज्र क्यों चलाया?", "badge": "हनुमान: अनसुनी कथाएँ | एपिसोड 1",
      "description": "दृश्य AI द्वारा बनाए गए चित्र हैं।", "music": "drone",
      "lines": [{"id": "1", "text": "देवराज इंद्र ने एक नन्हे बालक पर वज्र क्यों चलाया?",
                 "shots": [{"image": "a.png", "motion": "impact", "transition": "flash", "fx": ["embers", "rays"]}]},
                {"id": "2", "text": "संस्कृत में जबड़े को कहते हैं हनु और उसी से नाम पड़ा हनुमान", "emphasis": ["हनु"],
                 "shots": [{"image": "b.png", "motion": "orbit", "transition": "whip", "fx": ["dust"]},
                           {"fx_text": "हनु", "transition": "fade", "fx": ["sparks"]}]}]}
json.dump(ep, open(os.path.join(ep_dir, "episode.json"), "w"), ensure_ascii=False)

out = os.path.join(d, "out", "selftest.mp4")
cmd = [sys.executable, os.path.join(here, "render.py"), ep_dir, "--out", out, "--font", a.font, "--fake-tts"]
if a.depth_model:
    cmd += ["--depth-model", a.depth_model]
subprocess.run(cmd, check=True)
r = subprocess.run([sys.executable, os.path.join(here, "qa.py"), out, ep_dir, "--selftest"])
for t in (0.0, 0.5, 4.0, 7.0):  # contact frames for a human look
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", out, "-frames:v", "1", os.path.join(d, f"frame_{t}.png")])

# negative: qa must flag a repeated image (same picture under a second name)
cv2.imwrite(os.path.join(ep_dir, "images", "b2.png"), b_img)
ep["lines"][1]["shots"][1] = {"image": "b2.png"}
json.dump(ep, open(os.path.join(ep_dir, "episode.json"), "w"), ensure_ascii=False)
rep_path = out[:-4] + ".report.json"; rep = json.load(open(rep_path))
rep["shots"][-1]["image"] = "b2.png"; json.dump(rep, open(rep_path, "w"), ensure_ascii=False)
neg = subprocess.run([sys.executable, os.path.join(here, "qa.py"), out, ep_dir, "--selftest"], capture_output=True, text=True)
assert neg.returncode == 1 and "FAIL  no repeated image" in neg.stdout, neg.stdout
print(f"\nSELFTEST {'PASSED' if r.returncode == 0 else 'FAILED'} (negative duplicate check OK). Files in {d}")
sys.exit(r.returncode)
