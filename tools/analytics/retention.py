"""Own-channel numbers for the niche study (26 Dec 2026), branch-only, read-only.

For AMM and YugYogii: every public upload with its real views, stayed share (engaged views / views), average % viewed,
traffic sources and, where YouTube gives one, the retention curve (audienceWatchRatio by position).
Writes data/analytics/niche-study-own-<date>.json. Changes nothing on either channel.
"""
import datetime as dt, json, pathlib, sys
import requests
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import pull

today = dt.datetime.now(pull.IST).date()
end = (today - dt.timedelta(days=1)).isoformat()
M = ["views", "engagedViews", "estimatedMinutesWatched", "averageViewDuration", "averageViewPercentage", "likes", "comments", "shares", "subscribersGained"]
res = {"date": today.isoformat(), "channels": {}, "errors": []}
for name, env in pull.YOUTUBE.items():
    try:
        tok = pull.google_access_token(pull.secret(env))
        h = {"Authorization": f"Bearer {tok}"}
        ch = requests.get(f"{pull.YTD}/channels", headers=h, timeout=60, params={"part": "snippet,statistics,contentDetails", "mine": "true"}).json()["items"][0]
        pl, ids, page = ch["contentDetails"]["relatedPlaylists"]["uploads"], [], None
        while True:
            r = requests.get(f"{pull.YTD}/playlistItems", headers=h, timeout=60, params={"part": "contentDetails", "playlistId": pl, "maxResults": 50, **({"pageToken": page} if page else {})}).json()
            ids += [i["contentDetails"]["videoId"] for i in r.get("items", [])]
            page = r.get("nextPageToken")
            if not page: break
        vids = []
        for i in range(0, len(ids), 50):
            vids += requests.get(f"{pull.YTD}/videos", headers=h, timeout=60, params={"part": "snippet,statistics,contentDetails,status", "id": ",".join(ids[i:i + 50])}).json().get("items", [])
        out = []
        for v in vids:
            if v["status"]["privacyStatus"] != "public": continue  # unpublished work stays out of this public repo
            row = {"id": v["id"], "title": v["snippet"]["title"], "published": v["snippet"]["publishedAt"], "duration": v["contentDetails"]["duration"],
                   "live": v["statistics"], "desc_chars": len(v["snippet"].get("description", ""))}
            f = {"filters": f"video=={v['id']}"}; start = (dt.date.fromisoformat(v["snippet"]["publishedAt"][:10]) - dt.timedelta(days=1)).isoformat()  # YouTube days are US Pacific
            try:
                t = pull.yt_report(tok, start, end, M, **f)
                row["a"] = dict(zip(t["columns"], t["rows"][0])) if t["rows"] else {}
                row["traffic"] = pull.yt_report(tok, start, end, ["views", "engagedViews"], dimensions="insightTrafficSourceType", sort="-views", **f)["rows"]
                if (row["a"].get("views") or 0) >= 60:
                    row["curve"] = pull.yt_report(tok, start, end, ["audienceWatchRatio", "relativeRetentionPerformance"], dimensions="elapsedVideoTimeRatio", **f)["rows"]
            except Exception as e:
                res["errors"].append(f"{name} {v['id']}: {str(e)[:120]}")
            out.append(row)
        res["channels"][name] = {"title": ch["snippet"]["title"], "stats": ch["statistics"], "created": ch["snippet"]["publishedAt"], "videos": out}
    except Exception as e:
        res["errors"].append(f"{name}: {type(e).__name__} {str(e)[:160]}")
pathlib.Path(f"data/analytics/niche-study-own-{today.isoformat()}.json").write_text(json.dumps(res, ensure_ascii=False))
print({k: len(v["videos"]) for k, v in res["channels"].items()}, res["errors"][:10])
