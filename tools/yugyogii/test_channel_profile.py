"""Offline test for channel_profile.build (no network).  python tools/yugyogii/test_channel_profile.py"""
import importlib.util, os
spec = importlib.util.spec_from_file_location("cp", os.path.join(os.path.dirname(os.path.abspath(__file__)), "channel_profile.py"))
cp = importlib.util.module_from_spec(spec); spec.loader.exec_module(cp)
cfg = {"description_head": "नई पंक्ति\n", "keep_tail_prefixes": ["Instagram:", "Business:"], "keywords_add": ["yugyogii", "\"महाभारत कथा\""]}
cur = {"channel": {"description": "पुरानी 60 सेकंड\n\nInstagram: L1\nBusiness: B1", "keywords": "yugyogi mahabharat", "country": "IN",
                   "unsubscribedTrailer": "abc"}, "image": {"x": 1}}
new, changed = cp.build(cfg, cur)
assert new["channel"]["description"] == "नई पंक्ति\n\nInstagram: L1\nBusiness: B1", new
assert new["channel"]["keywords"] == "yugyogi mahabharat yugyogii \"महाभारत कथा\"", new["channel"]["keywords"]
assert new["channel"]["country"] == "IN" and new["channel"]["unsubscribedTrailer"] == "abc" and new["image"] == {"x": 1}
assert changed == ["description", "keywords"] and cur["channel"]["description"].startswith("पुरानी")
print("ok")
