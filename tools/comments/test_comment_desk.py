"""Offline test for comment_desk (no network). Run from the repo root: python tools/comments/test_comment_desk.py"""
import datetime as dt, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import comment_desk as c  # noqa: E402

D = json.loads(pathlib.Path("teams/yugyogii/comments/desk.json").read_text(encoding="utf-8"))
CASES = {  # comment -> (pile, reply set or None = any)
    "जय श्री राम 🙏🙏": ("everyday", "ram"), "Jai Shree Raaam": ("everyday", "ram"), "हरे राम हरे कृष्ण": ("everyday", "krishna"), "Hare Ram": ("everyday", "ram"),
    "जय बजरंगबली की जय": ("everyday", "hanuman"), "Har Har Mahadev 🔱": ("everyday", "shiv"), "ॐ नमः शिवाय।": ("everyday", "shiv"),
    "Radhe Radhe": ("everyday", "krishna"), "जय माँ दुर्गा": ("everyday", "devi"), "गणपति बप्पा मोरया": ("everyday", "ganesh"),
    "बहुत सुंदर कथा 🙏": ("everyday", "praise"), "बढ़िया जानकारी": ("everyday", "praise"), "Niceee video": ("everyday", "praise"),
    "धन्यवाद जी": ("everyday", "thanks"), "1": ("everyday", "answer"), "हाँ": ("everyday", "answer"), "नहीं जी": ("everyday", "answer"),
    "🙏❤️🚩": ("everyday", "emoji"), "जय हो": ("everyday", "hello"),
    "Jay shanidev": ("everyday", "shani"), "Om shani dev 🙏🙏": ("everyday", "shani"), "Jai parshuram🙏🏻": ("everyday", "parshuram"),
    "#Jaihanuman #jai Shree Ram 🚩": ("everyday", "hanuman"), "JaiShreeKrishna": ("everyday", "krishna"), "Billi": ("other", None), "#follow4follow": ("other", None),
    "1️⃣": ("everyday", "answer"), "जय श्रीराम": ("everyday", "ram"), "ॐ नमो भगवते वासुदेवाय": ("everyday", "krishna"),
    # the Reviewer's finds, 28 Dec 2026
    "भाई की माँ": ("other", None), "sir ki ma": ("other", None), "har har namo": ("other", None), "hey ram": ("other", None), "अच्छा जी": ("other", None),
    "is this good": ("other", None), 'great "information"': ("other", None), "har video best": ("other", None), "हर भाई": ("other", None),
    "mere channel ke liye video banao, kitna loge": ("business", None), "shoutout doge": ("business", None), "marne ka man hai": ("sensitive", None),
    "wanna die": ("sensitive", None), "robotic voice": ("asks_ai", None), "check my channel": ("other", "looks like spam"),
    # one unknown word, a doubt or a complaint is Sid's
    "ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ": ("other", None), "जानकारी नहीं है": ("other", None), "गलत जानकारी": ("other", None), "बहुत अच्छा नहीं": ("other", None),
    "जय भीम": ("other", None), "जय स्वामीनारायण": ("other", None), "राम नाम सत्य है": ("other", None), "हा हा हा": ("other", None),
    "😂😂": ("other", None), "🙏😡": ("other", None), "nice 👎": ("other", None), "यह किस पुराण में लिखा है?": ("other", "question"),
    "nice video?": ("other", "question"), "": ("other", None), "ram @friend": ("other", None), "very bad": ("other", None),
    "यह AI से बना है": ("asks_ai", None), "Is this a real voice?": ("asks_ai", None), "are you a bot": ("asks_ai", None),
    "मैं मरना चाहता हूँ": ("sensitive", None), "जय श्री राम i want to die": ("sensitive", None),
    "Collab?": ("business", None), "Paid promotion ke liye DM karein": ("business", None), "Send me your rates": ("business", None),
    "Promote your video, check my page": ("business", "looks like spam too"), "sub4sub": ("no_reply", "spam"), "@a_b @c": ("no_reply", "only tags a friend"),
    "गीता": ("no_reply", None), "चूतिया": ("no_reply", "abuse"),
}
for text, (pile, kind) in CASES.items():
    got = c.sort(text, D)
    assert got[0] == pile and (kind is None or got[1] == kind), (text, got)
assert set(D["replies"]) == set(D["words"]) - {"filler"} | {"emoji"}
for k, rs in D["replies"].items():  # each reply set: no doubles, no links or handles, short
    assert len(set(rs)) == len(rs) and all(len(r) <= 60 and "http" not in r and "@" not in r for r in rs), k
assert c.redact("call +91 98765 43210 or a.b@x.com @me http://x.y/z") == "call [number] or [mail] [tag] [link]"

NOW = dt.datetime(2026, 12, 28, 12, tzinfo=dt.timezone.utc)
N = [0]


def m(text, hours, ours=False):
    N[0] += 1
    return {"id": f"m{N[0]}", "text": text, "at": NOW - dt.timedelta(hours=hours), "ours": ours, "link": "L"}


def th(*msgs, post="p1", platform="YouTube"):
    return {"platform": platform, "top": msgs[0]["id"], "post": "t", "post_id": post, "msgs": list(msgs)}


def run(*threads, approved=()):
    return c.plan(list(threads), D, list(approved), NOW)


p, w, n = run(th(m("जय श्री राम", 1)))
assert len(p) == 1 and p[0]["reply"] in D["replies"]["ram"] and not w
assert run(th(m("जय श्री राम", 5), m("राम राम जी 🙏", 4, True)))[0] == []  # answered: never twice
late = m("जय श्री राम", 1)
assert c.plan([th(late)], D, [], NOW, [late["id"]])[0] == []  # just answered, the platform doesn't show it yet
assert run(th(m("आपका जवाब?", 5, True)))[0] == []  # our own comment
p, w, n = run(th(m("आपका जवाब? 1 या 2", 9, True), m("1", 5), m("2", 4)))  # viewers under our first comment: one reply, not one each
assert len(p) == 1 and p[0]["reply"] in D["replies"]["answer"]
assert run(th(m("जय श्री राम", 9), m("राम राम जी 🙏", 8, True), m("धन्यवाद", 7)))[0] == []  # no endless back and forth
p, w, n = run(th(m("जय श्री राम", 9), m("राम राम जी 🙏", 8, True), m("यह कहाँ लिखा है", 7)))
assert p == [] and len(w) == 1  # a new point after our reply still reaches Sid
assert run(th(m("जय श्री राम", 24 * 4)))[0] == [] and run(th(m("यह कहाँ लिखा है", 24 * 8)))[1] == []  # old
p, _, _ = run(*[th(m("बहुत सुंदर", 1)) for _ in range(9)])
assert len({x["reply"] for x in p}) == len(p) == len(D["replies"]["praise"])  # never the same words twice under one video
p, _, _ = run(*[th(m("बहुत सुंदर", 1), post=f"p{i}") for i in range(30)])
assert len(p) == c.RUN_CAP
ours_today = [th(m("जय", 5), m("आभार", 4, True), post=f"q{i}") for i in range(c.DAY_CAP)]
assert run(th(m("जय श्री राम", 1)), *ours_today)[0] == []  # daily cap
q = m("यह कहाँ लिखा है", 2)
ok = {"comment_id": q["id"], "comment": q["text"], "reply": "वाल्मीकि रामायण में।", "ok": "x"}
p, w, _ = run(th(q), approved=[ok])
assert [x["reply"] for x in p] == ["वाल्मीकि रामायण में।"] and not w
assert run(th({**q, "text": "कुछ और"}), approved=[ok])[0] == []  # the viewer edited the comment after Sid's OK
assert run(th(q), approved=[{**ok, "reply": None}])[:2] == ([], [])
s = run(th(m("मैं मरना चाहता हूँ", 1)))[1][0]
assert "मरना" not in s["comment"]
b = run(th(m("Paid collab?", 1)))
assert b[0] == [] and b[1][0]["pile"] == "business"
# a busy thread under our first comment: the everyday answer goes out, and the other three stay on Sid's list on the next run too
busy = [m("आपका जवाब? 1 या 2", 9, True), m("1", 5), m("Paid collab?", 5), m("यह कहाँ लिखा है", 5), m("मैं मरना चाहता हूँ", 5)]
p, w, _ = run(th(*busy))
assert len(p) == 1 and len(w) == 3
p, w, _ = run(th(*busy, m(p[0]["reply"], 1, True)))
assert p == [] and len(w) == 3
assert run(th(q), approved=[{**ok, "ok": ""}])[0] == []  # no record of Sid's yes, no post
assert run({**th(m("जय श्री राम", 1)), "partial": True})[0] == []  # YouTube didn't show every reply
print("ok", len(CASES), "comments,", sum(map(len, D["replies"].values())), "replies, set", c.sha(D["replies"]))
