#!/usr/bin/env python3
"""Swap a queued reel for its re-cut, only after Sid's yes (Sid 21 Dec: new rules till 26 Dec).

    python tools/yugyogii/swap_recut.py <queued-id> <recut-episode-id> "<Sid's words and time>"

Instagram/Facebook: the meta_queue.json entry keeps its slot, captions and first comment; only `video` points to the re-cut.
YouTube: if the queued entry has a YouTube copy (yt_description), the old upload gets yt_hold (yt_upload.py makes it private,
never deletes) and a yt_queue.json entry for the re-cut takes the same slot with the re-cut's PUBLISH_PACK title and
description (read from <recut>/yt.json); thumbs.json gets the first comment + cover for the new title, and the old thumbs
item is closed so it never comments on the private copy. Reel already posted, slot passed or no passed sound report: refuses.
"""
import datetime as dt
import json
import pathlib
import sys

import sound_gate

ROOT = pathlib.Path(__file__).resolve().parents[2]
Y = ROOT / "teams/yugyogii"
MEDIA = "https://raw.githubusercontent.com/sidryder510-spec/hanuman-hq/media/yugyogi/"


def dump(path, data):
    """Write JSON with the file's own indent, so diffs stay small."""
    lines = path.read_text().splitlines()
    ind = len(lines[1]) - len(lines[1].lstrip(" ")) if len(lines) > 1 else 1
    path.write_text(json.dumps(data, ensure_ascii=False, indent=ind or 1) + "\n")


def main(qid, rid, ok):
    mq = json.loads((Y / "meta_queue.json").read_text())
    e = next(x for x in mq if x["id"] == qid)
    slot = dt.datetime.fromisoformat(e["at"])
    assert slot > dt.datetime.now(dt.timezone.utc) + dt.timedelta(minutes=20), "slot too close or passed"
    assert not any(e.get("done", {}).get(k) for k in ("ig", "fb")), "already posted"
    why = sound_gate.problem(MEDIA + f"{rid}-puppet.mp4", folder=Y / "sound")
    assert not why, f"sound check: {why}"
    e["video_original"] = e["video"]
    e["video"] = MEDIA + f"{rid}-puppet.mp4"
    e["note"] = e.get("note", "") + f"; re-cut {rid} swapped in on Sid's OK ({ok})"
    if e.get("yt_description") and not e.get("yt_hold"):  # held entries are FB/IG only
        yt = json.loads((Y / "episodes" / rid / "yt.json").read_text())
        e["yt_hold"] = f"{ok} - replaced on YouTube by {rid} (re-cut, 9/10)"
        yq = json.loads((Y / "yt_queue.json").read_text())
        assert not any(x["id"] == rid for x in yq), "already in yt_queue"
        yq.append({"id": rid, "at": e["at"], "video": e["video"], "cover": e["cover"], "title": yt["title"],
                   "yt_description": yt["yt_description"], "first_comment": e["first_comment"], "done": {},
                   "note": f"re-cut of {qid}; Sid approved ({ok}); reviewer 9/10; YouTube direct upload"})
        dump(Y / "yt_queue.json", yq)
        th = json.loads((Y / "thumbs.json").read_text())
        for t in th:
            if t.get("note", "").startswith(qid + ":") and not t.get("done"):
                t["done"] = True
                t["note"] += f"; closed: replaced by {rid} on YouTube"
        sub = "\nरोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, चैनल सब्सक्राइब कीजिए 🔔"
        th.append({"match": yt["match"], "image": e["cover"], "first_comment": e["first_comment"] + sub, "done": False,
                   "note": f"{rid}: re-cut of {qid}, {e['at']}; Sid approved ({ok}); reviewer 9/10; YouTube direct upload"})
        dump(Y / "thumbs.json", th)
    dump(Y / "meta_queue.json", mq)
    print("swapped", qid, "->", rid)


if __name__ == "__main__":
    main(*sys.argv[1:4])
