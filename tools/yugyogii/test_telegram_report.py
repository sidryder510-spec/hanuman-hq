"""Offline test for telegram_report.build on the repo's real 28 Dec 2026 files. Run from the repo root before changing
telegram_report.py; the daily job does not run it, so a test can never hold back the table (29 Dec 2026)."""
import datetime as dt, html, os, re, sys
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


text = tr.build(DAY, queue, NOW)
shape(text)
assert "⚠️" not in text
# The day files are pulled again during their day, so the expected figures come from the files, never typed in here.
yt, ig = (lambda d: tr.day_file(dt.date(2026, 12, d), "yt")["channel"]["viewCount"]), (lambda d: tr.day_file(dt.date(2026, 12, d), "meta")["instagram"]["last_7d"]["views"])
assert re.search(rf"^7 days +{yt(28) - yt(21)} +{ig(28)} +\d+$", text, re.M) and re.search(rf"^Week prior +{yt(21) - yt(14)} +{ig(21)} +\d+$", text, re.M), text
assert "YouTube best: मरते रावण" in text and "small sample" in text and re.search(r"\d of 20 videos out, \d past 600", text)

# One platform's pull missing today: says so, falls back to the last day it has.
real = tr.day_file
tr.day_file = lambda d, k: None if k == "yt" and d == DAY else real(d, k)
text = tr.build(DAY, queue, NOW)
shape(text)
assert "⚠️ YouTube: today’s numbers are missing, these are from 27 Dec." in text
tr.day_file = lambda d, k: None if k == "meta" else real(d, k)  # nothing at all from Meta
text = tr.build(DAY, queue, NOW)
shape(text)
assert "Instagram and Facebook: no numbers in the last 8 days" in text and re.search(r"^7 days +\d+ +- +-$", text, re.M), text
tr.day_file = real
text = tr.build(dt.date(2027, 1, 12), queue, NOW + dt.timedelta(days=15))  # recipe line ends on the read day
assert "recipe" not in text

print("telegram report: ok")
