"""Missed-slot alert (traction plan, Sid 14 Dec 2026).

Finds approved entries in teams/yugyogii/meta_queue.json whose slot passed 20+ minutes ago (and less than 6 h ago,
the poster's own cut-off) but are not marked posted on both Instagram and Facebook. For each one it starts the
existing posting workflow once (its duplicate check stops double posts) and opens one GitHub issue, so Sid gets a
notification. It never edits the queue or anything already posted.

Usage: python tools/yugyogii/slot_alert.py [--now ISO] [--queue PATH] [--dry]
"""
import argparse, datetime as dt, json, os, sys, urllib.request

GRACE = dt.timedelta(minutes=20)
WINDOW = dt.timedelta(hours=6)


def overdue(items, now):
    out = []
    for x in items:
        at = dt.datetime.fromisoformat(x["at"])
        done = x.get("done") or {}
        if done.get("ig") and done.get("fb"):
            continue
        if now - WINDOW <= at <= now - GRACE:
            missing = [p for p in ("ig", "fb") if not done.get(p)]
            out.append((x["id"], x["at"], missing))
    return out


def gh(method, path, body=None):
    req = urllib.request.Request(
        f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}{path}", method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}", "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        txt = r.read()
        return json.loads(txt) if txt else {}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--now")
    ap.add_argument("--queue", default="teams/yugyogii/meta_queue.json")
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args()
    now = dt.datetime.fromisoformat(a.now) if a.now else dt.datetime.now(dt.timezone.utc)
    late = overdue(json.load(open(a.queue, encoding="utf-8")), now)
    if not late:
        print("all slots on time")
        return 0
    for i, at, missing in late:
        print(f"MISSED SLOT: {i} at {at}, not posted on {', '.join(missing)}")
    if a.dry:
        return 1
    try:  # one re-run of the existing poster; its live-reel check prevents a second copy
        gh("POST", "/actions/workflows/yugyogii-meta.yml/dispatches", {"ref": "main"})
        print("started yugyogii-meta.yml once")
    except Exception as e:
        print("could not start the poster:", e)
    open_titles = {x["title"] for x in gh("GET", "/issues?state=open&per_page=100")}
    for i, at, missing in late:
        title = f"Missed slot: {i} ({at})"
        if title in open_titles:
            continue
        gh("POST", "/issues", {"title": title, "body":
            f"The {at} slot for `{i}` is past by 20+ minutes and is not posted on {', '.join(missing)}.\n\n"
            "The alert started the Instagram/Facebook posting workflow once. If this issue is still open after the next "
            "run, post by hand or re-date the entry. Close this issue once it is posted."})
        print("opened issue:", title)
    return 1


if __name__ == "__main__":
    sys.exit(main())
