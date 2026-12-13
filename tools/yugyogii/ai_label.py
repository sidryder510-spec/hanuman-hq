"""Switch on YouTube's "altered or synthetic content" label (status.containsSyntheticMedia) on listed YugYogii videos.
Sid, 13 Dec 2026: "Switch it on" (Vivah Panchami and Part 4; Buffer read the label back as off after posting).
Sid, 13 Dec 2026 08:12 IST: "Switch on for new uploads": also every upload published from NEW_FROM on.
Reads teams/yugyogii/ai_label.json ["<videoId>", ...]. Prints the label of the 25 newest uploads and changes only the
listed ids and uploads published from NEW_FROM on; older videos are left as they are. Sends the video's whole current status back with only containsSyntheticMedia changed, because
videos.update resets embeddable, publicStatsViewable and license when they are left out."""
import json, os, sys, urllib.parse, urllib.request

P = "teams/yugyogii/ai_label.json"
if not os.environ.get("YT_WRITE_TOKEN_YUGYOGII"):
    sys.exit(print("YT_WRITE_TOKEN_YUGYOGII not set; nothing to do") or 0)
want = json.load(open(P)) if os.path.exists(P) else []
NEW_FROM = "2026-12-13T02:42:00Z"  # UTC; YouTube publishedAt uses the same format, so strings compare correctly


def call(url, data=None, headers=None, method=None):
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        return json.load(urllib.request.urlopen(req, timeout=60))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{e.code} {e.read().decode()[:400]}") from None


tok = call("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
    "client_id": os.environ["GOOGLE_CLIENT_ID"], "client_secret": os.environ["GOOGLE_CLIENT_SECRET"],
    "refresh_token": os.environ["YT_WRITE_TOKEN_YUGYOGII"], "grant_type": "refresh_token"}).encode())["access_token"]
H = {"Authorization": f"Bearer {tok}"}
API = "https://www.googleapis.com/youtube/v3"
up = call(f"{API}/channels?part=contentDetails&mine=true", headers=H)["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
ids = [v["snippet"]["resourceId"]["videoId"] for v in call(f"{API}/playlistItems?part=snippet&maxResults=25&playlistId={up}", headers=H)["items"]]
for v in call(f"{API}/videos?part=status,snippet&id={','.join(dict.fromkeys(ids + want))}", headers=H)["items"]:
    st = v["status"]
    print(f"{v['id']} ai_label={st.get('containsSyntheticMedia')} {v['snippet']['title'][:50]}")
    if (v["id"] in want or v["snippet"]["publishedAt"] >= NEW_FROM) and not st.get("containsSyntheticMedia"):
        keep = {k: st[k] for k in ("privacyStatus", "embeddable", "license", "publicStatsViewable",
                                   "selfDeclaredMadeForKids", "publishAt") if k in st}
        keep["containsSyntheticMedia"] = True
        body = json.dumps({"id": v["id"], "status": keep}).encode()
        out = call(f"{API}/videos?part=status", data=body, headers={**H, "Content-Type": "application/json"}, method="PUT")["status"]
        assert out.get("containsSyntheticMedia") is True and out.get("privacyStatus") == st.get("privacyStatus"), out
        print("  -> AI label switched on:", v["id"], "| update reply status:", json.dumps(out, ensure_ascii=False))
        back = call(f"{API}/videos?part=status&id={v['id']}", headers=H)["items"][0]["status"]
        print("  -> read back:", json.dumps(back, ensure_ascii=False))
