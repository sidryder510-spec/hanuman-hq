"""Keep the YugYogii YouTube playlists as teams/yugyogii/playlists.json says (Sid, 30 Dec 2026).

Per playlist: "title", "description", "videos" (YouTube ids, in story order), "later" (queue ids, resolved with yt_done.json,
added after "videos"), "match" (words) and "id" (once it exists). One is created only when it has 3 videos to show.
- Listed videos are added in that order. A video published on or after "auto_from" joins the first playlist with a match
  word in its title, unless it is listed somewhere or in "skip". Shorts only (up to 3 minutes): YouTube turns a playlist
  into a Shorts series only when every video in it is a Short.
- Videos published on or after "auto_from" wait until "hold_until", so the 20-upload test (read 12 Jan 2027) stays clean.
- "hide": old playlists set to private once every playlist that is due exists (Sid can switch them back).
- Only adds: never removes a video, never deletes a playlist, never edits a video. An existing playlist ("id") gets the
  title and description of the file if they differ. An "id" YouTube no longer has is skipped, never made again.
- "approved" holds Sid's yes in his words; while it is empty nothing is written.
Dry run (prints the plan and what each playlist holds now) unless WRITE=1; the workflow sets that only on main.
Secrets: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, YT_WRITE_TOKEN_YUGYOGII (youtube.force-ssl covers playlists)."""
import datetime as dt, json, os, re, sys, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yt_upload import API, call, channel, log, token  # noqa: E402

DONE = "teams/yugyogii/yt_done.json"
CFG = "teams/yugyogii/playlists.json"
WRITE = os.environ.get("WRITE") == "1"


def seconds(d):
    h, m, s = re.fullmatch(r"(?:P0D|PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)", d).groups()
    return int(h or 0) * 3600 + int(m or 0) * 60 + int(s or 0)


def wanted(cfg, videos, today):
    """{playlist title: [video ids in order]} of what should be in each now. videos: oldest first,
    [{"id", "title", "published" (YYYY-MM-DD), "seconds"}], public ones only."""
    live = {v["id"]: v for v in videos}
    held = lambda v: v["published"] >= cfg["auto_from"] and today < cfg["hold_until"]
    listed = [i for p in cfg["playlists"] for i in p["videos"]]
    assert len(listed) == len(set(listed)), "a video is in two playlists"
    out = {p["title"]: [i for i in p["videos"] if i in live and not held(live[i])] for p in cfg["playlists"]}
    for v in videos:
        if v["published"] < cfg["auto_from"] or held(v) or v["id"] in listed or v["id"] in cfg.get("skip", []):
            continue
        hit = next((p for p in cfg["playlists"] if any(w.lower() in v["title"].lower() for w in p["match"])), None)
        if hit and v["seconds"] <= 180:
            out[hit["title"]].append(v["id"])
        else:
            log("no playlist for:", v["id"], v["seconds"], "s", v["title"])
    return out


def pages(H, url):
    page = ""
    while True:
        d = call(url + page, headers=H)
        yield from d.get("items", [])
        if not d.get("nextPageToken"):
            return
        page = "&pageToken=" + d["nextPageToken"]


def public_videos(H, uploads):
    ids = [i["contentDetails"]["videoId"] for i in pages(H, f"{API}/playlistItems?part=contentDetails&maxResults=50&playlistId={uploads}")]
    out = []
    for n in range(0, len(ids), 50):
        for v in call(f"{API}/videos?part=snippet,contentDetails,status,statistics&id={','.join(ids[n:n + 50])}", headers=H)["items"]:
            if v["status"]["privacyStatus"] == "public":
                out.append({"id": v["id"], "title": v["snippet"]["title"], "published": v["snippet"]["publishedAt"][:10],
                            "seconds": seconds(v["contentDetails"]["duration"]), "views": v["statistics"].get("viewCount")})
    return sorted(out, key=lambda v: v["published"])


def add(H, pid, vid):
    """Add one video. YouTube answers 409 or 5xx now and then when adds follow each other (seen 30 Dec 2026): wait, look
    whether the video got in after all, and try again."""
    body = json.dumps({"snippet": {"playlistId": pid, "resourceId": {"kind": "youtube#video", "videoId": vid}}}).encode()
    for wait in (5, 15, 30, 0):
        try:
            return call(f"{API}/playlistItems?part=snippet", body, H)
        except RuntimeError as err:
            if not wait or not re.search(r" -> (409|5\d\d) ", str(err)):
                raise
            log("   try again in", wait, "s")
            time.sleep(wait)
            if vid in [x["snippet"]["resourceId"]["videoId"] for x in pages(H, f"{API}/playlistItems?part=snippet&maxResults=50&playlistId={pid}")]:
                return


def main():
    cfg, done = json.load(open(CFG, encoding="utf-8")), json.load(open(DONE, encoding="utf-8"))
    for p in cfg["playlists"]:
        p["videos"] = p["videos"] + [done[q] for q in p["later"] if q in done]
    write = WRITE and bool(cfg["approved"])
    H = {"Authorization": f"Bearer {token()}", "Content-Type": "application/json"}
    videos = public_videos(H, channel(H))
    have = {p["id"]: p for p in pages(H, f"{API}/playlists?part=snippet,status,contentDetails&mine=true&maxResults=50")}
    inside = {i: [x["snippet"]["resourceId"]["videoId"] for x in pages(H, f"{API}/playlistItems?part=snippet&maxResults=50&playlistId={i}")]
              for i in have}
    log("WRITE" if write else "DRY RUN", f"| {len(videos)} public videos, {len(have)} playlists")
    if not write:
        for v in videos:
            log("  video", v["id"], v["published"], v["seconds"], "s", v["views"], "views |", v["title"])
        for i, p in have.items():
            log("  playlist", i, p["status"]["privacyStatus"], "|", p["snippet"]["title"], "|", p["snippet"].get("description"), "|", inside[i])
        other = [v for i in inside for v in inside[i] if v not in {x["id"] for x in videos}]
        for v in call(f"{API}/videos?part=snippet,status&id={','.join(other[:50])}", headers=H)["items"] if other else []:
            log("  in a playlist, not one of our public videos:", v["id"], v["status"]["privacyStatus"], v["snippet"]["channelTitle"], "|", v["snippet"]["title"])
    today = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=5.5)).strftime("%Y-%m-%d")
    for title, ids in wanted(cfg, videos, today).items():
        p = next(p for p in cfg["playlists"] if p["title"] == title)
        pid = p.get("id") or next((i for i, x in have.items() if x["snippet"]["title"] == title), None)
        if pid and pid not in have:
            print(f"::warning::playlist {title} ({pid}) is no longer on the channel; left alone")
            continue
        if not pid and len(ids) < 3:
            log("later:", title, f"({len(ids)} of 3 videos)")
            continue
        snip = {"title": title, "description": p["description"], "defaultLanguage": "hi"}
        old = have[pid]["snippet"] if pid else {}
        if any(old.get(k, "") != snip[k] for k in ("title", "description")):
            log("rename/describe" if pid else "create", pid or "", title)
            if write:
                part = {"snippet": snip, "status": {"privacyStatus": "public"}}
                r = call(f"{API}/playlists?part=snippet,status", json.dumps({**part, **({"id": pid} if pid else {})}).encode(), H, "PUT" if pid else "POST")
                pid = r["id"]
                log("  id", pid)
        for v in ids:
            if v in inside.get(pid, []):
                continue
            log("  add", v, "to", title)
            if write:
                add(H, pid, v)
    for i in cfg["hide"]:
        if i in have and have[i]["status"]["privacyStatus"] == "public":
            log("hide", i, have[i]["snippet"]["title"])
            if write:
                call(f"{API}/playlists?part=snippet,status", json.dumps({"id": i, "status": {"privacyStatus": "private"}, "snippet": {
                    "title": have[i]["snippet"]["title"], "description": have[i]["snippet"].get("description", "")}}).encode(), H, "PUT")


if __name__ == "__main__":
    main()
