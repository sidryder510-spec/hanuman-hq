"""YugYogii Facebook Page profile, one-off (Sid, 24 Dec 2026: "Do it yourself", on the Page name and intro he okayed 21 Dec).
Sets the fields in teams/yugyogii/meta_profile.json that differ from the Page now, reads them back, records each result.
Meta refuses some fields over the API (the Page name usually); those are recorded as refused, never retried another way.
The Instagram bio has no API at all, so it isn't here. Env: META_PUBLISH_TOKEN_YUGYOGI.
"""
import json, os

PAGE = "1500039859851414"
G = "https://graph.facebook.com/v27.0"
CFG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "teams", "yugyogii", "meta_profile.json")


def plan(want, cur):
    """Fields whose wanted value differs from the current one (spaces at the ends ignored)."""
    return {k: v for k, v in want.items() if (cur.get(k) or "").strip() != v.strip()}


def main():
    import requests
    cfg = json.load(open(CFG, encoding="utf-8"))
    if cfg.get("done"):
        print("done already"); return
    tok = os.environ["META_PUBLISH_TOKEN_YUGYOGI"]

    def get():
        row = {}
        for f in cfg["page"]:
            b = requests.get(f"{G}/{PAGE}", params={"fields": f, "access_token": tok}, timeout=60).json()
            row[f] = b.get(f)
        return row

    todo = plan(cfg["page"], get())
    print("changing:", list(todo))
    result = {}
    for f, v in todo.items():  # one field per call, so a refused name doesn't block the intro
        b = requests.post(f"{G}/{PAGE}", data={f: v, "access_token": tok}, timeout=60).json()
        result[f] = "set" if b.get("success") else "refused: " + (b.get("error") or {}).get("message", str(b))[:200]
    left = plan(cfg["page"], get())
    for f in cfg["page"]:
        if f not in todo:
            result[f] = "already right"
        elif f in left and result[f] == "set":
            result[f] = "set but read-back differs"
    print(json.dumps(result, ensure_ascii=False, indent=1))
    cfg["result"], cfg["done"] = result, True  # one try only; anything refused goes back to Sid
    json.dump(cfg, open(CFG, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
