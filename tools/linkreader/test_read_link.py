"""Offline test for read_link (no network, needs ffmpeg). Run from the repo root: python tools/linkreader/test_read_link.py"""
import pathlib, subprocess, sys, tempfile
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import read_link as r  # noqa: E402


class Reply:
    def __init__(self, body): self.body = body
    def json(self): return self.body


tmp = pathlib.Path(tempfile.mkdtemp())
video = tmp / "video.mp4"  # 2 s red, 2 s blue, a tone throughout: one hard cut at 2 s
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=red:s=360x640:d=2", "-f", "lavfi", "-i",
                "color=blue:s=360x640:d=2", "-f", "lavfi", "-i", "sine=440:d=4", "-filter_complex", "[0][1]concat=n=2[v]",
                "-map", "[v]", "-map", "2", str(video)], check=True)
made, cuts, gaps = r.motion_and_sound(video, tmp)
assert made == ["motion_01.jpg", "opening.jpg", "sound.png"] and cuts == [(2.0, True)] and gaps == [], (made, cuts, gaps)

# Gemini: a busy model hands over to the next, one out of quota is dropped, the file goes inline at more than 1 frame a second
sent = []
def post(url, json=None, **_):
    sent.append((url, json))
    return Reply({"error": {"message": "high demand"}} if len(sent) < 3 else
                 {"candidates": [{"content": {"parts": [{"text": "a red then a blue screen"}]}}]})
r.os.environ["GEMINI_API_KEY"] = "test"
r.gemini_models = lambda key: ["m1", "m2", "m3", "m4"]
r.time.sleep = lambda s: None
r.requests.post = post
assert r.gemini_watch(video, 4.0) == ("a red then a blue screen", "m4")
part = sent[0][1]["contents"][0]["parts"][0]
assert part["inline_data"]["data"] and part["video_metadata"] == {"fps": 5.0}
sent.clear()
assert r.gemini_watch("https://www.youtube.com/watch?v=x", 900)[1] == "m4"
assert sent[0][1]["contents"][0]["parts"][0]["video_metadata"] == {"fps": 1.0}
calls = []
r.requests.post = lambda url, **k: calls.append(url) or Reply({"error": {"message": "exceeded your current quota"}})  # the newest, m1, goes last
assert r.gemini_watch(video, 4.0) == ("", "m1: exceeded your current quota") and len(calls) == 4

# Instagram counts: an older API version without the new fields still answers; hidden likes are never replaced by yt-dlp's number
asked = []
def get(url, params=None, **_):
    asked.append(params["fields"])
    if "view_count" in params["fields"]:
        return Reply({"error": {"message": "nonexisting field"}})
    return Reply({"business_discovery": {"followers_count": 9, "media": {"data": [
        {"permalink": "https://www.instagram.com/reel/ABCDEF/", "comments_count": 5, "media_type": "VIDEO"},
        *({"permalink": "x", "view_count": v} for v in (10, 30, 900))]}}})
r.meta_token = lambda: ("t", "1")
r.requests.get = get
assert r.ig_graph_media("someone", "ABCDEF")["comments_count"] == 5 and len(asked) == 2
r.ytdlp = lambda url, work, meta_only=False: ({"channel": "someone", "like_count": 3, "comment_count": 5}, "")
info, got, err, notes = r.download("https://www.instagram.com/reel/ABCDEF/", tmp)
assert got == video and info["like_count"] is None and "likes: hidden by the owner" in notes, (info, notes)

assert info["_usual"].startswith('30 (middle of 3 posts around it). Best: 900 ""; 30')
assert r.comment_lines([{"text": "ok", "author": "x"}, {"text": "WOW\n!", "like_count": 4, "author": "y"}, {"text": ""}]) == [
    "- (4 likes) WOW !", "- (0 likes) ok"]
cov = "\n".join(r.coverage({"views": True, "comment text": False}))
assert "- Read: views" in cov and "comment text" in cov.split("NOT read")[1]
print("ok")
