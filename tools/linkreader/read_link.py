"""Link reader: study one public YouTube, Instagram or Facebook video from its link (CI only).

    python tools/linkreader/read_link.py <url> <outdir>

Steps: follow share redirects -> yt-dlp metadata + download (<=720p) -> faster-whisper transcript
-> evenly spaced frames (frame 0 always included) + one contact sheet -> outdir/report.md.
The downloaded video and audio are deleted before the script ends. Output is uploaded by the
workflow as a short-lived Actions artifact, never committed: this repo is public and the videos
are usually other people's. Exit code is 0 even when the download fails, so the report (with the
error) is still uploaded; check the "Status" line in report.md.
"""

from __future__ import annotations

import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import urllib.parse

import requests

ALLOWED = ("youtube.com", "youtu.be", "instagram.com", "facebook.com", "fb.watch")
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0 Safari/537.36")


def allowed(url: str) -> bool:
    p = urllib.parse.urlparse(url)
    host = (p.hostname or "").lower()
    return p.scheme == "https" and any(host == d or host.endswith("." + d) for d in ALLOWED)


def resolve(url: str) -> str:
    """Follow /share/ style redirects. Stays on the allowed hosts; drops tracking queries."""
    if not re.search(r"/share/|fb\.watch", url):
        return url
    try:
        r = requests.get(url, headers={"User-Agent": UA}, allow_redirects=True, timeout=30)
        final = r.url
    except requests.RequestException as e:
        print(f"redirect lookup failed: {e}")
        return url
    if not allowed(final) or re.search(r"/accounts/login|/login", final):
        print(f"redirect went to a login or other page ({urllib.parse.urlparse(final).path}); keeping the original")
        return url
    p = urllib.parse.urlparse(final)
    return urllib.parse.urlunparse((p.scheme, p.netloc, p.path, "", "", ""))


def run(cmd: list[str], **kw) -> subprocess.CompletedProcess:
    print("+", " ".join(cmd[:6]), "..." if len(cmd) > 6 else "")
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def download(url: str, work: pathlib.Path) -> tuple[dict, pathlib.Path | None, str]:
    out = str(work / "video.%(ext)s")
    cmd = ["yt-dlp", "--no-playlist", "--no-progress", "--write-info-json",
           "-f", "b[height<=720]/bv*[height<=720]+ba/b", "--merge-output-format", "mp4",
           "--retries", "2", "-o", out, url]
    p = run(cmd, timeout=240)
    info = {}
    for j in work.glob("*.info.json"):
        info = json.loads(j.read_text())
    vids = [f for f in work.glob("video.*") if f.suffix in (".mp4", ".webm", ".mkv", ".mov")]
    err = "" if p.returncode == 0 else (p.stderr.strip().splitlines() or ["unknown error"])[-1]
    return info, (vids[0] if vids else None), err


def duration(video: pathlib.Path) -> float:
    p = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)])
    try:
        return float(p.stdout.strip())
    except ValueError:
        return 0.0


def transcribe(video: pathlib.Path, work: pathlib.Path, model_name: str) -> tuple[str, list[str]]:
    wav = work / "audio.wav"
    p = run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-ac", "1", "-ar", "16000", str(wav)])
    if p.returncode != 0 or not wav.exists():
        return "", ["(no audio track)"]
    from faster_whisper import WhisperModel
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segs, inf = model.transcribe(str(wav), vad_filter=True, beam_size=1)
    lines = [f"[{s.start:5.1f}-{s.end:5.1f}] {s.text.strip()}" for s in segs]
    wav.unlink(missing_ok=True)
    lang = f"{inf.language} ({inf.language_probability:.0%})"
    return lang, lines or ["(no speech found)"]


def frames(video: pathlib.Path, dur: float, outdir: pathlib.Path) -> list[str]:
    from PIL import Image
    fdir = outdir / "frames"
    fdir.mkdir(parents=True, exist_ok=True)
    n = int(min(16, max(6, dur / 4))) if dur else 8
    times = [0.0] + [round(dur * (i + 0.5) / n, 2) for i in range(n)] if dur else [0.0]
    listed = []
    for i, t in enumerate(times):
        f = fdir / f"f{i:02d}_{t:06.2f}s.jpg"
        run(["ffmpeg", "-y", "-v", "error", "-ss", str(t), "-i", str(video), "-frames:v", "1",
             "-vf", "scale=540:-2", "-q:v", "4", str(f)])
        if f.exists():
            listed.append(f)
    if listed:
        ims = [Image.open(f) for f in listed]
        w, h = ims[0].size
        cols = 4
        rows = (len(ims) + cols - 1) // cols
        tw, th = 270, int(270 * h / w)
        sheet = Image.new("RGB", (cols * tw, rows * th), "black")
        for k, im in enumerate(ims):
            sheet.paste(im.resize((tw, th)), ((k % cols) * tw, (k // cols) * th))
        sheet.save(outdir / "contact_sheet.jpg", quality=80)
    return [f.name for f in listed]


def num(v) -> str:
    return f"{v:,}" if isinstance(v, int) else "n/a"


def main() -> int:
    url, outdir = sys.argv[1].strip(), pathlib.Path(sys.argv[2])
    model_name = os.environ.get("WHISPER_MODEL", "small")
    if model_name not in ("tiny", "base", "small"):
        model_name = "small"
    outdir.mkdir(parents=True, exist_ok=True)
    work = pathlib.Path("/tmp/linkreader")
    shutil.rmtree(work, ignore_errors=True)
    work.mkdir()
    rep = [f"# Link report", "", f"- Link: {url}"]
    if not allowed(url):
        rep += ["- Status: REFUSED (only https YouTube, Instagram and Facebook links)"]
        (outdir / "report.md").write_text("\n".join(rep) + "\n")
        return 0
    final = resolve(url)
    rep.append(f"- Resolved: {final}")
    info, video, err = download(final, work)
    if not video:
        rep += [f"- Status: DOWNLOAD FAILED: {err[:400]}"]
    else:
        rep += ["- Status: OK"]
    if info:
        tags = info.get("tags") or []
        rep += [
            f"- Platform: {info.get('extractor_key')}",
            f"- Account: {info.get('uploader') or info.get('channel')} ({info.get('uploader_id') or info.get('channel_id')})",
            f"- Title: {info.get('title')}",
            f"- Posted: {info.get('upload_date')}",
            f"- Duration: {info.get('duration')} s",
            f"- Views: {num(info.get('view_count'))} · Likes: {num(info.get('like_count'))} · "
            f"Comments: {num(info.get('comment_count'))}",
            f"- Account followers: {num(info.get('channel_follower_count'))}",
            f"- Tags: {', '.join(tags[:20]) if tags else 'none'}",
            "", "## Caption / description", "", (info.get("description") or "(none)").strip()[:4000],
        ]
    if video:
        dur = duration(video)
        lang, lines = transcribe(video, work, model_name)
        names = frames(video, dur, outdir)
        rep += ["", f"## Transcript (whisper {model_name}, language {lang})", "", *lines,
                "", "## Frames", "", "contact_sheet.jpg = all frames in order, 4 per row.",
                *[f"- frames/{n}" for n in names]]
    (outdir / "report.md").write_text("\n".join(rep) + "\n")
    shutil.rmtree(work, ignore_errors=True)  # never keep the video itself
    print("report written; status line:", next(l for l in rep if l.startswith("- Status")))
    return 0


if __name__ == "__main__":
    sys.exit(main())
