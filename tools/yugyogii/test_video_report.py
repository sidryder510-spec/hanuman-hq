"""Offline test for video_report.match / is_own on the real queue and Meta files (no network).
Run from the repo root: python tools/yugyogii/test_video_report.py"""
import datetime as dt, importlib.util, os
spec = importlib.util.spec_from_file_location("vr", os.path.join(os.path.dirname(os.path.abspath(__file__)), "video_report.py"))
vr = importlib.util.module_from_spec(spec); spec.loader.exec_module(vr)

queue, yt_done, yt_queue = vr.load(vr.QUEUE, []), vr.load(vr.YT_DONE, {}), vr.load(vr.YT_QUEUE, [])
meta = vr.load("data/analytics/yugyogii-meta-2026-12-23.json", {})
igm, fbv = meta["instagram"]["recent_media"], meta["facebook"]["recent_videos"]
T = lambda s: dt.datetime.fromisoformat(s).replace(tzinfo=dt.timezone.utc)
# A Buffer-era IG post (no queue entry) beside a YouTube upload with no yt_done id.
igm = igm + [{"id": "buffer-ig", "timestamp": "2026-12-16T02:05:00+0000", "caption": "हनुमान जी पर सिंदूर का रहस्य, सीता जी का जवाब", "insights": {}}]
ups = [  # times as the 23 Dec report showed them, newest first
    {"vid": "g_kOUdgxi70", "title": "शिव जी पर केतकी का फूल क्यों नहीं चढ़ता?", "pub": T("2026-12-22T14:00:00")},  # YouTube-only long cut
    {"vid": "qy4kvt8Un38", "title": "गीता के 3 दरवाज़े, जो हमारे घर में ही हैं", "pub": T("2026-12-22T14:00:00")},  # narak re-cut
    {"vid": "yKbHis2HaN8", "title": "आपका गोत्र किस ऋषि का नाम है?", "pub": T("2026-12-22T02:00:00")},  # gotra re-cut, 12 h after IG
    {"vid": "cnp6D4tPgSI", "title": "महादेव का पहला नाम 'रुद्र' क्यों पड़ा?", "pub": T("2026-12-21T14:01:00")},  # long cut beside gotra IG
    {"vid": "UgcrGmPDTUY", "title": "अर्जुन ने गांडीव क्यों रख दिया?", "pub": T("2026-12-20T14:00:00")},  # long cut, own queue id
    {"vid": "NOQUEUE0001", "title": "हनुमान जी पर सिंदूर क्यों चढ़ता है? सीता जी का एक जवाब", "pub": T("2026-12-16T02:00:00")},
    {"vid": "NOQUEUE0002", "title": "मकरध्वज की कथा", "pub": T("2026-12-16T02:01:00")},  # same time, nothing in common
]
rows, extra = vr.match(ups, queue, yt_done, igm, fbv)
got = {r["vid"]: ((r["ig"] or {}).get("id"), (r["fb"] or {}).get("id")) for r in rows}

assert [r["vid"] for r in rows] == [u["vid"] for u in ups], "rows keep the upload order"
assert got["g_kOUdgxi70"] == (None, None), got  # was given the narak reel's IG/FB
assert got["qy4kvt8Un38"] == ("17922722865518101", "1771240774615071"), got
assert got["yKbHis2HaN8"] == ("18137962213689816", "2616885182109147"), got  # "-v2" re-cut joins its original id
assert got["cnp6D4tPgSI"] == (None, None), got  # was given the gotra reel's 479 IG views
assert got["UgcrGmPDTUY"] == (None, None), got  # long cut, not the 1-min remake on IG
assert got["NOQUEUE0001"] == ("buffer-ig", None), got  # time + 2 shared words
assert got["NOQUEUE0002"] == (None, None), got  # time alone is not enough
ex = {(x["ig"] or {}).get("id"): (x["fb"] or {}).get("id") for x in extra}
assert ex.get("18088951511345012") == "1484168460494369", ex  # remake-gita-akela gets its own row, IG and FB together
assert all(x["vid"] is None for x in extra)
claimed = [x[k]["id"] for x in rows + extra for k in ("ig", "fb") if x[k]]
assert len(claimed) == len(set(claimed)), "an IG/FB post was used twice"
assert set(claimed) >= {x["id"] for x in igm if vr.ts(x["timestamp"]) >= T("2026-12-16T01:00:00")}, "every recent IG post shows up"

own = vr.own_texts(queue, yt_queue)
narak = next(e["first_comment"] for e in queue if e["id"] == "remake-narak-dwar")
assert vr.is_own(narak, None, set(), own)
assert vr.is_own(narak + "\nरोज़ सुबह और शाम एक नई कथा। चैनल सब्सक्राइब कीजिए 🔔", None, set(), own)  # YouTube's version
assert vr.is_own("any text", "UC_own", {"UC_own"}, own)
assert not vr.is_own("2", None, set(), own) and not vr.is_own("जय श्री राम 🙏", "UC_viewer", {"UC_own"}, own)
print("ALL video_report tests passed")
