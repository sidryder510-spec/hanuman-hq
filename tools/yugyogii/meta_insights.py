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
# who follows and who reacts, by age (Sid, 28 Dec 2026). Meta answers only from 100 followers or 100 reactions up; a gap means too few.
for m in ("follower_demographics", "engaged_audience_demographics"):
    r = get(f"{IG}/insights", metric=m, period="lifetime", timeframe="this_month", metric_type="total_value", breakdown="age")
    br = ((r or {}).get("data") or [{}])[0].get("total_value", {}).get("breakdowns") or [{}]
    out["instagram"][m] = {x["dimension_values"][0]: x["value"] for x in br[0].get("results", [])} or None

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
# Facebook ages: Meta retires these names one by one, so each is tried and a refusal shows under "errors"
for m in ("page_fans_gender_age", "page_follows_gender_age", "page_impressions_by_age_gender_unique", "page_video_view_time_by_age_bucket_and_gender"):
    out["facebook"][m] = metric(PAGE, m, period="day", since=since, until=until)
for v in vids:
    v["insights"]["view_time_by_age"] = metric(v["id"], "total_video_view_time_by_age_bucket_and_gender", edge="video_insights")
    v["insights"]["post_view_time_by_age"] = metric(v["id"], "post_video_view_time_by_age_bucket_and_gender", edge="video_insights")

os.makedirs("data/analytics", exist_ok=True)
for p in (f"data/analytics/yugyogii-meta-{today}.json", "data/analytics/yugyogii-meta-latest.json"):
    json.dump(out, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"ok: IG @{ig.get('username')} {ig.get('followers_count')} followers, {len(media)} media; FB {page.get('followers_count')} followers, {len(vids)} videos; {len(errors)} metric gaps")
for e in errors:
    print("gap:", e)
