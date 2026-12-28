"""Daily YugYogii per-video report + comment digest (read-only). Runs after meta_insights.py.
Writes teams/yugyogii/video-reports/<date>.md: every recent public upload across YouTube, Instagram and Facebook, flags
videos at 48 h and 7 days, compares each Hanuman part with the part before it, and lists the last 26 h of viewer comments
on all three platforms without commenters' names (the repo is public). The huddle writes the lesson.

Matching: a YouTube upload joins the Instagram/Facebook post of the same queue entry (yt_done.json id -> meta_queue.json
done.ig/done.fb; a "-v2" re-cut counts as its original id). Only YouTube uploads that no queue recorded (the Buffer era)
fall back to publish time within 40 min plus 2+ shared title/caption words. Nothing is claimed twice, and Instagram or
Facebook posts that no upload claims get rows of their own. Scheduled or private uploads go in a footer, not as 0 views."""
import datetime as dt, json, os, re, sys

QUEUE, YT_DONE, META_LATEST = "teams/yugyogii/meta_queue.json", "teams/yugyogii/yt_done.json", "data/analytics/yugyogii-meta-latest.json"
YT_QUEUE = "teams/yugyogii/yt_queue.json"
ts = lambda s: dt.datetime.fromisoformat(s.replace("Z", "+00:00").replace("+0000", "+00:00"))
first = lambda v: v[0][1] if isinstance(v, list) and v else v
base_id = lambda q: re.sub(r"-v\d+$", "", q)
STOP = {"क्यों", "क्या", "कौन", "कैसे", "किस", "किसे", "में", "पर", "से", "को", "का", "की", "के", "है", "हैं", "था", "थी", "थे",
        "और", "जी", "ने", "एक", "भी", "नहीं", "वो", "ये", "यह", "आप", "आपका", "आपके", "हम", "तो", "ही", "लिए", "the", "and", "of"}


def words(text):
    return {w for w in re.findall(r"[\w\u0900-\u097f]+", (text or "").lower()) if len(w) > 1 and w not in STOP and not w.isdigit()}


def load(path, default):
    return json.load(open(path, encoding="utf-8")) if os.path.exists(path) else default


def match(ups, queue, yt_done, igm, fbv):
    """ups: public YouTube uploads [{vid, title, pub}] newest first. Returns (rows, extra): rows keep the order of ups and
    carry the matched ig/fb item (or None); extra are recent Instagram/Facebook posts no upload claimed."""
    q_of_vid = {v: k for k, v in yt_done.items()}
    by_qid = {e["id"]: e for e in queue}
    ig_by, fb_by = {x["id"]: x for x in igm}, {x["id"]: x for x in fbv}
    used_ig, used_fb = set(), set()
    rows = [dict(u, ig=None, fb=None) for u in ups]
    for r in rows:  # pass 1: exact queue ids
        qid = q_of_vid.get(r["vid"])
        e = qid and (by_qid.get(qid) or by_qid.get(base_id(qid)))
        done = (e or {}).get("done") or {}
        if done.get("ig") in ig_by and done["ig"] not in used_ig:
            r["ig"] = ig_by[done["ig"]]; used_ig.add(done["ig"])
        if done.get("fb") in fb_by and done["fb"] not in used_fb:
            r["fb"] = fb_by[done["fb"]]; used_fb.add(done["fb"])
    # Text for each Meta item: its queue title (+ caption) when queued, else the Instagram caption.
    q_of_ig = {e["done"]["ig"]: e for e in queue if (e.get("done") or {}).get("ig")}
    q_of_fb = {e["done"]["fb"]: e for e in queue if (e.get("done") or {}).get("fb")}
    text = lambda x, qmap: " ".join(filter(None, [(qmap.get(x["id"]) or {}).get("title"), x.get("caption")]))
    for r in rows:  # pass 2: uploads no queue recorded
        if r["vid"] in q_of_vid:
            continue
        tw = words(r["title"])
        for key, items, used, qmap, tf in (("ig", igm, used_ig, q_of_ig, "timestamp"), ("fb", fbv, used_fb, q_of_fb, "created_time")):
            c = next((x for x in items if x["id"] not in used and x.get(tf) and abs((ts(x[tf]) - r["pub"]).total_seconds()) < 2400
                      and len(tw & words(text(x, qmap))) >= 2), None)
            if c:
                r[key] = c; used.add(c["id"])
    # Unclaimed Meta posts since the oldest upload shown: one row per queue entry (its IG and FB together), else alone.
    since = min((u["pub"] for u in ups), default=dt.datetime.max.replace(tzinfo=dt.timezone.utc)) - dt.timedelta(hours=1)
    extra = []
    for x in igm:
        if x["id"] in used_ig or not x.get("timestamp") or ts(x["timestamp"]) < since:
            continue
        e = q_of_ig.get(x["id"]) or {}
        fb = fb_by.get((e.get("done") or {}).get("fb"))
        fb = fb if fb and fb["id"] not in used_fb else None
        used_ig.add(x["id"]); fb and used_fb.add(fb["id"])
        extra.append({"vid": None, "title": e.get("title") or (x.get("caption") or "")[:60], "pub": ts(x["timestamp"]), "ig": x, "fb": fb})
    for x in fbv:
        if x["id"] in used_fb or not x.get("created_time") or ts(x["created_time"]) < since:
            continue
        used_fb.add(x["id"])
        extra.append({"vid": None, "title": (q_of_fb.get(x["id"]) or {}).get("title") or "(Facebook reel)", "pub": ts(x["created_time"]), "ig": None, "fb": x})
    return rows, sorted(extra, key=lambda x: x["pub"], reverse=True)


def own_texts(queue, yt_queue):
    """Our automated first comments, as written in the queues (normalised), to keep them out of counts and digest."""
    return {norm(e.get("first_comment")) for e in queue + yt_queue if e.get("first_comment")}


def norm(t):
    return re.sub(r"\s+", " ", t or "").strip()


def is_own(text, author_id, own_ids, own):
    n = norm(text)
    return (author_id and author_id in own_ids) or (n and any(n.startswith(o) for o in own))  # YouTube adds a subscribe line after the queue text


def main():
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

    def yget(path, headers=H, **p):
        r = requests.get(f"{YT}/{path}", params=p, headers=headers, timeout=60); r.raise_for_status(); return r.json()

    def mget(path, **p):
        if not META:
            return {}
        r = requests.get(f"{G}/{path}", params={**p, "access_token": META}, timeout=60)
        return r.json() if r.ok else {}

    queue, yt_done, yt_queue = load(QUEUE, []), load(YT_DONE, {}), load(YT_QUEUE, [])
    meta = load(META_LATEST, {})
    igm = meta.get("instagram", {}).get("recent_media", [])
    fbv = meta.get("facebook", {}).get("recent_videos", [])
    own = own_texts(queue, yt_queue)
    try:
        WH = {"Authorization": f"Bearer {google_access_token(os.environ['YT_WRITE_TOKEN_YUGYOGII'])}"}
    except (KeyError, requests.HTTPError):
        WH = None

    ch = yget("channels", part="id,contentDetails", mine="true")["items"][0]
    own_ids = {ch["id"], meta.get("instagram", {}).get("account", {}).get("id"), meta.get("facebook", {}).get("page", {}).get("id")} - {None}
    pl = yget("playlistItems", part="snippet", maxResults=20, playlistId=ch["contentDetails"]["relatedPlaylists"]["uploads"])["items"]
    vids = [u["snippet"]["resourceId"]["videoId"] for u in pl]
    info = {v["id"]: v for v in yget("videos", part="snippet,status,statistics", id=",".join(vids))["items"]} if vids else {}
    ups, hidden = [], []
    for v in vids:
        it = info.get(v)
        if not it:
            continue
        st = it["status"]
        if st.get("privacyStatus") != "public":
            hidden.append((it["snippet"]["title"][:60], v, st.get("privacyStatus"), st.get("publishAt")))
            continue
        ups.append({"vid": v, "title": it["snippet"]["title"][:60], "pub": ts(it["snippet"]["publishedAt"]), "stats": it.get("statistics", {})})
    ups = sorted(ups, key=lambda u: u["pub"], reverse=True)[:12]
    rows, extra = match(ups, queue, yt_done, igm, fbv)

    def viewer_comments(vid):  # top-level comments not written by our own channel (first comments are ours)
        try:
            items = yget("commentThreads", headers=WH or H, part="snippet", videoId=vid, maxResults=100).get("items", [])
        except requests.HTTPError:
            return None
        return sum(not is_own(c["snippet"]["topLevelComment"]["snippet"].get("textOriginal"),
                              c["snippet"]["topLevelComment"]["snippet"].get("authorChannelId", {}).get("value"), own_ids, own) for c in items)

    M = ["views", "engagedViews", "averageViewDuration", "averageViewPercentage", "likes", "comments", "shares", "subscribersGained"]
    for x in rows:
        r = yt_report(TOK, str(x["pub"].date()), str(today), M, filters=f"video=={x['vid']}")
        y = dict(zip(r.get("columns", []), (r.get("rows") or [[]])[0]))
        if y.get("views") is None:  # Analytics lags 1-2 days or returns nothing; fall back to live public counts
            st = x["stats"]
            y = dict(views=int(st.get("viewCount", 0)), likes=int(st.get("likeCount", 0)))
        y["comments"] = viewer_comments(x["vid"])
        x["yt"] = y
    for x in rows + extra:
        x["age"] = (now - x["pub"]).total_seconds() / 3600
        x["yt"] = x.get("yt") or {}
        x["i"] = {k: first(v) for k, v in x["ig"].get("insights", {}).items()} if x["ig"] else None
        x["b"] = {k: first(v) for k, v in x["fb"].get("insights", {}).items()} if x["fb"] else None

    f = lambda v, d=0: "-" if v is None else (f"{v:.{d}f}" if isinstance(v, float) else str(v))
    stay = lambda y: 100 * y["engagedViews"] / y["views"] if y.get("engagedViews") is not None and y.get("views") else None
    L = [f"# YugYogii video report, {today} (YouTube Analytics lags 1-2 days; under 100 views = direction only)", "",
         "YT stay% = engaged views / views (viewers who did not swipe away). YT cmts = viewer comments, our first comment left out. "
         "Rows with '-' on YouTube are Instagram/Facebook posts with no YouTube upload of the same video.", "",
         "| Published (IST) | Video | Age | YT views | YT stay% | YT avg s | YT % viewed | YT likes/cmts/subs | IG views | IG avg s | IG saves/shares | FB plays | FB avg s | FB follows |",
         "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
    allrows = sorted(rows + extra, key=lambda x: x["pub"], reverse=True)
    for x in allrows:
        y, i, b = x["yt"], x["i"] or {}, x["b"] or {}
        ist = (x["pub"] + dt.timedelta(hours=5, minutes=30)).strftime("%d %b %H:%M")
        yt_cells = (f"{f(y.get('views'))} | {f(stay(y), 1)} | {f(y.get('averageViewDuration'))} | {f(y.get('averageViewPercentage'), 1)} | "
                    f"{f(y.get('likes'))}/{f(y.get('comments'))}/{f(y.get('subscribersGained'))}") if x["vid"] else "- | - | - | - | -"
        L.append(f"| {ist} | {x['title']} | {x['age']/24:.1f} d | {yt_cells} | {f(i.get('views'))} | "
                 f"{f((i.get('ig_reels_avg_watch_time') or 0) / 1000 if x['i'] else None, 1)} | {f(i.get('saved'))}/{f(i.get('shares'))} | "
                 f"{f(b.get('fb_reels_total_plays'))} | {f((b.get('post_video_avg_time_watched') or 0) / 1000 if x['b'] else None, 1)} | {f(b.get('post_video_followers'))} |")
    if hidden:
        L += ["", "## Uploaded to YouTube, not public yet (no numbers until they go live)", ""]
        L += [f"- {t} ({v}): {p}{', goes live ' + str((ts(a) + dt.timedelta(hours=5, minutes=30)).strftime('%d %b %H:%M')) + ' IST' if a else ''}" for t, v, p, a in hidden]

    due = [x for x in allrows if 48 <= x["age"] < 72 or 168 <= x["age"] < 192]
    L += ["", "## Due for review today (48 h and 7 days)", ""]
    L += [f"- **{'48 h' if x['age'] < 100 else '7 days'}**: {x['title']} ({'YouTube ' + x['vid'] if x['vid'] else 'Instagram/Facebook only'}). "
          "Huddle: one root cause, one change for the next part, written to ledgers/yugyogii.md." for x in due] or ["- none today"]

    parts = [x for x in rows if "हनुमान" in x["title"] and x["pub"] >= dt.datetime(2026, 12, 9, tzinfo=dt.timezone.utc)]  # the series starts 9 Dec
    L += ["", "## Each Hanuman part against the one before (same age is not guaranteed; read with the Age column)", ""]
    for a, b in zip(parts, parts[1:]):  # rows are newest first
        pa, pb = a["yt"].get("averageViewPercentage"), b["yt"].get("averageViewPercentage")
        va, vb = (a["i"] or {}).get("views"), (b["i"] or {}).get("views")
        L.append(f"- {a['title']} vs {b['title']}: YT % viewed {f(pa, 1)} vs {f(pb, 1)}; IG views {f(va)} vs {f(vb)}")

    L += ["", "## Viewer comments, last 26 h (names and our own first comments left out; for counting only: teams/yugyogii/comments/waiting.json has the ones that need Sid, and he gets that list at 20:12 IST)", ""]
    since = now - dt.timedelta(hours=26)
    n0 = len(L)
    try:  # reading channel-wide comments needs the youtube.force-ssl token
        if not WH:
            raise KeyError("YT_WRITE_TOKEN_YUGYOGII")
        cr = requests.get(f"{YT}/commentThreads", params=dict(part="snippet", allThreadsRelatedToChannelId=ch["id"], maxResults=50, order="time"), headers=WH, timeout=60)
        cr.raise_for_status()
        for t in cr.json().get("items", []):
            c = t["snippet"]["topLevelComment"]["snippet"]
            if ts(c["publishedAt"]) > since and not is_own(c.get("textOriginal"), c.get("authorChannelId", {}).get("value"), own_ids, own):
                title = next((x["title"] for x in rows if x["vid"] == t["snippet"].get("videoId")), t["snippet"].get("videoId"))
                L.append(f"- YouTube · {title}: \"{c['textOriginal'][:200]}\" (replies {t['snippet']['totalReplyCount']})")
    except (requests.HTTPError, KeyError) as e:
        L.append(f"- YouTube comments not readable: {e}")
    for x in allrows:
        for plat, item, field, tf in (("Instagram", x["ig"], "text", "timestamp"), ("Facebook", x["fb"], "message", "created_time")):
            if not item:
                continue
            got = mget(f"{item['id']}/comments", fields=f"{field},{tf},from", limit=50) or mget(f"{item['id']}/comments", fields=f"{field},{tf}", limit=50)
            for c in got.get("data", []):  # "from" is read only to spot our own account; no name is written
                if ts(c[tf]) > since and not is_own(c.get(field), (c.get("from") or {}).get("id"), own_ids, own):
                    L.append(f"- {plat} · {x['title']}: \"{c.get(field, '')[:200]}\"")
    if len(L) == n0:
        L.append("- none")

    os.makedirs("teams/yugyogii/video-reports", exist_ok=True)
    open(f"teams/yugyogii/video-reports/{today}.md", "w", encoding="utf-8").write("\n".join(L) + "\n")
    print(f"report: {len(rows)} YouTube videos, {len(extra)} IG/FB-only, {len(hidden)} not public, {len(due)} due, "
          f"{sum(l.startswith(('- YouTube ·', '- Instagram ·', '- Facebook ·')) for l in L)} viewer comments")


if __name__ == "__main__":
    main()
