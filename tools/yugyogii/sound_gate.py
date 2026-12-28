"""Says whether a video may be queued or posted: only with a passed sound report for exactly this file (sound_check.py).

Sid, 28 Dec 2026: "Sound hearing check sud be deeply implanted for all videos for channel". Used by queue_long.py and
swap_recut.py before a video is queued, and by meta_post.py and yt_upload.py right before it goes out, so an entry typed
into a queue by hand can't skip it. Standard library only (the posting jobs install nothing).
Videos Sid had approved before the check existed are listed by address in teams/yugyogii/sound/exempt.json and always pass.
shortcut: exempt goes by address, so a re-render under an exempt address isn't caught; all of them are out by 7 Jan 2027.
"""
import glob
import hashlib
import json
import os
import urllib.request

SOUND = "teams/yugyogii/sound"  # relative to the repo root, like the queue paths in the posting scripts


def fetch(url):
    return urllib.request.urlopen(url, timeout=300).read()


def problem(url, data=None, folder=SOUND):
    """"" when the video may go out, else the reason in plain words. data = the file's bytes when already downloaded."""
    try:
        return _problem(url, data, folder)
    except Exception as e:  # never let a video out unchecked, and never let one bad report stop the other posts
        return f"the sound report could not be read ({type(e).__name__}: {e})"


def _problem(url, data, folder):
    if url in json.load(open(os.path.join(folder, "exempt.json"), encoding="utf-8")):
        return ""
    reps = [json.load(open(f, encoding="utf-8")) for f in glob.glob(os.path.join(folder, "*.json")) if not f.endswith("exempt.json")]
    rep = next((r for r in reps if r.get("url") == url), None)
    if not rep:
        return "no sound report yet (run the yugyogii-sound workflow for this episode)"
    if rep["faults"]:
        return "sound faults: " + "; ".join(f"{k} {v}" for k, v in rep["faults"].items())
    if rep["words"]["verdict"] != "PASS" and not rep["words"].get("cleared"):
        return f"words check: {rep['words']['verdict']}"
    if hashlib.sha256(data if data is not None else fetch(url)).hexdigest() != rep["sha256"]:
        return "the video file changed after its sound check; run the check again"
    return ""


def files(entry):
    """Every video file a queue entry would send out (carousels have none)."""
    return [entry[k] for k in ("video", "yt_video") if entry.get(k)]
