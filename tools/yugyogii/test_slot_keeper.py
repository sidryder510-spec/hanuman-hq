"""Offline test for slot_keeper.py: fake clock, no GitHub.  python tools/yugyogii/test_slot_keeper.py"""
import datetime as dt, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import slot_keeper as k

U = dt.timezone.utc


def run(meta, yt, start):
    clock, sent = [start], []
    k.queue = lambda path=k.Q: meta if path == k.Q else yt
    k.dispatch = lambda wf: sent.append((clock[0], wf))
    k.log = lambda *a: None

    def sleep(s):
        clock[0] += dt.timedelta(seconds=s)
    k.main(start, lambda: clock[0], sleep)
    return [(int((t - start).total_seconds() // 60), wf.removeprefix("yugyogii-").removesuffix(".yml")) for t, wf in sent]


start = dt.datetime(2027, 1, 1, 7, 0, tzinfo=U)  # 12:30 IST
at = "2027-01-01T13:00:00+05:30"
# YouTube-only slot: thumbs at +12 and +40 min, and no Instagram/Facebook post run
sent = run([], [{"id": "y", "at": at}, {"id": "held", "at": "2027-01-01T14:00:00+05:30", "yt_hold": "x"}], start)
assert [w for _, w in sent] == ["thumbs", "comments"] * 2 and 42 <= sent[0][0] <= 47 and 70 <= sent[2][0] <= 75, sent
# Same time as a reel: one pair of thumbs runs, not two; the reel is posted as before
done = {"ig": "1", "fb": "1"}
m = {"id": "m", "at": at}
sent = run([m], [{"id": "y", "at": at}], start)
assert [w for _, w in sent].count("thumbs") == 2 and [w for _, w in sent][:2] == ["meta", "youtube"], sent
# Nothing ahead: stops at once
assert run([{**m, "done": done}], [{"id": "y", "at": "2026-12-31T07:30:00+05:30"}], start) == []
print("slot keeper: ok")
