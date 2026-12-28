"""Branch-only, read-only: AMM's public YouTube comments (API key) and its Instagram comment counts (business discovery). No names."""
import os, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import comment_desk as c
AMM, IG = "UC_ILuW6FQjMfUMZhH2H3HDw", "17841465964250799"
k = os.environ["YT_API_KEY"]
try:
    d = c.call("GET", f"{c.YT}/commentThreads", part="snippet,replies", allThreadsRelatedToChannelId=AMM, maxResults=100, order="time", textFormat="plainText", key=k)
    for i in d["items"]:
        for x in [i["snippet"]["topLevelComment"], *i.get("replies", {}).get("comments", [])]:
            s = x["snippet"]
            if (s.get("authorChannelId") or {}).get("value") != AMM:
                print("AMMYT", s["publishedAt"], "|", c.redact(s.get("textDisplay")), "| replies", i["snippet"]["totalReplyCount"])
    print("AMMYT threads", len(d["items"]))
except Exception as e:
    print("AMMYT", e)
try:
    d = c.call("GET", f"{c.G}/{IG}", fields="business_discovery.username(americanmoneymechanics){media.limit(50){comments_count,timestamp}}", access_token=os.environ["META_TOKEN"])
    for m in d["business_discovery"]["media"]["data"]:
        print("AMMIG", m["timestamp"], m.get("comments_count"))
except Exception as e:
    print("AMMIG", e)
