"""Offline test for telegram_report.build on the repo's real 28 Dec 2026 files. Run from the repo root."""
import datetime as dt, html, os, re, sys, tempfile, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import telegram_report as tr

NOW, DAY = dt.datetime(2026, 12, 28, 10, 0, tzinfo=dt.timezone.utc), dt.date(2026, 12, 28)
queue = tr.load(tr.QUEUE, [])


def shape(text):
    assert len(text) < 4096, len(text)  # Telegram's limit
    pres = re.findall(r"<pre>(.*?)</pre>", text, re.S)
    assert len(pres) == 2
    for p in pres:
        lines = html.unescape(p).split("\n")
        assert {len(x) for x in lines} == {28}, lines  # lines up, and narrow enough for a phone
        assert not re.search(r"[\u0900-\u097f]", p), "Hindi would break the columns"
    assert re.sub(r"</?(b|i|pre)>", "", text).count("<") == 0, "only Telegram tags"


text, fresh = tr.build(DAY, queue, NOW)
shape(text)
assert fresh and "⚠️" not in text
assert re.search(r"^7 days +2108 +3325 +389$", text, re.M) and re.search(r"^Week prior +3294 +2364 +352$", text, re.M), text
assert "YouTube best: मरते रावण" in text and "small sample" in text and "3 of 20 videos out, 1 past 600" in text

# One platform's pull missing today: says so, falls back to the last day it has, and does not count as fresh.
real = tr.day_file
tr.day_file = lambda d, k: None if k == "yt" and d == DAY else real(d, k)
text, fresh = tr.build(DAY, queue, NOW)
shape(text)
assert not fresh and "⚠️ YouTube: today’s numbers are missing, these are from 27 Dec." in text
tr.day_file = lambda d, k: None if k == "meta" else real(d, k)  # nothing at all from Meta
text, fresh = tr.build(DAY, queue, NOW)
shape(text)
assert not fresh and "Instagram and Facebook: no numbers in the last 8 days" in text and re.search(r"^7 days +2108 +- +-$", text, re.M), text
tr.day_file = real
text, _ = tr.build(dt.date(2027, 1, 12), queue, NOW + dt.timedelta(days=15))  # recipe line ends on the read day
assert "recipe" not in text

# Sends once a day, only on Telegram's ok, and only when both pulls have landed.
tr.OUT = os.path.join(tempfile.mkdtemp(), "o.json")
calls = []
tr.send = lambda t: calls.append(t) or True
tr.build = lambda *a: ("x", False)
os.environ.update(TELEGRAM_BOT_TOKEN="t", TELEGRAM_CHAT_ID="c")
tr.main(False); assert not calls and not os.path.exists(tr.OUT)
tr.main(True); tr.main(True); assert calls == ["x"] and json.load(open(tr.OUT))["sent"] is True
print("telegram report: ok")
