"""Daily YugYogii message for Sid's Telegram (Sid, 28 Dec 2026: "separate analysis update for yugyogii as well in a tabular format").
Reads only files this repo already has: data/analytics/<date>.json (YouTube) and yugyogii-meta-<date>.json (Instagram, Facebook).
Writes data/analytics/yugyogii-telegram.json {date, text, sent}; sends it when TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set.

YouTube weeks come from the channel's live view counter in the daily files, 7 days apart: Analytics runs 1-3 days late, so its
own "last 7 days" misses days and looks like a fall. Usage: telegram_report.py [--force]   (--force: send even if a file is old)"""
import datetime as dt, html, json, os, re, sys, urllib.error, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from video_report import QUEUE, first, load, ts

DATA, OUT = "data/analytics", "data/analytics/yugyogii-telegram.json"
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
RECIPE = (dt.date(2026, 12, 27), dt.date(2027, 1, 5), dt.date(2027, 1, 12))  # first and last upload, read day
PASS, SMALL = 600, 100


def day_file(date, kind):
    """That day's numbers for "yt" or "meta", or None when the pull is missing or failed."""
    if kind == "yt":
        y = (load(f"{DATA}/{date}.json", {}).get("youtube") or {}).get("yugyogii") or {}
        return y if "channel" in y else None
    m = load(f"{DATA}/yugyogii-meta-{date}.json", {})
    return m if m.get("facebook") and m.get("instagram") else None


def newest(today, kind):
    for back in range(8):
        d = today - dt.timedelta(days=back)
        if x := day_file(d, kind):
            return d, x
    return None, None


def short(title, n=48):
    t = re.sub(r"\s+", " ", re.split(r"[🚩🙏🪔#|]", title or "")[0]).strip()
    return t if len(t) <= n else t[:n].rsplit(" ", 1)[0] + "…"


def posts(yt, meta, queue):
    """{platform: [{pub, title, n}]}: views on YouTube and Instagram, plays on Facebook."""
    qt = {(e.get("done") or {}).get(k): e.get("title") for e in queue for k in ("ig", "fb")}
    out = {"YT": [], "IG": [], "FB": []}
    for v in ((yt or {}).get("settings") or {}).get("videos", {}).values():
        if v.get("privacy") == "public" and "viewCount" in v.get("stats", {}):
            out["YT"].append({"pub": ts(v["publishedAt"]), "title": v["title"], "n": int(v["stats"]["viewCount"])})
    for x in ((meta or {}).get("instagram") or {}).get("recent_media", []):
        out["IG"].append({"pub": ts(x["timestamp"]), "title": qt.get(x["id"]) or x.get("caption"), "n": first(x["insights"].get("views")), "id": x["id"],
                          "s": (first(x["insights"].get("ig_reels_avg_watch_time")) or 0) / 1000})
    for x in ((meta or {}).get("facebook") or {}).get("recent_videos", []):
        out["FB"].append({"pub": ts(x["created_time"]), "title": qt.get(x["id"]) or x.get("title"), "n": first(x["insights"].get("fb_reels_total_plays")), "id": x["id"],
                          "s": (first(x["insights"].get("post_video_avg_time_watched")) or 0) / 1000})
    return {k: sorted((p for p in v if p["n"] is not None), key=lambda p: p["pub"], reverse=True) for k, v in out.items()}


def column(plat, day, cur, get, ps, queue):
    """One platform's figures; None wherever a number can't be had."""
    back = lambda n: day_file(day - dt.timedelta(days=n), get)
    d1, d7, d14 = back(1), back(7), back(14)
    sub = lambda a, b: a - b if a is not None and b is not None else None
    if plat == "YT":
        views, fol = (lambda x: x and x["channel"]["viewCount"]), (lambda x: x and x["channel"]["subscriberCount"])
        rows = [dict(zip(cur["daily_28d"]["columns"], r)) for r in (cur.get("daily_28d") or {}).get("rows", [])[-7:]]
        eng = sum(r["engagedViews"] for r in rows)
        return {"day": sub(views(cur), views(d1)), "week": sub(views(cur), views(d7)), "prior": sub(views(d7), views(d14)), "fol": fol(cur),
                "gain": sub(fol(cur), fol(d7)), "watch": 60 * sum(r["estimatedMinutesWatched"] for r in rows) / eng if eng else None,
                "to": rows[-1]["day"] if rows else None}
    if plat == "IG":
        views, fol = (lambda x: x and (x["instagram"].get("last_7d") or {}).get("views")), (lambda x: x and x["instagram"]["account"]["followers_count"])
        old = {p["id"]: p["n"] for p in posts(None, d1, queue)["IG"]}
        new = sum(p["n"] - old.get(p["id"], 0) for p in ps if p["id"] in old or p["pub"].astimezone(IST).date() >= day - dt.timedelta(days=1)) if old else None
    else:
        fbv = lambda x: x and (x["facebook"].get("last_7d") or {}).get("page_video_views")
        views, fol = (lambda x: sum(v or 0 for _, v in fbv(x)) if fbv(x) else None), (lambda x: x and x["facebook"]["page"]["followers_count"])
        new = fbv(cur)[-1][1] if fbv(cur) else None
    wk = [p for p in ps if p["s"] and (day - p["pub"].astimezone(IST).date()).days < 7]
    n = sum(p["n"] for p in wk)
    return {"day": new, "week": views(cur), "prior": views(d7), "fol": fol(cur), "gain": sub(fol(cur), fol(d7)),
            "watch": sum(p["s"] * p["n"] for p in wk) / n if n else None}


def pct(a, b):
    return None if a is None or not b else round(100 * (a - b) / b)


def table(head, rows):
    out = [f"{head:<10}" + "".join(f"{p:>6}" for p in ("YT", "IG", "FB"))]
    out += [f"{name:<10}" + "".join(f"{'-' if c is None else c:>6}" for c in cells) for name, *cells in rows]
    return "<pre>" + html.escape("\n".join(out)) + "</pre>"


def build(today, queue, now):
    (yd, yt), (md, meta) = newest(today, "yt"), newest(today, "meta")
    ps = posts(yt, meta, queue)
    names = {"YT": "YouTube", "IG": "Instagram", "FB": "Facebook"}
    c = {"YT": column("YT", yd, yt, "yt", ps["YT"], queue) if yt else {}}
    for p in ("IG", "FB"):
        c[p] = column(p, md, meta, "meta", ps[p], queue) if meta else {}
    row = lambda name, key, f=lambda v: v: (name, *(None if c[p].get(key) is None else f(c[p][key]) for p in c))
    D = lambda d: f"{d:%-d %b}"
    L = [f"<b>🚩 YugYogii daily report, {today:%a} {D(today)}</b>", ""]
    stale = [f"{n}: {'no numbers in the last 8 days' if not d else f'today’s numbers are missing, these are from {D(d)}'}."
             for n, d in (("YouTube", yd), ("Instagram and Facebook", md)) if d != today]
    gaps = [f"{names[p]}: this week’s views did not come through today." for p in c if c[p] and c[p].get("week") is None]
    L += ["⚠️ " + s for s in stale + gaps] or [f"Numbers run to {D(today)} for all three platforms."]
    L += ["", "<b>Views and followers</b>",
          table("", [row("Past day", "day"), row("7 days", "week"), row("Week prior", "prior"),
                     ("Change", *(None if (x := pct(c[p].get("week"), c[p].get("prior"))) is None else f"{x:+}%" for p in c)),
                     row("Followers", "fol"), row("New, 7 d", "gain", lambda v: f"{v:+}" if v else "0"), row("Avg watch", "watch", lambda v: f"{v:.0f}s")])]
    slots = {}
    for p in ps:
        for x in ps[p]:
            t = x["pub"].astimezone(IST)
            k = (t.date(), "AM" if t.hour < 12 else "PM")
            slots.setdefault(k, {}).setdefault(p, x["n"])
    L += ["", "<b>Last 8 posting slots</b>",
          table("Posted", [(f"{D(k[0])} {k[1]}", *(slots[k].get(p) for p in c)) for k in sorted(slots, reverse=True)[:8]])]

    L += ["", "<b>What moved</b>"]
    for p in c:
        w, pr = c[p].get("week"), c[p].get("prior")
        if w is None:
            continue
        ch = pct(w, pr)
        s = f"{names[p]}: {w:,} views this week" + ("." if ch is None else f", about the same as the week before." if abs(ch) < 5 else f", {'up' if ch > 0 else 'down'} {abs(ch)}% on the week before.")
        wk = [x for x in ps[p] if (today - x["pub"].astimezone(IST).date()).days < 7]
        top = max(wk, key=lambda x: x["n"], default=None)
        if p != "FB" and top and w and .3 <= top["n"] / w <= 1:  # Facebook's week counts 3-second views, its posts count plays
            s += f" One post brought {round(100 * top['n'] / w)}% of that."
        L.append("• " + s)

    L += ["", "<b>Best and weakest</b> (posts 12 hours to 7 days old)"]
    stay = {}
    tv = (yt or {}).get("top_videos_28d") or {}
    for r in tv.get("rows", []):
        r = dict(zip(tv["columns"], r))
        m = tv.get("video_meta", {}).get(r["video"])
        if m and r["views"]:
            stay[ts(m["published"])] = 100 * r["engagedViews"] / r["views"]
    for p in c:
        old = [x for x in ps[p] if dt.timedelta(hours=12) <= now - x["pub"] < dt.timedelta(days=7)]
        if len(old) < 2:
            continue
        for word, x in (("best", max(old, key=lambda x: x["n"])), ("weakest", min(old, key=lambda x: x["n"]))):
            k = f", {stay[x['pub']]:.0f}% stayed" if p == "YT" and x["pub"] in stay else ""
            L.append(f"• {names[p]} {word}: {html.escape(short(x['title']) or 'untitled')} ({D(x['pub'].astimezone(IST))}, {x['n']:,} {'plays' if p == 'FB' else 'views'}{k}{', small sample' if x['n'] < SMALL else ''})")

    L += ["", "<b>What it means</b>"]
    got = [c[p] for p in c if c[p].get("week") is not None and c[p].get("gain") is not None]
    if got:
        v, g = sum(x["week"] for x in got), sum(x["gain"] for x in got)
        L.append(f"• {v:,} views brought " + (f"{g} new follower{'' if g == 1 else 's'}" if g > 0 else "no new followers overall") + (", so people watch but rarely follow yet." if g < v / 200 else "."))
    if c["FB"].get("watch") and c["FB"]["watch"] < 5:
        L.append(f"• Facebook viewers leave after about {c['FB']['watch']:.0f} seconds, so the first seconds are where we lose them.")
    a, b, read = RECIPE
    if yt and a <= today < read:
        done = [x for x in ps["YT"] if a <= x["pub"].astimezone(IST).date() <= b and x["pub"].astimezone(IST).hour in (7, 19)][:20]
        L.append(f"• YouTube recipe test: {len(done)} of 20 videos out, {sum(x['n'] > PASS for x in done)} past {PASS} views. Too early to judge, so nothing changes before the 12 Jan read.")
    L.append("• One week is a small sample. A single post can swing these numbers.")

    note = "Avg watch on YouTube counts only people who stayed" + (f", and runs to {D(dt.date.fromisoformat(c['YT']['to']))}" if c["YT"].get("to") else "") + "."
    L += ["", f"<i>{note} Facebook’s weekly views are 3 seconds or longer; its slots count every play. In one slot, YouTube and the reels can carry different stories. Instagram’s past day covers its newest 15 posts.</i>"]
    return "\n".join(L), yd == md == today


def send(text):
    """True only when Telegram's own answer says ok. Never prints the token, chat id or Telegram's reply."""
    url = f"https://api.telegram.org/bot{os.environ['TELEGRAM_BOT_TOKEN'].strip()}/sendMessage"
    body = urllib.parse.urlencode({"chat_id": os.environ["TELEGRAM_CHAT_ID"].strip(), "text": text, "parse_mode": "HTML", "disable_web_page_preview": "true"}).encode()
    try:
        return json.load(urllib.request.urlopen(url, body, timeout=30)).get("ok") is True
    except urllib.error.HTTPError as e:
        print(f"Telegram refused it: HTTP {e.code}")
    except (urllib.error.URLError, TimeoutError, ValueError) as e:
        print(f"Telegram not reached: {type(e).__name__}")
    return False


def main(force):
    now = dt.datetime.now(dt.timezone.utc)
    today = now.astimezone(IST).date()
    last = load(OUT, {})
    if last.get("date") == str(today) and last.get("sent"):
        return print("already sent today")
    text, fresh = build(today, load(QUEUE, []), now)
    print(text)
    if not (fresh or force):
        return print("waiting: today's YouTube or Instagram/Facebook numbers have not landed yet")
    ready = os.environ.get("TELEGRAM_BOT_TOKEN") and os.environ.get("TELEGRAM_CHAT_ID")
    ok = send(text) if ready else print("Telegram keys not set: message built, not sent")
    json.dump({"date": str(today), "sent": bool(ok), "text": text}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if ready and not ok:
        sys.exit(1)
    if ok:
        print("Telegram sent")


if __name__ == "__main__":
    main("--force" in sys.argv)
