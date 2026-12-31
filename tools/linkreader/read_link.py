"""Link reader: study one public YouTube, Instagram or Facebook video from its link (CI only).

    python tools/linkreader/read_link.py <url> <outdir>

Steps: follow share redirects -> yt-dlp metadata + download (<=720p) -> faster-whisper transcript
-> evenly spaced frames (frame 0 always included) + one contact sheet, motion sheets (2 frames a second), a picture of
the sound, measured cuts -> Gemini (GEMINI_API_KEY, free tier) watches and hears the file: motion, look, music, effects,
voice -> counts and the comments the platform shows without a login -> outdir/report.md, which opens with what was and
wasn't read.
Fallbacks when the plain download is refused (data-centre IPs are often blocked):
  Instagram: metadata-only yt-dlp (gives the account) -> official Graph API business discovery
             (YugYogii's Meta token, else Mira's) for the post's media_url -> the post's public embed page.
  YouTube:   official Data API metadata (YT_API_KEY) + Gemini watching the public video by URL
             (GEMINI_API_KEY, free tier): transcript, shot-by-shot visuals, on-screen text.
The downloaded video and audio are deleted before the script ends. Output is uploaded by the
workflow as a short-lived Actions artifact, never committed: this repo is public and the videos
are usually other people's. Exit code is 0 even when the download fails, so the report (with the
error) is still uploaded; check the "Status" line in report.md.
"""

from __future__ import annotations

import base64
import json
import os
import pathlib
import re
import shutil
import statistics
import subprocess
import sys
import time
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


def ytdlp(url: str, work: pathlib.Path, meta_only: bool = False) -> tuple[dict, str]:
    out = str(work / "video.%(ext)s")
    cmd = ["yt-dlp", "--no-playlist", "--no-progress", "--write-info-json", "--retries", "2", "-o", out]
    cmd += (["--skip-download", "--ignore-no-formats-error"] if meta_only else
            ["-f", "b[height<=720]/bv*[height<=720]+ba/b", "--merge-output-format", "mp4"])
    p = run(cmd + [url], timeout=240)
    info = {}
    for j in work.glob("*.info.json"):
        info = json.loads(j.read_text())
    err = "" if p.returncode == 0 else (p.stderr.strip().splitlines() or ["unknown error"])[-1]
    return info, err


def video_file(work: pathlib.Path) -> pathlib.Path | None:
    vids = [f for f in work.glob("video.*") if f.suffix in (".mp4", ".webm", ".mkv", ".mov")]
    return vids[0] if vids else None


def fetch_file(src: str, dest: pathlib.Path, min_bytes: int = 10_000) -> bool:
    try:
        with requests.get(src, headers={"User-Agent": UA}, stream=True, timeout=120) as r:
            r.raise_for_status()
            with open(dest, "wb") as f:
                for chunk in r.iter_content(1 << 20):
                    f.write(chunk)
        return dest.stat().st_size > min_bytes
    except requests.RequestException as e:
        print(f"media fetch failed: {type(e).__name__}")
        return False


def ig_shortcode(url: str) -> str | None:
    m = re.search(r"instagram\.com/(?:[^/]+/)?(?:reel|reels|p|tv)/([A-Za-z0-9_-]+)", url)
    return m.group(1) if m else None


GRAPH = "https://graph.facebook.com/v25.0"
# Meta Page tokens tried in order; the first whose Page has a linked Instagram account is used.
# YugYogii's publish token comes first (Sid's yes, Dec 13 2026); it is only read, never posted with.
TOKEN_VARS = ("META_PUBLISH_TOKEN_YUGYOGI", "META_PAGE_TOKEN_YUGYOGI", "META_PAGE_TOKEN_MIRA")
_TOKEN: tuple[str, str] | None = None


def meta_token() -> tuple[str, str] | None:
    """(token, our Instagram account id) for Graph lookups, or None."""
    global _TOKEN
    if _TOKEN:
        return _TOKEN
    for var in TOKEN_VARS:
        tok = os.environ.get(var, "").strip()
        if not tok:
            continue
        try:
            me = requests.get(f"{GRAPH}/me", timeout=60, params={
                "access_token": tok, "fields": "instagram_business_account{id}"}).json()
            _TOKEN = (tok, me["instagram_business_account"]["id"])
            print(f"graph: using {var}")
            return _TOKEN
        except (requests.RequestException, KeyError, ValueError):
            print(f"graph: {var} has no usable Instagram account")
    print("graph: no usable Meta token (" + ", ".join(TOKEN_VARS) + ")")
    return None


def ig_oembed_author(code: str) -> str | None:
    """The post's @handle from Meta's official oEmbed endpoint, when yt-dlp could not get it."""
    t = meta_token()
    if not t:
        return None
    try:
        body = requests.get(f"{GRAPH}/instagram_oembed", timeout=60, params={
            "access_token": t[0], "url": f"https://www.instagram.com/p/{code}/",
            "fields": "author_name"}).json()
    except (requests.RequestException, ValueError):
        return None
    if "error" in body:
        print("oembed: " + body["error"].get("message", "error")[:160])
        return None
    name = body.get("author_name")
    return name if name and re.fullmatch(r"[A-Za-z0-9_.]+", name) else None


def ig_graph_media(username: str, code: str) -> dict | None:
    """Official route: business discovery lists a business/creator account's posts with media_url."""
    t = meta_token()
    if not t:
        return None
    tok, ig_id = t
    try:
        fields = ("media_url,thumbnail_url,permalink,caption,like_count,comments_count,media_type,"
                  "media_product_type,timestamp,children{media_type,media_url,thumbnail_url}")
        after = ""
        # public counts (shares and saves are owner-only); an unsupported field fails the whole request, so ask for fewer
        extras = [",view_count,reposts_count", ""]
        for _ in range(7):  # up to ~150 recent posts, plus one retry
            page = f".after({after})" if after else ""
            body = requests.get(f"{GRAPH}/{ig_id}", timeout=60, params={
                "access_token": tok,
                "fields": f"business_discovery.username({username}){{followers_count,media_count,"
                          f"media{page}.limit(25){{{fields}{extras[0]}}}}}"}).json()
            if "error" in body and len(extras) > 1:
                print("graph: asking for fewer count fields: " + body["error"].get("message", "error")[:160])
                extras.pop(0)
                continue
            if "error" in body:
                print("graph: " + body["error"].get("message", "error")[:160])
                return None
            bd = body["business_discovery"]
            media = bd.get("media", {})
            for m in media.get("data", []):
                if code in (m.get("permalink") or ""):
                    m["followers_count"] = bd.get("followers_count")
                    near = sorted((x for x in media["data"] if x is not m and x.get("view_count")), key=lambda x: -x["view_count"])
                    if near:
                        m["_usual"] = (f"{int(statistics.median(x['view_count'] for x in near)):,} (middle of {len(near)} posts around it). Best: "
                                       + "; ".join(f"{x['view_count']:,} \"{' '.join((x.get('caption') or '').split())[:70]}\"" for x in near[:4]))
                    return m
            after = media.get("paging", {}).get("cursors", {}).get("after")
            if not after:
                break
        print("graph: post not found in the account's recent media")
    except (requests.RequestException, KeyError, ValueError) as e:
        print(f"graph lookup failed: {type(e).__name__}")
    return None


def ig_embed_video(code: str) -> str | None:
    try:
        html = requests.get(f"https://www.instagram.com/reel/{code}/embed/captioned/",
                            headers={"User-Agent": UA}, timeout=30).text
    except requests.RequestException:
        return None
    flat = html.replace('\\"', '"')  # the JSON is sometimes embedded as an escaped string
    m = re.search(r'"video_url"\s*:\s*"([^"]+)"', flat)
    if not m:
        return None
    src = m.group(1).replace("\\/", "/").replace("\\u0026", "&")
    return src if src.startswith("https://") else None


def youtube_id(url: str) -> str | None:
    m = re.search(r"(?:v=|youtu\.be/|shorts/|live/|embed/)([A-Za-z0-9_-]{11})", url)
    return m.group(1) if m else None


def yt_api_meta(vid: str) -> dict:
    key = os.environ.get("YT_API_KEY", "").strip()
    if not key:
        return {}
    try:
        it = requests.get("https://www.googleapis.com/youtube/v3/videos", timeout=60, params={
            "key": key, "id": vid, "part": "snippet,statistics,contentDetails"}).json()["items"][0]
        ch = requests.get("https://www.googleapis.com/youtube/v3/channels", timeout=60, params={
            "key": key, "id": it["snippet"]["channelId"], "part": "statistics"}).json()["items"][0]
    except (requests.RequestException, KeyError, IndexError, ValueError) as e:
        print(f"youtube api failed: {type(e).__name__}")
        return {}
    sn, st = it["snippet"], it.get("statistics", {})
    d = re.findall(r"(\d+)([HMS])", it["contentDetails"]["duration"])
    secs = sum(int(n) * {"H": 3600, "M": 60, "S": 1}[u] for n, u in d)
    return {"extractor_key": "YouTube (Data API)", "uploader": sn.get("channelTitle"),
            "uploader_id": sn.get("channelId"), "title": sn.get("title"),
            "upload_date": sn.get("publishedAt"), "duration": secs,
            "view_count": int(st.get("viewCount", 0)), "like_count": int(st.get("likeCount", 0)),
            "comment_count": int(st.get("commentCount", 0)),
            "channel_follower_count": int(ch.get("statistics", {}).get("subscriberCount", 0)),
            "tags": sn.get("tags") or [], "description": sn.get("description"),
            "thumbnail": (sn.get("thumbnails", {}).get("maxres") or sn.get("thumbnails", {}).get("high") or {}).get("url")}


def yt_comments(vid: str) -> list[dict]:
    """Top comments of a public YouTube video, official Data API (1 quota unit)."""
    key = os.environ.get("YT_API_KEY", "").strip()
    if not key:
        return []
    try:
        r = requests.get("https://www.googleapis.com/youtube/v3/commentThreads", timeout=60, params={
            "key": key, "videoId": vid, "part": "snippet", "order": "relevance", "maxResults": 40,
            "textFormat": "plainText"}).json()
        tops = [i["snippet"]["topLevelComment"]["snippet"] for i in r["items"]]
    except (requests.RequestException, KeyError, ValueError) as e:
        print(f"youtube comments failed: {type(e).__name__}")
        return []
    return [{"text": t.get("textDisplay"), "like_count": t.get("likeCount")} for t in tops]


GEMINI_PROMPT = """Watch and listen to this whole video and report, in English, for a content team studying it:
1. TRANSCRIPT: every spoken word with [mm:ss] timestamps, in the original language; add an English
   translation line under any non-English line.
2. ON-SCREEN TEXT: every caption/title/overlay with its [mm:ss], and how it enters and leaves (cut, pop, slide, typed).
3. SHOTS: a shot-by-shot list with [mm:ss], what is on screen, how the camera moves (still, pan, push in, orbit,
   handheld), how the subject moves, and how the shot ends (hard cut, match cut, dissolve, continuous move).
4. MOTION AND PACING: smooth or jerky, fast or slow, where it speeds up or rests, how weight and physics feel.
5. LOOK: medium (filmed, 2D, 3D, AI-generated, screen recording), palette, light, texture, depth, framing, fonts, what makes
   it look cheap or expensive.
6. MUSIC: is there any? Instruments, genre, mood, rough tempo, where it starts, builds, drops or stops, and whether cuts land
   on its beats. If you hear no music, say so.
7. SOUND EFFECTS: each one with [mm:ss] and what it goes with. If none, say so.
8. VOICE: how many speakers, human or synthetic sounding, energy, pace, pauses, emotion, where delivery is strongest and flattest.
9. HOOK: exactly what happens in the first 3 seconds (visual, words, sound).
10. STRUCTURE: hook, build, payoff, call to action, loop, in one line each.
Only describe what is actually in the video. Never guess what is likely. Say "unclear" where you can't tell."""


def gemini_models(key: str) -> list[str]:
    want = os.environ.get("GEMINI_VIDEO_MODEL", "").strip()
    if want:
        return [want]
    try:
        ms = requests.get("https://generativelanguage.googleapis.com/v1beta/models", timeout=60,
                          headers={"x-goog-api-key": key}, params={"pageSize": 200}).json().get("models", [])
    except requests.RequestException:
        return []
    bad = ("tts", "image", "live", "audio", "embedding", "lite", "robotics", "computer")
    ok = [m["name"].split("/", 1)[1] for m in ms
          if "flash" in m["name"] and "generateContent" in m.get("supportedGenerationMethods", [])
          and not any(b in m["name"] for b in bad)]

    def ver(n: str):
        v = re.search(r"(\d+(?:\.\d+)?)", n)
        return (float(v.group(1)) if v else 0, "preview" not in n and "exp" not in n, "latest" in n)
    ok.sort(key=ver, reverse=True)
    print("gemini candidates:", ", ".join(ok[:4]))
    return ok


def gemini_model(key: str) -> str | None:
    return next(iter(gemini_models(key)), None)


def gemini_watch(source: str | pathlib.Path, dur: float = 0) -> tuple[str, str]:
    """source: a public YouTube address, or the downloaded file (sent inside the request, so under 14 MB)."""
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        return "", "no Gemini key"
    if isinstance(source, pathlib.Path):
        if source.stat().st_size > 14_000_000:  # requests are capped at 20 MB and base64 adds a third
            small = source.with_name("small.mp4")
            kbps = max(100, min(1500, int(100_000 / max(dur, 1)) - 64))
            run(["ffmpeg", "-y", "-v", "error", "-i", str(source), "-vf", "scale=-2:'min(720,ih)'", "-b:v", f"{kbps}k",
                 "-maxrate", f"{kbps}k", "-bufsize", f"{kbps}k", "-preset", "veryfast", "-b:a", "64k", str(small)])
            if not small.exists() or small.stat().st_size > 14_000_000:
                return "", "video too large to send"
            source = small
        part = {"inline_data": {"mime_type": "video/mp4", "data": base64.b64encode(source.read_bytes()).decode()}}
    else:
        part = {"file_data": {"file_uri": source}}
    if dur:  # the default is 1 frame a second, too coarse for motion
        part["video_metadata"] = {"fps": round(max(1.0, min(5.0, 450 / dur)), 1)}
    body = {"contents": [{"parts": [part, {"text": GEMINI_PROMPT}]}], "generationConfig": {"temperature": 0.2}}
    err = "no Gemini video model found"
    # A free model is often "in high demand", so go round the list with a pause, inside about 9 minutes. A model that is out
    # of quota is dropped. Each has its own small free daily quota; YugYogii's sound check starts on the newest, so that goes last.
    found, start = gemini_models(key)[:5], time.time()
    models = found[1:] + found[:1]
    for _ in range(3):
        for model in list(models):
            if time.time() - start > 390:
                return "", err
            try:
                r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                                  headers={"x-goog-api-key": key}, json=body, timeout=150).json()
                if "error" in r:
                    if "quota" in r["error"].get("message", ""):
                        models.remove(model)
                    raise ValueError(r["error"].get("message", "error")[:200])
                text = "\n".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]).strip()
                if text:
                    return text, model
                err = f"{model}: empty answer"
            except (requests.RequestException, KeyError, IndexError, ValueError) as e:
                err = f"{model}: {e if type(e) is ValueError else type(e).__name__}"
            print("gemini:", err)
        if not models:
            break
        time.sleep(30)
    return "", err


def download(url: str, work: pathlib.Path) -> tuple[dict, pathlib.Path | None, str, list[str]]:
    """Returns info, video file (or None), error, and notes on which route worked."""
    notes: list[str] = []
    info, err = ytdlp(url, work)
    video = video_file(work)
    host = (urllib.parse.urlparse(url).hostname or "").lower()
    if video:
        notes.append("route: yt-dlp download")
        # Instagram still asks Graph: for views and reposts, and because a mixed carousel "succeeds" with one video slide only.
        if "instagram.com" not in host:
            return info, video, "", notes
    else:
        notes.append(f"yt-dlp download refused: {err[:200]}")
    if "instagram.com" in host:
        if not info:
            info, _ = ytdlp(url, work, meta_only=True)
            notes.append("yt-dlp metadata: " + ("ok" if info else "refused too"))
        m_err = re.search(r"\[Instagram\] ([A-Za-z0-9_-]{6,}):", err)
        code = ig_shortcode(url) or info.get("id") or (m_err.group(1) if m_err else None)
        # the @handle: yt-dlp's "channel", else the "Post by <handle>" title; uploader_id is a numeric id
        cands = [info.get("channel"), info.get("uploader_id"),
                 (re.search(r"Post by ([A-Za-z0-9_.]+)", info.get("title") or "") or [None, None])[1]]
        user = next((c for c in cands if c and re.fullmatch(r"[A-Za-z0-9_.]*[A-Za-z_.][A-Za-z0-9_.]*", c)), None)
        if code and not user:
            user = ig_oembed_author(code)
            notes.append("oEmbed: " + (f"account @{user}" if user else "no account name"))
        if code:
            notes.append(f"post code {code} (link {urllib.parse.urlparse(url).path})" + (f", account @{user}" if user else ""))
        src = None
        if code and user:
            m = ig_graph_media(user, code)
            if m:
                notes.append("Graph API: post found" + ("" if m.get("media_url") else " but no media_url"))
                if m.get("like_count") is None:
                    notes.append("likes: hidden by the owner")  # yt-dlp then shows a small made-up number
                info = {**info, "like_count": m.get("like_count"),
                        "view_count": m.get("view_count", info.get("view_count")),
                        "repost_count": m.get("reposts_count"), "_usual": m.get("_usual"),
                        "comment_count": m.get("comments_count", info.get("comment_count")),
                        "channel_follower_count": m.get("followers_count"),
                        "description": info.get("description") or m.get("caption"),
                        "upload_date": info.get("upload_date") or m.get("timestamp")}
                if m.get("media_type") in ("CAROUSEL_ALBUM", "IMAGE"):
                    kids = (m.get("children") or {}).get("data") or [m]
                    info["_slides"] = [(k.get("media_type"), k.get("media_url") if k.get("media_type") != "VIDEO"
                                        else k.get("thumbnail_url")) for k in kids]
                    notes.append(f"post is a {m['media_type'].lower().replace('_', ' ')} of {len(kids)} slide(s)")
                    return info, None, "", notes
                src = m.get("media_url")
            else:
                notes.append("Graph API: no match (no usable Meta token, personal account, or post older than ~150 posts)")
        else:
            notes.append("account name unknown, Graph API skipped")
        if video:
            return info, video, "", notes
        if not src and code:
            src = ig_embed_video(code)
            notes.append("embed page: " + ("video found" if src else "no video"))
        if src:
            dest = work / "video.mp4"
            if fetch_file(src, dest):
                notes.append("route: Instagram media file")
                return info, dest, "", notes
        return info, None, err, notes
    if "youtube.com" in host or "youtu.be" in host:
        vid = youtube_id(url)
        if vid:
            meta = yt_api_meta(vid)
            if meta:
                info = {**meta, **{k: v for k, v in info.items() if v}}
                notes.append("YouTube Data API: metadata ok")
        return info, None, err, notes
    return info, None, err, notes


def duration(video: pathlib.Path) -> float:
    p = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)])
    try:
        return float(p.stdout.strip())
    except ValueError:
        return 0.0


def transcribe(video: pathlib.Path, work: pathlib.Path, model_name: str) -> tuple[str, list[str]]:
    wav = work / "audio.wav"
    p = run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le",
             str(wav)])
    if p.returncode != 0 or not wav.exists():
        return "", ["(no audio track)"]
    from faster_whisper import WhisperModel
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    # Decode the 16 kHz mono wav ourselves: newer PyAV releases break faster-whisper's own decoder.
    import wave
    import numpy as np
    with wave.open(str(wav)) as w:
        audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    segs, inf = model.transcribe(audio, vad_filter=True, beam_size=1)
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
        contact_sheet(listed, outdir)
    return [f.name for f in listed]


def motion_and_sound(video: pathlib.Path, outdir: pathlib.Path) -> tuple[list[str], list[tuple[float, bool]], list[str]]:
    """Sheets of 2 frames a second (first 3 min), the first 3 s at 8 a second, a picture of the sound, measured hard cuts and silent gaps."""
    tile = "scale=180:-2,tile"
    run(["ffmpeg", "-y", "-v", "error", "-t", "3", "-i", str(video), "-vf", f"fps=8,{tile}=8x3", "-frames:v", "1",
         "-q:v", "4", str(outdir / "opening.jpg")])
    run(["ffmpeg", "-y", "-v", "error", "-t", "180", "-i", str(video), "-vf", f"fps=2,{tile}=8x5", "-q:v", "4",
         str(outdir / "motion_%02d.jpg")])
    run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-filter_complex",
         "[0:a]aformat=channel_layouts=mono,asplit=3[a][b][c];[a]showwavespic=s=1200x200:scale=sqrt[w];"
         "[b]lowpass=f=120,showwavespic=s=1200x150:scale=sqrt:colors=orange[l];"
         "[c]showspectrumpic=s=1200x400:legend=0:stop=12000[s];[w][l][s]vstack=3",
         "-frames:v", "1", str(outdir / "sound.png")])
    p = run(["ffmpeg", "-v", "error", "-i", str(video), "-an", "-vf",
             "select='gt(scene,0.1)',metadata=print:file=-", "-f", "null", "-"])
    cuts = [(round(float(t), 1), float(v) > 0.3) for t, v in re.findall(r"pts_time:([\d.]+)\s+lavfi.scene_score=([\d.]+)", p.stdout)]
    made = sorted(f.name for pat in ("opening.jpg", "motion_*.jpg", "sound.png") for f in outdir.glob(pat))
    q = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-vn", "-af", "silencedetect=n=-45dB:d=0.15", "-f", "null", "-"])
    gaps = [f"{float(a):.1f}" for a in re.findall(r"silence_start: ([\d.]+)", q.stderr)]
    return made, cuts, gaps


def comment_lines(comments: list[dict]) -> list[str]:
    """Comment text only, most liked first; people's names are left out."""
    got = [(c.get("like_count") or 0, " ".join(c["text"].split())[:300]) for c in comments or [] if c.get("text")]
    return [f"- ({n} likes) {t}" for n, t in sorted(got, key=lambda x: -x[0])]


def coverage(parts: dict[str, bool]) -> list[str]:
    return ["", "## What was read", "",
            "- Read: " + (", ".join(k for k, v in parts.items() if v) or "nothing"),
            "- NOT read (say so in the study): " + (", ".join(k for k, v in parts.items() if not v) or "nothing missing")]


def contact_sheet(listed: list[pathlib.Path], outdir: pathlib.Path) -> None:
    from PIL import Image
    ims = [Image.open(f).convert("RGB") for f in listed]
    w, h = ims[0].size
    cols = 4
    rows = (len(ims) + cols - 1) // cols
    tw, th = 270, int(270 * h / w)
    sheet = Image.new("RGB", (cols * tw, rows * th), "black")
    for k, im in enumerate(ims):
        sheet.paste(im.resize((tw, th)), ((k % cols) * tw, (k // cols) * th))
    sheet.save(outdir / "contact_sheet.jpg", quality=80)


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
    info, video, err, notes = download(final, work)
    watched, wmodel = "", ""
    vid = youtube_id(final) if re.search(r"youtube\.com|youtu\.be", final) else None
    dur = duration(video) if video else float((info or {}).get("duration") or 0)
    if video or vid:
        watched, wmodel = gemini_watch(video or f"https://www.youtube.com/watch?v={vid}", dur)
        notes.append("Gemini watch: " + ("ok" if watched else f"failed ({wmodel})"))
    slides = info.pop("_slides", None) if info else None
    comments = comment_lines(yt_comments(vid) if vid else (info or {}).get("comments"))
    if video:
        rep += ["- Status: OK"]
    elif slides:
        rep += [f"- Status: OK (image post, {len(slides)} slide(s); no video)"]
    elif watched:
        rep += ["- Status: OK (watched by Gemini; no frames)"]
    else:
        rep += [f"- Status: DOWNLOAD FAILED: {err[:400]}"]
    rep += [f"- Route notes: {'; '.join(notes)}"]
    for n in notes:
        print("note:", n)
    seen = bool(video or watched)
    has = lambda k: (info or {}).get(k) is not None  # noqa: E731
    rep += coverage({
        "caption": bool((info or {}).get("description")), "still frames": bool(video or slides), "spoken words": seen,
        "motion, camera and pacing": bool(watched), "look and colour": bool(watched or slides),
        "music, effects and voice delivery": bool(watched), "views": has("view_count"), "likes": has("like_count"),
        "comment count": has("comment_count"), "comment text": bool(comments),
        "reposts": has("repost_count"), "shares (platforms show these to the owner only)": False}) + [""]
    if info:
        tags = info.get("tags") or []
        rep += [
            f"- Platform: {info.get('extractor_key')}",
            f"- Account: {info.get('uploader') or info.get('channel')} ({info.get('uploader_id') or info.get('channel_id')})",
            f"- Title: {info.get('title')}",
            f"- Posted: {info.get('upload_date')}",
            f"- Duration: {round(dur) or 'n/a'} s",
            f"- Views: {num(info.get('view_count'))} · Likes: {num(info.get('like_count'))} · "
            f"Comments: {num(info.get('comment_count'))} · Reposts: {num(info.get('repost_count'))}",
            f"- Account followers: {num(info.get('channel_follower_count'))}",
            *([f"- Usual views on this account: {info['_usual']}"] if info.get("_usual") else []),
            f"- Tags: {', '.join(tags[:20]) if tags else 'none'}",
            "", "## Caption / description", "", (info.get("description") or "(none)").strip()[:4000],
        ]
    if comments:
        rep += ["", f"## Comments the platform shows without a login ({len(comments)} of {num(info.get('comment_count'))})",
                "", *comments]
    if watched:
        rep += ["", f"## What Gemini saw and heard ({wmodel})", "", watched]
        if not video and info.get("thumbnail"):
            (outdir / "frames").mkdir(exist_ok=True)
            if fetch_file(info["thumbnail"], outdir / "frames" / "thumbnail.jpg"):
                rep += ["", "## Frames", "", "- frames/thumbnail.jpg (the video's thumbnail)"]
    if slides:
        fdir = outdir / "frames"
        fdir.mkdir(parents=True, exist_ok=True)
        got = []
        for i, (kind, src) in enumerate(slides, 1):
            f = fdir / f"slide{i:02d}.jpg"
            if src and fetch_file(src, f, min_bytes=1_000):
                got.append(f)
        if got:
            contact_sheet(got, outdir)
        rep += ["", "## Slides", "", "contact_sheet.jpg = all slides in order, 4 per row.",
                *[f"- frames/{f.name}" + (" (video slide: its cover only)" if slides[int(f.stem[5:]) - 1][0] == "VIDEO"
                                          else "") for f in got]]
    if video:
        sheets, cuts, gaps = motion_and_sound(video, outdir)
        rep += ["", "## Motion and sound, measured", "",
                f"- Clear hard cuts: {', '.join(str(t) for t, sure in cuts if sure) or 'none'} (s)",
                f"- Smaller sudden changes, a cut or a very fast move: {', '.join(str(t) for t, sure in cuts if not sure)[:600] or 'none'} (s)."
                " Cuts between two pale or similar pictures land here or are missed, so check the motion sheets",
                f"- Silent gaps (0.15 s or more): {', '.join(gaps[:40]) + ' s' if gaps else 'none'}. A gap means no music is playing there, "
                "whatever Gemini says",
                "- opening.jpg = the first 3 s, 8 frames a second; motion_NN.jpg = 2 frames a second, 4 s a row, 20 s a sheet"
                + (" (first 3 min only)" if dur > 180 else ""),
                "- sound.png, left to right over the whole video: loudness, then bass alone in orange (beats and drops show here), then "
                "pitch from 0 to 12 kHz, low at the bottom",
                f"- Files: {', '.join(sheets)}"]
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
