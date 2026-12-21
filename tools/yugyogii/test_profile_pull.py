"""Offline test for profile_pull.name_report (no network).  python tools/yugyogii/test_profile_pull.py"""
import importlib.util, os
spec = importlib.util.spec_from_file_location("pp", os.path.join(os.path.dirname(os.path.abspath(__file__)), "profile_pull.py"))
pp = importlib.util.module_from_spec(spec); spec.loader.exec_module(pp)
r = pp.name_report({"youtube_title": "YugYogi ", "facebook_page_name": "YugYogi", "instagram_name_field": "YugYogii", "x": None})
assert r["youtube_title"].startswith("has leading/trailing space"), r
assert r["facebook_page_name"].startswith("differs"), r
assert r["instagram_name_field"] == "ok", r
assert r["x"] == "not read", r
print("ok")
