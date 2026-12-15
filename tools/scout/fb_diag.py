"""YugYogii Facebook reels diagnostic (read-only). Added 15 Dec 2026 for the views-gap task.
Our own app's reels since 12 Dec get 1-2 plays; Buffer's before got 207-16,687. Sid confirmed the app is Live.
Compares the two sets field by field (one field per call, so an unknown field can't hide the others), lists the
Page's state and daily Page metrics, and every recent Page video with who posted it and its plays.
Writes data/scout/fb-diag-<date>.json. Reads only.
"""
import datetime as dt, json, os, pathlib, sys
import requests

G = "https://graph.facebook.com/v25.0"
TOK = os.environ.get("META_PUBLISH_TOKEN_YUGYOGI", "")
PAGE = "1500039859851414"
ROOT = pathlib.Path(__file__).resolve().parents[2]
VIDS = {"ours_part6": "1118535457839686", "ours_bhima": "1792552772449506", "ours_part5": "1549358363704903",
        "ours_vivah": "2517633995311710", "ours_part4": "2637536886660414",
        "buffer_11dec": "1184083297391493", "buffer_10dec_pm": "1183130950817807", "buffer_10dec_16k": "1174386721732032"}
VIDEO_FIELDS = ["description", "title", "from", "published", "privacy", "is_crossposting_eligible", "is_episode",
                "embeddable", "content_category", "content_tags", "custom_labels", "backdated_time",
                "universal_video_id", "post_views", "views", "is_reference_only", "secret", "source_type",
                "spherical", "format{width,height,filter}", "thumbnails.limit(1){is_preferred,height,width}",
                "permalink_url", "post_id", "updated_time"]
VIDEO_METRICS = ["fb_reels_total_plays", "fb_reels_replay_count", "blue_reels_play_count", "post_impressions_unique",
                 "total_video_impressions_unique", "total_video_views", "post_video_avg_time_watched",
                 "post_video_view_time", "post_video_reach", "post_video_followers"]
POST_FIELDS = ["is_eligible_for_promotion", "promotable_id", "is_hidden", "is_published", "timeline_visibility",
               "feed_targeting", "targeting", "privacy", "status_type", "application", "message",
               "attachments{media_type,type,target}", "comments.summary(true).limit(3){from,message,created_time}",
               "shares", "is_instagram_eligible", "is_popular", "is_spherical", "properties"]
PAGE_FIELDS = ["name", "is_published", "verification_status", "has_transitioned_to_new_page_experience", "category",
               "category_list", "followers_count", "fan_count", "is_owned", "is_permanently_closed", "is_unclaimed",
               "is_webhooks_subscribed", "link", "was_here_count", "is_eligible_for_branded_content",
               "is_messenger_platform_bot", "has_whatsapp_number", "connected_instagram_account", "created_time" ]
PAGE_METRICS = ["page_impressions_unique", "page_posts_impressions_organic_unique", "page_video_views",
                "page_daily_follows_unique", "page_media_view", "page_total_media_view_unique",
                "page_post_engagements", "page_views_total", "page_video_views_organic"]


def get(path, **p):
    r = requests.get(f"{G}/{path}", params={"access_token": TOK, **p}, timeout=60)
    b = r.json()
    if "error" in b:
        return {"_error": b["error"].get("message", "")[:200]}
    return b


def each(obj, fields):
    out = {}
    for f in fields:
        b = get(obj, fields=f)
        key = f.split("{")[0].split(".")[0]
        out[key] = b.get("_error") and {"_error": b["_error"]} or b.get(key)
    return out


def main():
    res = {"run_utc": dt.datetime.utcnow().isoformat(timespec="minutes"), "page": each(PAGE, PAGE_FIELDS),
           "page_metrics_21d": {}, "videos": {}, "edges": {}}
    since = int((dt.datetime.utcnow() - dt.timedelta(days=21)).timestamp())
    for m in PAGE_METRICS:
        b = get(f"{PAGE}/insights", metric=m, period="day", since=since)
        res["page_metrics_21d"][m] = b.get("_error") or [(v["end_time"][:10], v["value"]) for d in b.get("data", [])
                                                         for v in d.get("values", [])]
    for label, vid in VIDS.items():
        row = each(vid, VIDEO_FIELDS)
        row["insights"] = {}
        for m in VIDEO_METRICS:
            b = get(f"{vid}/video_insights", metric=m)
            row["insights"][m] = b.get("_error") or [v.get("value") for d in b.get("data", []) for v in d.get("values", [])]
        pid = row.get("post_id")
        if isinstance(pid, str):
            row["post"] = each(pid if "_" in pid else f"{PAGE}_{pid}", POST_FIELDS)
        res["videos"][label] = row
    # Which Page edges list which videos, and who posted every recent one
    for edge, f in (("videos", "id,created_time,length,description"), ("video_reels", "id,created_time,description"),
                    ("published_posts", "id,created_time,status_type,application,message"),
                    ("feed", "id,created_time,status_type,application")):
        b = get(f"{PAGE}/{edge}", fields=f, limit=40)
        res["edges"][edge] = b.get("_error") or b.get("data", [])
    allv = res["edges"]["videos"] if isinstance(res["edges"]["videos"], list) else []
    res["all_recent_videos"] = []
    for v in allv:
        b = get(f"{v['id']}/video_insights", metric="fb_reels_total_plays")
        plays = [x.get("value") for d in b.get("data", []) for x in d.get("values", [])] if "_error" not in b else b["_error"]
        res["all_recent_videos"].append({"id": v["id"], "created": v.get("created_time"), "len": v.get("length"),
                                         "plays": plays, "desc": (v.get("description") or "")[:80]})
    p = ROOT / "data" / "scout" / f"fb-diag-{dt.date.today().isoformat()}.json"
    p.write_text(json.dumps(res, ensure_ascii=False, indent=1))
    print("wrote", p)
    return 0


if __name__ == "__main__":
    sys.exit(main())
