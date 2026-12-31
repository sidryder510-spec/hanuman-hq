"""Upload approved YugYogii Shorts straight to YouTube (Sid, 15 Dec 2026: "Build direct upload").

Why: Buffer's free plan allows one YugYogii YouTube post a day; the 15 Dec 19:30 IST Short failed with
"daily posting limit reached", so 2 a day (07:30 + 19:30 IST) needs a direct route. Instagram/Facebook are unchanged
(meta_post.py).

What it does, per run:
- Reads teams/yugyogii/meta_queue.json. An entry is uploaded only when it has "video" and "yt_description" (opt-in;
  entries are added only after Sid's posting OK) and no YouTube id yet in teams/yugyogii/yt_done.json.
- Slot more than 15 min ahead (and within WINDOW): uploaded PRIVATE with status.publishAt = the slot, so YouTube itself
  makes it public on time (no GitHub cron needed at the slot).
- Slot within 15 min, or up to LATE_OK past: uploaded PUBLIC now.
- Every upload: title = entry "title", description = "yt_description", category 24, Hindi, made-for-kids false,
  altered/synthetic content label ON (containsSyntheticMedia), cover set as the thumbnail. The id goes to yt_done.json and
  ai_label_done.json (label already set, so ai_label.py leaves it). The first comment stays with set_thumbs.py, which
  posts it once the video is public.
- Guards: YugYogii channel only, no upload when the same title is already on the channel, at most MAX_PER_RUN uploads
  per run (API quota: 1,600 units an upload of 10,000 a day), only POST/PUT to the upload endpoints (no edit of existing
  videos; the one delete is the guarded yt_delete pass below).
- Lock check: uploads from an unaudited Google API project can be locked private. Any uploaded video still not public
  10+ min after its slot opens a GitHub issue once ("YouTube upload locked private").
Dry run (prints the plan, uploads nothing) unless WRITE=1; the workflow sets WRITE=1 only on main.
Secrets: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, YT_WRITE_TOKEN_YUGYOGII (youtube.force-ssl covers videos.insert).

YouTube-only pull and redo (Sid, 17 Dec 2026: "if the already scheduled videos on yt are not likely to bring more views we
cancel the scheduled upload ... redo the yt videos with the new rules"):
- "yt_hold": "<reason>" on a queue entry keeps it off YouTube. Not uploaded yet: never uploaded. Already uploaded and still
  private with a publishAt: the schedule is cancelled (videos.update: stays private, publishAt removed), so it never goes
  public (publishAt sent null; if YouTube keeps it, moved a year ahead and left private). An already public video is
  left alone. Nothing is deleted on yt_hold alone; deleting waits for Sid's yes.
- "yt_delete": "<Sid's words and time>" next to yt_hold: Sid said yes to deleting that held upload for good (18 Dec 2026,
  "Yes delete"). It is deleted (videos.delete) only while it is private and off the schedule (no publishAt, or parked a
  year ahead), never if it is public, never if its video id also belongs to an entry without yt_hold. Deleted ids go to
  teams/yugyogii/yt_deleted.json and are never tried again; a video YouTube no longer has counts as deleted.
  Instagram/Facebook ignore yt_hold (meta_post.py), so those posts go out as queued.
- teams/yugyogii/yt_queue.json: YouTube-only entries (same fields as meta_queue.json; remakes under growth fixes 1-4),
  added only after Sid's posting OK. meta_post.py never reads it.

Sound gate (Sid, 28 Dec 2026): a video with no passed sound report is not uploaded; sound_gate.py says why, one issue is opened."""
import datetime as dt, json, os, sys, urllib.error, urllib.parse, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sound_gate  # noqa: E402

Q = "teams/yugyogii/meta_queue.json"
YQ = "teams/yugyogii/yt_queue.json"  # YouTube-only remakes (Sid's OK first); Instagram/Facebook never read it
DONE = "teams/yugyogii/yt_done.json"
AI_DONE = "teams/yugyogii/ai_label_done.json"
DELETED = "teams/yugyogii/yt_deleted.json"
API = "https://www.googleapis.com/youtube/v3"
UP = "https://www.googleapis.com/upload/youtube/v3"
CHANNEL_ID = os.environ.get("YUGYOGII_CHANNEL_ID", "")  # set in the workflow; the token must belong to this channel
UPLOAD_SCOPES = {"https://www.googleapis.com/auth/youtube", "https://www.googleapis.com/auth/youtube.force-ssl",
                 "https://www.googleapis.com/auth/youtube.upload"}
MIN_LEAD = dt.timedelta(minutes=15)
LATE_OK = dt.timedelta(hours=12)
WINDOW = dt.timedelta(hours=48)
LOCK_AFTER = dt.timedelta(minutes=10)
MAX_PER_RUN = 3
WRITE = os.environ.get("WRITE") == "1"


def now():
    return dt.datetime.now(dt.timezone.utc)


def log(*a):
    print(*a, flush=True)


def load(path, default):
    return json.load(open(path, encoding="utf-8")) if os.path.exists(path) else default


def save(path, data):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")


def call(url, data=None, headers=None, method=None, raw=False):
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        r = urllib.request.urlopen(req, timeout=600)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{method or ('POST' if data else 'GET')} {url.split('?')[0]} -> {e.code} {e.read().decode()[:400]}") from None
    return r if raw else json.load(r)


def plan(q, done, t):
    """[(entry, mode, slot)] to upload now; mode "schedule" (private + publishAt) or "public"."""
    out = []
    for e in q:
        if not e.get("video") or not e.get("yt_description") or e["id"] in done or e.get("yt_hold"):
            continue
        at = dt.datetime.fromisoformat(e["at"]).astimezone(dt.timezone.utc)
        if at - t > WINDOW:
            continue
        try:  # one bad entry must not stop the others (16 Dec: Gita carousel blocked every later Short)
            body(e, "schedule", at)
        except AssertionError as err:
            log(f"skip {e['id']}: {err}; fix the queue entry")
            print(f"::warning::yt_upload skipped {e['id']}: {err}")
            continue
        if at - t >= MIN_LEAD:
            out.append((e, "schedule", at))
        elif t - at <= LATE_OK:
            out.append((e, "public", at))
        else:
            log(f"skip {e['id']}: slot {at:%d %b %H:%MZ} is more than {LATE_OK} past; needs Sid")
    return sorted(out, key=lambda x: x[2])


def body(e, mode, at):
    title = " ".join(e["title"].split())
    desc = e["yt_description"].strip()
    assert 0 < len(title) <= 100 and "<" not in title and ">" not in title, f"bad title for {e['id']}"
    assert len(desc.encode()) <= 5000 and "<" not in desc and ">" not in desc, f"bad description for {e['id']}"
    ai = e.get("ai", True) is not False  # "ai": false only for a video with no AI visuals or voice (Sid decides)
    if ai:
        assert "AI" in desc, f"{e['id']}: description must carry the AI line"
    st = {"privacyStatus": "public", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": ai,
          "embeddable": True, "license": "youtube", "publicStatsViewable": True}
    if mode == "schedule":
        st.update(privacyStatus="private", publishAt=at.strftime("%Y-%m-%dT%H:%M:%S.000Z"))
    return {"snippet": {"title": title, "description": desc, "categoryId": "24", "defaultLanguage": "hi",
                        "defaultAudioLanguage": "hi"}, "status": st}


def token():
    r = call("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
        "client_id": os.environ["GOOGLE_CLIENT_ID"], "client_secret": os.environ["GOOGLE_CLIENT_SECRET"],
        "refresh_token": os.environ["YT_WRITE_TOKEN_YUGYOGII"], "grant_type": "refresh_token"}).encode())
    print(f"::add-mask::{r['access_token']}")
    scopes = set(r.get("scope", "").split())
    log("token scopes:", " ".join(sorted(s.rsplit("/", 1)[-1] for s in scopes)))
    if not scopes & UPLOAD_SCOPES:
        sys.exit("NOT READY: the YugYogii YouTube key has no upload permission (needs youtube.force-ssl)")
    return r["access_token"]


def channel(H):
    it = call(f"{API}/channels?part=snippet,contentDetails&mine=true", headers=H)["items"]
    cid, name = it[0]["id"], it[0]["snippet"]["title"]
    log(f"channel: {name} ({cid})")
    if CHANNEL_ID and cid != CHANNEL_ID:
        sys.exit(f"refusing: token is for {cid}, not YugYogii {CHANNEL_ID}")
    return it[0]["contentDetails"]["relatedPlaylists"]["uploads"]


def channel_titles(H, uploads, pages=10):
    titles, page = {}, ""
    for _ in range(pages):
        d = call(f"{API}/playlistItems?part=snippet&maxResults=50&playlistId={uploads}{page}", headers=H)
        for v in d.get("items", []):
            titles[" ".join(v["snippet"]["title"].split())] = v["snippet"]["resourceId"]["videoId"]
        if not d.get("nextPageToken"):
            return titles
        page = "&pageToken=" + d["nextPageToken"]
    sys.exit("refusing: uploads list longer than expected; duplicate check could not finish")


class SoundHold(Exception):
    """The video has no passed sound report; nothing was sent to YouTube."""


def upload(H, e, b):
    # Growth fix 1 (Sid, 17 Dec): a 120-170 s YouTube cut in "yt_video"; IG/FB keep the <90 s "video".
    url = e.get("yt_video") or e["video"]
    video = sound_gate.fetch(url)
    why = sound_gate.problem(url, video)
    if why:
        raise SoundHold(why)
    s = call(f"{UP}/videos?uploadType=resumable&part=snippet,status&notifySubscribers=false",
             data=json.dumps(b).encode(), method="POST", raw=True,
             headers={**H, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4",
                      "X-Upload-Content-Length": str(len(video))})
    loc = s.headers.get("Location", "")
    assert loc.startswith(f"{UP}/videos?"), "no upload session"
    out = call(loc, data=video, method="PUT", headers={**H, "Content-Type": "video/mp4"})
    return out["id"], out.get("status", {})


def thumbnail(H, vid, url):
    img = urllib.request.urlopen(url, timeout=60).read()
    if len(img) >= 2_000_000:
        return log("thumbnail skipped: cover over 2 MB")
    ctype = "image/png" if url.endswith(".png") else "image/jpeg"
    call(f"{UP}/thumbnails/set?videoId={vid}", data=img, method="POST", headers={**H, "Content-Type": ctype})
    log("thumbnail set")


def issue(title, text):
    tok, repo = os.environ.get("GITHUB_TOKEN"), os.environ.get("GITHUB_REPOSITORY")
    if not (tok and repo and WRITE):
        return log("(would open issue)", title)
    hdr = {"Authorization": f"Bearer {tok}", "Accept": "application/vnd.github+json"}
    q = urllib.parse.quote(f'repo:{repo} is:issue in:title "{title}"')
    if call(f"https://api.github.com/search/issues?q={q}", headers=hdr).get("total_count"):
        return
    call(f"https://api.github.com/repos/{repo}/issues", data=json.dumps({"title": title, "body": text}).encode(),
         method="POST", headers={**hdr, "Content-Type": "application/json"})
    log("alert issue opened:", title)


def lock_check(H, q, done, t):
    due = {done[e["id"]]: e for e in q if e["id"] in done and not e.get("yt_hold") and
           t - dt.datetime.fromisoformat(e["at"]).astimezone(dt.timezone.utc) > LOCK_AFTER}
    ids = list(due)[-50:]
    if not ids:
        return
    for v in call(f"{API}/videos?part=status&id={','.join(ids)}", headers=H).get("items", []):
        st = v["status"]
        if st.get("privacyStatus") != "public":
            e = due[v["id"]]
            log(f"LOCKED? {e['id']} {v['id']} is {st.get('privacyStatus')} after its slot")
            issue(f"YouTube upload locked private: {e['id']}",
                  f"{e['id']} ({v['id']}) was uploaded by yugyogii-youtube.yml for {e['at']} and is still "
                  f"{st.get('privacyStatus')} (upload status {st.get('uploadStatus')}). If YouTube locked it, the Google "
                  "API project needs YouTube's audit; until then post it from YouTube Studio.")


PARKED_AFTER = dt.timedelta(days=300)  # a publishAt this far out is our own "parked" mark, not a real slot


def unschedule(H, q, done, t=None):
    """Cancel the YouTube schedule of uploaded entries marked yt_hold, so they never go public. Never deletes.
    First try: privacyStatus private with publishAt null. YouTube keeps publishAt when the field is left out (seen live
    17 Dec 2026), and if it keeps it even when sent null, the video is parked instead: still private, publishAt moved a
    year ahead, so nobody sees it and deleting it (Sid's yes) or re-dating it stays open."""
    t = t or now()
    held = {done[e["id"]]: e for e in q if e.get("yt_hold") and e["id"] in done}
    if not held:
        return
    for v in call(f"{API}/videos?part=status&id={','.join(list(held)[:50])}", headers=H).get("items", []):
        e, st = held[v["id"]], v["status"]
        pa = st.get("publishAt")
        if st.get("privacyStatus") == "public":
            log(f"hold {e['id']}: {v['id']} is already public; left alone (needs Sid)")
            continue
        if st.get("privacyStatus") != "private" or not pa or \
                dt.datetime.fromisoformat(pa.replace("Z", "+00:00")) - t > PARKED_AFTER:
            log(f"hold {e['id']}: {v['id']} already off the schedule ({st.get('privacyStatus')}, publishAt {pa})")
            continue
        keep = {k: st[k] for k in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids",
                                   "containsSyntheticMedia") if k in st}
        keep["privacyStatus"] = "private"
        if not WRITE:
            log(f"would unschedule {e['id']}: {v['id']} (was publishAt {pa})")
            continue
        try:
            out = call(f"{API}/videos?part=status", data=json.dumps({"id": v["id"], "status": {**keep, "publishAt": None}}).encode(),
                       method="PUT", headers={**H, "Content-Type": "application/json"})["status"]
            if out.get("publishAt"):
                park = (t + dt.timedelta(days=365)).strftime("%Y-%m-%dT%H:%M:%S.000Z")
                out = call(f"{API}/videos?part=status", data=json.dumps({"id": v["id"], "status": {**keep, "publishAt": park}}).encode(),
                           method="PUT", headers={**H, "Content-Type": "application/json"})["status"]
        except RuntimeError as err:
            log(f"UNSCHEDULE FAILED {e['id']}: {v['id']}: {err}")
            print(f"::error::could not unschedule {e['id']} ({v['id']}); it may still publish at {pa}")
            continue
        if out.get("privacyStatus") == "private" and (not out.get("publishAt") or out["publishAt"] != pa and
                                                       dt.datetime.fromisoformat(out["publishAt"].replace("Z", "+00:00")) - t > PARKED_AFTER):
            log(f"UNSCHEDULED {e['id']}: {v['id']} private, publishAt {out.get('publishAt') or 'removed'} (was {pa}); "
                f"reason: {e['yt_hold']}")
        else:
            log(f"UNSCHEDULE FAILED {e['id']}: {v['id']} came back {out}")
            print(f"::error::could not unschedule {e['id']} ({v['id']}); it may still publish at {pa}")


def keep_schedule(H, q, done, t=None):
    """Report every recent upload's status, and put back a lost schedule (22 Dec 2026: two approved re-cuts were found
    private with no publishAt). An uploaded, not-held entry whose slot is 15+ min ahead and that is private with a
    publishAt other than its slot gets publishAt = slot again; nothing is made public here and nothing is deleted."""
    t = t or now()
    recent = {}
    for e in q:
        if e["id"] in done:
            at = dt.datetime.fromisoformat(e["at"]).astimezone(dt.timezone.utc).replace(microsecond=0)
            if -dt.timedelta(days=3) < at - t < WINDOW + dt.timedelta(days=1):
                recent[done[e["id"]]] = (e, at)
    if not recent:
        return
    for v in call(f"{API}/videos?part=status&id={','.join(list(recent)[:50])}", headers=H).get("items", []):
        (e, at), st = recent[v["id"]], v["status"]
        pa = st.get("publishAt")
        log(f"status {e['id']}: {v['id']} {st.get('privacyStatus')} publishAt={pa} upload={st.get('uploadStatus')}"
            f" slot={at:%Y-%m-%dT%H:%MZ}{' held' if e.get('yt_hold') else ''}")
        if e.get("yt_hold") or st.get("privacyStatus") != "private" or at - t <= dt.timedelta(minutes=15):
            continue
        want = at.strftime("%Y-%m-%dT%H:%M:%S.000Z")
        if pa and dt.datetime.fromisoformat(pa.replace("Z", "+00:00")) == at:
            continue
        if not WRITE:
            log(f"would reschedule {e['id']}: {v['id']} publishAt {pa} -> {want}")
            continue
        keep = {k: st[k] for k in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids",
                                   "containsSyntheticMedia") if k in st}
        # YouTube never returns the AI label on a read, and an update that leaves it out can clear it: always send it
        keep["containsSyntheticMedia"] = e.get("ai", True) is not False
        try:
            out = call(f"{API}/videos?part=status", data=json.dumps({"id": v["id"], "status": {**keep, "privacyStatus": "private",
                       "publishAt": want}}).encode(), method="PUT", headers={**H, "Content-Type": "application/json"})["status"]
        except RuntimeError as err:
            log(f"RESCHEDULE FAILED {e['id']}: {v['id']}: {err}")
            print(f"::error::could not put back the schedule of {e['id']} ({v['id']})")
            continue
        log(f"RESCHEDULED {e['id']}: {v['id']} {out.get('privacyStatus')} publishAt={out.get('publishAt')} (was {pa})"
            f" AI label={out.get('containsSyntheticMedia')}")


def delete_held(H, q, done, t=None):
    """Delete, for good, held uploads that Sid said yes to deleting (yt_delete). Only private, off-schedule videos."""
    t = t or now()
    gone = load(DELETED, {})
    keep_ids = {done[e["id"]] for e in q if not e.get("yt_hold") and e["id"] in done}
    marked = {done[e["id"]]: e for e in q if e.get("yt_hold") and e.get("yt_delete") and e["id"] in done
              and done[e["id"]] not in gone}
    for vid in [v for v in marked if v in keep_ids]:
        log(f"delete {marked.pop(vid)['id']}: {vid} also belongs to an entry without yt_hold; not deleted")
    if not marked:
        return
    seen = {v["id"]: v["status"] for v in call(f"{API}/videos?part=status&id={','.join(list(marked)[:50])}",
                                               headers=H).get("items", [])}
    for vid, e in marked.items():
        st = seen.get(vid)
        if st is None:
            log(f"delete {e['id']}: {vid} is no longer on YouTube; recorded as deleted")
        else:
            pa = st.get("publishAt")
            if st.get("privacyStatus") != "private" or (pa and dt.datetime.fromisoformat(pa.replace("Z", "+00:00")) - t
                                                         <= PARKED_AFTER):
                log(f"delete {e['id']}: {vid} is {st.get('privacyStatus')} with publishAt {pa}; not deleted (needs Sid)")
                continue
            if not WRITE:
                log(f"would delete {e['id']}: {vid} (private, publishAt {pa or 'none'}); Sid: {e['yt_delete']}")
                continue
            try:
                call(f"{API}/videos?id={vid}", method="DELETE", headers=H, raw=True)
            except RuntimeError as err:
                if " -> 404 " not in str(err):
                    log(f"DELETE FAILED {e['id']}: {vid}: {err}")
                    print(f"::error::could not delete {e['id']} ({vid})")
                    continue
            log(f"DELETED {e['id']}: {vid} (was private, publishAt {pa or 'none'}); Sid: {e['yt_delete']}")
        if WRITE:
            gone[vid] = {"id": e["id"], "at": t.strftime("%Y-%m-%dT%H:%M:%SZ"), "sid": e["yt_delete"]}
            save(DELETED, gone)


def main():
    if not os.environ.get("YT_WRITE_TOKEN_YUGYOGII"):
        sys.exit(print("YT_WRITE_TOKEN_YUGYOGII not set; nothing to do") or 0)
    t = now()
    q, done, ai_done = load(Q, []) + load(YQ, []), load(DONE, {}), load(AI_DONE, [])
    ids = [e["id"] for e in q]
    assert len(ids) == len(set(ids)), "an id is in both meta_queue.json and yt_queue.json"
    todo = plan(q, done, t)
    log(f"{'WRITE' if WRITE else 'DRY RUN'}: {len(todo)} to upload:",
        ", ".join(f"{e['id']} ({m} {a:%d %b %H:%MZ})" for e, m, a in todo) or "none")
    H = {"Authorization": f"Bearer {token()}"}
    uploads = channel(H)
    unschedule(H, q, done)
    keep_schedule(H, q, done, t)
    delete_held(H, q, done)
    lock_check(H, q, done, t)
    if not todo:
        return
    titles = channel_titles(H, uploads)
    n = 0
    for e, mode, at in todo:
        b = body(e, mode, at)
        if b["snippet"]["title"] in titles:
            log(f"skip {e['id']}: same title already on the channel ({titles[b['snippet']['title']]})")
            continue
        if n >= MAX_PER_RUN:
            log(f"later: {e['id']} (at most {MAX_PER_RUN} uploads a run)")
            continue
        if not WRITE:
            log("would upload:", json.dumps({"id": e["id"], **b}, ensure_ascii=False))
            n += 1
            continue
        try:
            vid, st = upload(H, e, b)
        except SoundHold as err:
            log(f"SOUND CHECK, not uploaded: {e['id']}: {err}")
            issue(f"Not uploaded, sound check: {e['id']}", f"{e['id']} ({e['at']}) was not uploaded to YouTube: {err}.\n\n"
                  "It uploads by itself once its report passes. How: tools/yugyogii/sound_check.py.")
            continue
        except RuntimeError as err:
            log(f"upload failed: {e['id']}: {err}")
            if "quotaExceeded" in str(err) or "uploadLimitExceeded" in str(err):
                break
            continue
        n += 1
        done[e["id"]] = vid
        if vid not in ai_done:  # labelled here (or "ai": false), so ai_label.py leaves it alone
            ai_done.append(vid)
        save(DONE, done)
        save(AI_DONE, ai_done)
        log(f"UPLOADED {e['id']}: {vid} {st.get('privacyStatus')} publishAt={st.get('publishAt')} "
            f"ai_label={st.get('containsSyntheticMedia')}")
        if (st.get("privacyStatus") or "private") != b["status"]["privacyStatus"] or \
                (mode == "schedule" and not st.get("publishAt")):
            issue(f"YouTube upload locked private: {e['id']}",
                  f"{e['id']} ({vid}) came back {st.get('privacyStatus')} without its schedule right after upload.")
        if e.get("cover"):
            try:
                thumbnail(H, vid, e["cover"])
            except RuntimeError as err:
                log("thumbnail not set (set_thumbs.py retries):", err)


if __name__ == "__main__":
    main()
