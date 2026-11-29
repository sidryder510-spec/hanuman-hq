"""Free trend scout: YouTube Data API (API key) + Instagram Graph API (Page token).

Two jobs:
  python tools/scout/scout.py daily          -> breakout videos/posts per channel niche
  python tools/scout/scout.py links          -> analyse every link listed in tools/scout/inbox.txt

What it can read (official, free):
  YouTube: any public video's metadata, stats, top comments, its channel's size and recent
           average views (so we can call it a breakout). Not other people's transcripts.
  Instagram: a business/creator account's profile + recent posts (likes, comments, captions)
             via business discovery, and top posts for a hashtag. Not other people's views/reach.
  Facebook: other Pages' posts are not readable without Meta app review -> skipped.

Secrets: YT_API_KEY, META_PAGE_TOKEN_MIRA (used for Instagram lookups; any Page token with a
linked Instagram professional account works).
Output: data/scout/YYYY-MM-DD.md and .json (daily), data/scout/links-YYYY-MM-DD.md (links).
"""

from __future__ import annotations

import datetime as dt
import json
import os
import pathlib
import re
import statistics
import sys

import requests

YTD = "https://www.googleapis.com/youtube/v3"
GRAPH = "https://graph.facebook.com/v25.0"
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
ROOT = pathlib.Path(__file__).resolve().parents[2]
TIMEOUT = 60


def env(name: str) -> str | None:
    v = os.environ.get(name, "").strip()
    return v or None


# ---------- YouTube ----------

def yt(path: str, **params) -> dict:
    r = requests.get(f"{YTD}/{path}", timeout=TIMEOUT, params={"key": env("YT_API_KEY"), **params})
    r.raise_for_status()
    return r.json()


def iso_duration_seconds(d: str) -> int:
    m = re.fullmatch(r"P(?:\d+D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d or "")
    if not m:
        return 0
    h, mi, s = (int(x or 0) for x in m.groups())
    return h * 3600 + mi * 60 + s


def channel_baselines(channel_ids: list[str]) -> dict:
    """Subscriber count and median views of each channel's last ~15 uploads."""
    out = {}
    for i in range(0, len(channel_ids), 50):
        chunk = channel_ids[i:i + 50]
        data = yt("channels", part="statistics,contentDetails,snippet", id=",".join(chunk))
        for c in data.get("items", []):
            uploads = c["contentDetails"]["relatedPlaylists"]["uploads"]
            vids = yt("playlistItems", part="contentDetails", playlistId=uploads, maxResults=15)
            ids = [v["contentDetails"]["videoId"] for v in vids.get("items", [])]
            views = []
            if ids:
                stats = yt("videos", part="statistics", id=",".join(ids))
                views = [int(v["statistics"].get("viewCount", 0)) for v in stats.get("items", [])]
            out[c["id"]] = {
                "title": c["snippet"]["title"],
                "subscribers": int(c["statistics"].get("subscriberCount", 0) or 0),
                "median_views": statistics.median(views) if views else 0,
            }
    return out


def video_details(ids: list[str]) -> list[dict]:
    items = []
    for i in range(0, len(ids), 50):
        data = yt("videos", part="snippet,statistics,contentDetails", id=",".join(ids[i:i + 50]))
        items += data.get("items", [])
    return items


def describe_videos(items: list[dict], base: dict) -> list[dict]:
    rows = []
    now = dt.datetime.now(dt.timezone.utc)
    for v in items:
        s, sn = v["statistics"], v["snippet"]
        views = int(s.get("viewCount", 0))
        b = base.get(sn["channelId"], {})
        med = b.get("median_views") or 0
        age_days = max((now - dt.datetime.fromisoformat(sn["publishedAt"].replace("Z", "+00:00"))).days, 1)
        rows.append({
            "url": f"https://www.youtube.com/watch?v={v['id']}",
            "title": sn["title"],
            "channel": sn["channelTitle"],
            "subscribers": b.get("subscribers"),
            "published": sn["publishedAt"][:10],
            "seconds": iso_duration_seconds(v["contentDetails"].get("duration", "")),
            "views": views,
            "views_per_day": round(views / age_days),
            "likes": int(s.get("likeCount", 0) or 0),
            "comments": int(s.get("commentCount", 0) or 0),
            "outlier_x": round(views / med, 1) if med else None,
            "tags": sn.get("tags", [])[:15],
            "description": (sn.get("description") or "")[:500],
        })
    return rows


def top_comments(video_id: str, n: int = 10) -> list[str]:
    try:
        data = yt("commentThreads", part="snippet", videoId=video_id, order="relevance",
                  maxResults=n, textFormat="plainText")
    except requests.HTTPError:
        return []  # comments disabled
    return [c["snippet"]["topLevelComment"]["snippet"]["textDisplay"][:200] for c in data.get("items", [])]


def youtube_breakouts(queries: list[str], region: str, lang: str) -> list[dict]:
    after = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=30)).strftime("%Y-%m-%dT%H:%M:%SZ")
    ids = []
    for q in queries:
        data = yt("search", part="id", q=q, type="video", order="viewCount", maxResults=15,
                  publishedAfter=after, regionCode=region, relevanceLanguage=lang)
        ids += [i["id"]["videoId"] for i in data.get("items", [])]
    ids = list(dict.fromkeys(ids))
    items = video_details(ids)
    base = channel_baselines(list({v["snippet"]["channelId"] for v in items}))
    rows = describe_videos(items, base)
    rows.sort(key=lambda r: (r["outlier_x"] or 0), reverse=True)
    return rows[:10]


# ---------- Instagram ----------

def graph(path: str, **params) -> dict:
    r = requests.get(f"{GRAPH}/{path}", timeout=TIMEOUT,
                     params={"access_token": env("META_PAGE_TOKEN_MIRA"), **params})
    body = r.json()
    if "error" in body:
        raise RuntimeError(body["error"].get("message", "error")[:200])
    return body


def my_ig_id() -> str:
    page = graph("me", fields="instagram_business_account{id}")
    return page["instagram_business_account"]["id"]


IG_MEDIA_FIELDS = "caption,like_count,comments_count,media_type,media_product_type,permalink,timestamp"


def ig_account(ig_id: str, username: str) -> dict:
    data = graph(ig_id, fields=(f"business_discovery.username({username})"
                                f"{{username,name,followers_count,media_count,"
                                f"media.limit(25){{{IG_MEDIA_FIELDS}}}}}"))["business_discovery"]
    media = data.get("media", {}).get("data", [])
    eng = [m.get("like_count", 0) + m.get("comments_count", 0) for m in media]
    med = statistics.median(eng) if eng else 0
    for m, e in zip(media, eng):
        m["caption"] = (m.get("caption") or "")[:200]
        m["outlier_x"] = round(e / med, 1) if med else None
    media.sort(key=lambda m: m.get("outlier_x") or 0, reverse=True)
    return {"username": data.get("username"), "followers": data.get("followers_count"),
            "posts": data.get("media_count"), "median_engagement": med, "top_posts": media[:8]}


def ig_hashtag_top(ig_id: str, tag: str) -> list[dict]:
    hid = graph("ig_hashtag_search", user_id=ig_id, q=tag)["data"][0]["id"]
    media = graph(f"{hid}/top_media", user_id=ig_id, limit=25,
                  fields="caption,like_count,comments_count,media_type,permalink,timestamp")["data"]
    for m in media:
        m["caption"] = (m.get("caption") or "")[:200]
    media.sort(key=lambda m: m.get("like_count", 0) + m.get("comments_count", 0), reverse=True)
    return media[:8]


# ---------- jobs ----------

def run_daily() -> tuple[dict, list[str]]:
    cfg = json.loads((ROOT / "tools/scout/niches.json").read_text())
    result, lines, errors = {}, [], []
    ig_id = None
    if env("META_PAGE_TOKEN_MIRA"):
        try:
            ig_id = my_ig_id()
        except Exception as e:
            errors.append(f"instagram setup: {e}")
    for channel, c in cfg.items():
        if channel.startswith("_"):
            continue
        out = result[channel] = {}
        lines.append(f"## {channel}")
        if c.get("youtube_queries") and env("YT_API_KEY"):
            try:
                out["youtube"] = youtube_breakouts(c["youtube_queries"], c["region"], c["language"])
                for r in out["youtube"][:5]:
                    lines.append(f"- YT {r['outlier_x']}x its channel median | {r['views']:,} views "
                                 f"({r['views_per_day']:,}/day) | {r['seconds']}s | {r['title']} — {r['url']}")
            except Exception as e:
                errors.append(f"{channel} youtube: {e}")
        if ig_id:
            for tag in c.get("ig_hashtags", []):
                try:
                    top = out.setdefault("ig_hashtags", {})[tag] = ig_hashtag_top(ig_id, tag)
                    for m in top[:3]:
                        lines.append(f"- IG #{tag} | {m.get('like_count', 0):,} likes, "
                                     f"{m.get('comments_count', 0)} comments | {m['permalink']}")
                except Exception as e:
                    errors.append(f"{channel} #{tag}: {e}")
            for user in c.get("ig_accounts", []):
                try:
                    out.setdefault("ig_accounts", {})[user] = ig_account(ig_id, user)
                except Exception as e:
                    errors.append(f"{channel} @{user}: {e}")
        lines.append("")
    if not env("YT_API_KEY"):
        errors.append("YT_API_KEY not set: YouTube scouting skipped")
    if not env("META_PAGE_TOKEN_MIRA"):
        errors.append("META_PAGE_TOKEN_MIRA not set: Instagram scouting skipped")
    result["errors"] = errors
    return result, lines + (["Errors: " + "; ".join(errors)] if errors else [])


YT_ID = re.compile(r"(?:v=|youtu\.be/|shorts/|embed/|live/)([A-Za-z0-9_-]{11})")
IG_USER = re.compile(r"instagram\.com/(?!p/|reel/|reels/|stories/|explore/)([A-Za-z0-9_.]+)")


def run_links() -> list[str]:
    inbox = ROOT / "tools/scout/inbox.txt"
    raw = [l.strip() for l in inbox.read_text().splitlines()
           if l.strip() and not l.startswith("#")] if inbox.exists() else []
    lines = []
    ig_id = None
    for entry in raw:
        lines.append(f"## {entry}")
        try:
            m = YT_ID.search(entry)
            if m and env("YT_API_KEY"):
                items = video_details([m.group(1)])
                base = channel_baselines([items[0]["snippet"]["channelId"]]) if items else {}
                for r in describe_videos(items, base):
                    lines += [f"- **{r['title']}** by {r['channel']} ({r['subscribers']:,} subs)",
                              f"- {r['views']:,} views ({r['views_per_day']:,}/day), {r['likes']:,} likes, "
                              f"{r['comments']:,} comments, {r['seconds']}s, published {r['published']}",
                              f"- Breakout: {r['outlier_x']}x the channel's recent median",
                              f"- Tags: {', '.join(r['tags'])}",
                              f"- Description: {r['description']}",
                              "- Top comments:"] + [f"  - {c}" for c in top_comments(m.group(1))]
            elif "instagram.com" in entry and env("META_PAGE_TOKEN_MIRA"):
                user = re.search(r"@([A-Za-z0-9_.]+)", entry) or IG_USER.search(entry)
                if not user:
                    lines.append("- Instagram post links don't reveal the account; add the username "
                                 "after the link, e.g. `<link> @username`.")
                else:
                    ig_id = ig_id or my_ig_id()
                    a = ig_account(ig_id, user.group(1))
                    lines.append(f"- @{a['username']}: {a['followers']:,} followers, {a['posts']} posts, "
                                 f"median likes+comments {a['median_engagement']}")
                    for p in a["top_posts"]:
                        hit = " <- this link" if p["permalink"].rstrip("/") in entry else ""
                        lines.append(f"  - {p.get('outlier_x')}x | {p.get('like_count', 0):,} likes, "
                                     f"{p.get('comments_count', 0)} comments | {p['media_product_type']} | "
                                     f"{p['permalink']}{hit} | {p['caption'][:100]}")
            elif "facebook.com" in entry or "fb.watch" in entry:
                lines.append("- Facebook posts of other Pages can't be read without Meta app review.")
            else:
                lines.append("- Not readable: unknown link or the needed key isn't set.")
        except Exception as e:
            lines.append(f"- Error: {e}")
        lines.append("")
    return lines


def main() -> int:
    job = sys.argv[1] if len(sys.argv) > 1 else "daily"
    today = dt.datetime.now(IST).date().isoformat()
    out_dir = ROOT / "data/scout"
    out_dir.mkdir(parents=True, exist_ok=True)
    if job == "links":
        lines = [f"# Link analysis {today}", ""] + run_links()
        (out_dir / f"links-{today}.md").write_text("\n".join(lines) + "\n")
    else:
        result, lines = run_daily()
        lines = [f"# Trend scout {today} (free official APIs)", ""] + lines
        (out_dir / f"{today}.json").write_text(json.dumps(result, indent=1, default=str))
        (out_dir / f"{today}.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines))
    return 0


if __name__ == "__main__":
    sys.exit(main())
