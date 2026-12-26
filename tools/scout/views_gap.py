"""Niche study, 26 Dec 2026 (read-only, free official APIs), branch-only version of the views-gap study.

What it collects, for AMM (US money and tax) and YugYogii (Hindi Sanatan stories):
1. Popular Shorts of the last 6 months (YouTube search by view count), with channel size, age and usual views.
2. A sample of recent Shorts by upload date, winners or not, so we know how often a small channel gets views at all.
3. All recent uploads of the small channels that broke out: their winners next to their own flops.
4. Instagram accounts in both niches: recent reels with views (where the API gives them), likes, comments, captions.
Writes data/scout/niche-study-<date>.json. Posts nothing, changes nothing.
"""
import datetime as dt, json, os, pathlib, re, statistics, sys
import requests

YTD = "https://www.googleapis.com/youtube/v3"
G = "https://graph.facebook.com/v25.0"
KEY = os.environ.get("YT_API_KEY", "")
TOK = os.environ.get("META_PUBLISH_TOKEN_YUGYOGI", "")
OUR_IG = "17841465964250799"
ROOT = pathlib.Path(__file__).resolve().parents[2]
NOW = dt.datetime.now(dt.timezone.utc)
errors = []
units = 0

NICHES = {
    "amm": {
        "region": "US", "lang": "en",
        "top": ["gift tax", "IRS tax mistake", "tax refund", "capital gains tax", "Venmo IRS 1099-K", "Roth IRA explained",
                "401k mistake", "credit card interest explained", "72 month car loan", "car dealer financing", "high yield savings account",
                "emergency fund", "Social Security 2027", "inheritance tax", "money mistakes to avoid", "how banks make money"],
        "recent": ["personal finance tips shorts", "IRS tax tips shorts", "credit card tips shorts", "retirement savings shorts",
                   "car loan shorts", "budgeting shorts"],
        "ig": ["dukelovestaxes", "karltonndennis", "humphreytalks", "yourrichbff", "herfirst100k", "nickinvests", "calltoleap",
               "thebudgetmom", "pricelesstay", "mrs.dowjones", "moneywithkatie", "nerdwallet", "investopedia", "thetaxdiva",
               "erikakullberg", "tori.dunlap", "bethefoolish", "breakyourbudget"],
    },
    "yugyogii": {
        "region": "IN", "lang": "hi",
        "top": ["हनुमान जी की कथा", "महाभारत की अनसुनी कथा", "रामायण की अनसुनी कहानी", "महादेव की कथा", "श्री कृष्ण की कहानी",
                "शनि देव की कथा", "काल भैरव की कथा", "जगन्नाथ मंदिर रहस्य", "रावण की कहानी", "पौराणिक कथा", "गरुड़ पुराण",
                "क्यों चढ़ाते हैं पूजा रहस्य", "लक्ष्मी जी की कथा", "विष्णु पुराण कथा", "कर्ण की कहानी", "भगवद गीता ज्ञान"],
        "recent": ["सनातन धर्म shorts", "पौराणिक कथा shorts", "हनुमान जी shorts", "महाभारत shorts", "रामायण shorts", "महादेव कथा shorts"],
        "ig": ["granthvani", "kyugatha", "animo_effect", "devvani_ai", "ai_rahasya_kahaniyan", "thekathakosh", "pauraanikgyan",
               "yug.yogii"],
    },
}


def yt(path, cost=1, **p):
    global units
    units += cost
    r = requests.get(f"{YTD}/{path}", params={"key": KEY, **p}, timeout=60)
    if r.status_code != 200:
        raise RuntimeError(f"{path} {r.status_code}: {r.text[:200].replace(KEY, '***')}")
    return r.json()


def secs(d):
    m = re.match(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$", d or "")
    return sum(int(x or 0) * k for x, k in zip(m.groups(), (86400, 3600, 60, 1))) if m else 0


def chunks(xs, n=50):
    xs = list(xs)
    return (xs[i:i + n] for i in range(0, len(xs), n))


def details(ids):
    out = {}
    for c in chunks(ids):
        try:
            data = yt("videos", part="snippet,statistics,contentDetails,player", id=",".join(c), maxHeight=720)
        except Exception as e:
            errors.append(str(e)); continue
        for v in data.get("items", []):
            s, st, pl = v["snippet"], v["statistics"], v.get("player", {})
            w, h = int(pl.get("embedWidth", 0) or 0), int(pl.get("embedHeight", 0) or 0)
            out[v["id"]] = {
                "id": v["id"], "title": s["title"], "channel": s["channelTitle"], "cid": s["channelId"],
                "published": s["publishedAt"], "age_days": round((NOW - dt.datetime.fromisoformat(s["publishedAt"].replace("Z", "+00:00"))).total_seconds() / 86400, 1),
                "seconds": secs(v["contentDetails"].get("duration")), "vertical": (h > w) if w and h else None,
                "views": int(st.get("viewCount", 0)), "likes": int(st["likeCount"]) if "likeCount" in st else None,
                "comments": int(st["commentCount"]) if "commentCount" in st else None,
                "lang": s.get("defaultAudioLanguage") or s.get("defaultLanguage"), "tags": len(s.get("tags", [])),
                "caption_track": v["contentDetails"].get("caption"),
                "desc": s.get("description", "")[:700], "desc_chars": len(s.get("description", ""))}
    return out


def channels(cids):
    out = {}
    for c in chunks(cids):
        try:
            data = yt("channels", part="snippet,statistics,contentDetails", id=",".join(c))
        except Exception as e:
            errors.append(str(e)); continue
        for ch in data.get("items", []):
            st = ch["statistics"]
            out[ch["id"]] = {"title": ch["snippet"]["title"], "subs": int(st.get("subscriberCount", 0)), "videos": int(st.get("videoCount", 0)),
                             "total_views": int(st.get("viewCount", 0)), "created": ch["snippet"]["publishedAt"][:10],
                             "country": ch["snippet"].get("country"), "uploads": ch["contentDetails"]["relatedPlaylists"]["uploads"]}
    return out


def uploads(pl, n=50):
    try:
        return [i["contentDetails"]["videoId"] for i in yt("playlistItems", part="contentDetails", playlistId=pl, maxResults=n)["items"]]
    except Exception as e:
        errors.append(str(e)[:160]); return []


def search(q, cfg, **p):
    try:
        d = yt("search", cost=100, part="id", type="video", q=q, maxResults=50, regionCode=cfg["region"], relevanceLanguage=cfg["lang"], **p)
        return [i["id"]["videoId"] for i in d.get("items", []) if i["id"].get("videoId")]
    except Exception as e:
        errors.append(f"search {q}: {e}"); return []


def ts(days):
    return (NOW - dt.timedelta(days=days)).strftime("%Y-%m-%dT%H:%M:%SZ")


def niche(name, cfg):
    top, recent = {}, {}
    for q in cfg["top"]:
        for v in search(q, cfg, order="viewCount", videoDuration="short", publishedAfter=ts(183)):
            top.setdefault(v, q)
    for q in cfg["recent"]:  # uploaded 14 to 45 days ago: old enough to have had their run
        for a, b in ((45, 30), (30, 14)):
            for v in search(q, cfg, order="date", videoDuration="short", publishedAfter=ts(a), publishedBefore=ts(b)):
                recent.setdefault(v, q)
    d = details(set(top) | set(recent))
    ch = channels({v["cid"] for v in d.values()})
    for v in d.values():
        v["query"] = top.get(v["id"]) or recent.get(v["id"])
        v["set"] = "top" if v["id"] in top else "recent"
    # small channels (under 50k subs) with a Short of 10k+ views: read their last 50 uploads
    hits = {}
    for v in d.values():
        c = ch.get(v["cid"])
        if c and v["seconds"] <= 183 and v["views"] >= 10000 and c["subs"] < 50000:
            hits[v["cid"]] = max(hits.get(v["cid"], 0), v["views"])
    deep = {}
    for cid in sorted(hits, key=lambda c: -hits[c])[:70]:
        rows = list(details(uploads(ch[cid]["uploads"])).values())
        sh = [r["views"] for r in rows if r["seconds"] <= 183]
        deep[cid] = {**ch[cid], "median_short_views": statistics.median(sh) if sh else None, "shorts": len(sh),
                     "uploads_last50": [{k: r[k] for k in ("id", "title", "published", "age_days", "seconds", "views", "likes", "comments", "vertical", "lang", "desc_chars")} for r in rows]}
    return {"videos": list(d.values()), "channels": ch, "deep": deep}


def ig(u):
    base = "caption,like_count,comments_count,media_type,media_product_type,timestamp,permalink"
    for extra in (",view_count", ""):
        r = requests.get(f"{G}/{OUR_IG}", timeout=60, params={"access_token": TOK, "fields":
                         f"business_discovery.username({u}){{username,followers_count,media_count,media.limit(50){{{base}{extra}}}}}"}).json()
        if "error" not in r:
            d = r["business_discovery"]
            return {"username": d.get("username"), "followers": d.get("followers_count"), "posts": d.get("media_count"),
                    "media": [{**m, "caption": (m.get("caption") or "")[:1500]} for m in d.get("media", {}).get("data", [])]}
    raise RuntimeError(r["error"].get("message", "error")[:200])


def main():
    res = {"fetched_utc": NOW.isoformat(timespec="minutes"), "niches": {}, "instagram": {}, "errors": errors}
    for n, cfg in NICHES.items():
        res["niches"][n] = niche(n, cfg)
        res["instagram"][n] = {}
        for u in cfg["ig"]:
            try:
                res["instagram"][n][u] = ig(u)
            except Exception as e:
                errors.append(f"ig {u}: {str(e)[:150]}")
    res["units"] = units
    p = ROOT / "data" / "scout" / f"niche-study-{NOW.date().isoformat()}.json"
    p.write_text(json.dumps(res, ensure_ascii=False))
    print("wrote", p, "units", units, "errors", len(errors), errors[:12])
    return 0


if __name__ == "__main__":
    sys.exit(main())
