"""Voice for a puppet-stage Short. Gemini Charon only (Sid, 11 Dec 2026), fixed gap between lines.
Writes <ep>/audio/voice.wav and <ep>/audio/timing.json (start/end per line, words per second).
Fails if the total is over max_total_s; even_pace.py then evens the per-line speed.

Two modes (lines.json "voice_mode"; env VOICE_MODE overrides lines.json):
- "whole" (default for Gemini, Sid's go 11 Dec 2026): ONE Gemini request voices the whole part, lines separated
  by blank lines and a pause instruction. split_take.py finds the line breaks again, so the rest of the pipeline
  is unchanged. The take is saved as audio/take.wav + take.json and reused while the script, voice, style and
  model are the same: a re-run after a bad split or a failed later step costs no new request. To force a new
  take, delete audio/take.wav. If the split is refused, set "split": {"cuts_s": [...]} in lines.json from
  take.json's pause list (or tune split.min_silence_s etc.) and re-run.
- "per_line": the old path, one request per line (about 11 requests a part; the free tier allows about 10 a day).
Optional "tempo" in lines.json (default 1.0, 0.9 to 1.12): one steady speed for the whole part, applied to every line
the same way (pitch kept), for a take that is natural but a little slow. Never a speed change mid-video.
Usage: python voice.py teams/yugyogii/episodes/hanuman-04"""
import asyncio, base64, hashlib, json, os, statistics, subprocess, sys, time, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import split_take  # noqa: E402

SR = 24000
DEFAULT_MODEL = "gemini-3.8-flash-tts"
WHOLE_STYLE = (" Read each line as its own sentence, and leave a clear pause of about one second"
               " before the next line; keep the same pace across the whole reading.")


def gemini_pcm(ep, text, style):
    """One Gemini TTS request (voice from lines.json, Charon): raw 16-bit PCM at 24 kHz. Retries transient errors."""
    body = {"contents": [{"role": "user", "parts": [{"text": text, "speech_metadata": {"style": style}}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "responseFormat": {"audio": {"mimeType": "AUDIO_L16", "sampleRate": SR}},
                                 "speechConfig": {"voiceConfig": {"voice": ep["voice"]}}}}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{ep.get('model', DEFAULT_MODEL)}:generateContent"
    for attempt in range(5):  # free tier rate limits: back off and retry, same settings
        try:
            req = urllib.request.Request(url, json.dumps(body).encode(), {"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"})
            data = json.load(urllib.request.urlopen(req, timeout=180))
            return base64.b64decode(data["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
        except Exception as e:
            detail = e.read().decode()[:400] if hasattr(e, "read") else ""
            print("gemini retry:", str(e)[:200], detail)
            if attempt == 4 or "PerDay" in detail:  # a daily cap won't clear by waiting
                raise
            time.sleep(30 * (attempt + 1))


def pcm_to_wav(pcm, path):
    raw = path + ".pcm"
    open(raw, "wb").write(pcm)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", raw, path], check=True)
    os.remove(raw)


def take_key(ep, text, style):
    blob = json.dumps([ep.get("model", DEFAULT_MODEL), ep["voice"], style, text], ensure_ascii=False)
    return hashlib.sha256(blob.encode()).hexdigest()[:16]


def whole_take(ep, out, request=gemini_pcm):
    """Per-line source clips cut from one whole-part take. One request at most; none if a matching take is saved."""
    texts = [ln["text"] for ln in ep["lines"]]
    text = "\n\n".join(texts)
    style = ep.get("style", "") + WHOLE_STYLE
    key = take_key(ep, text, style)
    take, meta_path = f"{out}/take.wav", f"{out}/take.json"
    meta = json.load(open(meta_path, encoding="utf-8")) if os.path.exists(meta_path) else {}
    if os.path.exists(take) and meta.get("key") == key:
        print("reusing saved take (no Gemini request)", flush=True)
    else:
        pcm_to_wav(request(ep, text, style), take)
        meta = {"key": key, "requests": 1, "voiced_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
        print("whole part voiced in 1 request", flush=True)
    sp = ep.get("split", {})
    cfg = {k: v for k, v in sp.items() if k in split_take.DEFAULTS}
    try:
        samples, sr, cuts, report = split_take.split(take, texts, cfg, sp.get("cuts_s"))
    except split_take.SplitError as e:
        meta.update(split_ok=False, error=str(e), report=e.report)
        json.dump(meta, open(meta_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        sys.exit(f"take saved, split refused: {e}")
    meta.update(split_ok=True, error=None, report=report)
    json.dump(meta, open(meta_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("cuts at", cuts, "ratios", report["ratios"], flush=True)
    srcs = [f"{out}/l{i:02d}.src.wav" for i in range(len(texts))]
    split_take.write_clips(samples, sr, cuts, srcs)
    return srcs


def per_line(ep, out, gemini, request=gemini_pcm):
    """The old path: one request per line."""
    srcs = []
    for i, ln in enumerate(ep["lines"]):
        src = f"{out}/l{i:02d}.src.{'wav' if gemini else 'mp3'}"
        if gemini:
            pcm_to_wav(request(ep, ln["text"], ep.get("style", "")), src)
            time.sleep(float(os.environ.get("GEMINI_GAP_S", 22)))  # free tier allows only a few requests a minute
        else:
            asyncio.run(edge_say(ep, ln["text"], src))
        print(f"line {i} voiced", flush=True)
        srcs.append(src)
    return srcs


async def edge_say(ep, text, path):
    import edge_tts
    for attempt in range(4):  # the free service sometimes drops a connection; retry, same settings
        try:
            return await edge_tts.Communicate(text, ep["voice"], rate=ep["rate"], pitch=ep["pitch"]).save(path)
        except Exception:
            if attempt == 3:
                raise
            await asyncio.sleep(3 * (attempt + 1))


def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))


def main(ep_dir, request=gemini_pcm):
    ep = json.load(open(os.path.join(ep_dir, "lines.json"), encoding="utf-8"))
    out = os.path.join(ep_dir, "audio"); os.makedirs(out, exist_ok=True)
    gemini = ep.get("engine") == "gemini"
    if not gemini and not ep.get("allow_edge_tts"):  # Sid 11 Dec: one narrator (Charon) for every part; Madhur only by explicit opt-in
        sys.exit("engine is not gemini: parts use Charon only (set allow_edge_tts to override, with Sid's OK)")
    if gemini and request is gemini_pcm and not os.environ.get("GEMINI_API_KEY"):
        sys.exit("engine is gemini but the GEMINI_API_KEY secret is not set")
    mode = os.environ.get("VOICE_MODE") or ep.get("voice_mode") or ("whole" if gemini else "per_line")
    if mode not in ("whole", "per_line"):
        sys.exit(f"unknown voice_mode {mode!r} (whole or per_line)")
    if mode == "whole" and not gemini:
        sys.exit("voice_mode whole needs engine gemini")
    print(f"voice mode: {mode}", flush=True)
    srcs = whole_take(ep, out, request) if mode == "whole" else per_line(ep, out, gemini, request)

    tempo = float(ep.get("tempo", 1.0))
    assert 0.9 <= tempo <= 1.12, f"tempo {tempo} outside 0.9 to 1.12"
    speed = f",atempo={tempo:.4f}" if tempo != 1.0 else ""
    parts, timing, t = [], [], 0.0
    for i, (ln, src) in enumerate(zip(ep["lines"], srcs)):
        wav = f"{out}/l{i:02d}.wav"
        # trim edge silence so the gap is the only pause between lines
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af",
                        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse" + speed,
                        "-ar", str(SR), "-ac", "1", wav], check=True)
        d = dur(wav)
        words = len(ln["text"].replace("।", " ").replace(",", " ").replace("?", " ").split())
        timing.append({"i": i, "start": round(t, 3), "end": round(t + d, 3), "words": words, "wps": round(words / d, 2), "text": ln["text"]})
        parts.append(wav); t += d + ep["gap_s"]

    gap = f"{out}/gap.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(ep["gap_s"]), gap], check=True)
    lst = f"{out}/list.txt"
    with open(lst, "w") as fh:
        for p in parts:
            fh.write(f"file '{os.path.abspath(p)}'\nfile '{os.path.abspath(gap)}'\n")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "pcm_s16le", f"{out}/voice.wav"], check=True)
    for p in parts + srcs + [gap, lst]:
        os.remove(p)

    med = statistics.median(x["wps"] for x in timing)
    total = round(t, 2)
    bad = [x for x in timing if x["words"] >= 4 and abs(x["wps"] - med) / med > 0.12]
    json.dump({"total_s": total, "median_wps": med, "voice": ep["voice"], "rate": ep["rate"], "tempo": tempo, "mode": mode, "lines": timing, "speed_outliers": bad},
              open(f"{out}/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"total {total}s, median {med} w/s, outliers {len(bad)}")
    assert total <= ep["max_total_s"], f"too long: {total}s"


if __name__ == "__main__":
    main(sys.argv[1])
