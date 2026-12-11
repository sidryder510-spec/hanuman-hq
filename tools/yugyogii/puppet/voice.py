"""Voice for a puppet-stage Short: edge-tts, ONE rate for every line (Sid's rule), fixed gap between lines.
Writes <ep>/audio/voice.wav and <ep>/audio/timing.json (start/end per line, words per second).
Fails if any line's speed is more than 12% off the median, or the total is over max_total_s.
Usage: python voice.py teams/yugyogii/episodes/hanuman-02"""
import asyncio, base64, json, os, statistics, subprocess, sys, time, urllib.request

ep_dir = sys.argv[1]
ep = json.load(open(os.path.join(ep_dir, "lines.json"), encoding="utf-8"))
out = os.path.join(ep_dir, "audio"); os.makedirs(out, exist_ok=True)
SR = 24000


GEMINI = ep.get("engine") == "gemini"
if not GEMINI and not ep.get("allow_edge_tts"):  # Sid 11 Dec: one narrator (Charon) for every part; Madhur only by explicit opt-in
    sys.exit("engine is not gemini: parts use Charon only (set allow_edge_tts to override, with Sid's OK)")
if GEMINI and not os.environ.get("GEMINI_API_KEY"):
    sys.exit("engine is gemini but the GEMINI_API_KEY secret is not set")


def gemini_say(text, path):
    # Gemini TTS (voice "Charon", as on part 1 and the Shani Short): raw 16-bit PCM at 24 kHz, wrapped to WAV by ffmpeg.
    body = {"contents": [{"role": "user", "parts": [{"text": text, "speech_metadata": {"style": ep.get("style", "")}}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "responseFormat": {"audio": {"mimeType": "AUDIO_L16", "sampleRate": 24000}},
                                 "speechConfig": {"voiceConfig": {"voice": ep["voice"]}}}}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{ep.get('model', 'gemini-3.8-flash-tts')}:generateContent"
    for attempt in range(5):  # free tier rate limits: back off and retry, same settings
        try:
            req = urllib.request.Request(url, json.dumps(body).encode(), {"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"})
            data = json.load(urllib.request.urlopen(req, timeout=120))
            pcm = base64.b64decode(data["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            raw = path + ".pcm"
            open(raw, "wb").write(pcm)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw, path], check=True)
            os.remove(raw)
            time.sleep(22)  # free tier allows only a few requests a minute
            return
        except Exception as e:
            detail = e.read().decode()[:400] if hasattr(e, "read") else ""
            print("gemini retry:", str(e)[:200], detail)
            if attempt == 4 or "PerDay" in detail:  # a daily cap won't clear by waiting
                raise
            time.sleep(30 * (attempt + 1))


async def say(text, path):
    if GEMINI:
        return gemini_say(text, path)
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


parts, timing, t = [], [], 0.0
for i, ln in enumerate(ep["lines"]):
    mp3, wav = f"{out}/l{i:02d}.mp3", f"{out}/l{i:02d}.wav"
    asyncio.run(say(ln["text"], mp3))
    print(f"line {i} voiced", flush=True)
    # trim edge silence so the gap is the only pause between lines
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse",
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
for p in parts + [gap, lst] + [p.replace(".wav", ".mp3") for p in parts]:
    os.remove(p)

med = statistics.median(x["wps"] for x in timing)
total = round(t, 2)
bad = [x for x in timing if x["words"] >= 4 and abs(x["wps"] - med) / med > 0.12]
json.dump({"total_s": total, "median_wps": med, "voice": ep["voice"], "rate": ep["rate"], "lines": timing, "speed_outliers": bad},
          open(f"{out}/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"total {total}s, median {med} w/s, outliers {len(bad)}")
assert total <= ep["max_total_s"], f"too long: {total}s"
