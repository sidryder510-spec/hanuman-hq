"""One-off (28 Dec 2026, branch only): viewer ages by period and by kind of video. Read-only."""
import datetime as dt, json, os, re, statistics, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pull
tok = pull.google_access_token(os.environ["YT_REFRESH_TOKEN_YUGYOGII"])
V = pull.pull_settings(tok)["videos"]
end = str(dt.date.today() - dt.timedelta(days=1))


def secs(d):
    h, m, s = (int(x or 0) for x in re.fullmatch(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d).groups())
    return h * 3600 + m * 60 + s


out = {"periods": {}, "groups": {}, "videos": {}, "errors": []}


def ages(start, stop, **extra):
    try:
        r = pull.yt_report(tok, start, stop, ["viewerPercentage"], dimensions="ageGroup", **extra)
        v = pull.yt_report(tok, start, stop, ["views", "engagedViews", "averageViewPercentage", "shares", "subscribersGained"], **extra)
        return {"ages": {a: p for a, p in r["rows"]}, "totals": dict(zip(v["columns"], (v["rows"] or [[]])[0]))}
    except Exception as e:
        out["errors"].append(f"{start} {extra}: {getattr(getattr(e, 'response', None), 'text', str(e))[:200]}")


for name, a, b in (("2023-24 uploads era", "2020-01-01", "2026-11-21"), ("since 22 Nov", "2026-11-22", end), ("22 Nov-10 Dec", "2026-11-22", "2026-12-10"),
                   ("11-27 Dec", "2026-12-11", end), ("last 90 d", str(dt.date.today() - dt.timedelta(days=90)), end)):
    out["periods"][name] = ages(a, b)
new = {k: v for k, v in V.items() if v["publishedAt"] >= "2026-11-22"}
has = lambda *w: [k for k, v in new.items() if any(x in v["title"] for x in w)]
hour = lambda v: (int(v["publishedAt"][11:13]) * 60 + int(v["publishedAt"][14:16]) + 330) // 60 % 24
G = {"2 min and longer, vertical": [k for k, v in new.items() if secs(v["duration"]) >= 110],
     "under 100 s": [k for k, v in new.items() if secs(v["duration"]) < 100],
     "horizontal, 5-10 min (2024)": [k for k, v in V.items() if v["publishedAt"] < "2026" and secs(v["duration"]) > 200],
     "2023 English titles": [k for k, v in V.items() if v["publishedAt"] < "2026" and secs(v["duration"]) < 200],
     "Hanuman": has("हनुमान", "Hanuman"), "Ravana": has("रावण", "Ravana"), "Mahabharata and Gita": has("युधिष्ठिर", "अर्जुन", "गीता", "भीम", "महाभारत"),
     "Shiva": has("शिव", "महादेव", "भैरव"), "dated days and practice": has("शनि", "दीवाली", "विवाह पंचमी", "Sankashti", "सिंदूर", "गोत्र", "एकादशी"),
     "morning": [k for k, v in new.items() if hour(v) < 12], "evening": [k for k, v in new.items() if hour(v) >= 12]}
for g, ids in G.items():
    out["groups"][g] = {"n": len(ids), "ids": ids, "median_views": statistics.median([int(V[i]["stats"]["viewCount"]) for i in ids]) if ids else None,
                        **((ages("2020-01-01", end, filters="video==" + ",".join(ids)) if ids else None) or {})}
for k in V:
    out["videos"][k] = {"title": V[k]["title"], "duration": V[k]["duration"], **(ages("2020-01-01", end, filters=f"video=={k}") or {})}
json.dump(out, open("data/analytics/yugyogii-ages-oneoff-2026-12-28.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(V), out["errors"][:5])
