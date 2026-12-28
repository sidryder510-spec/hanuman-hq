"""Comment desk: reads new viewer comments on one channel, sorts them, answers the everyday ones and lists the rest for Sid.
Sid, 28 Dec 2026: "Comment revert for all platform to be automated and appropriate reply to be posted by you. Only for Collab
or business related which has monetary impact to be sent for my ok."

  python comment_desk.py <desk.json> [--out waiting.json]

What may be posted, and nothing else:
 1. an everyday comment (every single word of it is on the desk's word lists) gets one reply from the set Sid approved;
 2. an entry of approved.json (beside desk.json) that Sid said yes to: {"comment_id", "comment", "reply", "ok": "<his words, date>"}.
    An entry with "reply": null means "leave this one unanswered" and takes it off the list.
Everything else goes to the waiting list, business and money comments always (Sid's rule: ask him first).
Posting is off unless desk.json has "posting": true AND "approved_sha" equals the hash of its replies, so changing one reply
switches posting off until Sid has seen the new set. The platform itself is the record: a comment with our reply under it is
never answered again. Commenters' names are never read into the output; the list drops handles, links, mails and numbers.
Env: META_TOKEN, YT_CLIENT_ID, YT_CLIENT_SECRET, YT_TOKEN (needs youtube.force-ssl). This file is the same in hanuman-hq and
american-money-mechanics; everything about a channel is in its desk.json."""
import datetime as dt, hashlib, json, os, pathlib, re, sys, unicodedata, urllib.error, urllib.parse, urllib.request

G, YT = "https://graph.facebook.com/v27.0", "https://www.googleapis.com/youtube/v3"
AUTO_DAYS, LIST_DAYS, DAY_CAP, RUN_CAP = 3, 7, 20, 8
GOOD_EMOJI = set("🙏❤🧡💛💚💙💜💖💕💗💓🤍🚩🔱🕉🌹🌺🌸🌼🌷💐👏👍👌🙌🔥😊🥰😍😇🤗💯✨🎉🪔🔔📿🛕🏹")
JOINERS = dict.fromkeys([0xFE0F, 0xFE0E, 0x200D, 0x200C, 0x20E3, *range(0x1F3FB, 0x1F400)])
SENSITIVE = r"suicid|kill (my|him|her)self|(want to|wanna) die|\bkms\b|end (my life|it all)|no reason to live|can'?t go on|self.?harm|hurt (myself|me)|" \
            r"abus(e|ed|ing) me|(beats|hits) me|in danger|save me(?! money)|emergency(?! (fund|saving))|" \
            r"आत्महत्या|खुदकुशी|मरना चाह|मरने का मन|मर जा|जीना नह|जान दे|जान से मार|फांसी|जहर|उठा लो|बचाओ|मुझे मारत|खतरे में|" \
            r"aa?tma?hatya|khud ?kushi|marna chah|marne ka man|mar ja|jeena nah|jaan de|phaa?nsi|bachao"
SPAM = r"sub ?4 ?sub|sub (for|to) sub|(free|buy) (followers|likes|subs)|(recover|double) your (money|crypto|funds)|" \
       r"(forex|crypto|bitcoin) (trad|expert|mentor|invest)|t\.me/"
MAYBE_SPAM = r"(check|visit|see) (out )?my (channel|profile|page|bio|link)|(earn|make) .{0,20}(daily|a day|per day|from home)|मेरा चैनल|मेरे चैनल|mera channel|mere channel"
ABUSE = r"\bf+u+c+k|bitch|asshole|madar ?chod|bh?en ?chod|chutiy|\bgandu|bhosdi|haram(i|zad)|मादरचोद|बहनचोद|भेनचोद|चूतिय|गांडू|भोसड|हराम(ी|ज)"
ASKS_AI = r"\ba\.?i\b|\ba i\b|एआई|एआइ|\btts\b|gpt|\b(ro)?bots?\b|robotic|artificial|automated|fake voice|not human|real (person|human|voice)|" \
          r"are you (real|human)|रोबोट|इंसान|असली आवाज|asli awa"
# Made only of listed words, yet not a plain thanks, praise or chant (found by the Independent Reviewer, 28 Dec 2026).
NOT_PLAIN = r"[\"“”]|\b(is|was) (it|this|the)\b|^so much for\b|\b(good|nice|great) for (you|u)\b|\b(jobs?|work) for\b|" \
            r"(namo|नमो)(?! (bhag|भग|nar|नार|shiv|शिव|nam|नम))|(ki|की) (maa?|मां)(?!\S)|^(maa?|मां) (ki|ka|की|का)$|" \
            r"^(acha|accha|achha|अच्छा)( (ji|जी|haan|हां))?$"
YES_NO = {"no", "nope", "true", "false", "nahi", "nahin", "नही", "नहीं", "ना"}


def norm(t):
    """Lower case, one form per Hindi letter: no nukta, no visarga, chandrabindu = anusvara, no joiners or danda."""
    t = unicodedata.normalize("NFC", t or "").lower().translate(JOINERS).replace("’", "'")
    return re.sub(r"\s+", " ", t.replace("\u093c", "").replace("ः", "").replace("ँ", "ं").translate(str.maketrans("।॥", "  "))).strip()


def in_list(word, words):
    w = re.sub(r"(.)\1{2,}", r"\1\1", word)  # goooood -> good, niceee -> nice
    return w in words or (len(w) > 2 and w[-1] == w[-2] and w[:-1] in words)


def sort(text, desk):
    """Returns (pile, kind). Piles: everyday (kind = reply set), business, sensitive, asks_ai, other, no_reply."""
    t = norm(text)
    has = lambda rx: re.search(rx, t)
    if has(norm(SENSITIVE)):
        return "sensitive", "may need care"
    if has(norm(desk["business"])):
        return "business", "looks like spam too" if has(norm(SPAM)) or has(norm(MAYBE_SPAM)) else ""
    if has(norm(ABUSE)):
        return "no_reply", "abuse"
    if has(norm(SPAM)):
        return "no_reply", "spam"
    if re.fullmatch(r"(@[\w.]+\s*)+", t):
        return "no_reply", "only tags a friend"
    if t in {norm(k) for k in desk.get("dm_keywords", [])}:
        return "no_reply", "keyword, answered by the DM tool"
    if has(ASKS_AI):
        return "asks_ai", "asks about AI"
    if has(norm(MAYBE_SPAM)):
        return "other", "looks like spam"
    if "?" in t or "？" in t:
        return "other", "question"
    kind = everyday(t, desk)
    return ("everyday", kind) if kind else ("other", "")


def everyday(t, desk):
    """The reply set for a comment made only of listed words and friendly emoji, else None (= goes to Sid)."""
    words = re.findall(r"[\w\u0900-\u097f']+", t)
    rest = re.sub(r"[\w\u0900-\u097f'\s.,!…~*#\-–—\"“”:;()&]+", "", t)
    if any(c not in GOOD_EMOJI or c in desk.get("unfriendly_emoji", "") for c in rest) or len(words) > 12 or re.search(NOT_PLAIN, t):
        return None
    if not words:
        return "emoji" if rest else None
    sets = {k: {norm(w) for w in v} for k, v in desk["words"].items()}
    fill, kinds = sets.pop("filler"), []
    for w in words:
        k = [k for k, v in sets.items() if in_list(w, v)]
        if k:
            kinds.append(k[0])
        elif not in_list(w, fill):
            return None
    if not kinds:
        return None
    if "answer" in kinds and all(in_list(w, sets["answer"]) or w in {"जी", "ji"} for w in words):
        return "answer"
    if any(in_list(w, YES_NO) for w in words):  # "नहीं" beside anything else can be a complaint ("जानकारी नहीं है")
        return None
    if kinds.count("shiv") == 1 and {"har", "हर"} & set(words):  # one "har" is "every", not a chant
        return None
    return min(kinds, key=list(sets).index)  # desk.json lists the kinds in order: a chant beats praise, praise beats thanks


def redact(t):
    t = re.sub(r"https?://\S+|www\.\S+|t\.me/\S+", "[link]", t or "")
    t = re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "[mail]", t)
    t = re.sub(r"@[\w.]+", "[tag]", t)
    return re.sub(r"\+?\d[\d \-]{7,}\d", "[number]", t)[:300]


def call(method, url, headers=None, body=None, **p):
    q = urllib.parse.urlencode(p)
    data = json.dumps(body).encode() if body is not None else (q.encode() if method == "POST" else None)
    full = f"{url}?{q}" if q and (method == "GET" or body is not None) else url
    h = {**(headers or {}), **({"Content-Type": "application/json"} if body is not None else {})}
    try:
        return json.load(urllib.request.urlopen(urllib.request.Request(full, data=data, headers=h, method=method), timeout=60))
    except urllib.error.HTTPError as e:  # never the URL: it can carry the token
        raise RuntimeError(f"{url.split('/', 3)[-1]} -> {e.code} {e.read().decode(errors='replace')[:250]}") from None
    except OSError as e:  # URLError, timeout
        raise RuntimeError(f"{url.split('/', 3)[-1]} -> {type(e).__name__}") from None


ts = lambda s: dt.datetime.fromisoformat(s.replace("Z", "+00:00").replace("+0000", "+00:00"))
line1 = lambda s: (s or "").strip().split("\n")[0][:60]


# Each reader returns threads: {platform, top, post, post_id, msgs: [{id, text, at, ours, link}]}, msgs[0] = the top comment.
# shortcut: the newest 50 comments per post and 5 replies per YouTube thread are read; page through them if a post passes that.
def read_youtube(desk, tok):
    H = {"Authorization": f"Bearer {tok}"}
    me = call("GET", f"{YT}/channels", H, part="id", mine="true")["items"][0]["id"]
    if me != desk["youtube"]:
        raise RuntimeError("the YouTube key is for another channel")
    items = call("GET", f"{YT}/commentThreads", H, part="snippet,replies", allThreadsRelatedToChannelId=me, maxResults=100,
                 order="time", textFormat="plainText").get("items", [])
    vids = sorted({i["snippet"]["videoId"] for i in items if i["snippet"].get("videoId")})
    title = {}
    for n in range(0, len(vids), 50):
        for v in call("GET", f"{YT}/videos", H, part="snippet", id=",".join(vids[n:n + 50])).get("items", []):
            title[v["id"]] = v["snippet"]["title"]
    out = []
    for i in items:
        vid = i["snippet"].get("videoId")
        msgs = [{"id": c["id"], "text": c["snippet"].get("textOriginal") or c["snippet"].get("textDisplay"), "at": ts(c["snippet"]["publishedAt"]),
                 "ours": (c["snippet"].get("authorChannelId") or {}).get("value") == me, "link": f"https://www.youtube.com/watch?v={vid}&lc={c['id']}"}
                for c in [i["snippet"]["topLevelComment"], *sorted(i.get("replies", {}).get("comments", []), key=lambda c: c["snippet"]["publishedAt"])]]
        out.append({"platform": "YouTube", "top": i["id"], "post": line1(title.get(vid)), "post_id": vid, "msgs": msgs,
                    "partial": i["snippet"]["totalReplyCount"] > len(msgs) - 1})  # our own reply may be among those not shown
    return out


def read_instagram(desk, tok):
    ig = desk["instagram"]
    me = call("GET", f"{G}/{ig}", fields="username", access_token=tok)["username"]
    c = "id,text,timestamp,username"
    media = call("GET", f"{G}/{ig}/media", limit=40, access_token=tok,
                 fields=f"id,caption,permalink,comments.limit(50){{{c},replies.limit(50){{{c}}}}}").get("data", [])
    msg = lambda x, m: {"id": x["id"], "text": x.get("text"), "at": ts(x["timestamp"]), "ours": x.get("username") in (me, None), "link": m.get("permalink")}
    return [{"platform": "Instagram", "top": x["id"], "post": line1(m.get("caption")), "post_id": m["id"],
             "msgs": [msg(x, m), *sorted((msg(r, m) for r in x.get("replies", {}).get("data", [])), key=lambda r: r["at"])]}
            for m in media for x in m.get("comments", {}).get("data", [])]


def read_facebook(desk, tok):
    page, c = desk["facebook"], "id,message,created_time,permalink_url,from{id}"
    sub = f"comments.limit(50){{{c},comments.limit(50){{{c}}}}}"
    posts = call("GET", f"{G}/{page}/video_reels", limit=40, access_token=tok, fields=f"id,description,{sub}").get("data", [])
    posts += call("GET", f"{G}/{page}/published_posts", limit=25, access_token=tok, fields=f"id,message,{sub}").get("data", [])
    msg = lambda x: {"id": x["id"], "text": x.get("message"), "at": ts(x["created_time"]), "ours": (x.get("from") or {}).get("id") == page, "link": x.get("permalink_url")}
    seen, out = set(), []
    for p in posts:
        for x in p.get("comments", {}).get("data", []):
            if x["id"].split("_")[-1] in seen:  # a reel is also a Page post: same comment, two parents
                continue
            seen.add(x["id"].split("_")[-1])
            out.append({"platform": "Facebook", "top": x["id"], "post": line1(p.get("description") or p.get("message")), "post_id": p["id"],
                        "msgs": [msg(x), *sorted((msg(r) for r in x.get("comments", {}).get("data", [])), key=lambda r: r["at"])]})
    return out


def post_reply(platform, top, text, toks):
    if platform == "YouTube":
        return call("POST", f"{YT}/comments", {"Authorization": f"Bearer {toks['yt']}"}, {"snippet": {"parentId": top, "textOriginal": text}}, part="snippet")["id"]
    return call("POST", f"{G}/{top}/{'replies' if platform == 'Instagram' else 'comments'}", message=text, access_token=toks["meta"])["id"]


def sha(replies):
    return hashlib.sha256(json.dumps(replies, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:16]


def plan(threads, desk, approved, now, replied=()):
    """Decides for every unanswered viewer message. Returns (to_post, waiting, counts). Posts nothing."""
    ok = {a["comment_id"]: a for a in approved}
    from_set = {norm(r) for rs in desk["replies"].values() for r in rs}
    used, today = {}, 0
    for t in threads:
        for n, m in enumerate(t["msgs"]):
            if m["ours"]:
                used.setdefault((t["platform"], t["post_id"]), set()).add(norm(m["text"]))
                today += n > 0 and now - m["at"] < dt.timedelta(days=1)
    to_post, waiting, counts = [], [], {}
    for t in sorted(threads, key=lambda t: t["msgs"][0]["at"]):
        top_ours, auto_here = t["msgs"][0]["ours"], False
        for n, m in enumerate(t["msgs"]):
            if m["ours"] or now - m["at"] > dt.timedelta(days=LIST_DAYS):
                continue
            pile, kind = sort(m["text"], desk)
            # an everyday reply to someone else in the thread doesn't answer a question or a business comment
            answered = m["id"] in replied or any(x["ours"] and x["at"] >= m["at"] and (pile == "everyday" or norm(x["text"]) not in from_set) for x in t["msgs"][n + 1:])
            a = ok.get(m["id"])
            row = {"platform": t["platform"], "pile": pile, "kind": kind, "post": t["post"], "comment": redact(m["text"]),
                   "comment_id": m["id"], "at": m["at"].isoformat(), "link": m["link"]}
            if pile == "sensitive":
                row["comment"] = "(not copied here; open the link)"
            if answered:
                key = "already answered"
            elif a and not a.get("reply"):
                key = "left alone on Sid's word"
            elif a and a.get("ok") and norm(a["comment"]) == norm(redact(m["text"])):
                key = "Sid's OK"
                to_post.append({**row, "top": t["top"], "reply": a["reply"]})
            elif pile == "no_reply":
                key = f"no reply ({kind})"
            elif pile == "everyday":
                mine = used.setdefault((t["platform"], t["post_id"]), set())
                free = [r for r in desk["replies"][kind] if norm(r) not in mine]
                if n and not top_ours or auto_here or t.get("partial") or now - m["at"] > dt.timedelta(days=AUTO_DAYS) or not free or today >= DAY_CAP or len(to_post) >= RUN_CAP:
                    key = "everyday, no reply needed"  # viewers chatting, our second reply in a thread, old, every variant used here, or cap
                else:
                    r = free[int(hashlib.sha256(m["id"].encode()).hexdigest(), 16) % len(free)]
                    mine.add(norm(r)); today += 1; auto_here = True
                    key = f"everyday ({kind})"
                    to_post.append({**row, "top": t["top"], "reply": r})
            else:
                key = pile
                waiting.append(row)
            counts[key] = counts.get(key, 0) + 1
    return to_post, waiting, counts


def main(argv):
    path = pathlib.Path(argv[0])
    out = pathlib.Path(argv[argv.index("--out") + 1]) if "--out" in argv else None
    desk = json.loads(path.read_text(encoding="utf-8"))
    ap = path.with_name("approved.json")
    approved = json.loads(ap.read_text(encoding="utf-8")) if ap.exists() else []
    live = desk.get("posting") is True and desk.get("approved_sha") == sha(desk["replies"])
    print(f"posting {'ON' if live else 'OFF'}; reply set {sha(desk['replies'])}")
    toks, threads, problems = {"meta": os.environ.get("META_TOKEN", "")}, [], []
    for name, read in (("youtube", read_youtube), ("instagram", read_instagram), ("facebook", read_facebook)):
        if not desk.get(name):
            continue
        try:
            if name == "youtube":
                toks["yt"] = call("POST", "https://oauth2.googleapis.com/token", client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"],
                                  refresh_token=os.environ["YT_TOKEN"], grant_type="refresh_token")["access_token"]
                print(f"::add-mask::{toks['yt']}")
            got = read(desk, toks["yt" if name == "youtube" else "meta"])
            threads += got
            print(f"{name}: {len(got)} threads, {sum(not m['ours'] for t in got for m in t['msgs'])} viewer messages")
        except (RuntimeError, KeyError) as e:
            problems.append(f"{name} not readable: {e}")
    now = dt.datetime.now(dt.timezone.utc)
    if "--all-past" in argv:  # test run: how every past viewer comment would have been sorted
        for t in threads:
            for m in t["msgs"]:
                if not m["ours"]:
                    print(m["at"].date(), t["platform"], sort(m["text"], desk), "|", redact(m["text"]), "|", t["post"][:40])
    # ids we just answered, in case a platform shows our own reply late and two runs come close together
    replied = json.loads(out.read_text(encoding="utf-8")).get("replied", []) if out and out.exists() else []
    to_post, waiting, counts = plan(threads, desk, approved, now, replied)
    for r in to_post:
        if live:
            replied.append(r["comment_id"])  # before the call: after a timeout the reply may still be up
            try:
                print("posted", r["platform"], post_reply(r["platform"], r["top"], r["reply"], toks), "|", r["comment"], "->", r["reply"], flush=True)
            except RuntimeError as e:
                if "-> 4" in str(e):  # refused, so surely not up: may be tried again
                    replied.remove(r["comment_id"])
                problems.append(f"reply not posted on {r['platform']}: {e}")
        else:
            print("would post", r["platform"], "|", r["comment"], "->", r["reply"])
    print("sorted:", json.dumps(counts, ensure_ascii=False))
    print(*(f"PROBLEM: {p}" for p in problems), sep="\n")
    if out:
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"checked_at": now.isoformat(timespec="minutes"), "posting": live, "problems": problems, "counts": counts, "replied": replied[-100:],
                                   "business": [w for w in waiting if w["pile"] == "business"],
                                   "waiting": [w for w in waiting if w["pile"] != "business"]}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
