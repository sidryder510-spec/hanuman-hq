"""Views-gap study (read-only, free official APIs). Added 15 Dec 2026 for the YugYogii views-gap task.

1. How winning Indian-mythology story channels share their videos: YouTube cadence, posting hours (IST),
   lengths, titles, description/hashtag/link patterns, the channel's own comments; Instagram cadence, hours,
   caption length, hashtags and calls to action (business discovery).
2. Why YugYogii's Facebook Reels get 1-2 plays since 12 Dec: compares Reels posted by our own app with the
   ones Buffer posted before, and checks what the public (logged-out) web shows for each.
Writes data/scout/views-gap-<date>.json. Posts nothing, changes nothing.
"""
import collections, datetime as dt, json, os, pathlib, re, statistics, sys
import requests

YTD = "https://www.googleapis.com/youtube/v3"
G = "https://graph.facebook.com/v25.0"
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
ROOT = pathlib.Path(__file__).resolve().parents[2]
YT_KEY = os.environ.get("YT_API_KEY", "")
TOK = os.environ.get("META_PUBLISH_TOKEN_YUGYOGI", "")
OUR_IG = "17841465964250799"
OUR_YT = "UCrCXXY4hrZnEMtEknk4fMYQ"

# One sample video per channel (from the 12-15 Dec scout runs and the link reader); channel ids are resolved from them.
YT_SAMPLES = {
    "Shiv Shakti Official": "nv5EMpOrxnw", "YamlokKing": "FwWSnf-RtxQ", "RAAZVERSE": "-iNtU9AS85w",
    "Anushri": "uwOpsIIw0JA", "STORY 7X": "fBkQCYw0bek", "Anantgathayen": "L2wzr6e-GbI",
    "Untold Katha TV": "xGBxTKnmBGE", "Bhagwat Vandan": "huoUeCZx1sU", "Dharam Vani": "JEtL5MK7OJI",
    "Rahasyaverse": "pYvG7DZXg5E", "Sanatan Spark": "1c1CCsYL4Is", "Vanshakcity": "P37vIpLLX98",
    "Story of the gods": "_h8LjHANzGo", "Katha Sangram": "-howTVDfqaI",
    # added 26 Dec 2026 (research/niche-2026-12-26.md)
    "InstaBhakti TV": "I9e724N-8H0", "Param Rahasya": "kG0aWIPCKCI", "Dharma Kyun?": "1wkEgsTb6OM",
    "Sanatan Rahasya": "4LdMS7anxHc", "Bhakti Sancharan": "0qNhvtACCXc", "Factrox": "rUppD8kqLMM",
    "Blessings555": "n0Vcpz4fJp8", "Only Faith": "ac-QInlqeOM", "KATHAINK": "FDQI2oknXiY",
}
IG_USERS = ["granthvani", "kyugatha", "animo_effect", "thekathakosh", "sootjiboley", "storiesnchants",
            "mahabharatwithdivyansh", "devvani_ai", "ai_rahasya_kahaniyan", "theeternalepics", "yug.yogii"]
# Facebook Reels: ours (own app, from 12 Dec) vs Buffer's (before 12 Dec)
FB_VIDEOS = {"ours_part6_15dec": "1118535457839686", "ours_bhima_14dec": "1792552772449506",
             "ours_part5_14dec": "1549358363704903", "buffer_10dec_16k": "1174386721732032",
             "buffer_11dec": "1184083297391493"}

HASHTAG = re.compile(r"#\w+", re.U)
CTA = re.compile(r"comment|कमेंट|follow|फॉलो|share|शेयर|subscribe|सब्सक्राइब|link in bio|bio|save|सेव|like|लाइक|जय", re.I)
errors = []


def yt(path, **p):
    r = requests.get(f"{YTD}/{path}", params={"key": YT_KEY, **p}, timeout=60)
    r.raise_for_status()
    return r.json()


def secs(d):
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d or "")
    return sum(int(x or 0) * k for x, k in zip(m.groups(), (3600, 60, 1))) if m else 0


def ist(ts):
    return dt.datetime.fromisoformat(ts.replace("Z", "+00:00").replace("+0000", "+00:00")).astimezone(IST)


def med(xs):
    xs = [x for x in xs if x is not None]
    return round(statistics.median(xs), 1) if xs else None


def youtube_channel(name, cid):
    ch = yt("channels", part="snippet,statistics,contentDetails,brandingSettings", id=cid)["items"][0]
    up = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    ids = [i["contentDetails"]["videoId"] for i in
           yt("playlistItems", part="contentDetails", playlistId=up, maxResults=50)["items"]]
    vids = yt("videos", part="snippet,statistics,contentDetails", id=",".join(ids))["items"] if ids else []
    rows = []
    for v in vids:
        s, st = v["snippet"], v["statistics"]
        desc = s.get("description", "")
        t = ist(s["publishedAt"])
        rows.append({"id": v["id"], "title": s["title"], "published_ist": t.isoformat(timespec="minutes"),
                     "hour_ist": t.hour, "seconds": secs(v["contentDetails"]["duration"]),
                     "views": int(st.get("viewCount", 0)), "likes": int(st.get("likeCount", 0)),
                     "comments": int(st.get("commentCount", 0)), "desc_chars": len(desc),
                     "hashtags": len(HASHTAG.findall(s["title"] + " " + desc)), "tags": len(s.get("tags", [])),
                     "links_to_youtube": len(re.findall(r"youtu\.?be", desc)),
                     "has_cta": bool(CTA.search(desc)), "lang": s.get("defaultAudioLanguage"),
                     "desc_head": desc[:160]})
    now = dt.datetime.now(IST)
    last14 = [r for r in rows if (now - dt.datetime.fromisoformat(r["published_ist"])).days < 14]
    shorts = [r for r in rows if r["seconds"] <= 180]
    hours = collections.Counter(r["hour_ist"] for r in rows)
    # The channel's own comments on its 3 most recent uploads (pinned comment is usually the owner's top one)
    owner = []
    for r in rows[:3]:
        try:
            th = yt("commentThreads", part="snippet", videoId=r["id"], order="relevance", maxResults=20)["items"]
            for t in th:
                c = t["snippet"]["topLevelComment"]["snippet"]
                if c.get("authorChannelId", {}).get("value") == cid:
                    owner.append({"video": r["id"], "text": c["textOriginal"][:200]})
                    break
        except Exception as e:  # comments off etc.
            owner.append({"video": r["id"], "error": str(e)[:80]})
    try:
        playlists = yt("playlists", part="snippet", channelId=cid, maxResults=50).get("pageInfo", {}).get("totalResults")
    except Exception:
        playlists = None
    return {"name": name, "channel_id": cid, "title": ch["snippet"]["title"],
            "subs": int(ch["statistics"].get("subscriberCount", 0)), "videos_total": int(ch["statistics"].get("videoCount", 0)),
            "created": ch["snippet"]["publishedAt"][:10], "country": ch["snippet"].get("country"),
            "uploads_last_14d": len(last14), "per_day_last_14d": round(len(last14) / 14, 2),
            "shorts_share_last50": round(len(shorts) / len(rows), 2) if rows else None,
            "median_seconds_shorts": med([r["seconds"] for r in shorts]),
            "median_views_last50": med([r["views"] for r in rows]),
            "median_views_shorts": med([r["views"] for r in shorts]),
            "top_hours_ist": hours.most_common(4), "median_desc_chars": med([r["desc_chars"] for r in rows]),
            "median_hashtags": med([r["hashtags"] for r in rows]), "median_tags": med([r["tags"] for r in rows]),
            "share_desc_links_youtube": round(sum(r["links_to_youtube"] > 0 for r in rows) / len(rows), 2) if rows else None,
            "share_desc_cta": round(sum(r["has_cta"] for r in rows) / len(rows), 2) if rows else None,
            "playlists": playlists, "owner_comments": owner,
            "top5": sorted(rows, key=lambda r: -r["views"])[:5], "latest5": rows[:5]}


def graph(path, **p):
    r = requests.get(f"{G}/{path}", params={"access_token": TOK, **p}, timeout=60)
    b = r.json()
    if "error" in b:
        raise RuntimeError(b["error"].get("message", "error")[:250])
    return b


def ig_user(u):
    d = graph(OUR_IG, fields=f"business_discovery.username({u}){{username,followers_count,media_count,"
                             f"media.limit(30){{caption,like_count,comments_count,media_type,media_product_type,timestamp,permalink}}}}")["business_discovery"]
    media = d.get("media", {}).get("data", [])
    now = dt.datetime.now(IST)
    rows = []
    for m in media:
        cap = m.get("caption") or ""
        t = ist(m["timestamp"])
        rows.append({"when_ist": t.isoformat(timespec="minutes"), "hour_ist": t.hour, "type": m.get("media_product_type"),
                     "media_type": m.get("media_type"), "likes": m.get("like_count"), "comments": m.get("comments_count"),
                     "caption_chars": len(cap), "hashtags": len(HASHTAG.findall(cap)), "cta": bool(CTA.search(cap)),
                     "first_line": cap.split("\n")[0][:140], "permalink": m.get("permalink")})
    last14 = [r for r in rows if (now - dt.datetime.fromisoformat(r["when_ist"])).days < 14]
    eng = [(r["likes"] or 0) + (r["comments"] or 0) for r in rows]
    return {"username": d.get("username"), "followers": d.get("followers_count"), "posts_total": d.get("media_count"),
            "posts_last_14d": len(last14), "per_day_last_14d": round(len(last14) / 14, 2),
            "types": collections.Counter(r["type"] for r in rows).most_common(),
            "top_hours_ist": collections.Counter(r["hour_ist"] for r in rows).most_common(4),
            "median_caption_chars": med([r["caption_chars"] for r in rows]), "median_hashtags": med([r["hashtags"] for r in rows]),
            "share_cta": round(sum(r["cta"] for r in rows) / len(rows), 2) if rows else None,
            "median_engagement": med(eng), "comments_per_100_likes": round(100 * sum(r["comments"] or 0 for r in rows) / max(1, sum(r["likes"] or 0 for r in rows)), 1),
            "top5": sorted(rows, key=lambda r: -((r["likes"] or 0) + (r["comments"] or 0)))[:5], "latest5": rows[:5]}


def fb_check():
    out = {}
    try:
        dbg = requests.get(f"{G}/debug_token", params={"input_token": TOK, "access_token": TOK}, timeout=60).json()
        d = dbg.get("data", {})
        out["token"] = {k: d.get(k) for k in ("app_id", "application", "type", "is_valid", "scopes", "expires_at")} or dbg
        if d.get("app_id"):
            try:
                out["app"] = graph(d["app_id"], fields="name,link,category")
            except Exception as e:
                out["app"] = {"error": str(e)}
    except Exception as e:
        out["token"] = {"error": str(e)}
    out["videos"] = {}
    for label, vid in FB_VIDEOS.items():
        row = {}
        for f in ("published,privacy,status,post_id,permalink_url,is_instagram_eligible,content_category,length",
                  "published,privacy,status,permalink_url"):
            try:
                row = graph(vid, fields=f)
                break
            except Exception as e:
                row = {"error": str(e)}
        pid = row.get("post_id")
        if pid:
            full = pid if "_" in pid else f"1500039859851414_{pid}"
            for f in ("application,privacy,is_published,is_hidden,status_type,created_time,from",
                      "privacy,is_published,is_hidden,status_type,created_time"):
                try:
                    row["post"] = graph(full, fields=f)
                    break
                except Exception as e:
                    row["post"] = {"error": str(e)}
        # What a logged-out visitor gets (no cookies): an unavailable reel shows a "content isn't available" page.
        try:
            r = requests.get(f"https://www.facebook.com/reel/{vid}", timeout=30,
                             headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36",
                                      "Accept-Language": "en-US,en;q=0.9"})
            html = r.text
            og = re.search(r'<meta property="og:title" content="([^"]*)"', html)
            row["public_web"] = {"status": r.status_code, "bytes": len(html), "final_url": r.url[:120],
                                 "og_title": og.group(1)[:120] if og else None,
                                 "unavailable_text": bool(re.search(r"isn.t available|not available|content isn", html)),
                                 "login_wall": "login" in r.url}
        except Exception as e:
            row["public_web"] = {"error": str(e)[:120]}
        out["videos"][label] = row
    return out


def main():
    res = {"date": dt.datetime.now(IST).date().isoformat(), "youtube": {}, "instagram": {}, "facebook_check": {}, "errors": errors}
    try:
        vids = yt("videos", part="snippet", id=",".join(YT_SAMPLES.values()))["items"]
        cids = {v["id"]: v["snippet"]["channelId"] for v in vids}
    except Exception as e:
        errors.append(f"yt samples: {e}")
        cids = {}
    todo = [(n, cids.get(v)) for n, v in YT_SAMPLES.items()] + [("YugYogii (ours)", OUR_YT)]
    for name, cid in todo:
        if not cid:
            errors.append(f"no channel id: {name}")
            continue
        try:
            res["youtube"][name] = youtube_channel(name, cid)
        except Exception as e:
            errors.append(f"yt {name}: {str(e)[:150]}")
    for u in IG_USERS:
        try:
            res["instagram"][u] = ig_user(u)
        except Exception as e:
            errors.append(f"ig {u}: {str(e)[:150]}")
    res["facebook_check"] = fb_check()
    p = ROOT / "data" / "scout" / f"views-gap-{res['date']}.json"
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(res, ensure_ascii=False, indent=1))
    print("wrote", p, "errors:", errors)
    return 0


if __name__ == "__main__":
    sys.exit(main())
