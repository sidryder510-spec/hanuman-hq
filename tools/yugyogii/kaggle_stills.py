#!/usr/bin/env python3
"""Make an episode's missing stills on Kaggle's free GPU (Z-Image-Turbo) and copy them into images/.

  python tools/yugyogii/kaggle_stills.py teams/yugyogii/episodes/hanuman-01 --user <kaggle-username> [--redo 01a,03b] [--dry-run]

Needs KAGGLE_API_TOKEN in the environment (the Kaggle CLI reads it). Free: no card. Never posts anything.
"""
import argparse, json, pathlib, re, subprocess, sys, time, zlib, shutil, tempfile

W, H = 864, 1536  # 9:16, multiples of 16
KERNEL = '''import json, subprocess, sys
subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "-U", "diffusers", "transformers", "accelerate"])
import torch
from diffusers import ZImagePipeline
jobs = json.loads(%r)
pipe = ZImagePipeline.from_pretrained("Tongyi-MAI/Z-Image-Turbo", torch_dtype=torch.bfloat16)
pipe.enable_model_cpu_offload()  # 16 GB T4: weights stream in and out
try:
    pipe.vae.enable_tiling()  # the full-size VAE decode ran out of GPU memory on 7 Dec
except Exception as e:
    print("no vae tiling:", e)
for j in jobs:
    g = torch.Generator("cuda").manual_seed(j["seed"])
    pipe(j["prompt"], height=%d, width=%d, num_inference_steps=8, guidance_scale=0.0, generator=g).images[0].save("/kaggle/working/" + j["name"])
    print("done", j["name"], flush=True)
'''


def jobs_for(ep, img_dir, redo):
    spec, jobs = ep["image_spec"], []
    for line in ep["lines"]:
        for s in line["shots"]:
            name = s["image"]
            if (img_dir / name).exists() and name[:-4] not in redo:
                continue
            char = spec["characters"].get(s.get("character"), "")
            pre = spec["style_prefix"].replace("[CHARACTER BLOCK]", char) if char else spec["style_prefix"].replace("[CHARACTER BLOCK], ", "")
            jobs.append({"name": name, "prompt": f'{pre}, {s["prompt"]}, no symbols', "seed": zlib.crc32(name.encode()) % 10**6})
    return jobs


def kaggle(*a):
    return subprocess.run(["kaggle", *a], capture_output=True, text=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("episode"); ap.add_argument("--user", default="")
    ap.add_argument("--redo", default=""); ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--timeout-min", type=int, default=120)
    a = ap.parse_args()
    ep_dir = pathlib.Path(a.episode); img_dir = ep_dir / "images"; img_dir.mkdir(exist_ok=True)
    ep = json.load(open(ep_dir / "episode.json"))
    jobs = jobs_for(ep, img_dir, set(filter(None, a.redo.split(","))))
    if not jobs:
        print("nothing to make: every still exists"); return
    if not a.user:  # best effort: the new CLI may know the username from the token
        m = re.search(r"username\W+([A-Za-z0-9_-]+)", kaggle("config", "view").stdout)
        a.user = m.group(1) if m else ""
    assert re.fullmatch(r"[A-Za-z0-9_-]+", a.user), "no Kaggle username: put it on the first line of stills.txt"
    slug = f"yy-stills-{ep['id']}"
    work = pathlib.Path(tempfile.mkdtemp(prefix="yy_kernel_"))
    (work / "gen.py").write_text(KERNEL % (json.dumps(jobs), H, W))
    (work / "kernel-metadata.json").write_text(json.dumps({
        "id": f"{a.user}/{slug}", "title": slug, "code_file": "gen.py", "language": "python", "kernel_type": "script",
        "is_private": "true", "enable_gpu": "true", "enable_internet": "true"}))
    print(f"{len(jobs)} stills to make: {', '.join(j['name'] for j in jobs)}")
    if a.dry_run:
        print("dry run: kernel written to", work); return
    r = kaggle("kernels", "push", "-p", str(work)); print(r.stdout, r.stderr)
    if r.returncode: sys.exit("push failed")
    kid, end = f"{a.user}/{slug}", time.time() + a.timeout_min * 60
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
        sys.exit("timed out; the kernel may still be running on Kaggle")
    got = pathlib.Path(tempfile.mkdtemp(prefix="yy_out_"))
    r = kaggle("kernels", "output", kid, "-p", str(got), "--file-pattern", r".*\.png$", "-o"); print(r.stdout, r.stderr)
    missing = [j["name"] for j in jobs if not (got / j["name"]).exists()]
    for j in jobs:
        if (got / j["name"]).exists(): shutil.copy(got / j["name"], img_dir / j["name"])
    with open(img_dir / "PROVENANCE.md", "a") as f:
        f.write(f"\n## Kaggle run {time.strftime('%Y-%m-%d')} (Z-Image-Turbo, diffusers, 8 steps, guidance 0, {W}x{H})\n")
        for j in jobs:
            f.write(f"- {j['name']}: seed {j['seed']}{' MISSING' if j['name'] in missing else ''}\n  prompt: {j['prompt']}\n")
    if missing: sys.exit("missing: " + ", ".join(missing))
    print("all stills made. LOOK AT EVERY ONE before rendering (drifted faces, trident instead of vajra, text in the image).")


if __name__ == "__main__":
    main()
