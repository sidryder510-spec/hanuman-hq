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
print("ok")
