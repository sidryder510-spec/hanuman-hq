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


def niche(name, cfg):
    """No search calls (100 units each, and the uploader shares this quota): start from seed videos and channels."""
    seeds = json.loads((ROOT / "tools/scout/niche_seeds.json").read_text())[name]
    d = details(seeds["ids"])
    order = list(dict.fromkeys(seeds["cids"] + [d[i]["cid"] for i in seeds["ids"] if i in d]))
    ch = {}
    for h in seeds["handles"]:
        try:
            for c in yt("channels", part="id", forHandle="@" + h).get("items", []):
                order.insert(0, c["id"])
        except Exception as e:
            errors.append(f"handle {h}: {str(e)[:80]}")
    order = list(dict.fromkeys(order))[:95]
    ch = channels(order)
    deep = {}
    for cid in order:
        if cid not in ch or units > 420:
            continue
        rows = list(details(uploads(ch[cid]["uploads"])).values())
        sh = [r["views"] for r in rows if r["seconds"] <= 183]
        deep[cid] = {**ch[cid], "median_short_views": statistics.median(sh) if sh else None, "shorts": len(sh), "uploads_last50": rows}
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
