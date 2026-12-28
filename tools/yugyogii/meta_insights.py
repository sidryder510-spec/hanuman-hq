"""Daily YugYogii Instagram + Facebook numbers (Meta Graph API, read-only). Writes data/analytics/yugyogii-meta-<date>.json
and data/analytics/yugyogii-meta-latest.json. Each metric is asked for on its own, so one retired metric name only
leaves a gap (listed under "errors") instead of failing the run. Secret: META_PUBLISH_TOKEN_YUGYOGI (Page token)."""
import datetime as dt, json, os, sys, urllib.parse, urllib.request

PAGE = "1500039859851414"
G = "https://graph.facebook.com/v27.0"
TOK = os.environ.get("META_PUBLISH_TOKEN_YUGYOGI", "")
if not TOK:
    sys.exit(print("META_PUBLISH_TOKEN_YUGYOGI not set") or 0)
errors = []


def get(path, **p):
    p["access_token"] = TOK
    try:
        return json.load(urllib.request.urlopen(f"{G}/{path}?{urllib.parse.urlencode(p)}", timeout=60))
    except urllib.error.HTTPError as e:
        errors.append(f"{path} {p.get('metric', '')}: {e.read().decode()[:160]}")
        return None


def metric(obj, name, edge="insights", **p):
    r = get(f"{obj}/{edge}", metric=name, **p)
    if not r or not r.get("data"):
        return None
    d = r["data"][0]
    if "total_value" in d:
        return d["total_value"].get("value")
    return [(v.get("end_time", "")[:10], v.get("value")) for v in d.get("values", [])] or None


today = dt.date.today()
since, until = int(dt.datetime.combine(today - dt.timedelta(days=7), dt.time()).timestamp()), int(dt.datetime.combine(today, dt.time()).timestamp())
page = get(PAGE, fields="name,followers_count,fan_count,instagram_business_account")
IG = page["instagram_business_account"]["id"]
ig = get(IG, fields="username,followers_count,media_count")
out = {"date": str(today), "window": "last 7 days to today 00:00", "facebook": {"page": page}, "instagram": {"account": ig}, "errors": errors}

acc = {}
for m in ["reach", "views", "accounts_engaged", "total_interactions", "likes", "comments", "shares", "saves", "follows_and_unfollows", "profile_views"]:
    acc[m] = metric(IG, m, period="day", metric_type="total_value", since=since, until=until)
acc["follower_count_daily"] = metric(IG, "follower_count", period="day", since=since, until=until)
out["instagram"]["last_7d"] = acc

media = (get(f"{IG}/media", fields="id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count", limit=15) or {}).get("data", [])
for x in media:
    x["caption"] = (x.get("caption") or "")[:80]
    x["insights"] = {m: metric(x["id"], m) for m in ["views", "reach", "saved", "shares", "total_interactions", "ig_reels_avg_watch_time", "ig_reels_video_view_total_time"]}
out["instagram"]["recent_media"] = media

fbm = {}
for m in ["page_post_engagements", "page_video_views", "page_follows", "page_daily_follows_unique"]:
    fbm[m] = metric(PAGE, m, period="day", since=since, until=until)
out["facebook"]["last_7d"] = fbm
vids = (get(f"{PAGE}/videos", fields="id,title,created_time,length,permalink_url", limit=10) or {}).get("data", [])
for v in vids:
    v["insights"] = {m: metric(v["id"], m, edge="video_insights") for m in ["blue_reels_play_count", "fb_reels_total_plays", "post_video_avg_time_watched", "post_video_followers", "post_video_social_actions"]}
out["facebook"]["recent_videos"] = vids

# Audience (Sid, 28 Dec 2026). Meta answers with nothing, not an error, when an audience is under its size limit (100), and has
# retired the Page's own age, city and country fields. Failures go in audience_gaps, so they never touch the numbers above.
gaps, main_errors = [], len(errors)


def audience(obj, name, edge="insights", **p):
    try:
        return (get(f"{obj}/{edge}", metric=name, **p) or {}).get("data") or []
    except Exception as e:  # timeout etc.: this breakdown only
        errors.append(f"{name}: {type(e).__name__}")
        return []


def split(data):
    """The {bucket: number} part of a breakdown answer; {} when Meta gives none."""
    for d in data:
        for b in d.get("total_value", {}).get("breakdowns", []):
            return {"/".join(r["dimension_values"]): r["value"] for r in b.get("results", [])}
        v = (d.get("values") or [{}])[0].get("value")
        return v if isinstance(v, dict) else {}
    return {}


out["instagram"]["audience"] = {
    **{f"{m}/{b}": split(audience(IG, m, period="lifetime", metric_type="total_value", timeframe="this_month", breakdown=b))
       for m in ["engaged_audience_demographics", "follower_demographics"] for b in ["age", "gender", "city", "country"]},
    **{f"{m}/followers_or_not": split(audience(IG, m, period="day", metric_type="total_value", since=since, until=until, breakdown="follow_type"))
       for m in ["reach", "views"]}}
fb_all = (get(f"{PAGE}/videos", fields="id,created_time,length", limit=50) or {}).get("data", [])
out["facebook"]["audience"] = {
    "views_by_followers_or_not": [{k: v.get(k) for k in ("end_time", "is_from_followers", "value")} for d in audience(
        PAGE, "page_media_view", period="day", since=since, until=until, breakdown="is_from_followers") for v in d.get("values", [])],
    "watch_time_by_age_gender": {v["id"]: x for v in fb_all if (x := split(audience(v["id"], "total_video_view_time_by_age_bucket_and_gender", "video_insights")))},
    "watch_time_by_region": {v["id"]: x for v in fb_all if (x := split(audience(v["id"], "total_video_view_time_by_region_id", "video_insights")))},
    "videos_asked": len(fb_all)}
gaps.extend(errors[main_errors:]); del errors[main_errors:]
out["audience_gaps"] = gaps

os.makedirs("data/analytics", exist_ok=True)
for p in (f"data/analytics/yugyogii-meta-{today}.json", "data/analytics/yugyogii-meta-latest.json"):
    json.dump(out, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"ok: IG @{ig.get('username')} {ig.get('followers_count')} followers, {len(media)} media; FB {page.get('followers_count')} followers, {len(vids)} videos; {len(errors)} metric gaps")
for e in errors:
    print("gap:", e)
