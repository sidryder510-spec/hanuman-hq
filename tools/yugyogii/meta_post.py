"""Post approved YugYogii Reels to Instagram and the YugYogi Facebook Page at their time (Meta Graph API, free).
Queue: teams/yugyogii/meta_queue.json, entries added only after Sid approves a part:
 {"id": "hanuman-02", "at": "2026-12-10T19:30:00+05:30", "video": "<public mp4 url>", "cover": "<public png/jpg url>",
  "title": "...", "caption": "...", "ig_caption": "... (optional)", "first_comment": "...", "done": {}}
Carousel entries (Sid, 13 Dec 2026, "Yes, do both"): put "images": [<public jpg/png urls>, 2-10] in place of "video"/"cover".
Instagram gets a CAROUSEL post; Facebook gets one multi-photo Page post. "fb_first_comment" (optional) replaces "first_comment" on Facebook.
"caption" goes to Facebook; Instagram uses "ig_caption" when present, else "caption" (Sid, 12 Dec 2026: Instagram-only caption test from Part 5).
Every run first checks the token (Page name + linked Instagram id). Secret: META_PUBLISH_TOKEN_YUGYOGI (Page token).
Sid's rule (11 Dec 2026): every Instagram post is also published to the Facebook Page, always. Do not add a way to skip Facebook.
One exception, Sid 15 Dec 2026 ("Add the alert"): if the Facebook Reel fails twice, do not post it as a Page video (those got
0 Reels plays); mark Facebook "skipped" for that entry and open a GitHub issue so Sid hears the same day.
Sound gate (Sid, 28 Dec 2026): a video with no passed sound report is not posted; sound_gate.py says why, one issue is opened."""
import datetime as dt, json, os, sys, time, urllib.error, urllib.parse, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sound_gate  # noqa: E402

PAGE = "1500039859851414"  # YugYogi Facebook Page
G = "https://graph.facebook.com/v27.0"
GV = "https://graph-video.facebook.com/v27.0"
RU = "https://rupload.facebook.com/video-upload/v27.0"
Q = "teams/yugyogii/meta_queue.json"
TOK = os.environ.get("META_PUBLISH_TOKEN_YUGYOGI", "")
if not TOK:
    sys.exit(print("META_PUBLISH_TOKEN_YUGYOGI not set; nothing to do") or 0)


def api(method, endpoint, **params):
    params["access_token"] = TOK
    data = urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(endpoint if method == "POST" else f"{endpoint}?{data.decode()}", data=data if method == "POST" else None, method=method)
    try:
        return json.load(urllib.request.urlopen(req, timeout=180))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{method} {endpoint.split('?')[0]} -> {e.code} {e.read().decode()[:500]}") from None


def _norm(t):
    return " ".join((t or "").split())


def ig_caption(x):
    return x.get("ig_caption") or x["caption"]


def ig_carousel(x):
    """Instagram carousel: one container per image, then the CAROUSEL container, then publish."""
    kids = [api("POST", f"{G}/{IG}/media", image_url=u, is_carousel_item="true")["id"] for u in x["images"]]
    c = api("POST", f"{G}/{IG}/media", media_type="CAROUSEL", children=",".join(kids), caption=ig_caption(x))["id"]
    for _ in range(30):
        s = api("GET", f"{G}/{c}", fields="status_code").get("status_code")
        if s == "FINISHED":
            return c
        if s in ("ERROR", "EXPIRED"):
            raise RuntimeError(f"instagram carousel {s}")
        time.sleep(5)
    raise RuntimeError("instagram carousel processing timed out")


def fb_photos(x):
    """Facebook: upload each image unpublished, then one Page post with all of them."""
    ids = [api("POST", f"{G}/{PAGE}/photos", url=u, published="false")["id"] for u in x["images"]]
    att = {f"attached_media[{i}]": json.dumps({"media_fbid": m}) for i, m in enumerate(ids)}
    return api("POST", f"{G}/{PAGE}/feed", message=x["caption"], **att)["id"]


def fb_reel(x):
    """Facebook Reel via the Reels Publishing API (start -> rupload file_url -> finish PUBLISHED).
    Why (14 Dec 2026): Page videos posted with /{page}/videos from 12 Dec got 0 FB Reels plays (4 of 4), while every
    earlier reel got 214-245+. Reels must be 3-90 s, 9:16. Returns the video id. Docs:
    https://developers.facebook.com/docs/video-api/guides/reels-publishing"""
    vid = api("POST", f"{G}/{PAGE}/video_reels", upload_phase="start")["video_id"]
    req = urllib.request.Request(f"{RU}/{vid}", method="POST", data=b"",
                                 headers={"Authorization": f"OAuth {TOK}", "file_url": x["video"]})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"rupload -> {e.code} {e.read().decode()[:500]}") from None
    if not r.get("success"):
        raise RuntimeError(f"rupload failed: {r}")
    r = api("POST", f"{G}/{PAGE}/video_reels", upload_phase="finish", video_id=vid, video_state="PUBLISHED",
            description=x["caption"])
    if not r.get("success"):
        raise RuntimeError(f"reel finish failed: {r}")
    return vid


FB_REEL_TRIES = 2  # Sid, 15 Dec 2026: after this many failed Facebook Reel attempts, skip Facebook and alert


def live_fb_reel(x):
    """Before retrying a Facebook Reel, look for it on the Page: a failed finish call may still have published it.
    Match: same description, created no earlier than 1 h before the slot. Returns the video id or None."""
    slot = dt.datetime.fromisoformat(x["at"]) - dt.timedelta(hours=1)
    try:
        reels = api("GET", f"{G}/{PAGE}/video_reels", fields="id,description,created_time", limit="15").get("data", [])
    except Exception as e:  # a failed check must not block the retry, skip and alert
        return print("facebook live-reel check failed:", e, flush=True)
    for v in reels:
        ts = dt.datetime.strptime(v["created_time"], "%Y-%m-%dT%H:%M:%S%z")
        if ts >= slot and _norm(v.get("description")) == _norm(x["caption"]):
            return v["id"]
    return None


def alert(title, body):
    """Open a GitHub issue (GitHub notifies Sid). Needs GITHUB_TOKEN + GITHUB_REPOSITORY (set in the workflow)."""
    tok, repo = os.environ.get("GITHUB_TOKEN"), os.environ.get("GITHUB_REPOSITORY")
    if not (tok and repo):
        return print("ALERT (no GitHub token, not sent):", title, flush=True)
    req = urllib.request.Request(f"https://api.github.com/repos/{repo}/issues", method="POST",
                                 data=json.dumps({"title": title, "body": body}).encode(),
                                 headers={"Authorization": f"Bearer {tok}", "Accept": "application/vnd.github+json"})
    try:
        urllib.request.urlopen(req, timeout=30).read()
        print("alert issue opened:", title, flush=True)
    except Exception as e:
        print("ALERT FAILED:", title, e, flush=True)


def live_reel(x, ig):
    """Sid, 12 Dec 2026: before any Instagram post or retry, look for this entry's Reel already on Instagram.
    Meta can answer media_publish with a 500 and still publish (Part 4, 12 Dec), so a blind retry could post twice.
    Match: same caption, posted no earlier than 1 h before the slot. Returns the media id or None."""
    slot = dt.datetime.fromisoformat(x["at"]) - dt.timedelta(hours=1)
    for m in api("GET", f"{G}/{ig}/media", fields="id,caption,timestamp", limit="15").get("data", []):
        ts = dt.datetime.strptime(m["timestamp"], "%Y-%m-%dT%H:%M:%S%z")
        if ts >= slot and _norm(m.get("caption")) == _norm(ig_caption(x)):
            return m["id"]
    return None


def comment_once(obj, msg, field):
    """Post a first comment unless the same text is already under the post (a lost record must not add a second one)."""
    have = api("GET", f"{G}/{obj}/comments", fields=field, limit="50").get("data", [])
    if any(_norm(c.get(field)) == _norm(msg) for c in have):
        return print("first comment already there:", obj, flush=True)
    api("POST", f"{G}/{obj}/comments", message=msg)
    print("first comment posted:", obj, flush=True)


def claim_live(x, done, mid):
    done["ig"] = mid
    print("instagram reel already live, not posting again:", x["id"], mid, flush=True)
    if x.get("first_comment") and not done.get("ig_comment"):
        comment_once(mid, x["first_comment"], "text")
        done["ig_comment"] = True


def fb_delete_extra(x, done):
    """Sid, 23 Dec 2026 ("1" = Both: delete the two low-play Facebook copies): "fb_delete": [video ids] on an entry deletes
    those extra Facebook copies for good. Guarded: never the entry's recorded copy (done.fb), only a video on our Page
    whose description is this entry's caption. Deleted ids go to done.fb_deleted and are never tried again."""
    gone = done.setdefault("fb_deleted", [])
    for vid in [v for v in x.get("fb_delete", []) if v not in gone]:
        if vid == done.get("fb"):
            print("fb_delete: not deleting the recorded copy:", x["id"], vid, flush=True); continue
        try:
            v = api("GET", f"{G}/{vid}", fields="description,from")
        except RuntimeError as e:
            if '"code":100' in str(e):  # Meta no longer has it: counts as deleted
                gone.append(vid); print("fb_delete: already gone:", x["id"], vid, flush=True); continue
            print("FB DELETE CHECK FAILED:", x["id"], vid, e, flush=True); continue
        if (v.get("from") or {}).get("id") != PAGE or _norm(v.get("description")) != _norm(x["caption"]):
            print("fb_delete: not our copy of this entry, not deleted:", x["id"], vid, flush=True); continue
        try:
            if api("DELETE", f"{G}/{vid}").get("success"):
                gone.append(vid); print("facebook extra copy deleted:", x["id"], vid, flush=True)
        except Exception as e:
            print("FB DELETE FAILED:", x["id"], vid, e, flush=True)


def ig_comment_dedupe(x, done):
    """Sid, 23 Dec 2026 ("Delete"): one-off for an entry whose Instagram first comment was posted twice. Keeps the oldest
    copy of our own first comment and deletes the later identical ones. Never touches anyone else's comment."""
    me = api("GET", f"{G}/{IG}", fields="username")["username"]
    cs = api("GET", f"{G}/{done['ig']}/comments", fields="id,text,timestamp,username", limit="50").get("data", [])
    ours = sorted((c for c in cs if c.get("username") == me and _norm(c.get("text")) == _norm(x["first_comment"])),
                  key=lambda c: c["timestamp"])
    for c in ours[1:]:
        if api("DELETE", f"{G}/{c['id']}").get("success"):
            print("instagram repeated first comment deleted:", x["id"], c["id"], flush=True)


page = api("GET", f"{G}/{PAGE}", fields="name,instagram_business_account")
IG = page["instagram_business_account"]["id"]
print(f"token ok: page {page['name']}, instagram {IG}", flush=True)

items = json.load(open(Q, encoding="utf-8"))
now = dt.datetime.now(dt.timezone.utc)
changed = False
for x in items:
    done = x.setdefault("done", {})
    if x.get("ig_comment_dedupe") and done.get("ig") and x.get("first_comment"):
        try:
            ig_comment_dedupe(x, done); x.pop("ig_comment_dedupe")
        except Exception as e:  # flag stays, the next run tries again
            print("INSTAGRAM COMMENT DEDUPE FAILED:", x["id"], e, flush=True)
        changed = True
    if x.get("fb_delete") and set(x["fb_delete"]) - set(done.get("fb_deleted", [])):
        fb_delete_extra(x, done); changed = True
    if x.pop("ig_comment_retry", False):  # Sid, 12 Dec 2026 ("Post it"): one-off, posts a missed IG first comment
        if done.get("ig") and x.get("first_comment") and not done.get("ig_comment"):
            try:
                have = api("GET", f"{G}/{done['ig']}/comments", fields="text", limit="50").get("data", [])
                if not any(_norm(c.get("text")) == _norm(x["first_comment"]) for c in have):
                    api("POST", f"{G}/{done['ig']}/comments", message=x["first_comment"])
                    print("instagram first comment posted (retry):", x["id"], flush=True)
                else:
                    print("instagram first comment already there:", x["id"], flush=True)
                done["ig_comment"] = True
            except Exception as e:
                print("INSTAGRAM COMMENT RETRY FAILED:", x["id"], e, flush=True)
        changed = True
    if dt.datetime.fromisoformat(x["at"]) > now or (done.get("ig") and done.get("fb")):
        continue
    if now - dt.datetime.fromisoformat(x["at"]) > dt.timedelta(hours=6):
        print("skipping, more than 6 h past its slot (post by hand or re-date it):", x["id"]); continue
    if x.get("video"):  # carousels have no sound
        why = sound_gate.problem(x["video"])
        if why:
            print("SOUND CHECK, not posted:", x["id"], why, flush=True)
            if not done.get("sound_alert"):
                done["sound_alert"] = True; changed = True
                alert(f"Not posted, sound check: {x['id']} ({x['at']})", f"`{x['id']}` was not posted to Instagram and Facebook: {why}.\n\n"
                      "It posts by itself once its report passes, up to 6 h after the slot. How: tools/yugyogii/sound_check.py.")
            continue
    if not done.get("ig"):
        try:
            mid = live_reel(x, IG)  # never post twice: a failed run may still have published
            if mid:
                claim_live(x, done, mid); changed = True
                raise StopIteration
            if x.get("images"):
                c = ig_carousel(x)
            else:
                c = api("POST", f"{G}/{IG}/media", media_type="REELS", video_url=x["video"], cover_url=x["cover"],
                        caption=ig_caption(x), share_to_feed="true", is_ai_generated="true")["id"]
            for _ in range(0 if x.get("images") else 60):  # Instagram fetches and processes the video; usually 1-3 min
                s = api("GET", f"{G}/{c}", fields="status_code,status").get("status_code")
                if s == "FINISHED":
                    break
                if s in ("ERROR", "EXPIRED"):
                    raise RuntimeError(f"instagram processing {s}")
                time.sleep(10)
            else:
                if not x.get("images"):
                    raise RuntimeError("instagram processing timed out")
            mid = api("POST", f"{G}/{IG}/media_publish", creation_id=c)["id"]
            done["ig"] = mid
            print("instagram", "carousel" if x.get("images") else "reel", "posted:", x["id"], mid, flush=True)
            if x.get("first_comment"):
                api("POST", f"{G}/{mid}/comments", message=x["first_comment"])
                done["ig_comment"] = True
                print("instagram first comment posted", flush=True)
        except StopIteration:
            pass
        except Exception as e:
            print("INSTAGRAM FAILED:", x["id"], e, flush=True)
            if not done.get("ig"):
                try:
                    time.sleep(20)
                    mid = live_reel(x, IG)
                    if mid:
                        claim_live(x, done, mid)
                except Exception as e2:
                    print("instagram live check failed:", e2, flush=True)
        changed = True
    if not done.get("fb"):
        try:
            if x.get("images"):
                vid = fb_photos(x)
            else:
                # Never post the Reel twice: check every time, not only after a failure. 18 and 20 Dec 2026 each got a
                # second Facebook copy when the run that posted lost its record push and the next run posted again.
                vid = live_fb_reel(x)
                if vid:
                    print("facebook reel already live, not posting again:", x["id"], vid, flush=True)
                    done["fb"] = vid
                    fbc = x.get("fb_first_comment") or x.get("first_comment")
                    if fbc:
                        comment_once(vid, fbc, "message")
                    changed = True
                    continue
                else:
                    try:
                        vid = fb_reel(x)
                        print("facebook reel (Reels API) published:", x["id"], vid, flush=True)
                    except Exception as e:  # e.g. over 90 s. No Page-video fallback (Sid, 15 Dec 2026): retry, then skip + alert
                        done["fb_reel_fails"] = done.get("fb_reel_fails", 0) + 1
                        done["fb_reel_error"] = str(e)[:300]
                        print("FACEBOOK REEL FAILED:", x["id"], done["fb_reel_fails"], e, flush=True)
                        if done["fb_reel_fails"] < FB_REEL_TRIES:
                            changed = True
                            continue  # the next run (or the slot keeper's retry) tries again
                        done["fb"] = "skipped"
                        changed = True
                        alert(f"Facebook Reel failed: {x['id']} ({x['at']})",
                              f"The Facebook Reel for `{x['id']}` failed {done['fb_reel_fails']} times, so it was **not** posted "
                              f"to the Facebook Page (no Page-video fallback, Sid 15 Dec 2026). Instagram is not affected.\n\n"
                              f"Last error: `{done['fb_reel_error']}`\n\nCommon cause: the video is over 90 s (Reels limit). "
                              "To post it: fix the video, then in teams/yugyogii/meta_queue.json remove `fb`, `fb_reel_fails` and "
                              "`fb_reel_error` from this entry's `done` and keep the slot within 6 h. Close this issue when done.")
                        continue
            done["fb"] = vid
            print("facebook", "photos" if x.get("images") else "video", "posted:", x["id"], vid, flush=True)
            fbc = x.get("fb_first_comment") or x.get("first_comment")
            if fbc:
                api("POST", f"{G}/{vid}/comments", message=fbc)
                print("facebook first comment posted", flush=True)
        except Exception as e:
            print("FACEBOOK FAILED:", x["id"], e, flush=True)
        changed = True
if changed:
    json.dump(items, open(Q, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
