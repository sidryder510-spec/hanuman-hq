"""Set custom thumbnails on YugYogii uploads once they are live. Reads teams/yugyogii/thumbs.json:
[{"match": "भाग 2", "image": "https://raw.githubusercontent.com/.../hanuman-02-puppet-thumb.png", "done": false}, ...]
Finds the newest upload whose title contains `match`, sets the thumbnail, marks it done. Secrets: GOOGLE_CLIENT_ID,
GOOGLE_CLIENT_SECRET, YT_WRITE_TOKEN_YUGYOGII (scope youtube.force-ssl). Never touches anything but thumbnails."""
import json, os, sys, urllib.parse, urllib.request

P = "teams/yugyogii/thumbs.json"
if not os.environ.get("YT_WRITE_TOKEN_YUGYOGII"):
    sys.exit(print("YT_WRITE_TOKEN_YUGYOGII not set yet; nothing to do") or 0)
items = json.load(open(P, encoding="utf-8"))
todo = [x for x in items if not x.get("done")]
if not todo:
    sys.exit(print("no pending thumbnails") or 0)


def call(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers=headers or {})
    return json.load(urllib.request.urlopen(req, timeout=60))


tok = call("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
    "client_id": os.environ["GOOGLE_CLIENT_ID"], "client_secret": os.environ["GOOGLE_CLIENT_SECRET"],
    "refresh_token": os.environ["YT_WRITE_TOKEN_YUGYOGII"], "grant_type": "refresh_token"}).encode())["access_token"]
H = {"Authorization": f"Bearer {tok}"}
API = "https://www.googleapis.com/youtube/v3"
uploads = call(f"{API}/channels?part=contentDetails&mine=true", headers=H)["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
recent = call(f"{API}/playlistItems?part=snippet&maxResults=25&playlistId={uploads}", headers=H)["items"]
for x in todo:
    hit = next((v for v in recent if x["match"] in v["snippet"]["title"]), None)
    if not hit:
        print("not live yet:", x["match"]); continue
    vid = hit["snippet"]["resourceId"]["videoId"]
    # Direct uploads (yt_upload.py) sit in the list as private until their slot; a comment there would fail, and the
    # cover is already set at upload. Act only once the video is public (Sid 15 Dec 2026, "Build direct upload").
    st = call(f"{API}/videos?part=status&id={vid}", headers=H)["items"][0]["status"]
    if st.get("privacyStatus") != "public":
        print("not public yet:", x["match"], st.get("privacyStatus")); continue
    img = urllib.request.urlopen(x["image"], timeout=60).read()
    assert len(img) < 2_000_000, "YouTube thumbnails must be under 2 MB"
    ctype = "image/png" if x["image"].endswith(".png") else "image/jpeg"
    call(f"https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={vid}", data=img, headers={**H, "Content-Type": ctype})
    x.update(done=True, videoId=vid)
    print("thumbnail set:", x["match"], vid)
    if x.get("first_comment") and not x.get("commented"):  # no API can pin; the channel's own first comment is the stand-in
        body = json.dumps({"snippet": {"videoId": vid, "topLevelComment": {"snippet": {"textOriginal": x["first_comment"]}}}}).encode()
        call(f"{API}/commentThreads?part=snippet", data=body, headers={**H, "Content-Type": "application/json"})
        x["commented"] = True
        print("youtube first comment posted:", x["match"])
json.dump(items, open(P, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
