"""Offline check: python3 -B tools/yugyogii/test_meta_all_posts.py"""
import meta_all_posts as m

calls = []


def fake(path, metric, **p):  # refuses any call that holds the retired name, as Meta does
    calls.append(metric)
    return {"error": "invalid metric"} if "old" in metric.split(",") else {"data": [{"name": n, "values": [{"value": 5}]} for n in metric.split(",")]}


assert m.ask("x", ["a", "b"], ask_one=fake) == ({"a": 5, "b": 5}, {}) and calls == ["a,b"]
assert m.ask("x", ["a", "old", "b"], ask_one=fake) == ({"a": 5, "b": 5}, {"old": "invalid metric"})
assert m.simple({"values": [{"value": 1, "end_time": "2026-12-24T08:00"}, {"value": 2, "end_time": "2026-12-25T08:00"}]}) == [["2026-12-24", 1], ["2026-12-25", 2]]
assert m.simple({"total_value": {"value": 7}}) == 7 and m.simple({"values": []}) is None
assert m.simple({"total_value": {"value": 7, "breakdowns": [{"results": [{"dimension_values": ["REEL"], "value": 7}]}]}}) == {"REEL": 7}
assert m.age_shares({"F.45-54": 10, "M.45-54": 20, "U.18-24": 70}) == {"18-24": 70.0, "45-54": 30.0} and m.age_shares({}) == {}
print("ok")
