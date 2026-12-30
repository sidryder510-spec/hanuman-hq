"""Every number Meta still gives, for every YugYogii post (Sid, 30 Dec 2026: "measure every parameter"). Read-only.

meta_insights.py keeps the short daily numbers; this file asks for the rest, for all posts and not only the newest ten:
Facebook post insights (viewer age and gender, state, country, retention curve, 15 s and 30 s views, sound, clicks), Page totals by day,
Instagram reel and account insights (skip rate in the first 3 seconds, reposts). -> data/analytics/yugyogii-meta-all-posts.json
What each name means and what Meta refuses: teams/yugyogii/reviews/2026-12-30-every-metric.md. Secret: META_PUBLISH_TOKEN_YUGYOGI (Page token)."""
import datetime as dt, json, os, sys, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

PAGE = "1500039859851414"
G = "https://graph.facebook.com/v27.0"
OUT = "data/analytics/yugyogii-meta-all-posts.json"
# Post level: the video-level twins (total_video_*) answer empty for reels, these answer
FB_POST = """post_media_view post_total_media_view_unique post_clicks post_clicks_by_type post_reactions_by_type_total post_activity_by_action_type
post_activity_by_action_type_unique post_video_views post_video_views_autoplayed post_video_views_clicked_to_play post_video_views_sound_on post_video_views_15s
post_video_views_60s_excludes_shorter post_video_complete_views_30s_organic post_video_complete_views_30s_unique post_video_complete_views_30s_autoplayed
post_video_complete_views_30s_clicked_to_play post_video_complete_views_organic post_video_complete_views_organic_unique post_video_avg_time_watched
post_video_view_time post_video_view_time_organic post_video_length post_video_retention_graph post_video_retention_graph_autoplayed
post_video_retention_graph_clicked_to_play post_video_view_time_by_age_bucket_and_gender post_video_view_time_by_region_id post_video_view_time_by_country_id
post_video_views_by_distribution_type post_video_view_time_by_distribution_type post_video_social_actions_count_unique content_monetization_earnings
monetization_approximate_earnings post_reactions_like_total post_reactions_love_total post_reactions_wow_total post_reactions_haha_total
post_reactions_sorry_total post_reactions_anger_total post_video_complete_views_30s_paid post_video_complete_views_paid post_video_complete_views_paid_unique
post_video_views_live post_video_views_organic post_video_views_paid""".split()
FB_REEL = """blue_reels_play_count fb_reels_replay_count fb_reels_total_plays post_video_avg_time_watched post_video_followers
post_video_likes_by_reaction_type post_video_social_actions post_video_view_time post_video_retention_graph""".split()
FB_PAGE = """page_total_actions page_post_engagements page_fan_adds_by_paid_non_paid_unique page_lifetime_engaged_followers_unique page_daily_follows
page_daily_follows_unique page_daily_unfollows_unique page_follows page_media_view page_total_media_view_unique page_actions_post_reactions_total page_video_views
page_video_views_by_uploaded_hosted page_video_views_autoplayed page_video_views_click_to_play page_video_repeat_views page_video_complete_views_30s
page_video_complete_views_30s_autoplayed page_video_complete_views_30s_click_to_play page_video_complete_views_30s_unique
page_video_complete_views_30s_repeat_views page_video_view_time page_views_total content_monetization_earnings monetization_approximate_earnings page_actions_post_reactions_like_total page_actions_post_reactions_love_total
page_actions_post_reactions_wow_total page_actions_post_reactions_haha_total page_actions_post_reactions_sorry_total page_actions_post_reactions_anger_total
page_video_complete_views_30s_organic page_video_complete_views_30s_paid page_video_views_by_paid_non_paid page_video_views_organic page_video_views_paid""".split()
IG_REEL = """views reach reels_skip_rate ig_reels_avg_watch_time ig_reels_video_view_total_time likes comments saved shares reposts total_interactions total_views
total_likes total_comments""".split()
IG_FEED = "views reach likes comments saved shares reposts total_interactions total_views total_likes total_comments follows profile_visits profile_activity".split()
IG_ACCOUNT = {"accounts_engaged": [], "comments": ["media_product_type"], "likes": ["media_product_type"], "profile_links_taps": ["contact_button_type"],
              "reach": ["media_product_type", "follow_type"], "replies": [], "reposts": [], "saves": ["media_product_type"], "shares": ["media_product_type"],
              "total_interactions": ["media_product_type"], "views": ["media_product_type", "follow_type"], "profile_views": [], "website_clicks": [],
              "follows_and_unfollows": ["follow_type"]}


def get(path, **p):
    """The answer, or {"error": Meta's words}. Never raises: one bad metric must not lose the rest."""
    p["access_token"] = os.environ["META_PUBLISH_TOKEN_YUGYOGI"]
    try:
        return json.load(urllib.request.urlopen(f"{G}/{path}?{urllib.parse.urlencode(p)}", timeout=60))
    except urllib.error.HTTPError as e:
        try:
            return {"error": json.loads(e.read())["error"]["message"][:200]}
        except Exception:
            return {"error": f"HTTP {e.code}"}
    except Exception as e:
        return {"error": type(e).__name__}


def simple(row):
    """One metric's answer as plain data: a number, a {bucket: number}, or [[day, value], ...] for daily series."""
    if "total_value" in row:
        t = row["total_value"]
        cuts = {"/".join(r["dimension_values"]): r["value"] for b in t.get("breakdowns", []) for r in b.get("results", [])}
        return cuts or t.get("value")
    vals = row.get("values") or []
    return [[v["end_time"][:10], v.get("value")] for v in vals] if any("end_time" in v for v in vals) else (vals[0].get("value") if vals else None)


def ask(obj, names, edge="insights", ask_one=get, **p):
    """All names in one call; if Meta refuses the batch, one by one, so a retired name costs only itself."""
    r = ask_one(f"{obj}/{edge}", metric=",".join(names), **p)
    if "error" not in r:
        return {d["name"]: simple(d) for d in r.get("data", [])}, {}
    if len(names) == 1:
        return {}, {names[0]: r["error"]}
    got, refused = {}, {}
    for n in names:
        a, b = ask(obj, [n], edge, ask_one, **p)
        got.update(a), refused.update(b)
    return got, refused


def pages(path, stop=20, **p):
    out = []
    for _ in range(stop):
        r = get(path, **p)
        out += r.get("data", [])
        after = r.get("paging", {}).get("cursors", {}).get("after") if r.get("paging", {}).get("next") else None
        if not after:
            return out
        p["after"] = after
    return out


def age_shares(cells):
    """{"45-54": 19.1, ...} % of watch time per age, from Meta's {"F.45-54": ms}."""
    total, out = sum(cells.values()), {}
    for k, ms in cells.items():
        age = k.split(".")[-1]
        out[age] = out.get(age, 0) + ms
    return {k: round(100 * v / total, 1) for k, v in sorted(out.items())} if total else {}


def main():
    if not os.environ.get("META_PUBLISH_TOKEN_YUGYOGI"):
        return print("META_PUBLISH_TOKEN_YUGYOGI not set")
    today, refused = dt.date.today(), {}
    week = {"since": (today - dt.timedelta(days=7)).isoformat(), "until": today.isoformat()}

    def note(where, bad):
        for n, why in bad.items():
            refused.setdefault(f"{where} {n}", why)

    def fb_video(v):
        post = v["post_id"] if "_" in v["post_id"] else f"{PAGE}_{v['post_id']}"
        a, bad = ask(post, FB_POST, period="lifetime")  # without it Meta also sends the last two days under the same names
        note("fb post", bad if a else {f"{post} ({v['created_time'][:10]})": next(iter(bad.values()), "empty")})
        b, bad = ask(v["id"], FB_REEL, "video_insights")
        note("fb reel", bad)
        return {**{k: v.get(k) for k in ("id", "created_time", "length", "views")}, "title": (v.get("title") or v.get("description") or "")[:80], **b, **a}

    def ig_media(m):
        a, bad = ask(m["id"], IG_REEL if m["media_product_type"] == "REELS" else IG_FEED)
        if not a:
            note("ig media", {f"{m['id']} ({m['timestamp'][:10]})": next(iter(bad.values()), "empty")})
        else:
            note("ig media", bad)
        return {**{k: m.get(k) for k in ("id", "timestamp", "media_product_type", "permalink")}, "caption": (m.get("caption") or "")[:80], **a}

    videos = [v for v in pages(f"{PAGE}/videos", fields="id,created_time,length,views,post_id,title,description", limit=50) if v.get("post_id")]
    ig = get(PAGE, fields="instagram_business_account")["instagram_business_account"]["id"]
    media = pages(f"{ig}/media", fields="id,timestamp,media_product_type,permalink,caption", limit=50)
    with ThreadPoolExecutor(6) as ex:
        fb, igm = list(ex.map(fb_video, videos)), list(ex.map(ig_media, media))
    page, bad = ask(PAGE, FB_PAGE, period="day", **week)
    note("fb page", bad)
    account = {}
    for name, cuts in IG_ACCOUNT.items():
        for cut in [None, *cuts]:
            a, bad = ask(ig, [name], period="day", metric_type="total_value", **week, **({"breakdown": cut} if cut else {}))
            note("ig account", bad)
            account[f"{name}/{cut}" if cut else name] = a.get(name)
    ages = {}
    for v in fb:
        for k, ms in (v.get("post_video_view_time_by_age_bucket_and_gender") or {}).items():
            ages[k] = ages.get(k, 0) + ms
    out = {"date": str(today), "week": week, "facebook": {"page_by_day": page, "page_now": get(PAGE, fields="followers_count,fan_count,talking_about_count"),
                                                          "ages_all_reels_pct_of_watch_time": age_shares(ages), "videos": fb},
           "instagram": {"account_7d": account, "media": igm}, "refused": refused}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=0)
    print(f"{len(fb)} Facebook videos ({sum(bool(v.get('post_video_view_time_by_age_bucket_and_gender')) for v in fb)} with ages, "
          f"{sum(bool(v.get('post_video_retention_graph')) for v in fb)} with a curve), {len(igm)} Instagram posts, {len(refused)} refused")


if __name__ == "__main__":
    sys.exit(main())
