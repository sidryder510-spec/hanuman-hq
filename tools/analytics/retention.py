#!/usr/bin/env python3
"""Where YouTube viewers leave each public YugYogii video, and who watched it (Sid, 30 Dec 2026). Read-only, free, runs in its own job so it
can't hold up the daily numbers.

pull: the audience retention curve of every public video, all 100 points YouTube gives -> data/analytics/yugyogii-retention.json, and every
      split YouTube gives per video (age, source, device, place, sharing...) -> data/analytics/yugyogii-youtube-videos.json
map:  each YouTube and Facebook curve against the voice timings in teams/yugyogii/episodes/<id>/audio/timing.json, and Instagram's skip rate
      -> data/analytics/yugyogii-retention.md
Usage: python tools/analytics/retention.py [pull|map]   (no argument = both)
"""

from __future__ import annotations

import datetime as dt
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = ROOT / "data/analytics/yugyogii-retention.json"
SPLITS = ROOT / "data/analytics/yugyogii-youtube-videos.json"
FACEBOOK = ROOT / "data/analytics/yugyogii-meta-all-posts.json"  # made by tools/yugyogii/meta_all_posts.py, any earlier day will do
OUT = ROOT / "data/analytics/yugyogii-retention.md"
EPISODES = ROOT / "teams/yugyogii/episodes"
METRICS = ["audienceWatchRatio", "relativeRetentionPerformance"]
COUNTS = ["startedWatching", "stoppedWatching", "totalSegmentImpressions"]  # empty for all but the biggest video, and empties the two above if asked together
BASE = ["views", "engagedViews", "estimatedMinutesWatched"]
PER_VIDEO = {"age_gender": (["viewerPercentage"], "ageGroup,gender"), "traffic": (BASE, "insightTrafficSourceType"), "device": (BASE, "deviceType"),
             "subscribed": (BASE, "subscribedStatus"), "country": (BASE, "country"), "city": (BASE, "city"), "sharing": (["shares"], "sharingService"),
             "daily": (["views", "engagedViews"], "day"),
             "totals": (["views", "engagedViews", "redViews", "estimatedMinutesWatched", "averageViewDuration", "averageViewPercentage", "likes", "dislikes",
                         "comments", "shares", "videosAddedToPlaylists", "videosRemovedFromPlaylists", "subscribersGained", "subscribersLost"], None)}
THIN = 100  # views under which one viewer moves the curve too much to read
# Uploads from before yt_done.json, and two whose re-cut kept the first cut's folder. Voice length matches the video in each.
EARLIER = {"uQ73bCQnftQ": "hanuman-02", "sKYNpYtFxDQ": "hanuman-03-madhur", "ony8XGhjmBM": "hanuman-04", "eIMtS7psxro": "vivah-panchami-2026",
           "2leTLkBw8Ig": "hanuman-05", "gk_Lz8qqvgk": "hanuman-bhima", "_-7mWN5SpCA": "hanuman-06", "px5nr9FdlNs": "long-kutta-dharma",
           "UgcrGmPDTUY": "long-gita-akela"}
COMPS = {"GoESMWXOZYw": "shani", "Q4aMQPefSvk": "h1p"}  # no voice timings; the lines and times stand in the scene file
EARLIER_FB = {"1174386721732032": "shani", "1825176068710415": "h1p", "1183130950817807": "hanuman-02", "1184083297391493": "hanuman-03-madhur"}
PARTS = [("share ask", "भेजिए|भेज दीजिए|शेयर"), ("lesson", "हमारी सीख|^सीख"), ("comment or subscribe ask", "कमेंट|सब्सक्राइब|फ़ॉलो|फॉलो|बताइए|लिखिए"),
         ("source note", "लोक कथा|लोक मान्यता|प्रसंग नहीं|पुराण में|पुराण के|रामायण में|महाभारत में लिखा|ग्रंथ")]


def seconds(iso: str) -> int:
    h, m, s = re.fullmatch(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso).groups()
    return int(h or 0) * 3600 + int(m or 0) * 60 + int(s or 0)


def pull() -> dict:
    from concurrent.futures import ThreadPoolExecutor

    import requests
    from pull import IST, TIMEOUT, YTD, google_access_token, secret, yt_report

    token = google_access_token(secret("YT_REFRESH_TOKEN_YUGYOGII"))

    def get(path: str, **params) -> dict:
        r = requests.get(f"{YTD}/{path}", headers={"Authorization": f"Bearer {token}"}, timeout=TIMEOUT, params=params)
        r.raise_for_status()
        return r.json()

    uploads = get("channels", part="contentDetails", mine="true")["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, page = [], None
    while True:
        p = get("playlistItems", part="contentDetails", maxResults=50, playlistId=uploads, **({"pageToken": page} if page else {}))
        ids += [i["contentDetails"]["videoId"] for i in p["items"]]
        page = p.get("nextPageToken")
        if not page:
            break
    videos = [v for i in range(0, len(ids), 50) for v in get("videos", part="snippet,contentDetails,status,statistics", id=",".join(ids[i:i + 50]))["items"]
              if v["status"]["privacyStatus"] == "public"]
    end = (dt.datetime.now(IST).date() - dt.timedelta(days=1)).isoformat()
    out: dict = {"pulled": dt.datetime.now(IST).isoformat(timespec="minutes"), "asked_to": end, "columns": ["at", *METRICS, *COUNTS], "videos": {}, "no_curve": {}}
    why = lambda e: (getattr(getattr(e, "response", None), "text", "") or str(e))[:200]

    def curve(v: dict) -> tuple[str, dict]:
        vid, d = v["id"], {"title": v["snippet"]["title"], "published": v["snippet"]["publishedAt"], "seconds": seconds(v["contentDetails"]["duration"]),
                           "public_views": int(v["statistics"].get("viewCount", 0))}
        try:
            t = yt_report(token, "2020-01-01", end, ["views", "engagedViews", "averageViewDuration", "averageViewPercentage"], filters=f"video=={vid}")
            d.update(zip(t["columns"], t["rows"][0] if t["rows"] else []))
            c = yt_report(token, "2020-01-01", end, METRICS, dimensions="elapsedVideoTimeRatio", filters=f"video=={vid}")
            d["curve"] = [[round(x, 4) if isinstance(x, float) else x for x in row] for row in c["rows"]]
            more = {row[0]: row[1:] for row in yt_report(token, "2020-01-01", end, COUNTS, dimensions="elapsedVideoTimeRatio", filters=f"video=={vid}")["rows"]}
            d["curve"] = [row + more.get(row[0], []) for row in d["curve"]]
        except Exception as e:  # one refused video must not lose the rest
            d["error"] = why(e)
        return vid, d

    def split(job: tuple[str, str]) -> tuple[str, str, object]:
        vid, name = job
        metrics, dim = PER_VIDEO[name]
        extra = {"dimensions": dim} if dim else {}
        if name == "city":
            extra |= {"sort": "-views", "maxResults": "25"}
        try:
            rows = yt_report(token, "2020-01-01", end, metrics, filters=f"video=={vid}", **extra)["rows"]
            return vid, name, [r for r in rows if any(r[1:])] if dim else dict(zip(metrics, rows[0] if rows else []))
        except Exception as e:
            return vid, name, {"error": why(e)}

    with ThreadPoolExecutor(6) as ex:
        for vid, d in ex.map(curve, videos):
            out["videos" if d.get("curve") else "no_curve"][vid] = d
        splits: dict = {"pulled": out["pulled"], "asked_to": end, "columns": {k: ([d] if d else []) + m for k, (m, d) in PER_VIDEO.items()}, "videos": {}}
        for vid, name, rows in ex.map(split, [(v["id"], n) for v in videos for n in PER_VIDEO]):
            splits["videos"].setdefault(vid, {})[name] = rows
    SPLITS.write_text(json.dumps(splits, ensure_ascii=False).replace('}, "', '},\n"') + "\n", encoding="utf-8")
    RAW.write_text(json.dumps(out, ensure_ascii=False).replace('}, "', '},\n"') + "\n", encoding="utf-8")
    return out


def level(v: dict, sec: float) -> float:
    """Share of viewers watching at `sec`, in % (over 100 = watched again), straight line between YouTube's points."""
    pts = [(r[0] * v["seconds"], r[1] * 100) for r in v["curve"]]
    if sec <= pts[0][0]:
        return pts[0][1]
    for (a, x), (b, y) in zip(pts, pts[1:]):
        if sec <= b:
            return x + (y - x) * (sec - a) / (b - a)
    return pts[-1][1]


def steps(v: dict, width: float = 5.0, top: int = 3) -> tuple[list, list]:
    """The biggest falls and rises over about `width` seconds, not overlapping: [(start, end, change in points), ...]"""
    n, out = int(v["seconds"]), []
    every = [(s, min(s + width, n), level(v, min(s + width, n)) - level(v, s)) for s in range(0, max(1, n - 2))]
    for sign, least in ((1, -2.0), (-1, -2.0)):  # under 2 points is noise
        picked: list = []
        for w in sorted(every, key=lambda w: sign * w[2]):
            if sign * w[2] > least or len(picked) == top:
                break
            if all(w[1] <= p[0] or w[0] >= p[1] for p in picked):
                picked.append(w)
        out.append(sorted(picked))
    return out[0], out[1]


def script(ep: str | None) -> list:
    """[{start, end, text}] of an episode: voice timings, or the beats written in its scene file (their captions are English)."""
    f, comp = EPISODES / (ep or "-") / "audio/timing.json", ROOT / f"tools/yugyogii/puppet/{ep}.jsx"
    if f.exists():
        return json.loads(f.read_text(encoding="utf-8"))["lines"]
    if ep in ("shani", "h1p") and comp.exists():
        text = comp.read_text(encoding="utf-8")
        whole = re.search(r"DUR = ([\d.]+)", text)
        return [{"start": float(a), "end": float(whole[1] if b == "DUR" else b), "text": "".join(x or y for x, y in re.findall(r"'([^']*)'|\"([^\"]*)\"", cap)).strip()}
                for a, b, cap in re.findall(r"\{t: ([\d.]+), e: ([\d.]+|DUR),.*?cap: \[(.*)\]\}", text)]
    return []


def youtube_episode(vid: str) -> str | None:
    done = {v: k for k, v in json.loads((ROOT / "teams/yugyogii/yt_done.json").read_text(encoding="utf-8")).items()}
    return EARLIER.get(vid) or COMPS.get(vid) or done.get(vid)


def facebook_curve(points: dict, length: float) -> list:
    """Meta's {"0": 1, ... "40": 0.08} as [share of the reel, share watching]. Meta doesn't say where the 41 points sit. Seconds up to 0:30 and ten
    equal steps from there to the end is our reading: it matches Meta's own 15 s and 30 s view counts and total watch time (30 Dec 2026)."""
    at = lambda k: k if k <= 30 or length <= 30 else 30 + (k - 30) * (length - 30) / 10
    return [[min(at(int(k)) / length, 1.0), x] for k, x in sorted(points.items(), key=lambda kv: int(kv[0]))]


def part(i: int, n: int, text: str) -> str:
    if i == 0:
        return "first line"
    return next((name for name, words in PARTS if re.search(words, text)), "last line" if i == n - 1 else "story")


def line_losses(v: dict, lines: list) -> list[dict]:
    """Per spoken line (with the pause after it): what share of those still watching left, per second."""
    out = []
    for i, l in enumerate(lines):
        a, b = l["start"], lines[i + 1]["start"] if i + 1 < len(lines) else l["end"]
        x, y = level(v, a), level(v, b)
        out.append({"i": i, "part": part(i, len(lines), l["text"]), "a": a, "b": b, "from": x, "to": y, "left_per_s": 100 * (x - y) / x / (b - a) if x else 0,
                    "text": l["text"]})
    return out


def clock(s: float) -> str:
    return f"{int(s) // 60}:{int(s) % 60:02d}"


def one_video(title: str, about: str, v: dict, lines: list) -> list[str]:
    falls, rises = steps(v)
    out = [f"### {title[:80]}", about,
           "Still watching: " + ", ".join(f"{clock(v['seconds'] * k / 100)} {level(v, v['seconds'] * k / 100):.0f}%" for k in (1, 10, 25, 50, 75, 90, 100))]
    if v["curve"] and len(v["curve"][0]) > 2 and v["curve"][0][2] is not None:
        part = lambda a, b: [r[2] for r in v["curve"] if a <= r[0] * v["seconds"] <= b and r[2] is not None] or [0]
        mean = lambda x: sum(x) / len(x)
        end = v["seconds"]
        out.append(f"Beats this share of YouTube videos of its length: 0:04-0:12 {mean(part(4, 12)):.0%}, middle {mean(part(12, end - 12)):.0%}, last 12 s {mean(part(end - 12, end)):.0%}")
    for name, found in (("Falls", falls), ("Watched again", rises)):
        for a, b, change in found:
            said = " / ".join(l["text"] for l in lines if l["start"] < b and l["end"] > a)
            out.append(f"- {name} {clock(a)}-{clock(b)}: {change:+.0f} points" + (f". Said: {said}" if said else ""))
    return out + [""]


def add_parts(parts: dict, vid: str, v: dict, lines: list, views: float) -> None:
    for l in line_losses(v, lines):
        p = parts.setdefault(l["part"], {"videos": set(), "watch": 0.0, "left": 0.0})
        p["videos"].add(vid)
        p["watch"] += views * l["from"] * (l["b"] - l["a"])
        p["left"] += views * (l["from"] - l["to"])


def make_map(d: dict, meta: dict | None = None) -> str:
    parts: dict = {}
    body = []
    for vid, v in sorted(d["videos"].items(), key=lambda kv: -kv[1].get("views", 0)):
        ep, views = youtube_episode(vid), v.get("views", 0)
        lines = script(ep)
        body += one_video(v["title"], f"{vid}, {ep or 'no script in the repo'}, {clock(v['seconds'])}, {views} views, average watched "
                          f"{v.get('averageViewPercentage', 0):.0f}%" + (". **Too thin to read (under 100 views)**" if views < THIN else ""), v, lines)
        if lines and views >= THIN:
            add_parts(parts, vid, v, lines, views)
    table = [f"| {k} | {len(p['videos'])} | {100 * p['left'] / p['watch']:.2f}% |" for k, p in sorted(parts.items(), key=lambda kv: -kv[1]["left"] / kv[1]["watch"])]
    none = [f"- {v['title'][:80]} ({vid}, {v['public_views']} views){': ' + v['error'] if v.get('error') else ''}" for vid, v in d["no_curve"].items()]
    out = [f"# Where viewers leave (YouTube pulled {d['pulled']} IST)", "",
           "Made by tools/analytics/retention.py after the daily pull. YouTube gives 100 points per video, 1-3 days late. Over 100% = watched again.",
           f"{len(d['videos'])} videos with a curve, {len(none)} without. The reading of it: teams/yugyogii/reviews/2026-12-30-where-viewers-leave.md", "",
           "## YouTube: which part of the script loses viewers fastest",
           f"Videos with a script and {THIN}+ views, weighted by views. Left per second = share of those still watching who go each second.", "",
           "| Part | Videos | Left per second |", "|---|---|---|", *table, "", "## No curve from YouTube", *(none or ["None."]), "", "## Each YouTube video", *body]
    return "\n".join(out + (meta_map(meta) if meta else [])) + "\n"


def meta_map(meta: dict) -> list[str]:
    queue = json.loads((ROOT / "teams/yugyogii/meta_queue.json").read_text(encoding="utf-8"))
    fb_ep = {e["done"]["fb"]: e["id"] for e in queue if (e.get("done") or {}).get("fb")} | EARLIER_FB
    ig_ep = {e["done"]["ig"]: e["id"] for e in queue if (e.get("done") or {}).get("ig")}
    reels = [v for v in meta["facebook"]["videos"] if v.get("post_video_retention_graph") and v.get("post_video_views")]
    out = [f"## Facebook reels (pulled {meta['date']})", "Meta's curve counts only plays that got past about the first 2 seconds, so 100% is not all plays.", ""]
    small: dict = {}
    weight = 0
    for v in sorted(reels, key=lambda v: -v["post_video_views"]):
        ep, n = fb_ep.get(v["id"]), v["post_video_views"]
        c = {"seconds": v["length"], "curve": facebook_curve(v["post_video_retention_graph"], v["length"])}
        if n >= THIN:
            out += one_video(v["title"] or ep or v["id"], f"{v['id']}, {ep or 'no script in the repo'}, {clock(v['length'])}, {v.get('fb_reels_total_plays')} plays, "
                             f"{n} of 3 seconds or more, average {v['post_video_avg_time_watched'] / 1000:.1f} s", c, script(ep))
        else:
            weight += n
            for t in (3, 5, 10, 15, 30):
                small[t] = small.get(t, 0) + n * level(c, t)
    if weight:
        out += [f"### The other {sum(v['post_video_views'] < THIN for v in reels)} reels together (each under {THIN} views of 3 seconds)",
                "Still watching: " + ", ".join(f"0:{t:02d} {x / weight:.0f}%" for t, x in small.items()), ""]
    ig = [m for m in meta["instagram"]["media"] if m.get("reels_skip_rate") is not None and m.get("views")]
    out += ["## Instagram: who skips in the first 3 seconds", "Instagram gives no curve. Lowest skip first.", "", "| Skipped | Views | Average watched | Opening |", "|---|---|---|---|"]
    for m in sorted(ig, key=lambda m: m["reels_skip_rate"]):
        lines = script(ig_ep.get(m["id"]))
        said = (lines[0]["text"] if lines else m["caption"].split("\n")[0]).replace("|", "/")
        out.append(f"| {m['reels_skip_rate']:.0f}% | {m['views']} | {m['ig_reels_avg_watch_time'] / 1000:.1f} s | {said[:80]} |")
    return out


def main() -> int:
    todo = sys.argv[1] if len(sys.argv) > 1 else "both"
    d = pull() if todo in ("pull", "both") else json.loads(RAW.read_text(encoding="utf-8"))
    if todo in ("map", "both"):
        OUT.write_text(make_map(d, json.loads(FACEBOOK.read_text(encoding="utf-8")) if FACEBOOK.exists() else None), encoding="utf-8")
    print(f"{len(d['videos'])} curves, {len(d['no_curve'])} without")
    return 0


if __name__ == "__main__":
    sys.exit(main())
