"""Offline test for the audience part of pull.py (no network).  python tools/analytics/test_audience.py"""
import datetime as dt, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pull

calls = []


def fake(token, start, end, metrics, **extra):
    calls.append((start, extra.get("dimensions"), extra.get("filters")))
    if extra.get("dimensions") == "city":
        raise RuntimeError("query is not supported")
    return {"columns": ["ageGroup", "gender", "viewerPercentage"], "rows": [["age45-54", "female", 4.0], ["age45-54", "male", 6.5], ["age65-", "male", 1.0]]}


pull.yt_report = fake
a = pull.pull_audience("T", dt.date(2026, 12, 28), [f"v{i}" for i in range(12)])
assert len(a["errors"]) == 2 and all("city" in e for e in a["errors"]), a["errors"]  # one bad query, both windows, nothing else lost
for w in ("last_28d", "all_time"):
    assert set(a[w]) == {"start", "end"} | (set(pull.audience_queries()) - {"city"}), a[w].keys()
assert a["last_28d"]["start"] == "2026-11-30" and a["last_28d"]["end"] == "2026-12-27"
assert len(a["by_video"]) == 12 and all(set(v) == {"age", "retention", "daily_views"} for v in a["by_video"].values())
us = pull.pull_audience("T", dt.date(2026, 12, 28), [], "amm")  # AMM is made for the US, YugYogii for India
assert "age_us" in us["all_time"] and "age_india" not in us["all_time"] and "age_india" in a["all_time"]
pull.AUDIENCE_SECONDS = -1  # out of time: nothing asked, everything noted, no crash
late = pull.pull_audience("T", dt.date(2026, 12, 28), ["v"])
assert late["by_video"] == {"v": {}} and all("skipped" in e for e in late["errors"]) and len(late["errors"]) == 2 * len(pull.audience_queries()) + 3
assert pull.age_shares(a["last_28d"]["age_gender"]) == {"age45-54": 10.5, "age65-": 1.0}
assert pull.age_shares(None) == {} and pull.age_shares({"columns": [], "rows": []}) == {}

R = lambda v, n, c: {"video_id": v, "video_thumbnail_impressions": n, "video_thumbnail_impressions_ctr": c}
assert pull.sum_reach([R("a", "100", "0.1"), R("a", "300", "0.02"), R("b", "0", "")], "video_id") == {
    "a": {"impressions": 400, "ctr": 0.04}, "b": {"impressions": 0, "ctr": None}}

assert pull.sum_rows([{"k": "hi", "views": "2", "x": ""}, {"k": "hi", "views": "3.5"}, {"k": "", "views": "1"}], ["k"], ["views", "x"]) == {
    "hi": {"views": 5.5, "x": 0.0}, "": {"views": 1.0, "x": 0.0}}

H = lambda *rel: {"retention": {"columns": ["elapsedVideoTimeRatio", "audienceWatchRatio", "relativeRetentionPerformance"], "rows": [[0.1, 1, x] for x in rel]}}
assert pull.hold_scores({"settings": {"videos": {"a": {"title": "A", "duration": "PT2M29S", "stats": {"viewCount": "946"}}}},
                         "audience": {"by_video": {"b": H(0.2, None, 0.4), "a": H(0.7, 0.9), "c": {}, "d": H()}}}) == [(80, "A", "2m29s", "946"), (30, "b", "?", "?")]
assert pull.hold_scores({}) == []
print("ok")
