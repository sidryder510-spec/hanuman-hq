#!/usr/bin/env python3
"""Turn an episode's stills into moving clips on Modal's GPU (Wan 2.2 TI2V-5B image-to-video). Style-test branch only.

  modal run tools/yugyogii/modal_video.py --episode teams/yugyogii/episodes/style-test-vv1 [--only 01a,02a] [--dry-run]

Same clips.json and model settings as kaggle_video.py; clips land in <episode>/videos/<still>.mp4.
Needs MODAL_TOKEN_ID / MODAL_TOKEN_SECRET. Runs on Modal's free monthly credit; Sid keeps the workspace spend
limit at $0 (or, with no card, Modal's own $1 cap) so nothing is ever charged. One GPU container (L40S unless YY_GPU says otherwise), hard 75-minute cap per run. Never posts anything.
"""
import json, os, pathlib, time, zlib

import modal

W, H, FPS = 480, 832, 24  # 9:16, multiples of 32 (VAE 16 x patch 2)
STEPS, GUIDANCE = 30, 5.0
MID = "Wan-AI/Wan2.2-TI2V-5B-Diffusers"
NEG = "blurry, low quality, distorted face, extra fingers, deformed hands, extra limbs, text, watermark, static frame, jitter"

image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install("torch", "diffusers", "transformers", "accelerate", "ftfy", "imageio", "imageio-ffmpeg", "pillow",
                 "sentencepiece")
    .env({"HF_XET_HIGH_PERFORMANCE": "1"})  # faster weight downloads (Modal's own image-to-video example)
)
app = modal.App("yy-clips-styletest", image=image)


GPU = os.environ.get("YY_GPU", "L40S")  # every Modal GPU needs a card on file (Sid added one with a $0 spend limit, 14 Dec); L40S is 48 GB at ~$2/h. The remote container sees the default, so change both together
BIG = GPU.upper() in ("L40S", "A100", "A100-80GB", "H100")


@app.function(gpu=GPU, timeout=40 * 60)  # caps one run at ~$1.40 of the free credit
def make(jobs: list):  # yields each clip as soon as it is made, so a run cut short by the credit cap keeps what it finished
    import io, tempfile
    import torch
    from PIL import Image
    from diffusers import AutoencoderKLWan, WanImageToVideoPipeline
    from diffusers.utils import export_to_video

    t0 = time.time()
    vae = AutoencoderKLWan.from_pretrained(MID, subfolder="vae", torch_dtype=torch.float32)
    pipe = WanImageToVideoPipeline.from_pretrained(MID, vae=vae, torch_dtype=torch.bfloat16)
    if BIG:
        pipe.to("cuda")
    else:
        pipe.enable_model_cpu_offload()  # 24 GB: text encoder and transformer take turns on the GPU
    pipe.vae.enable_tiling()
    print("model loaded", round(time.time() - t0), "s", flush=True)
    for j in jobs:
        t1 = time.time()
        img = Image.open(io.BytesIO(j["image"])).convert("RGB").resize((W, H))
        g = torch.Generator("cuda").manual_seed(j["seed"])
        frames = pipe(image=img, prompt=j["prompt"], negative_prompt=NEG, height=H, width=W, num_frames=j["frames"],
                      num_inference_steps=STEPS, guidance_scale=GUIDANCE, generator=g).frames[0]
        p = tempfile.mktemp(suffix=".mp4")
        export_to_video(frames, p, fps=FPS)
        print("done", j["name"], round(time.time() - t1), "s", flush=True)
        yield j["name"], pathlib.Path(p).read_bytes()


@app.local_entrypoint()
def main(episode: str, only: str = "", dry_run: bool = False):
    ep_dir = pathlib.Path(episode); out_dir = ep_dir / "videos"; out_dir.mkdir(exist_ok=True)
    spec = json.load(open(ep_dir / "clips.json"))
    pick = set(filter(None, only.split(",")))
    jobs = []
    for c in spec["clips"]:
        stem = c["image"].rsplit(".", 1)[0]
        if pick and stem not in pick:
            continue
        if not pick and (out_dir / f"{stem}.mp4").exists():
            continue
        still = ep_dir / "images" / c["image"]
        assert still.exists(), f"missing still {c['image']}"
        frames = 4 * round(min(c.get("seconds", 4), 4) * FPS / 4) + 1  # Wan wants 4k+1 frames; 4 s max, like Kaggle
        jobs.append({"name": f"{stem}.mp4", "image": still.read_bytes(), "prompt": c["prompt"], "frames": frames,
                     "seed": zlib.crc32(stem.encode()) % 10**6})
    order = [x for x in only.split(",") if x]
    if order:  # make clips in the order given, so the most important ones finish first if the credit runs out
        jobs.sort(key=lambda j: order.index(j["name"][:-4]))
    if not jobs:
        print("nothing to make: every clip exists"); return
    print(f"{len(jobs)} clips to make: {', '.join(j['name'] for j in jobs)}")
    if dry_run:
        return
    got = set()
    try:
        for name, data in make.remote_gen(jobs):
            (out_dir / name).write_bytes(data); got.add(name); print("saved", name, flush=True)
    except Exception as e:  # e.g. the free credit ran out mid-run: keep the clips already saved
        print("run stopped early:", repr(e)[:300], flush=True)
    missing = [j["name"] for j in jobs if j["name"] not in got]
    with open(out_dir / "PROVENANCE.md", "a") as f:
        f.write(f"\n## Modal run {time.strftime('%Y-%m-%d')} (Wan 2.2 TI2V-5B, diffusers, {STEPS} steps, guidance {GUIDANCE}, {W}x{H}, {FPS} fps, {GPU})\n")
        for j in jobs:
            f.write(f"- {j['name']}: seed {j['seed']}, {j['frames']} frames{' MISSING' if j['name'] in missing else ''}\n  prompt: {j['prompt']}\n")
    if missing:
        raise SystemExit("missing: " + ", ".join(missing))
    print("all clips made. WATCH EVERY ONE before editing (warped faces, extra limbs, wrong iconography).")
