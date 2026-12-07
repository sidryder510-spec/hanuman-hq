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

w = pathlib.Path(tempfile.mkdtemp())
(w / "probe.py").write_text("import subprocess;print(subprocess.run(['nvidia-smi'],capture_output=True,text=True).stdout)\n")
(w / "kernel-metadata.json").write_text(json.dumps({
    "id": f"{USER}/yy-gpu-probe", "title": "yy-gpu-probe", "code_file": "probe.py", "language": "python",
    "kernel_type": "script", "is_private": "true", "enable_gpu": "true", "enable_internet": "false",
    "machine_shape": "NvidiaTeslaT4"}))
out.append("push: " + k("kernels", "push", "-p", str(w))[-400:])
t0 = time.time()
while time.time() - t0 < 40 * 60:
    time.sleep(60)
    s = k("kernels", "status", f"{USER}/yy-gpu-probe")
    if "QUEUED" not in s.upper():
        out.append(f"probe left the queue after {round((time.time() - t0) / 60)} min: {s[-200:]}")
        break
else:
    out.append("probe still QUEUED after 40 min")
time.sleep(90)
d = pathlib.Path(tempfile.mkdtemp()); k("kernels", "output", f"{USER}/yy-gpu-probe", "-p", str(d), "-o")
out.append("probe output: " + " ".join(p.read_text(errors="ignore")[-800:] for p in d.glob("*.log")))
pathlib.Path("teams/yugyogii/kaggle-probe.txt").write_text("\n".join(out) + "\n")
print("\n".join(out))
