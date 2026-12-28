"""Offline test for meta_post.py: carousel entries (Instagram CAROUSEL + one Facebook multi-photo post) and Reels unchanged.
No token or network: urlopen is replaced by a fake Meta API.

  python tools/yugyogii/test_meta_post_carousel.py
"""
import datetime as dt, io, json, os, sys, tempfile, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "meta_post.py")


def run(entry, reel_fails=False, live=None, ig_live=None, comments=None, videos=None, sound_ok=True):
    calls = []

    def fake(req, timeout=0):
        u = req.full_url.split("?")[0].replace("https://graph.facebook.com/v27.0", "")
        body = {k: v[0] for k, v in urllib.parse.parse_qs(req.data.decode()).items() if k != "access_token"} if req.data else {}
        calls.append((req.get_method(), u, body))
        if req.get_method() == "DELETE":
            r = {"success": True}
        elif videos is not None and u.lstrip("/") in videos and req.get_method() == "GET":
            r = videos[u.lstrip("/")]
        elif u == "/IG" and req.get_method() == "GET":
            r = {"username": "yug.yogii"}
        elif u == "/1500039859851414":
            r = {"name": "YugYogi", "instagram_business_account": {"id": "IG"}}
        elif u == "/IG/media" and req.get_method() == "GET":
            r = {"data": ig_live or []}
        elif u.endswith("/comments") and req.get_method() == "GET":
            r = {"data": comments or []}
        elif u == "/IG/media":
            r = {"id": f"C{len(calls)}"}
        elif "status_code" in req.full_url:
            r = {"status_code": "FINISHED"}
        elif u.endswith("/media_publish"):
            r = {"id": "IGPOST"}
        elif u.endswith("/photos"):
            r = {"id": f"P{len(calls)}"}
        elif u.endswith("/feed"):
            r = {"id": "PAGEPOST"}
        elif u.endswith("/video_reels") and body.get("upload_phase") == "start":
            r = {"video_id": "REEL", "upload_url": "https://rupload.facebook.com/video-upload/v27.0/REEL"}
        elif u.endswith("/video_reels") and req.get_method() == "GET":
            r = {"data": live or []}
        elif "api.github.com" in u:
            calls[-1] = ("POST", "ISSUE", json.loads(req.data.decode()))
            r = {"number": 1}
        elif "rupload" in u and reel_fails:
            raise urllib.error.HTTPError(u, 400, "too long", {}, io.BytesIO(b"duration over 90 s"))
        elif "rupload" in u:
            calls[-1] = (req.get_method(), u, {"file_url": req.get_header("File_url"), "auth": req.get_header("Authorization")})
            r = {"success": True}
        elif u.endswith("/video_reels"):
            r = {"success": True}
        else:
            r = {"id": "VID"}
        return io.BytesIO(json.dumps(r).encode())

    old_cwd, old_open = os.getcwd(), urllib.request.urlopen
    with tempfile.TemporaryDirectory() as d:
        os.makedirs(os.path.join(d, "teams/yugyogii"))
        q = os.path.join(d, "teams/yugyogii/meta_queue.json")
        json.dump([entry], open(q, "w", encoding="utf-8"))
        os.makedirs(os.path.join(d, "teams/yugyogii/sound"))
        json.dump([entry.get("video")] if sound_ok else [], open(os.path.join(d, "teams/yugyogii/sound/exempt.json"), "w"))
        os.chdir(d)
        urllib.request.urlopen = fake
        os.environ["META_PUBLISH_TOKEN_YUGYOGI"] = "test"
        os.environ["GITHUB_TOKEN"], os.environ["GITHUB_REPOSITORY"] = "gh", "o/r"
        try:
            exec(compile(open(SCRIPT, encoding="utf-8").read(), SCRIPT, "exec"), {"__name__": "__main__", "__file__": SCRIPT})
            done = json.load(open(q, encoding="utf-8"))[0]["done"]
        finally:
            os.chdir(old_cwd)
            urllib.request.urlopen = old_open
    return calls, done


def slot():
    return (dt.datetime.now(dt.timezone.utc) - dt.timedelta(minutes=10)).isoformat()


def test_carousel():
    e = {"id": "c", "at": slot(), "images": ["https://x/1.jpg", "https://x/2.jpg", "https://x/3.jpg"], "title": "t",
         "caption": "FB cap", "ig_caption": "IG cap", "first_comment": "IG c", "fb_first_comment": "FB c", "done": {}}
    calls, done = run(e)
    posts = [c for c in calls if c[0] == "POST"]
    kids = [c for c in posts if c[2].get("is_carousel_item") == "true"]
    assert [k[2]["image_url"] for k in kids] == e["images"]
    parent = [c for c in posts if c[2].get("media_type") == "CAROUSEL"][0]
    assert parent[2]["caption"] == "IG cap" and len(parent[2]["children"].split(",")) == 3
    assert ("POST", "/IGPOST/comments", {"message": "IG c"}) in posts
    photos = [c for c in posts if c[1].endswith("/photos")]
    assert [p[2]["url"] for p in photos] == e["images"] and all(p[2]["published"] == "false" for p in photos)
    feed = [c for c in posts if c[1].endswith("/feed")][0]
    assert feed[2]["message"] == "FB cap" and sum(k.startswith("attached_media") for k in feed[2]) == 3
    assert ("POST", "/PAGEPOST/comments", {"message": "FB c"}) in posts
    assert not any(c[2].get("media_type") == "REELS" or "videos" in c[1] for c in posts)
    assert done == {"ig": "IGPOST", "ig_comment": True, "fb": "PAGEPOST"}


def test_no_sound_report_not_posted():
    e = {"id": "s", "at": slot(), "video": "https://x/v.mp4", "cover": "https://x/c.png", "title": "t",
         "caption": "cap", "first_comment": "fc", "done": {}}
    calls, done = run(e, sound_ok=False)
    posts = [c for c in calls if c[0] == "POST"]
    assert [c[1] for c in posts] == ["ISSUE"] and "no sound report" in posts[0][2]["body"], posts
    assert done == {"sound_alert": True}
    calls, done = run({**e, "done": done}, sound_ok=False)  # one issue only, then posts once the report is there
    assert not [c for c in calls if c[0] == "POST"]
    calls, done = run({**e, "done": done})
    assert done["ig"] == "IGPOST" and done["fb"] == "REEL"


def test_reel_unchanged():
    e = {"id": "r", "at": slot(), "video": "https://x/v.mp4", "cover": "https://x/c.png", "title": "t",
         "caption": "cap", "first_comment": "fc", "done": {}}
    calls, done = run(e)
    posts = [c for c in calls if c[0] == "POST"]
    reel = [c for c in posts if c[2].get("media_type") == "REELS"][0]
    assert reel[2]["video_url"] == e["video"] and reel[2]["is_ai_generated"] == "true"
    # Facebook goes out as a Reel (Reels Publishing API), not a Page video
    assert not any(c[1].endswith("/videos") for c in posts)
    up = [c for c in posts if "rupload" in c[1]][0]
    assert up[2] == {"file_url": e["video"], "auth": "OAuth test"}
    fin = [c for c in posts if c[1].endswith("/video_reels") and c[2].get("upload_phase") == "finish"][0]
    assert fin[2]["video_id"] == "REEL" and fin[2]["video_state"] == "PUBLISHED" and fin[2]["description"] == "cap"
    assert ("POST", "/REEL/comments", {"message": "fc"}) in posts
    assert sum(c[1].endswith("/comments") for c in posts) == 2
    assert done["ig"] == "IGPOST" and done["fb"] == "REEL"


def test_reel_fail_retries_then_skips_and_alerts():
    e = {"id": "f", "at": slot(), "video": "https://x/v.mp4", "cover": "https://x/c.png", "title": "t",
         "caption": "cap", "first_comment": "fc", "done": {}}
    calls, done = run(e, reel_fails=True)
    posts = [c for c in calls if c[0] == "POST"]
    assert not any(c[1].endswith("/videos") for c in posts)  # never a Page video
    assert "fb" not in done and done["fb_reel_fails"] == 1 and not any(c[1] == "ISSUE" for c in calls)
    e["done"] = done
    calls, done = run(e, reel_fails=True)
    posts = [c for c in calls if c[0] == "POST"]
    assert not any(c[1].endswith("/videos") for c in posts)
    assert done["fb"] == "skipped" and done["fb_reel_fails"] == 2
    issue = [c for c in calls if c[1] == "ISSUE"]
    assert len(issue) == 1 and issue[0][2]["title"].startswith("Facebook Reel failed: f")
    assert not any(c[1].endswith("/comments") and "REEL" in c[1] for c in posts)
    e["done"] = done
    calls, done = run(e, reel_fails=True)  # done: nothing more happens
    assert not any(c[0] == "POST" for c in calls) and done["fb"] == "skipped"


def test_reel_retry_finds_live_reel():
    e = {"id": "g", "at": slot(), "video": "https://x/v.mp4", "cover": "https://x/c.png", "title": "t",
         "caption": "cap", "first_comment": "fc", "done": {"ig": "IGPOST", "ig_comment": True, "fb_reel_fails": 1}}
    live = [{"id": "LIVE", "description": "cap", "created_time": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S+0000")}]
    calls, done = run(e, live=live)
    posts = [c for c in calls if c[0] == "POST"]
    assert done["fb"] == "LIVE" and not any("video_reels" in c[1] or "rupload" in c[1] for c in posts)


def test_lost_record_rerun_posts_nothing():
    """18/20 Dec 2026: the posting run lost its record push, the next run posted the Facebook Reel and the
    first comments again. A rerun with an empty record must find both posts and their comments and post nothing."""
    now = dt.datetime.now(dt.timezone.utc)
    e = {"id": "h", "at": slot(), "video": "https://x/v.mp4", "cover": "https://x/c.png", "title": "t",
         "caption": "cap", "first_comment": "fc", "done": {}}
    ig = [{"id": "IGLIVE", "caption": "cap", "timestamp": now.strftime("%Y-%m-%dT%H:%M:%S+0000")}]
    fb = [{"id": "FBLIVE", "description": "cap", "created_time": now.strftime("%Y-%m-%dT%H:%M:%S+0000")}]
    calls, done = run(e, live=fb, ig_live=ig, comments=[{"text": "fc", "message": "fc"}])
    assert not any(c[0] == "POST" for c in calls), [c for c in calls if c[0] == "POST"]
    assert done == {"ig": "IGLIVE", "ig_comment": True, "fb": "FBLIVE"}


def test_live_fb_reel_checked_without_a_failure():
    now = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S+0000")
    e = {"id": "k", "at": slot(), "video": "https://x/v.mp4", "cover": "https://x/c.png", "title": "t",
         "caption": "cap", "first_comment": "fc", "done": {"ig": "IGPOST", "ig_comment": True}}
    calls, done = run(e, live=[{"id": "FBLIVE", "description": "cap", "created_time": now}])
    posts = [c for c in calls if c[0] == "POST"]
    assert done["fb"] == "FBLIVE" and not any("video_reels" in c[1] or "rupload" in c[1] for c in posts)
    assert posts == [("POST", "/FBLIVE/comments", {"message": "fc"})]  # comment was missing, so it is added once


def test_other_captions_do_not_block():
    old = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=3)).strftime("%Y-%m-%dT%H:%M:%S+0000")
    e = {"id": "m", "at": slot(), "video": "https://x/v.mp4", "cover": "https://x/c.png", "title": "t",
         "caption": "cap", "first_comment": "fc", "done": {}}
    calls, done = run(e, live=[{"id": "OTHER", "description": "other", "created_time": old},
                               {"id": "OLD", "description": "cap", "created_time": old}])
    assert done["fb"] == "REEL" and done["ig"] == "IGPOST"


def test_fb_delete_guarded():
    e = {"id": "d", "at": "2026-12-20T19:30:00+05:30", "video": "v", "cover": "c", "title": "t", "caption": "cap",
         "fb_delete": ["EXTRA", "KEPT", "OTHER"], "done": {"ig": "IG1", "ig_comment": True, "fb": "KEPT"}}
    page = {"id": "1500039859851414"}
    vids = {"EXTRA": {"description": "cap", "from": page}, "OTHER": {"description": "something else", "from": page}}
    calls, done = run(e, videos=vids)
    dels = [c[1] for c in calls if c[0] == "DELETE"]
    assert dels == ["/EXTRA"], dels  # never the recorded copy, never another entry's video
    assert done["fb_deleted"] == ["EXTRA"] and done["fb"] == "KEPT"
    assert not any(c[0] == "POST" for c in calls)  # posts nothing
    e["done"] = done
    calls, done = run(e, videos=vids)
    assert not any(c[0] == "DELETE" for c in calls)  # EXTRA is not tried again


def test_ig_comment_dedupe():
    e = {"id": "q", "at": "2026-12-20T19:30:00+05:30", "video": "v", "cover": "c", "title": "t", "caption": "cap",
         "first_comment": "fc", "ig_comment_dedupe": True, "done": {"ig": "IG1", "ig_comment": True, "fb": "F"}}
    cs = [{"id": "C2", "text": "fc", "timestamp": "2026-12-20T14:16:40+0000", "username": "yug.yogii"},
          {"id": "C1", "text": "fc", "timestamp": "2026-12-20T14:02:10+0000", "username": "yug.yogii"},
          {"id": "C3", "text": "fc", "timestamp": "2026-12-20T15:00:00+0000", "username": "someone"}]
    calls, done = run(e, comments=cs)
    assert [c[1] for c in calls if c[0] == "DELETE"] == ["/C2"]  # keeps the oldest, never another person's comment
    assert not any(c[0] == "POST" for c in calls)


if __name__ == "__main__":
    test_carousel(); test_no_sound_report_not_posted(); test_reel_unchanged(); test_reel_fail_retries_then_skips_and_alerts(); test_reel_retry_finds_live_reel()
    test_lost_record_rerun_posts_nothing(); test_live_fb_reel_checked_without_a_failure(); test_other_captions_do_not_block(); test_fb_delete_guarded(); test_ig_comment_dedupe()
    print("meta_post carousel tests: OK")
