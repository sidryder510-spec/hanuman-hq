"""Watch a list of public YouTube Shorts with Gemini's free tier and code each one the same way (niche study, 26 Dec 2026).

  python watch_batch.py ids.txt out/     -> out/watch.json, out/frames/<id>_first.jpg, out/frames/<id>_cover.jpg
Study only: the output is delivered encrypted, never committed readable.
"""
import json, os, pathlib, re, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
import requests

KEY = os.environ["GEMINI_API_KEY"].strip()
API = "https://generativelanguage.googleapis.com/v1beta/models"
S, N, B = {"type": "STRING"}, {"type": "NUMBER"}, {"type": "BOOLEAN"}
def O(**p): return {"type": "OBJECT", "properties": p, "required": list(p)}
def A(i): return {"type": "ARRAY", "items": i}
SCHEMA = O(
    spoken_language=S, voice=S, visual_style=S, shows_real_person_talking=B,
    first_frame_visual=S, first_frame_text_verbatim=S, first_2s_what_moves=S, first_2s_words_spoken_verbatim=S,
    first_sentence_verbatim=S, first_sentence_english=S, first_sentence_ends_s=N, hook_type=S,
    question_or_promise=S, question_clear_by_s=N, main_answer=S, main_answer_at_s=N,
    beats=A(O(t=N, what=S)), scene_changes_s=A(N), on_screen_text_style=S,
    names_viewer_or_their_life=S, last_5s_words=S, last_5s_visual=S,
    ctas=A(O(start_s=N, end_s=N, kind=S, words=S, spoken=B)), ends_on=S, loops_to_start=B, music_and_sound=S,
    transcript=A(O(t=N, line=S)))
PROMPT = """Watch this whole short video and code it for a content study. Report only what is really in it; write "unclear" or -1 when you can't tell.
Times are seconds from the start. Rules:
- first_frame_text_verbatim: the text on screen in the very first frame, "" if none. first_2s_words_spoken_verbatim: only words heard before 2.0 s.
- hook_type: one of: question, surprising claim, viewer's own situation, warning or loss, story already in action, comparison, instruction, greeting or intro, other.
- question_clear_by_s: when a new viewer first understands what question or promise the video will answer. main_answer_at_s: when that is actually answered.
- beats: each new piece of information or story turn. scene_changes_s: every moment the picture changes to a different image, shot, graphic or slide.
- names_viewer_or_their_life: quote the words that speak to the viewer's own life, home, money or habits; "" if none.
- ctas: every ask (subscribe, follow, like, share, comment, link), spoken or on screen. ends_on: story/answer, lesson, call to action, loop, or cut off.
- voice: human or AI-sounding, gender, pace. transcript: original language, one item per sentence."""


def watch(vid, models):
    body = {"contents": [{"parts": [{"file_data": {"file_uri": f"https://www.youtube.com/watch?v={vid}"}, "video_metadata": {"fps": 2}}, {"text": PROMPT}]}],
            "generationConfig": {"temperature": 0, "responseMimeType": "application/json", "responseSchema": SCHEMA}}
    err = ""
    for m in models:
        try:
            r = requests.post(f"{API}/{m}:generateContent", headers={"x-goog-api-key": KEY}, json=body, timeout=100).json()
            if "error" in r:
                err += f"{m}: {r['error'].get('code')} {r['error'].get('message', '')[:60]} | "
                continue
            return {"model": m, **json.loads("".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]))}
        except Exception as e:
            err += f"{m}: {type(e).__name__} | "
    return {"error": err}


def main(idfile, out):
    out = pathlib.Path(out); (out / "frames").mkdir(parents=True, exist_ok=True)
    ids = [x.split()[0] for x in open(idfile) if x.strip() and not x.startswith("#")]
    names = [m["name"].split("/", 1)[1] for m in requests.get(API, headers={"x-goog-api-key": KEY}, params={"pageSize": 200}, timeout=60).json().get("models", [])]
    models = sorted((n for n in names if re.fullmatch(r"gemini-\d(\.\d+)?-flash(-lite)?", n)), reverse=True)[:5]
    print("models", models)
    f = out / "watch.json"
    res = json.loads(f.read_text()) if f.exists() else {}   # an earlier run's results: only the missing ones are watched
    end, lock = time.time() + 14 * 60, threading.Lock()

    def one(job):
        i, v = job
        for tag, urls in {"first": ["frame0.jpg"], "cover": ["oardefault.jpg", "maxresdefault.jpg", "hqdefault.jpg"]}.items():
            for u in urls:
                if (out / "frames" / f"{v}_{tag}.jpg").exists(): break
                r = requests.get(f"https://i.ytimg.com/vi/{v}/{u}", timeout=30)
                if r.status_code == 200 and len(r.content) > 2000:
                    (out / "frames" / f"{v}_{tag}.jpg").write_bytes(r.content); break
        if "error" not in res.get(v, {"error": 1}) or time.time() > end: return
        k = i % len(models)   # spread the calls over the free models
        w = watch(v, models[k:] + models[:k])
        with lock:
            res[v] = w; print(i + 1, v, w.get("model") or w.get("error"), flush=True)
            f.write_text(json.dumps(res, ensure_ascii=False, indent=1))
    with ThreadPoolExecutor(4) as ex: list(ex.map(one, enumerate(ids)))
    (out / "report.md").write_text(f"# watched {sum('error' not in res.get(v, {'error': 1}) for v in ids)} of {len(ids)}\n")


main(sys.argv[1], sys.argv[2])
