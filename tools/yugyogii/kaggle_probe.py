#!/usr/bin/env python3
"""Why do Kaggle GPU jobs never start? Reports the status of the stuck kernels, then pushes a tiny GPU kernel
(nvidia-smi only) and waits up to 40 min for it. Writes teams/yugyogii/kaggle-probe.txt. Free; posts nothing."""
import json, pathlib, subprocess, tempfile, time

USER = "sidbhatt27"
out = [time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime())]


def k(*a):
    r = subprocess.run(["kaggle", *a], capture_output=True, text=True)
    return (r.stdout + r.stderr).strip()


for slug in ("yy-stills-hanuman-01", "yy-video-hanuman-01"):
    out.append(f"{slug}: {k('kernels', 'status', f'{USER}/{slug}')[-300:]}")
out.append("my kernels: " + k("kernels", "list", "--mine", "--page-size", "10")[-1500:])

for slug in ("yy-video-hanuman-01", "yy-stills-hanuman-01", "yy-gpu-probe"):
    d = pathlib.Path(tempfile.mkdtemp()); r = k("kernels", "output", f"{USER}/{slug}", "-p", str(d), "-o")
    logs = " ".join(p.read_text(errors="ignore") for p in d.glob("*.log"))
    out.append(f"--- {slug} output: {r[-300:]}\n{logs[-2500:]}")
pathlib.Path("teams/yugyogii/kaggle-probe.txt").write_text("\n".join(out) + "\n")
print("\n".join(out))
