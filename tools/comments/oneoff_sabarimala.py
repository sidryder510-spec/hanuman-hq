"""One-off, Sid 28 Dec 2026 ("Yes, post it"): one reply from the YugYogi Page to one comment on the Facebook Sabarimala reel.
Posts only if exactly one comment matches and the Page has not replied to it. Prints no names."""
import json, os, sys, urllib.error, urllib.parse, urllib.request

G, PAGE, REEL = "https://graph.facebook.com/v27.0", "1500039859851414", "1926670375162441"
COMMENT, REPLY = "ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ", "स्वामिये शरणम् अय्यप्पा 🙏 आपका बहुत धन्यवाद।"
norm = lambda t: " ".join((t or "").split())


def api(method, path, **p):
    data = urllib.parse.urlencode({**p, "access_token": os.environ["META_PUBLISH_TOKEN_YUGYOGI"]})
    post = method == "POST"
    try:
        return json.load(urllib.request.urlopen(urllib.request.Request(
            f"{G}/{path}" + ("" if post else "?" + data), data=data.encode() if post else None, method=method), timeout=60))
    except urllib.error.HTTPError as e:
        sys.exit(f"{method} {path} -> {e.code} {e.read().decode()[:400]}")


cs = api("GET", f"{REEL}/comments", fields="id,message,created_time,from{id},comments.limit(50){message,from{id}}", filter="toplevel", limit=100).get("data", [])
hits = [c for c in cs if norm(c.get("message")) == COMMENT]
print("comments on the reel:", len(cs), "| exact matches:", len(hits), "| author id visible:", [bool(c.get("from")) for c in hits])
if len(hits) != 1:
    sys.exit("not exactly one match: nothing posted")
replies = hits[0].get("comments", {}).get("data", [])
if any((r.get("from") or {}).get("id") == PAGE or norm(r.get("message")) == REPLY for r in replies):
    sys.exit("the Page already replied: nothing posted")
rid = api("POST", f"{hits[0]['id']}/comments", message=REPLY)["id"]
back = api("GET", rid, fields="message,created_time,from{id},parent{id}")
print("posted; read back:", back.get("message"), back.get("created_time"), "| as Page:", (back.get("from") or {}).get("id") == PAGE,
      "| under the right comment:", (back.get("parent") or {}).get("id") == hits[0]["id"])
