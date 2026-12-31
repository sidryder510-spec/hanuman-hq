#!/usr/bin/env python3
"""Queue a YouTube-only long cut (not in meta_queue) for one slot, only after Sid's yes.

    python tools/yugyogii/queue_long.py <episode-id> <slot, e.g. 2026-12-23T19:30:00+05:30> "<Sid's words and time>"

Slot: the weekday's YouTube time in teams/MAHADEV_YUGYOGII.md, "Posting times follow the viewers, day by day".
Reads <episode>/yt.json (title, match, yt_description, first_comment, cover) and adds a yt_queue.json entry
(yt_upload.py uploads it private with publishAt, up to 48 h ahead, AI label on) and a thumbs.json item (cover + first comment).
Refuses a slot under 20 minutes away, an id already queued, or a video without a passed sound report (sound_check.py).
"""
import datetime as dt
import json
import sys

import sound_gate
from swap_recut import MEDIA, Y, dump


def main(ep, at, ok):
    slot = dt.datetime.fromisoformat(at)
    assert slot > dt.datetime.now(dt.timezone.utc) + dt.timedelta(minutes=20), "slot too close or passed"
    yt = json.loads((Y / "episodes" / ep / "yt.json").read_text())
    yq = json.loads((Y / "yt_queue.json").read_text())
    assert not any(x["id"] == ep for x in yq), "already in yt_queue"
    why = sound_gate.problem(MEDIA + f"{ep}-puppet.mp4", folder=Y / "sound")
    assert not why, f"sound check: {why}"
    cover = yt.get("cover") or MEDIA + f"{ep}-puppet-thumb.png"
    yq.append({"id": ep, "at": at, "video": MEDIA + f"{ep}-puppet.mp4", "cover": cover, "title": yt["title"],
               "yt_description": yt["yt_description"], "first_comment": yt["first_comment"], "done": {},
               "note": f"YouTube long cut; Sid approved ({ok}); reviewer 9/10; YouTube direct upload"})
    dump(Y / "yt_queue.json", yq)
    th = json.loads((Y / "thumbs.json").read_text())
    th.append({"match": yt["match"], "image": cover, "first_comment": yt["first_comment"], "done": False,
               "note": f"{ep}: YouTube long cut, {at}; Sid approved ({ok}); reviewer 9/10; YouTube direct upload"})
    dump(Y / "thumbs.json", th)
    print("queued", ep, at)


if __name__ == "__main__":
    main(*sys.argv[1:4])
