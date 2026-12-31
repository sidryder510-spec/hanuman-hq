"""Start the YugYogii Instagram/Facebook poster at each queued slot, because GitHub's own cron for it fires only about
twice a day (seen 12-14 Dec 2026). Changes nothing about what or where we post: it only dispatches the existing
yugyogii-meta.yml (which posts entries of teams/yugyogii/meta_queue.json whose "at" has come and that are not done),
yugyogii-youtube.yml (direct YouTube uploads, 15 Dec 2026) and then yugyogii-thumbs.yml twice (YouTube thumbnail, first comment, AI label after Buffer publishes the Short).
YouTube-only slots (teams/yugyogii/yt_queue.json, from 1 Jan 2027 at other hours than Instagram/Facebook) get the same two thumbs runs.
Runs inside one job for up to RUN_LIMIT, re-reading the queue from main every few minutes (so new entries are seen),
then dispatches itself again while undone future entries remain. Added 14 Dec 2026 for Sid's "Post both"."""
import datetime as dt, json, os, subprocess, sys, time, urllib.request

Q = "teams/yugyogii/meta_queue.json"
YQ = "teams/yugyogii/yt_queue.json"
RUN_LIMIT = dt.timedelta(hours=5, minutes=40)
LATE_OK = dt.timedelta(minutes=45)       # a slot this late is still posted (e.g. keeper started after it)
THUMBS_AFTER = (dt.timedelta(minutes=12), dt.timedelta(minutes=40))
RECHECK_AFTER = dt.timedelta(minutes=15)  # poster re-run once if the entry is still not done
REPO = os.environ.get("GITHUB_REPOSITORY", "")
TOKEN = os.environ.get("GITHUB_TOKEN", "")
DRY = os.environ.get("DRY_RUN") == "1"


def now():
    return dt.datetime.now(dt.timezone.utc)


def log(*a):
    print(now().strftime("%H:%M:%SZ"), *a, flush=True)


def queue(path=Q):
    if DRY:
        return json.load(open(path))
    subprocess.run(["git", "fetch", "-q", "origin", "main"], check=True)
    return json.loads(subprocess.run(["git", "show", f"origin/main:{path}"], check=True, capture_output=True, text=True).stdout)


def done(e):
    d = e.get("done") or {}
    return bool(d.get("ig") and d.get("fb"))


def pending(q):
    """Undone entries with their slot time, earliest first."""
    out = [(dt.datetime.fromisoformat(e["at"]).astimezone(dt.timezone.utc), e["id"]) for e in q if not done(e)]
    return sorted(out)


def yt_slots(q):
    """YouTube slots; YouTube publishes these by itself, so they only need the thumbs runs."""
    return [(dt.datetime.fromisoformat(e["at"]).astimezone(dt.timezone.utc), e["id"]) for e in q if not e.get("yt_hold")]


def dispatch(wf):
    log("dispatch", wf)
    if DRY:
        return
    req = urllib.request.Request(f"https://api.github.com/repos/{REPO}/actions/workflows/{wf}/dispatches",
                                 data=json.dumps({"ref": "main"}).encode(), method="POST",
                                 headers={"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json"})
    try:
        urllib.request.urlopen(req, timeout=30)
    except Exception as e:  # one failed dispatch must not stop the other slots
        log("dispatch failed:", wf, e)


def main(start=None, clock=now, sleep=time.sleep):
    start = start or clock()
    tasks = []      # (when, kind, entry id)
    handled = set()
    while True:
        t = clock()
        try:
            q, yts = queue(), yt_slots(queue(YQ))
        except Exception as e:
            log("queue read failed:", e)
            sleep(60)
            continue
        for at, eid in pending(q):
            if eid in handled or at > t or t - at > LATE_OK:
                continue
            handled.add(eid)
            dispatch("yugyogii-meta.yml")
            dispatch("yugyogii-youtube.yml")  # uploads the next 48 h of YouTube Shorts (scheduled) and any due now
            tasks += [(at + d, "thumbs", eid) for d in THUMBS_AFTER] + [(t + RECHECK_AFTER, "recheck", eid)]
        for at, eid in yts:
            if eid in handled or at > t or t - at > LATE_OK:
                continue
            handled.add(eid)
            have = {(w, k) for w, k, _ in tasks}  # an Instagram/Facebook slot at the same time already brings these
            tasks += [(at + d, "thumbs", eid) for d in THUMBS_AFTER if (at + d, "thumbs") not in have]
        for task in sorted(tasks):
            when, kind, eid = task
            if when > t:
                continue
            tasks.remove(task)
            if kind == "thumbs":
                dispatch("yugyogii-thumbs.yml")
                dispatch("yugyogii-comments.yml")  # comment desk (Sid, 28 Dec 2026)
            elif not any(e["id"] == eid and done(e) for e in q):
                log("still not posted:", eid)
                dispatch("yugyogii-meta.yml")
            else:
                log("posted:", eid)
        future = [at for at, eid in pending(q) + yts if eid not in handled and at > t]
        if not tasks and not future:
            log("nothing left to watch")
            return 0
        if t - start >= RUN_LIMIT:
            if future or tasks:
                log("time limit reached; handing over to a new run")
                dispatch("yugyogii-slot-keeper.yml")
            return 0
        nxt = min([w for w, _, _ in tasks] + future + [start + RUN_LIMIT])
        sleep(max(5, min(300, (nxt - t).total_seconds() + 20)))


if __name__ == "__main__":
    sys.exit(main())
