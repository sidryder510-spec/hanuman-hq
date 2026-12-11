"""Daily YugYogii per-video report + comment digest (read-only). Runs after meta_insights.py.
Writes teams/yugyogii/video-reports/<date>.md: every recent upload across YouTube, Instagram and Facebook (matched by
publish time), flags videos at 48 h and 7 days, compares each Hanuman part with the part before it, and lists the last
26 h of comments on all three platforms without commenters' names (the repo is public). The huddle writes the lesson."""
import datetime as dt, json, os, sys, urllib.parse
sys.path.insert(0, "tools/analytics")
import requests
from pull import google_access_token, yt_report  # house helpers

TOK = google_access_token(os.environ["YT_REFRESH_TOKEN_YUGYOGII"])
H = {"Authorization": f"Bearer {TOK}"}
YT = "https://www.googleapis.com/youtube/v3"
META = os.environ.get("META_PUBLISH_TOKEN_YUGYOGI", "")
G = "https://graph.facebook.com/v27.0"
now = dt.datetime.now(dt.timezone.utc)
today = now.date()
ts = lambda s: dt.datetime.fromisoformat(s.replace("Z", "+00:00").replace("+0000", "+00:00"))


def yget(path, **p):
    r = requests.get(f"{YT}/{path}", params=p, headers=H, timeout=60); r.raise_for_status(); return r.json()


def mget(path, **p):
    if not META:
        return {}
    r = requests.get(f"{G}/{path}", params={**p, "access_token": META}, timeout=60)
    return r.json() if r.ok else {}


ch = yget("channels", part="id,contentDetails", mine="true")["items"][0]
ups = yget("playlistItems", part="snippet", maxResults=12, playlistId=ch["contentDetails"]["relatedPlaylists"]["uploads"])["items"]
meta = json.load(open("data/analytics/yugyogii-meta-latest.json", encoding="utf-8")) if os.path.exists("data/analytics/yugyogii-meta-latest.json") else {}
igm = meta.get("instagram", {}).get("recent_media", [])
fbv = meta.get("facebook", {}).get("recent_videos", [])
first = lambda v: v[0][1] if isinstance(v, list) and v else v


def near(items, key, t):  # same post on another platform: published within 40 min
    return next((x for x in items if x.get(key) and abs((ts(x[key]) - t).total_seconds()) < 2400), None)


rows = []
for u in ups:
    s = u["snippet"]; vid = s["resourceId"]["videoId"]; pub = ts(s["publishedAt"]); age = (now - pub).total_seconds() / 3600
    r = yt_report(TOK, str(pub.date()), str(today), ["views", "averageViewDuration", "averageViewPercentage", "likes", "comments", "shares", "subscribersGained"], filters=f"video=={vid}")
    y = dict(zip([c["name"] for c in r.get("columnHeaders", [])], (r.get("rows") or [[None] * 7])[0]))
    if y.get("views") is None:  # Analytics lags 1-2 days or returns nothing; fall back to live public counts
        st = yget("videos", part="statistics", id=vid)["items"][0]["statistics"]
        y.update(views=int(st.get("viewCount", 0)), likes=int(st.get("likeCount", 0)), comments=int(st.get("commentCount", 0)))
    ig, fb = near(igm, "timestamp", pub), near(fbv, "created_time", pub)
    rows.append({"title": s["title"][:60], "vid": vid, "pub": pub, "age": age, "yt": y,
                 "ig": {k: first(v) for k, v in (ig or {}).get("insights", {}).items()} if ig else None, "ig_id": ig and ig["id"],
                 "fb": {k: first(v) for k, v in (fb or {}).get("insights", {}).items()} if fb else None, "fb_id": fb and fb["id"]})

f = lambda v, d=0: "-" if v is None else (f"{v:.{d}f}" if isinstance(v, float) else str(v))
L = [f"# YugYogii video report, {today} (YouTube Analytics lags 1-2 days; under 100 views = direction only)", "",
     "| Published (IST) | Video | Age | YT views | YT avg s | YT % viewed | YT likes/cmts/subs | IG views | IG avg s | IG saves/shares | FB plays | FB avg s | FB follows |",
     "|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
for x in rows:
    y, i, b = x["yt"], x["ig"] or {}, x["fb"] or {}
    ist = (x["pub"] + dt.timedelta(hours=5, minutes=30)).strftime("%d %b %H:%M")
    L.append(f"| {ist} | {x['title']} | {x['age']/24:.1f} d | {f(y.get('views'))} | {f(y.get('averageViewDuration'))} | {f(y.get('averageViewPercentage'), 1)} | "
             f"{f(y.get('likes'))}/{f(y.get('comments'))}/{f(y.get('subscribersGained'))} | {f(i.get('views'))} | "
             f"{f((i.get('ig_reels_avg_watch_time') or 0) / 1000 if i else None, 1)} | {f(i.get('saved'))}/{f(i.get('shares'))} | "
             f"{f(b.get('fb_reels_total_plays'))} | {f((b.get('post_video_avg_time_watched') or 0) / 1000 if b else None, 1)} | {f(b.get('post_video_followers'))} |")

due = [x for x in rows if 48 <= x["age"] < 72 or 168 <= x["age"] < 192]
L += ["", "## Due for review today (48 h and 7 days)", ""]
L += [f"- **{'48 h' if x['age'] < 100 else '7 days'}**: {x['title']} (YouTube {x['vid']}). Huddle: one root cause, one change for the next part, written to ledgers/yugyogii.md." for x in due] or ["- none today"]

parts = [x for x in rows if "हनुमान" in x["title"] and x["pub"] >= dt.datetime(2026, 12, 9, tzinfo=dt.timezone.utc)]  # the series starts 9 Dec
L += ["", "## Each Hanuman part against the one before (same age is not guaranteed; read with the Age column)", ""]
for a, b in zip(parts, parts[1:]):  # rows are newest first
    pa, pb = a["yt"].get("averageViewPercentage"), b["yt"].get("averageViewPercentage")
    va, vb = (a["ig"] or {}).get("views"), (b["ig"] or {}).get("views")
    L.append(f"- {a['title']} vs {b['title']}: YT % viewed {f(pa, 1)} vs {f(pb, 1)}; IG views {f(va)} vs {f(vb)}")

L += ["", "## Comments, last 26 h (names left out; huddle drafts replies for Sid)", ""]
since = now - dt.timedelta(hours=26)
try:  # reading channel-wide comments needs the youtube.force-ssl token
    WH = {"Authorization": f"Bearer {google_access_token(os.environ['YT_WRITE_TOKEN_YUGYOGII'])}"}
    cr = requests.get(f"{YT}/commentThreads", params=dict(part="snippet", allThreadsRelatedToChannelId=ch["id"], maxResults=50, order="time"), headers=WH, timeout=60)
    cr.raise_for_status()
    for t in cr.json().get("items", []):
        c = t["snippet"]["topLevelComment"]["snippet"]
        if ts(c["publishedAt"]) > since:
            title = next((x["title"] for x in rows if x["vid"] == t["snippet"].get("videoId")), t["snippet"].get("videoId"))
            L.append(f"- YouTube · {title}: \"{c['textOriginal'][:200]}\" (replies {t['snippet']['totalReplyCount']})")
except (requests.HTTPError, KeyError) as e:
    L.append(f"- YouTube comments not readable: {e}")
for x in rows:
    for plat, oid, field, tf in (("Instagram", x["ig_id"], "text", "timestamp"), ("Facebook", x["fb_id"], "message", "created_time")):
        for c in mget(f"{oid}/comments", fields=f"{field},{tf}", limit=50).get("data", []) if oid else []:
            if ts(c[tf]) > since:
                L.append(f"- {plat} · {x['title']}: \"{c.get(field, '')[:200]}\"")

os.makedirs("teams/yugyogii/video-reports", exist_ok=True)
open(f"teams/yugyogii/video-reports/{today}.md", "w", encoding="utf-8").write("\n".join(L) + "\n")
print(f"report: {len(rows)} videos, {len(due)} due, {sum(l.startswith('- YouTube ·') or l.startswith('- Instagram ·') or l.startswith('- Facebook ·') for l in L)} comments")
