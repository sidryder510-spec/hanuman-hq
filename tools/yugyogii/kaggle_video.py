#!/usr/bin/env python3
"""Turn an episode's stills into moving clips on Kaggle's free GPU (Wan 2.2 TI2V-5B image-to-video).

  python tools/yugyogii/kaggle_video.py teams/yugyogii/episodes/hanuman-01 [--only 01a,01b] [--dry-run]

Reads <episode>/clips.json: {"user": "<kaggle username>", "clips": [{"image": "01a.png", "prompt": "...", "seconds": 5}]}.
Stills come from images/ (the kernel downloads them from this public repo). Clips land in videos/<still>.mp4.
Needs KAGGLE_API_TOKEN in the environment. Free: no card. Never posts anything.
"""
import argparse, json, pathlib, re, subprocess, sys, time, zlib, shutil, tempfile

REPO_RAW = "https://raw.githubusercontent.com/sidryder510-spec/hanuman-hq/styletest/vv1/"  # style-test branch only, never merged
W, H, FPS = 480, 832, 24  # 9:16, multiples of 32 (VAE 16 x patch 2)
NEG = "blurry, low quality, distorted face, extra fingers, deformed hands, extra limbs, text, watermark, static frame, jitter"
KERNEL = '''import json, subprocess, sys, time
subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "-U", "diffusers", "transformers", "accelerate", "ftfy", "imageio", "imageio-ffmpeg"])
import torch
from diffusers import AutoencoderKLWan, WanImageToVideoPipeline
from diffusers.utils import export_to_video, load_image
jobs = json.loads(%r)
mid = "Wan-AI/Wan2.2-TI2V-5B-Diffusers"
vae = AutoencoderKLWan.from_pretrained(mid, subfolder="vae", torch_dtype=torch.float32)
pipe = WanImageToVideoPipeline.from_pretrained(mid, vae=vae, torch_dtype=torch.bfloat16)
pipe.enable_model_cpu_offload()  # 16 GB T4: weights stream in and out
pipe.vae.enable_tiling()  # decoding all frames at once ran out of GPU memory on 7 Dec
for j in jobs:
    t0 = time.time()
    img = load_image(j["url"]).convert("RGB").resize((%d, %d))
    g = torch.Generator("cuda").manual_seed(j["seed"])
    frames = pipe(image=img, prompt=j["prompt"], negative_prompt=%r, height=%d, width=%d,
                  num_frames=j["frames"], num_inference_steps=30, guidance_scale=5.0, generator=g).frames[0]
    export_to_video(frames, "/kaggle/working/" + j["name"], fps=%d)
    print("done", j["name"], round(time.time() - t0), "s", flush=True)
'''


def kaggle(*a):
    return subprocess.run(["kaggle", *a], capture_output=True, text=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("episode"); ap.add_argument("--only", default="")
    ap.add_argument("--dry-run", action="store_true"); ap.add_argument("--timeout-min", type=int, default=320)
    a = ap.parse_args()
    ep_dir = pathlib.Path(a.episode); out_dir = ep_dir / "videos"; out_dir.mkdir(exist_ok=True)
    spec = json.load(open(ep_dir / "clips.json"))
    only = set(filter(None, a.only.split(",")))
    jobs = []
    for c in spec["clips"]:
        stem = c["image"].rsplit(".", 1)[0]
        if only and stem not in only:
            continue
        if not only and (out_dir / f"{stem}.mp4").exists():
            continue
        assert (ep_dir / "images" / c["image"]).exists(), f"missing still {c['image']}"
        frames = 4 * round(min(c.get("seconds", 4), 4) * FPS / 4) + 1  # shortcut: 4 s max fits a 15 GB T4; longer needs more memory  # Wan wants 4k+1 frames
        jobs.append({"name": f"{stem}.mp4", "url": REPO_RAW + f"{ep_dir.as_posix()}/images/{c['image']}",
                     "prompt": c["prompt"], "frames": frames, "seed": zlib.crc32(stem.encode()) % 10**6})
    if not jobs:
        print("nothing to make: every clip exists"); return
    user = spec.get("user", "")
    assert re.fullmatch(r"[A-Za-z0-9_-]+", user), "put the Kaggle username in clips.json as \"user\""
    slug = f"yy-video-{json.load(open(ep_dir / 'episode.json'))['id']}"
    work = pathlib.Path(tempfile.mkdtemp(prefix="yy_kernel_"))
    (work / "gen.py").write_text(KERNEL % (json.dumps(jobs), W, H, NEG, H, W, FPS))
    (work / "kernel-metadata.json").write_text(json.dumps({
        "id": f"{user}/{slug}", "title": slug, "code_file": "gen.py", "language": "python", "kernel_type": "script",
        "is_private": "true", "enable_gpu": "true", "enable_internet": "true"}))
    print(f"{len(jobs)} clips to make: {', '.join(j['name'] for j in jobs)}")
    if a.dry_run:
        print("dry run: kernel written to", work); return
    r = kaggle("kernels", "push", "-p", str(work)); print(r.stdout, r.stderr)
    if r.returncode: sys.exit("push failed")
    kid, end = f"{user}/{slug}", time.time() + a.timeout_min * 60
    while time.time() < end:
        time.sleep(60)
        out = (kaggle("kernels", "status", kid).stdout or "").upper()
        print(time.strftime("%H:%M"), out.strip()[:120], flush=True)
        if "COMPLETE" in out: break
        if "ERROR" in out or "CANCEL" in out:
            lg = pathlib.Path(tempfile.mkdtemp(prefix="yy_log_")); kaggle("kernels", "output", kid, "-p", str(lg), "-o")
            tail = "".join(p.read_text(errors="ignore")[-3500:] for p in lg.glob("*.log"))
            sys.exit("kernel failed. Log tail:\n" + tail + "\nFull log: kaggle.com/code/" + kid)
    else:
        sys.exit("timed out; the kernel may still be running on Kaggle: kaggle.com/code/" + kid)
    got = pathlib.Path(tempfile.mkdtemp(prefix="yy_out_"))
    r = kaggle("kernels", "output", kid, "-p", str(got), "-o"); print(r.stdout[-2000:], r.stderr[-2000:])
    for p in got.glob("*.log"):
        print("".join(l for l in p.read_text(errors="ignore").splitlines(True) if "done " in l))
    missing = [j["name"] for j in jobs if not (got / j["name"]).exists()]
    for j in jobs:
        if (got / j["name"]).exists(): shutil.copy(got / j["name"], out_dir / j["name"])
    with open(out_dir / "PROVENANCE.md", "a") as f:
        f.write(f"\n## Kaggle run {time.strftime('%Y-%m-%d')} (Wan 2.2 TI2V-5B, diffusers, 30 steps, guidance 5, {W}x{H}, {FPS} fps)\n")
        for j in jobs:
            f.write(f"- {j['name']}: seed {j['seed']}, {j['frames']} frames{' MISSING' if j['name'] in missing else ''}\n  prompt: {j['prompt']}\n")
    if missing: sys.exit("missing: " + ", ".join(missing))
    print("all clips made. WATCH EVERY ONE before editing (warped faces, extra limbs, wrong iconography).")


main()
