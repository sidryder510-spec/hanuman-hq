"""Offline check of retention.py: python3 -B tools/analytics/test_retention.py"""
import retention as r

assert r.seconds("PT2M9S") == 129 and r.seconds("PT45S") == 45 and r.seconds("PT1H2M") == 3720
# 100 s video: holds 80% to 0:50, falls to 60% by 0:55, holds, is watched again at 0:80 (+10)
curve = [[k / 100, 0.8 if k <= 50 else 0.8 - 0.04 * (k - 50) if k <= 55 else 0.6 if k < 80 else 0.7, 0.5, 0, 0, 0] for k in range(1, 101)]
v = {"seconds": 100, "curve": curve}
assert abs(r.level(v, 52.5) - 70) < 0.01 and r.level(v, 0) == 80 and round(r.level(v, 100)) == 70
falls, rises = r.steps(v)
assert [(a, b, round(c)) for a, b, c in falls] == [(50, 55, -20)], falls
assert len(rises) == 1 and round(rises[0][2]) == 10, rises
lines = [{"start": 0, "end": 49, "text": "कथा"}, {"start": 50, "end": 54, "text": "ये कथा उसे भेजिए"}, {"start": 55, "end": 60, "text": "अंत"}]
got = r.line_losses(v, lines)
assert [g["part"] for g in got] == ["first line", "share ask", "last line"] and abs(got[1]["left_per_s"] - 5) < 0.01 and got[0]["left_per_s"] == 0
text = r.make_map({"pulled": "x", "videos": {"zz": {**v, "title": "T", "views": 40}}, "no_curve": {"yy": {"title": "N", "public_views": 3}}})
assert "Too thin" in text and "Falls 0:50-0:55: -20 points" in text and "- N (yy, 3 views)" in text
c = r.facebook_curve({"0": 1, "30": 0.4, "31": 0.3, "40": 0.1}, 60)
assert [round(x * 60) for x, _ in c] == [0, 30, 33, 60] and [y for _, y in c] == [1, 0.4, 0.3, 0.1]
assert [round(x * 20) for x, _ in r.facebook_curve({"0": 1, "10": 0.5, "20": 0.2, "30": 0}, 20)] == [0, 10, 20, 20]
beats = r.script("shani")
assert beats[0]["start"] == 0 and "11 December" in beats[0]["text"] and beats[-1]["end"] == 58.4 and r.script(None) == []
fb = {"id": "1174386721732032", "length": 58.5, "title": "S", "post_video_views": 500, "fb_reels_total_plays": 900, "post_video_avg_time_watched": 9000,
      "post_video_retention_graph": {str(k): 1 - k / 50 for k in range(41)}}
ig = {"id": "x", "caption": "C", "views": 9, "reels_skip_rate": 40.4, "ig_reels_avg_watch_time": 5000}
text = r.make_map({"pulled": "x", "videos": {}, "no_curve": {}}, {"date": "d", "facebook": {"videos": [fb, {**fb, "post_video_views": 20}]}, "instagram": {"media": [ig]}})
assert "900 plays, 500 of 3 seconds" in text and "The other 1 reels together" in text and "| 40% | 9 | 5.0 s | C |" in text
v = {"seconds": 100, "curve": [[i / 100, 1, 0.2 if i <= 12 else 0.8 if i < 88 else 0.5] for i in range(1, 101)]}
assert "0:04-0:12 20%, middle 79%, last 12 s 50%" in "\n".join(r.one_video("t", "a", v, [])), r.one_video("t", "a", v, [])
print("ok")
