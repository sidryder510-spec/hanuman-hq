"""One-off YouTube channel description + keywords update (audit fix 7, Sid 21 Dec 2026: "Both").
Reads teams/yugyogii/channel_profile.json. Reads the channel's brandingSettings first, changes ONLY
brandingSettings.channel.description and .keywords, and sends the rest back as it was (channels.update replaces the
whole brandingSettings object). The current description's lines that start with a keep_tail_prefixes entry (links,
business line) are kept at the end. Marks done so it never runs twice. Secrets: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET,
YT_WRITE_TOKEN_YUGYOGII (youtube.force-ssl). WRITE=0 prints the plan only."""
import copy, json, os, sys, urllib.parse, urllib.request

CFG = "teams/yugyogii/channel_profile.json"
YT = "https://www.googleapis.com/youtube/v3"


def build(cfg, branding):
    ch = branding.get("channel", {})
    old = ch.get("description") or ""
    tail = [l for l in old.splitlines() if any(l.startswith(p) for p in cfg["keep_tail_prefixes"])]
    desc = cfg["description_head"].rstrip() + ("\n\n" + "\n".join(tail) if tail else "")
    kw = ch.get("keywords") or ""
    for k in cfg["keywords_add"]:
        if k.strip('"').lower() not in kw.lower():
            kw = (kw + " " + k).strip()
    new = copy.deepcopy(branding)
    new.setdefault("channel", {})["description"] = desc
    new["channel"]["keywords"] = kw
    changed = sorted(k for k in set(ch) | set(new["channel"]) if ch.get(k) != new["channel"].get(k))
    assert set(changed) <= {"description", "keywords"}, changed
    assert len(desc) <= 5000 and len(kw) <= 500, (len(desc), len(kw))
    return new, changed


def main():
    cfg = json.load(open(CFG, encoding="utf-8"))
    if cfg.get("done"):
        return print("already done")
    if not os.environ.get("YT_WRITE_TOKEN_YUGYOGII"):
        return print("YT_WRITE_TOKEN_YUGYOGII not set")
    tok = json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
        "client_id": os.environ["GOOGLE_CLIENT_ID"], "client_secret": os.environ["GOOGLE_CLIENT_SECRET"],
        "refresh_token": os.environ["YT_WRITE_TOKEN_YUGYOGII"], "grant_type": "refresh_token"}).encode(), timeout=60))["access_token"]
    H = {"Authorization": f"Bearer {tok}", "Content-Type": "application/json"}
    get = lambda: json.load(urllib.request.urlopen(urllib.request.Request(f"{YT}/channels?part=brandingSettings&mine=true", headers=H), timeout=60))["items"][0]
    cur = get()
    new, changed = build(cfg, cur["brandingSettings"])
    print("changing:", changed, "| description chars:", len(new["channel"]["description"]), "| keywords:", new["channel"]["keywords"])
    if os.environ.get("WRITE", "1") != "1":
        return
    body = json.dumps({"id": cur["id"], "brandingSettings": new}).encode()
    urllib.request.urlopen(urllib.request.Request(f"{YT}/channels?part=brandingSettings", data=body, headers=H, method="PUT"), timeout=60)
    after = get()["brandingSettings"]["channel"]
    norm = lambda t: "\n".join(l.rstrip() for l in (t or "").replace("\r\n", "\n").strip().splitlines())
    ok = norm(after.get("description")) == norm(new["channel"]["description"])
    print("verified" if ok else "WARNING: description read back differs")
    if not ok:
        a, b = norm(after.get("description")), norm(new["channel"]["description"])
        i = next((k for k in range(min(len(a), len(b))) if a[k] != b[k]), min(len(a), len(b)))
        print("read back", len(a), "chars, sent", len(b), "; first difference at", i, ":", repr(a[max(0, i - 30):i + 60]), "vs", repr(b[max(0, i - 30):i + 60]))
    cfg["done"] = ok
    json.dump(cfg, open(CFG, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
