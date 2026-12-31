"""Checks playlists.wanted(): order, the test hold, one playlist per video, Shorts only. No network."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import playlists as P  # noqa: E402

cfg = {"auto_from": "2026-12-27", "hold_until": "2027-01-13", "skip": ["s"], "playlists": [
    {"title": "H", "videos": ["b", "a", "gone", "t1"], "match": ["Hanuman"]},
    {"title": "R", "videos": ["r"], "match": ["Ravana"]}]}
v = lambda i, title, day, sec=60: {"id": i, "title": title, "published": day, "seconds": sec}
vids = [v("a", "x", "2026-12-01"), v("b", "x", "2026-12-02"), v("r", "x", "2026-12-03"), v("music", "Hanuman Chalisa", "2025-01-01", 290),
        v("t1", "x", "2026-12-28"), v("t2", "Ravana and Hanuman", "2026-12-29"), v("s", "Ravana", "2026-12-30"),
        v("long", "Ravana film", "2027-01-20", 330), v("n", "RAVANA new", "2027-01-21")]
assert P.wanted(cfg, vids, "2027-01-12") == {"H": ["b", "a"], "R": ["r"]}
assert P.wanted(cfg, vids, "2027-01-21") == {"H": ["b", "a", "t1", "t2"], "R": ["r", "n"]}
assert (P.seconds("PT2M20S"), P.seconds("PT45S"), P.seconds("PT10M28S"), P.seconds("PT1H"), P.seconds("P0D")) == (140, 45, 628, 3600, 0)
real = json.load(open(P.CFG, encoding="utf-8"))
P.wanted(real, [], "2027-01-21")  # no video listed twice
for p in real["playlists"]:
    assert 0 < len(p["title"]) <= 100 and len(p["description"]) <= 1000 and not set("<>") & set(p["title"] + p["description"]), p["title"]
# add(): a 409 is tried again, unless the video got in after all; any other refusal stops at once
tries, got = [], []
P.time.sleep, P.pages = (lambda s: None), (lambda H, url: got)
def fake(url, *a):
    tries.append(1)
    if len(tries) < 3:
        raise RuntimeError(f"POST {url} -> {code} no")
P.call, code = fake, 409
P.add({}, "p", "v"); assert len(tries) == 3
tries.clear(); got.append({"snippet": {"resourceId": {"videoId": "v"}}})
P.add({}, "p", "v"); assert len(tries) == 1
tries.clear(); code = 403
try:
    P.add({}, "p", "v"); raise SystemExit("403 was tried again")
except RuntimeError:
    assert len(tries) == 1
print("ok")
