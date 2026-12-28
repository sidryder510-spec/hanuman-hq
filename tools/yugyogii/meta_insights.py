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

# Audience breakdowns (Sid, 28 Dec 2026). Meta hides them under 100 followers or engagements; its answer goes in audience.gaps.
gaps = []


def audience(obj, name, **p):
    n = len(errors)
    try:
        d = (get(f"{obj}/insights", metric=name, **p) or {}).get("data") or []
    except Exception as e:  # timeout etc.: this breakdown only
        d, _ = [], errors.append(f"{name}: {type(e).__name__}")
    gaps.extend(f"{e} {p.get('breakdown', '')} {p.get('timeframe', '')}" for e in errors[n:])
    del errors[n:]
    return d


ig_aud, fb_aud = {}, {}
for m in ["engaged_audience_demographics", "reached_audience_demographics", "follower_demographics"]:
    for b in ["age", "gender", "city", "country"]:
        for t in ["this_month", "this_week"]:
            ig_aud[f"{m}/{b}/{t}"] = audience(IG, m, period="lifetime", metric_type="total_value", timeframe=t, breakdown=b)
for m in ["reach", "views"]:
    ig_aud[f"{m}/follow_type"] = audience(IG, m, period="day", metric_type="total_value", since=since, until=until, breakdown="follow_type")
ig_aud["online_followers"] = audience(IG, "online_followers", period="lifetime")
for m in ["page_media_view", "page_total_media_view_unique", "page_video_views", "page_follows"]:
    for b in [None, "is_from_followers", "age", "gender", "country", "city", "age_gender"]:
        fb_aud[f"{m}/{b}"] = audience(PAGE, m, period="day", since=since, until=until, **({"breakdown": b} if b else {}))
v = vids[1]["id"]
for m in ["post_video_retention_graph", "post_video_views_by_age_bucket_and_gender", "total_video_view_time_by_age_bucket_and_gender", "total_video_view_total_time_by_age_bucket_and_gender", "post_video_view_time", "post_video_followers", "post_impressions_unique", "blue_reels_play_count"]:
    n = len(errors)
    fb_aud[f"reel {m}"] = [metric(v, m, edge="video_insights")]
    gaps.extend(errors[n:]); del errors[n:]
r = get("debug_token", input_token=TOK)
fb_aud["scopes"] = [sorted((r or {}).get("data", {}).get("scopes", []))] ; gaps.extend(errors); errors.clear()
out["instagram"]["audience"], out["facebook"]["audience"], out["audience_gaps"] = ig_aud, fb_aud, gaps

os.makedirs("data/analytics", exist_ok=True)
for p in (f"data/analytics/yugyogii-meta-{today}.json", "data/analytics/yugyogii-meta-latest.json"):
    json.dump(out, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"ok: IG @{ig.get('username')} {ig.get('followers_count')} followers, {len(media)} media; FB {page.get('followers_count')} followers, {len(vids)} videos; {len(errors)} metric gaps")
for e in errors:
    print("gap:", e)
