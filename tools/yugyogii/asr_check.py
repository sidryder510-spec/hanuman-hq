#!/usr/bin/env python3
"""Listen check for narration (free Gemini key, text model, not the TTS quota).

    python tools/yugyogii/asr_check.py <episode-id> [...]

Sends each episode's audio/voice.wav with its expected lines (timing.json) to a Gemini Flash model and writes
teams/yugyogii/reviews/asr/<episode-id>.md: each line is cut out on its own and checked (what is heard, and any
line whose words are cut, missing or extra). A whole-track check passed the Narak original whose last lines were split
one phrase late (21 Dec), so the per-line check is the default. Used by the Independent Reviewer on re-cuts (recut.py), because a cut in the wrong place can
drop a word that the waveform alone doesn't show. Reads only; posts nothing.
"""
import base64
import json
import os
import pathlib
import re
import sys

import requests

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from linkreader.read_link import gemini_model  # noqa: E402  (picks the newest Flash text model)

ROOT = pathlib.Path(__file__).resolve().parents[2]
PROMPT = """You are checking a Hindi narration track against its script. Listen carefully.
Expected lines (index, start-end seconds, text):
{lines}

Answer in plain text, two parts:
1. HEARD: for every expected line index, the exact words you hear in that time span, in Devanagari.
2. CHECK: for every line, "OK" if the heard words match the expected text (small spelling differences are fine), otherwise
   say exactly what differs: a word cut off at the start or end, a missing word, an extra word, a word from another line,
   or a click/jump in the audio. End with one line "VERDICT: PASS" if every line is OK, else "VERDICT: FIX lines ...".
"""


PROMPT_LINES = """Each audio clip below is one short piece of a Hindi narration. Transcribe each clip on its own, word for
word, in Devanagari, exactly as spoken (numbers in words, the way they are said). Do not guess or complete sentences: if a clip starts or ends
mid-word, write only what is audible. Answer one line per clip, in order: "<index>: <words>". Nothing else.
"""


def check_lines(ep: str, key: str, model: str, only=None) -> str:
    """One request, one short clip per line: a whole-track check can miss a line split one phrase late.
    only=[i]: send just those clips (a model shown all clips at once can move words between neighbours)."""
    import subprocess
    import tempfile
    d = ROOT / "teams/yugyogii/episodes" / ep
    t = json.loads((d / "audio/timing.json").read_text())
    parts = [{"text": PROMPT_LINES}]
    with tempfile.TemporaryDirectory() as tmp:
        for x in t["lines"]:
            if only is not None and x["i"] not in only:
                continue
            f = f"{tmp}/{x['i']}.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(d / "audio/voice.wav"), "-ss", str(x["start"]),
                            "-to", str(x["end"]), f], check=True)
            parts += [{"text": f"Clip {x['i']}:"},
                      {"inline_data": {"mime_type": "audio/wav", "data": base64.b64encode(open(f, "rb").read()).decode()}}]
    body = {"contents": [{"parts": parts}], "generationConfig": {"temperature": 0.1}}
    r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                      headers={"x-goog-api-key": key}, json=body, timeout=240).json()
    if "error" in r:
        return f"ERROR {model}: {r['error'].get('message', '')[:300]}"
    return "\n".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]).strip()


def compare(ep: str, heard: str) -> str:
    """Blind transcript vs the script, line by line (the model never sees the script, so it can't echo it)."""
    import difflib
    import re
    t = json.loads((ROOT / "teams/yugyogii/episodes" / ep / "audio/timing.json").read_text())
    # some answers number the clips like a clock, "00:24: ...": that is clip 24, not clip 0
    got = {int(m.group(1)): m.group(2).strip() for m in re.finditer(r"^\W*(?:clip\s*)?(?:0{1,2}:(?=[\d:]*\d:))*(\d+)\W*[:.]\s*(.*)$", heard, re.M | re.I)}
    said = dict(zip("123456789", "एक दो तीन चार पाँच छह सात आठ नौ".split()))  # scripts write "1 हाँ 2 नहीं"; big numbers come as words
    norm = lambda x: re.sub(r"[^\w\u0900-\u097F]+", "", x).replace("़", "").translate(str.maketrans(said))
    out, bad = [], []
    for x in t["lines"]:
        h = got.get(x["i"], "")
        r = difflib.SequenceMatcher(None, norm(x["text"]), norm(h)).ratio()
        ok = r >= 0.8
        bad += [] if ok else [x["i"]]
        out.append(f"{x['i']}: {'OK ' if ok else 'CHECK'} {r:.2f} | script: {x['text']} | heard: {h}")
    out.append("VERDICT: PASS" if not bad else f"VERDICT: CHECK lines {bad} (match under 0.80)")
    return "\n".join(out)


def check(ep: str, key: str, model: str) -> str:
    d = ROOT / "teams/yugyogii/episodes" / ep
    t = json.loads((d / "audio/timing.json").read_text())
    lines = "\n".join(f"{x['i']}: {x['start']:.2f}-{x['end']:.2f} {x['text']}" for x in t["lines"])
    audio = base64.b64encode((d / "audio/voice.wav").read_bytes()).decode()
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/wav", "data": audio}},
                                    {"text": PROMPT.format(lines=lines)}]}],
            "generationConfig": {"temperature": 0.1}}
    r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                      headers={"x-goog-api-key": key}, json=body, timeout=90).json()
    if "error" in r:
        return f"ERROR {model}: {r['error'].get('message', '')[:300]}"
    return "\n".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]).strip()


def models(key):
    ms = requests.get("https://generativelanguage.googleapis.com/v1beta/models", timeout=60,
                      headers={"x-goog-api-key": key}, params={"pageSize": 200}).json().get("models", [])
    bad = ("tts", "image", "live", "audio", "embedding", "robotics", "computer")
    ok = [m["name"].split("/", 1)[1] for m in ms if "flash" in m["name"] and "generateContent" in m.get("supportedGenerationMethods", [])
          and not any(b in m["name"] for b in bad)]
    first = gemini_model(key)
    return ([first] if first else []) + [m for m in ok if m != first and "lite" not in m][:3]


def safe(ep, key, model, only=None):
    # a read timeout on one request must not stop the whole batch: count it as a busy model
    try:
        return check_lines(ep, key, model, only=only) if only else check_lines(ep, key, model)
    except Exception as e:  # noqa: BLE001
        return f"ERROR {model}: {type(e).__name__}"


def listen(ep, key, cands):
    """Blind transcript of ROOT's episode compared with its script. Returns (model, text ending in FINAL: ...), or an ERROR text."""
    for model in cands:  # a busy model answers "high demand": try the next one
        res = safe(ep, key, model)
        if not res.startswith("ERROR"):
            break
    if res.startswith("ERROR"):
        return model, res
    rep = compare(ep, res)
    bad = [int(i) for i in re.findall(r"\d+", rep.rsplit("VERDICT:", 1)[1].split("(")[0])] if "CHECK lines" in rep else []
    if not bad or len(bad) > 10:
        return model, rep + "\n" + ("FINAL: PASS" if not bad else f"FINAL: CHECK lines {bad}") + "\n\nRaw transcript:\n" + res
    # confirm each flagged line alone, so a word heard in a neighbouring clip can't be borrowed
    alone = []
    for i in bad:
        a = safe(ep, key, model, only=[i])
        alone.append(a if not a.startswith("ERROR") else f"{i}: ")
    rep2 = compare(ep, "\n".join(alone))
    keep = [l for l in rep2.splitlines() if re.match(r"(\d+):", l) and int(l.split(":")[0]) in bad]
    still = [int(l.split(":")[0]) for l in keep if "CHECK" in l]
    return model, (rep + "\n\nFlagged lines heard alone (final):\n" + "\n".join(keep) + "\n" +
                   ("FINAL: PASS" if not still else f"FINAL: CHECK lines {still}") + "\n\nRaw transcript:\n" + res)


def main(eps):
    key = os.environ["GEMINI_API_KEY"].strip()
    cands = models(key)
    out = ROOT / "teams/yugyogii/reviews/asr"
    out.mkdir(parents=True, exist_ok=True)
    for ep in eps:
        assert ep.replace("-", "").isalnum(), ep
        model, res = listen(ep, key, cands)
        (out / f"{ep}.md").write_text(f"# Listen check (blind): {ep} ({model})\n\n{res}\n")
        print(f"== {ep}\n{res[-400:]}")


if __name__ == "__main__":
    main(sys.argv[1:])
