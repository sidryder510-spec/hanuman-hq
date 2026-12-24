"""Offline test for meta_profile.plan.  python tools/yugyogii/test_meta_profile.py"""
import importlib.util, os
spec = importlib.util.spec_from_file_location("mp", os.path.join(os.path.dirname(os.path.abspath(__file__)), "meta_profile.py"))
mp = importlib.util.module_from_spec(spec); spec.loader.exec_module(mp)
assert mp.plan({"name": "YugYogii", "about": "नया", "website": "W"}, {"name": "YugYogi", "about": "नया \n", "website": None}) == {"name": "YugYogii", "website": "W"}
assert mp.plan({"name": "YugYogii"}, {"name": "YugYogii"}) == {}
print("ok")
