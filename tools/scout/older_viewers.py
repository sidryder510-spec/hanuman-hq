"""One-off, read-only study (28 Dec 2026): which Hindi devotional videos get found and watched for the topics older viewers look for,
how long they are and when they were posted. Official YouTube Data API, about 1,600 of the 10,000 free daily units.
Writes data/scout/older-viewers-<date>.json. YouTube shows nobody's viewer ages but our own, so this is demand, not age."""
import datetime as dt, json, os, sys
import requests

API, KEY = "https://www.googleapis.com/youtube/v3", os.environ["YT_API_KEY"]
FEST = ("2025-12-28T00:00:00Z", "2026-02-25T00:00:00Z")  # the same weeks last season
NOW = ("2026-09-29T00:00:00Z", "2026-12-28T00:00:00Z")
Q = [("सकट चौथ व्रत कथा", FEST), ("मौनी अमावस्या", FEST), ("मकर संक्रांति कथा", FEST), ("बसंत पंचमी सरस्वती", FEST), ("षटतिला एकादशी व्रत कथा", FEST),
     ("एकादशी व्रत कथा", NOW), ("हनुमान चालीसा", NOW), ("सुंदरकांड", NOW), ("रामायण कथा", NOW), ("महाभारत कथा", NOW), ("कृष्ण भजन", NOW),
     ("भागवत कथा प्रवचन", NOW), ("शिव पुराण कथा", NOW), ("पौराणिक कथा", NOW), ("hanuman ji ki kahani", NOW)]


def get(path, **p):
    r = requests.get(f"{API}/{path}", params={**p, "key": KEY}, timeout=60)
    r.raise_for_status()
    return r.json()


out, errors = {}, []
for q, (a, b) in Q:
    try:
        ids = [i["id"]["videoId"] for i in get("search", part="id", q=q, type="video", order="viewCount", regionCode="IN", relevanceLanguage="hi",
                                               publishedAfter=a, publishedBefore=b, maxResults=50)["items"]]
        vids = get("videos", part="snippet,contentDetails,statistics", id=",".join(ids))["items"] if ids else []
        out[q] = [{"id": v["id"], "title": v["snippet"]["title"], "channel": v["snippet"]["channelTitle"], "published": v["snippet"]["publishedAt"],
                   "duration": v["contentDetails"].get("duration"), "views": int(v["statistics"].get("viewCount", 0)),
                   "comments": int(v["statistics"].get("commentCount", 0)), "likes": int(v["statistics"].get("likeCount", 0))} for v in vids]
    except Exception as e:
        errors.append(f"{q}: {type(e).__name__} {str(getattr(e, 'response', None) is not None and e.response.text[:150])}")
p = f"data/scout/older-viewers-{dt.date.today()}.json"
json.dump({"windows": {"festival": FEST, "recent": NOW}, "queries": out, "errors": errors}, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(p, {k: len(v) for k, v in out.items()}, errors)
