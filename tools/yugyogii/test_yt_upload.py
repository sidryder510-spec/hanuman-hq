"""Offline test for yt_upload.py (no token, no network): urlopen is replaced by a fake Google/YouTube API.

  python tools/yugyogii/test_yt_upload.py
"""
import datetime as dt, importlib.util, io, json, os, sys, tempfile, urllib.error, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))


def load(write):
    os.environ.update(WRITE="1" if write else "0", GOOGLE_CLIENT_ID="c", GOOGLE_CLIENT_SECRET="s",
                      YT_WRITE_TOKEN_YUGYOGII="r", YUGYOGII_CHANNEL_ID="UCyy")
    spec = importlib.util.spec_from_file_location("yt", os.path.join(HERE, "yt_upload.py"))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


class R(io.BytesIO):
    def __init__(self, data, headers=None):
        super().__init__(data)
        self.headers = headers or {}


def fake_api(calls, existing=(), public=()):
    def urlopen(req, timeout=0):
        url = req if isinstance(req, str) else req.full_url
        method = "GET" if isinstance(req, str) else req.get_method()
        calls.append((method, url.split("?")[0], None if isinstance(req, str) else req.data))
        if "oauth2" in url:
            return R(json.dumps({"access_token": "AT", "scope": "https://www.googleapis.com/auth/youtube.force-ssl"}).encode())
        if "/channels" in url:
            return R(json.dumps({"items": [{"id": "UCyy", "snippet": {"title": "YugYogii"},
                                            "contentDetails": {"relatedPlaylists": {"uploads": "UUyy"}}}]}).encode())
        if "/playlistItems" in url:
            return R(json.dumps({"items": [{"snippet": {"title": t, "resourceId": {"videoId": "OLD"}}} for t in existing]}).encode())
        if "/youtube/v3/videos?part=status" in url and method == "PUT":
            return R(json.dumps({"status": json.loads(req.data)["status"]}).encode())
        if "/youtube/v3/videos?part=status" in url:
            return R(json.dumps({"items": [{"id": i, "status": {"privacyStatus": "public" if i in public else "private"}}
                                           for i in url.split("id=")[1].split(",")]}).encode())
        if url.endswith(".mp4"):
            return R(b"MP4")
        if url.endswith(".png"):
            return R(b"PNG")
        if "uploadType=resumable" in url:
            return R(b"", {"Location": "https://www.googleapis.com/upload/youtube/v3/videos?upload_id=X"})
        if "upload_id=X" in url:
            b = json.loads(calls[-2][2])  # the session body
            return R(json.dumps({"id": f"V{len(calls)}", "status": b["status"]}).encode())
        if "thumbnails/set" in url:
            return R(b"{}")
        raise AssertionError(url)
    return urlopen


def run(entries, write=True, done=None, existing=(), public=()):
    d = tempfile.mkdtemp()
    os.makedirs(f"{d}/teams/yugyogii")
    json.dump(entries, open(f"{d}/teams/yugyogii/meta_queue.json", "w"))
    json.dump(done or {}, open(f"{d}/teams/yugyogii/yt_done.json", "w"))
    json.dump([], open(f"{d}/teams/yugyogii/ai_label_done.json", "w"))
    os.makedirs(f"{d}/teams/yugyogii/sound")
    json.dump([e.get("video") for e in entries if e["id"] != "nosound"], open(f"{d}/teams/yugyogii/sound/exempt.json", "w"))
    cwd = os.getcwd()
    os.chdir(d)
    calls = []
    urllib.request.urlopen = fake_api(calls, existing, public)
    try:
        load(write).main()
    finally:
        os.chdir(cwd)
    return calls, json.load(open(f"{d}/teams/yugyogii/yt_done.json")), json.load(open(f"{d}/teams/yugyogii/ai_label_done.json"))


def entry(i, hours, **kw):
    at = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=hours)).astimezone(dt.timezone(dt.timedelta(hours=5, minutes=30)))
    e = {"id": i, "at": at.isoformat(), "video": f"https://x/{i}.mp4", "cover": f"https://x/{i}.png", "title": f"T {i}",
         "caption": "c", "yt_description": "d. दृश्य और आवाज़ AI से बने हैं।", "done": {}}
    e.update(kw)
    return e


def sessions(calls):
    return [json.loads(c[2]) for c in calls if c[0] == "POST" and c[1].endswith("/upload/youtube/v3/videos")]


# 1. late slot -> public now; future slot -> private + publishAt; far slot and IG-only entries left alone
calls, done, ai = run([entry("late", -0.5), entry("next", 10), entry("far", 60), entry("ig", 5, yt_description=None),
                       {"id": "car", "at": entry("x", 1)["at"], "images": ["a"], "title": "c", "caption": "c"}])
s = sessions(calls)
assert [x["status"]["privacyStatus"] for x in s] == ["public", "private"], s
assert "publishAt" in s[1]["status"] and "publishAt" not in s[0]["status"]
assert all(x["status"]["containsSyntheticMedia"] and x["snippet"]["categoryId"] == "24" for x in s)
assert set(done) == {"late", "next"} and len(ai) == 2
assert sum(1 for c in calls if "thumbnails/set" in c[1]) == 2
assert not any(c[0] in ("DELETE",) for c in calls)

# 2. dry run uploads nothing and records nothing
calls, done, _ = run([entry("next", 10)], write=False)
assert not sessions(calls) and done == {}

# 3. already done or same title on the channel -> skipped; at most 3 a run
calls, done, _ = run([entry(f"e{i}", i + 1) for i in range(5)] + [entry("dup", 2)], done={"e0": "OLD0"}, existing=["T dup"])
assert len(sessions(calls)) == 3 and "dup" not in done and "e0" in done

# 4. lock check: an uploaded video still private after its slot is reported (no issue without a GitHub token)
calls, done, _ = run([entry("old", -1)], done={"old": "VOLD"})
assert any("/youtube/v3/videos" in c[1] and c[0] == "GET" for c in calls)

# 5. sound gate: a new video without a passed sound report is not uploaded, and does not stop the next one
calls, done, _ = run([entry("nosound", 2), entry("fine", 3)])
assert set(done) == {"fine"} and len(sessions(calls)) == 1
print("yt_upload tests passed")


def test_bad_entry_skipped():
    m = load(False)
    t = dt.datetime(2026, 12, 16, 8, 0, tzinfo=dt.timezone.utc)
    ok = {"id": "ok", "at": "2026-12-17T07:30:00+05:30", "video": "v", "title": "T", "yt_description": "d AI"}
    bad = {"id": "bad", "at": "2026-12-16T19:30:00+05:30", "video": "v", "title": "T2", "yt_description": "no label"}
    ids = [e["id"] for e, _, _ in m.plan([bad, ok], {}, t)]
    assert ids == ["ok"], ids


test_bad_entry_skipped()
print("bad-entry test passed")


def test_not_ai_entry():
    m = load(False)
    at = dt.datetime(2026, 12, 18, 7, 0, tzinfo=dt.timezone.utc)
    e = {"id": "g", "at": "2026-12-18T12:30:00+05:30", "video": "v", "title": "T", "yt_description": "plain", "ai": False}
    b = m.body(e, "schedule", at)
    assert b["status"]["containsSyntheticMedia"] is False, b
    e2 = dict(e); e2.pop("ai")
    try:
        m.body(e2, "schedule", at); raise SystemExit("AI line check missing")
    except AssertionError:
        pass


test_not_ai_entry()
print("not-ai test passed")


def test_hold():
    """yt_hold (Sid, 17 Dec): a held entry is never uploaded, a held scheduled upload is made private without publishAt,
    a held public video is left alone, nothing is deleted, and no lock alarm is raised for a held video."""
    states = {"VSCH": {"privacyStatus": "private", "publishAt": "2026-12-18T14:00:00Z", "embeddable": True,
                       "license": "youtube", "publicStatsViewable": True, "selfDeclaredMadeForKids": False,
                       "containsSyntheticMedia": True},
              "VPUB": {"privacyStatus": "public", "containsSyntheticMedia": True}}
    calls, puts = [], []
    keeps_publish_at = False
    base = fake_api(calls)

    def urlopen(req, timeout=0):
        url = req if isinstance(req, str) else req.full_url
        if "/youtube/v3/videos?part=status" in url and not isinstance(req, str) and req.get_method() == "PUT":
            b = json.loads(req.data)
            puts.append(b)
            st = dict(b["status"])
            if st.get("publishAt") is None:  # live YouTube kept publishAt when it was left out (17 Dec)
                st.pop("publishAt", None)
                if keeps_publish_at:
                    st["publishAt"] = states[b["id"]]["publishAt"]
            states[b["id"]] = st
            return R(json.dumps({"id": b["id"], "status": st}).encode())
        if "/youtube/v3/videos?part=status&id=" in url:
            calls.append(("GET", url.split("?")[0], None))
            return R(json.dumps({"items": [{"id": i, "status": states.get(i, {"privacyStatus": "private"})}
                                           for i in url.split("id=")[1].split(",")]}).encode())
        return base(req, timeout)

    def go(entries, done, write=True):
        d = tempfile.mkdtemp()
        os.makedirs(f"{d}/teams/yugyogii")
        json.dump(entries[:-1], open(f"{d}/teams/yugyogii/meta_queue.json", "w"))
        json.dump(entries[-1:], open(f"{d}/teams/yugyogii/yt_queue.json", "w"))
        json.dump(done, open(f"{d}/teams/yugyogii/yt_done.json", "w"))
        json.dump([], open(f"{d}/teams/yugyogii/ai_label_done.json", "w"))
        os.makedirs(f"{d}/teams/yugyogii/sound")
        json.dump([e.get("video") for e in entries], open(f"{d}/teams/yugyogii/sound/exempt.json", "w"))
        cwd = os.getcwd()
        os.chdir(d)
        urllib.request.urlopen = urlopen
        try:
            load(write).main()
        finally:
            os.chdir(cwd)
        return json.load(open(f"{d}/teams/yugyogii/yt_done.json"))

    es = [entry("sch", 20, yt_hold="fails fix 2"), entry("pub", -2, yt_hold="x"), entry("new", 10, yt_hold="x"),
          entry("past", -3), entry("remake", 12)]
    done = go(es, {"sch": "VSCH", "pub": "VPUB", "past": "VPUB"})
    assert puts == [{"id": "VSCH", "status": {"embeddable": True, "license": "youtube", "publicStatsViewable": True,
                                              "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True,
                                              "privacyStatus": "private", "publishAt": None}}], puts
    assert "publishAt" not in states["VSCH"] and states["VSCH"]["privacyStatus"] == "private"
    assert "new" not in done and "remake" in done, done  # held never uploads; yt_queue.json entries do
    assert len(sessions(calls)) == 1 and not any(c[0] == "DELETE" for c in calls)
    puts.clear()
    states["VR"] = {"privacyStatus": "private", "publishAt": dt.datetime.fromisoformat(es[4]["at"]).astimezone(
        dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")}  # the remake uploaded on its slot, so the keeper leaves it
    go(es, {"sch": "VSCH", "pub": "VPUB", "past": "VPUB", "remake": "VR"})
    assert puts == [], puts  # second run: already unscheduled, nothing changes

    # YouTube keeps publishAt even when sent null -> parked a year ahead, still private; a re-run leaves it parked
    states["VSCH"] = {"privacyStatus": "private", "publishAt": "2026-12-18T14:00:00Z", "containsSyntheticMedia": True}
    keeps_publish_at = True
    puts.clear()
    go(es, {"sch": "VSCH", "pub": "VPUB", "past": "VPUB", "remake": "VR"})
    assert len(puts) == 2 and puts[0]["status"]["publishAt"] is None and puts[1]["status"]["publishAt"] > "2027-12"
    assert states["VSCH"]["privacyStatus"] == "private" and states["VSCH"]["publishAt"] > "2027-12", states
    puts.clear()
    go(es, {"sch": "VSCH", "pub": "VPUB", "past": "VPUB", "remake": "VR"})
    assert puts == [], puts


test_hold()
print("hold test passed")


def test_delete():
    """yt_delete (Sid, 18 Dec "Yes delete"): only held, private, off-schedule uploads marked yt_delete are deleted, once."""
    states = {"VDEL": {"privacyStatus": "private"},                                    # held, marked, off schedule
              "VPARK": {"privacyStatus": "private", "publishAt": "2027-12-18T03:47:37Z"},  # parked a year ahead
              "VSOON": {"privacyStatus": "private", "publishAt": "2026-12-19T13:30:00Z"},  # still really scheduled
              "VPUB": {"privacyStatus": "public"},
              "VKEEP": {"privacyStatus": "private"},                                    # held but no yt_delete
              "VNEW": {"privacyStatus": "private", "publishAt": "2026-12-20T14:00:00Z"}}  # the remake, not held
    calls = []
    base = fake_api(calls)

    def urlopen(req, timeout=0):
        url = req if isinstance(req, str) else req.full_url
        method = "GET" if isinstance(req, str) else req.get_method()
        if method == "DELETE":
            calls.append(("DELETE", url, None))
            vid = url.split("id=")[1]
            if vid not in states:
                raise urllib.error.HTTPError(url, 404, "nf", {}, io.BytesIO(b"videoNotFound"))
            del states[vid]
            return R(b"")
        if method == "PUT":  # unschedule that YouTube ignores: delete must still refuse a really scheduled video
            b = json.loads(req.data)
            return R(json.dumps({"id": b["id"], "status": states[b["id"]]}).encode())
        if "/youtube/v3/videos?part=status&id=" in url:
            return R(json.dumps({"items": [{"id": i, "status": states[i]} for i in url.split("id=")[1].split(",")
                                           if i in states]}).encode())
        return base(req, timeout)

    def go(write=True):
        d = tempfile.mkdtemp()
        os.makedirs(f"{d}/teams/yugyogii")
        y = "Sid 18 Dec: Yes delete"
        es = [entry("del", -40, yt_hold="x", yt_delete=y), entry("park", -40, yt_hold="x", yt_delete=y),
              entry("soon", 30, yt_hold="x", yt_delete=y), entry("pub", -40, yt_hold="x", yt_delete=y),
              entry("keep", -40, yt_hold="x"), entry("gone", -40, yt_hold="x", yt_delete=y),
              entry("shared", -40, yt_hold="x", yt_delete=y), entry("shared2", -40), entry("new", 60)]
        done = {"del": "VDEL", "park": "VPARK", "soon": "VSOON", "pub": "VPUB", "keep": "VKEEP", "gone": "VGONE",
                "shared": "VNEW", "shared2": "VNEW", "new": "VNEW"}
        json.dump(es, open(f"{d}/teams/yugyogii/meta_queue.json", "w"))
        json.dump(done, open(f"{d}/teams/yugyogii/yt_done.json", "w"))
        json.dump([], open(f"{d}/teams/yugyogii/ai_label_done.json", "w"))
        json.dump(go.gone, open(f"{d}/teams/yugyogii/yt_deleted.json", "w"))
        cwd = os.getcwd()
        os.chdir(d)
        urllib.request.urlopen = urlopen
        try:
            m = load(write)
            m.main()
        finally:
            os.chdir(cwd)
        go.gone = json.load(open(f"{d}/teams/yugyogii/yt_deleted.json"))
    go.gone = {}

    go(write=False)
    assert not any(c[0] == "DELETE" for c in calls) and go.gone == {}, calls  # dry run deletes nothing
    go()
    dels = sorted(c[1].split("id=")[1] for c in calls if c[0] == "DELETE")
    assert dels == ["VDEL", "VPARK"], dels  # not the scheduled, public, unmarked, missing or shared one
    assert sorted(go.gone) == ["VDEL", "VGONE", "VPARK"], go.gone  # a video YouTube lost counts as deleted
    assert "VSOON" in states and "VPUB" in states and "VKEEP" in states and "VNEW" in states
    calls.clear()
    go()
    assert not any(c[0] == "DELETE" for c in calls), calls  # never tried twice


test_delete()
print("delete test passed")


def test_keep_schedule():
    """An approved upload found private with no publishAt gets its slot back; held, public or past ones don't."""
    es = [entry("lost", 10), entry("pub", 12), entry("held", 14, yt_hold="x"), entry("past", -2)]
    done = {"lost": "VLOST", "pub": "VPUB", "held": "VHELD", "past": "VPAST"}
    calls, _, _ = run(es, write=False, done=done, public=("VPUB",))
    assert not any(c[0] == "PUT" for c in calls), calls  # dry run changes nothing
    calls, _, _ = run(es, done=done, public=("VPUB",))
    puts = [json.loads(c[2]) for c in calls if c[0] == "PUT"]
    assert [p["id"] for p in puts] == ["VLOST"], puts
    want = dt.datetime.fromisoformat(es[0]["at"]).astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    assert puts[0]["status"]["publishAt"] == want and puts[0]["status"]["privacyStatus"] == "private", puts
    assert puts[0]["status"]["containsSyntheticMedia"] is True, puts  # the read never returns the AI label; it must still be sent


test_keep_schedule()
print("keep-schedule test passed")
