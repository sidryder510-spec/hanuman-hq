"""YugYogii profile pull (read-only, free official APIs). Added 21 Dec 2026, audit fix 8 (Sid: "Start fixes 5 to 10").

Reads the profile fields the Independent Reviewer audits, so nobody has to send screenshots:
- ours: YouTube channel title (exact, trailing spaces shown), handle, description, keywords; Facebook Page name, username,
  about, description, category, website; Instagram username, name field, bio, website.
- the niche accounts in data/scout/views-gap-*.json (latest): the same public fields (YouTube channels by id, Instagram
  via business discovery).
Not available from any official API, so recorded as such: Instagram highlights and pinned posts, Facebook pinned post,
YouTube channel links and banner. Writes data/analytics/yugyogii-profiles-latest.json and -<date>.json. Posts nothing.
Env: META_PUBLISH_TOKEN_YUGYOGI; GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, YT_REFRESH_TOKEN_YUGYOGII (any missing = that part skipped).
"""
import datetime as dt, glob, json, os, sys

BRAND = "YugYogii"
PAGE = "1500039859851414"
G = "https://graph.facebook.com/v27.0"
YT = "https://www.googleapis.com/youtube/v3"
NOT_IN_API = ["instagram highlights", "instagram pinned posts", "facebook pinned post", "youtube channel links", "youtube banner"]
errors = []


def name_report(names):
    """names: {platform: exact display name or None}. Flags anything that isn't exactly BRAND."""
    out = {}
    for k, v in names.items():
        if v is None:
            out[k] = "not read"
        elif v == BRAND:
            out[k] = "ok"
        elif v.strip() != v:
            out[k] = f"has leading/trailing space: {v!r}"
        else:
            out[k] = f"differs: {v!r} (want {BRAND!r})"
    return out


def main():
    import requests
    meta = os.environ.get("META_PUBLISH_TOKEN_YUGYOGI", "")

    def graph(path, **p):
        if not meta:
            return None
        r = requests.get(f"{G}/{path}", params={**p, "access_token": meta}, timeout=60)
        b = r.json()
        if "error" in b:
            errors.append(f"{path} {p.get('fields', '')[:60]}: {b['error'].get('message', '')[:160]}")
            return None
        return b

    def page_fields():  # one field per call: a field this Page type doesn't have only leaves a gap
        row = {}
        for f in ["name", "username", "about", "description", "category", "website", "link", "followers_count"]:
            r = graph(PAGE, fields=f)
            row[f] = (r or {}).get(f)
        return row

    out = {"date": str(dt.date.today()), "not_available_from_api": NOT_IN_API, "ours": {}, "niche": {"youtube": {}, "instagram": {}}}
    ig_id = None
    if meta:
        out["ours"]["facebook"] = page_fields()
        ig_id = ((graph(PAGE, fields="instagram_business_account") or {}).get("instagram_business_account") or {}).get("id")
        if ig_id:
            out["ours"]["instagram"] = graph(ig_id, fields="username,name,biography,website,followers_count,follows_count,media_count")

    tok = None
    if all(os.environ.get(k) for k in ("GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "YT_REFRESH_TOKEN_YUGYOGII")):
        sys.path.insert(0, "tools/analytics")
        from pull import google_access_token
        tok = google_access_token(os.environ["YT_REFRESH_TOKEN_YUGYOGII"])

    def yget(**p):
        r = requests.get(f"{YT}/channels", params={"part": "snippet,brandingSettings,statistics", **p},
                         headers={"Authorization": f"Bearer {tok}"}, timeout=60)
        if not r.ok:
            errors.append(f"youtube channels {p}: {r.text[:160]}")
            return []
        return r.json().get("items", [])

    def yrow(c):
        s, b = c.get("snippet", {}), c.get("brandingSettings", {}).get("channel", {})
        return {"title": s.get("title"), "handle": s.get("customUrl"), "created": (s.get("publishedAt") or "")[:10],
                "description": s.get("description"), "description_chars": len(s.get("description") or ""),
                "keywords": b.get("keywords"), "country": s.get("country") or b.get("country"),
                "subscribers": c.get("statistics", {}).get("subscriberCount"), "videos": c.get("statistics", {}).get("videoCount")}

    if tok:
        mine = yget(mine="true")
        if mine:
            out["ours"]["youtube"] = yrow(mine[0])

    gap = sorted(glob.glob("data/scout/views-gap-*.json"))
    if gap:
        g = json.load(open(gap[-1], encoding="utf-8"))
        out["niche"]["source"] = gap[-1]
        ids = [v.get("channel_id") for v in g.get("youtube", {}).values() if isinstance(v, dict) and v.get("channel_id")]
        if tok:
            for i in range(0, len(ids), 50):
                for c in yget(id=",".join(ids[i:i + 50])):
                    out["niche"]["youtube"][c["snippet"]["title"]] = yrow(c)
        if ig_id:
            for u in g.get("instagram", {}):
                if u == "yug.yogii":
                    continue
                d = graph(ig_id, fields=f"business_discovery.username({u}){{username,name,biography,website,followers_count,media_count}}")
                if d:
                    out["niche"]["instagram"][u] = d.get("business_discovery")

    o = out["ours"]
    out["name_check"] = name_report({"youtube_title": (o.get("youtube") or {}).get("title"),
                                     "facebook_page_name": (o.get("facebook") or {}).get("name"),
                                     "instagram_name_field": (o.get("instagram") or {}).get("name")})
    out["errors"] = errors
    os.makedirs("data/analytics", exist_ok=True)
    for p in (f"data/analytics/yugyogii-profiles-{dt.date.today()}.json", "data/analytics/yugyogii-profiles-latest.json"):
        json.dump(out, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("name check:", out["name_check"])
    print(f"niche: {len(out['niche']['youtube'])} YouTube, {len(out['niche']['instagram'])} Instagram; {len(errors)} gaps")
    for e in errors:
        print("gap:", e)


if __name__ == "__main__":
    main()
