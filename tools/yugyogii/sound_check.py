#!/usr/bin/env python3
"""Sound check of a finished YugYogii video. A new video cannot be queued or posted without a passed report from here.

    python tools/yugyogii/sound_check.py run [<episode> ...]      # no names: every queued, unposted video without a report
    python tools/yugyogii/sound_check.py measure <video> <voice.wav>            # measured faults only, prints them
    python tools/yugyogii/sound_check.py clear <episode> "<who>: <what was heard>"   # reviewer clears the word lines only

Two parts, both on the finished file (voice + music + effects), against the episode's own voice take:
1. Measured faults (numpy + ffmpeg, no network). These decide. Planted faults and the limits: test_sound_check.py.
   The voice take is also held against Gemini's original recording (take.wav), so a word lost while cutting it up shows.
2. Words: a free Gemini model that never sees the script writes down each line as heard through the music (asr_check.py).
   A line that doesn't match the script needs a fix, or the Independent Reviewer's written reason (clear). It catches a
   wrong, missing or swapped phrase, not a cut or drowned word: on 28 Dec 2026 it wrote down three cut-off line endings and
   three words under loud noise as if they were whole. Part 1 catches those.
Report: teams/yugyogii/sound/<episode>.json, tied to the file by its sha256, read by sound_gate.py.

Can't judge: whether the voice acts well, the music fits or an effect sounds cheap. Can miss: a faint click under speech, a click
already in the voice take, light clipping, and a word cut while re-cutting an old voice (recut.py keeps no original).
"""
import datetime as dt
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile

os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")  # several checks run side by side
import numpy as np  # noqa: E402

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import sound_gate  # noqa: E402

ROOT = HERE.parents[1]
Y = ROOT / "teams/yugyogii"
SR = 48000
HOP = SR // 40  # 25 ms steps
BANDS = [315 * 2 ** (k / 3) for k in range(12)]  # third-octave centres 315-4000 Hz, where speech is understood

# Limits, set on 28 Dec 2026 between the worst of 33 finished videos (first number) and the planted faults.
VOICE_LOW = 0.5     # voice under half its usual level (-6 dB); finished videos stay within 3 dB
COVERED = 0.35      # how far the voice clears the music over 0.4 s (0 to 1); finished videos: 0.46 or more, planted: 0.24 or less
BURST_DB = 5.0      # music or effects over the voice's usual level for 0.2 s; finished videos: up to 3 dB
LUFS = (-17.0, -13.0)
PEAK = 0.0          # dBTP
SILENT_DB = -45.0


def load(f, ch=1):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-vn", "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"],
                       capture_output=True, check=True)
    x = np.frombuffer(p.stdout, "f4").astype(float)
    return x.reshape(-1, ch) if ch > 1 else x


def band(x, lo, hi):
    n = 2 ** int(np.ceil(np.log2(len(x))))
    f = np.fft.rfftfreq(n, 1 / SR)
    w = np.clip((f - lo * 0.9) / (lo * 0.2), 0, 1) * np.clip((hi * 1.1 - f) / (hi * 0.2), 0, 1)
    return np.fft.irfft(np.fft.rfft(x, n) * w, n)[:len(x)]


def db(p):
    return 10 * np.log10(np.maximum(p, 1e-12))


def power(x, k, step=HOP):
    """Mean power over k steps, one value a step."""
    e = (x[:len(x) // step * step].reshape(-1, step) ** 2).mean(1)
    return np.convolve(e, np.ones(k) / k, "valid")


def spans(idx, width, step=HOP / SR, least=0.0):
    """Step numbers -> [(from s, to s)], joining neighbours; only runs that last `least` seconds or more."""
    out = []
    for i in np.asarray(idx, int):
        a, b = i * step, i * step + width
        if out and a <= out[-1][1] + 0.1:
            out[-1][1] = b
        else:
            out.append([a, b])
    return [(round(float(a), 2), round(float(b), 2)) for a, b in out if b - a >= least - 1e-6]


def lag(mix, voice):
    n = 2 ** int(np.ceil(np.log2(len(mix) + len(voice))))
    c = np.fft.irfft(np.fft.rfft(mix, n) * np.conj(np.fft.rfft(voice, n)))
    s = 3 * SR
    return int(np.argmax(np.concatenate([c[-s:], c[:s]]))) - s


def audibility(voice, rest):
    """Per step: share of the third-octave speech bands' range in which the voice clears the rest (a simple speech
    intelligibility index: a band counts fully 12 dB over the rest and not at all 6 dB under), averaged over 0.4 s."""
    w = 2 * HOP
    win = np.hanning(w)

    def spec(x):
        i = np.arange(0, len(x) - w + 1, HOP)
        p = np.abs(np.fft.rfft(x[i[:, None] + np.arange(w)] * win, axis=1)) ** 2
        f = np.fft.rfftfreq(w, 1 / SR)
        return np.stack([p[:, (f >= c / 2 ** (1 / 6)) & (f < c * 2 ** (1 / 6))].sum(1) for c in BANDS], 1)
    v, r = spec(voice), spec(rest)
    k = np.ones(16)
    v, r = (np.stack([np.convolve(b, k, "valid") for b in a.T], 1) for a in (v, r))
    return np.clip((db(v / np.maximum(r, 1e-12)) + 6) / 18, 0, 1).mean(1)


def loudness(f):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(f), "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True, check=True).stderr
    e = e[e.rfind("Summary:"):]
    return float(re.search(r"I:\s+(\S+) LUFS", e).group(1)), float(re.search(r"Peak:\s+(\S+) dBFS", e).group(1))


def measure(video, voice_wav):
    """({fault: detail}, numbers). No faults = passed."""
    st, v = load(video, 2), load(voice_wav)
    x = st.mean(1)
    out, num = {}, {}

    def fault(name, detail):
        if detail:
            out[name] = detail

    # whole file: loudness, peaks, both sides, silence
    li, tp = loudness(video)
    num.update(loudness_lufs=li, true_peak_dbtp=tp)
    fault("overall loudness off", "" if LUFS[0] <= li <= LUFS[1] else f"{li} LUFS, should be {LUFS[0]:g} to {LUFS[1]:g}")
    fault("peaks over the limit", "" if tp <= PEAK else f"{tp} dBTP, should be {PEAK:g} or lower (encode the sound again a little lower)")
    side = db((st ** 2).mean(0))
    fault("one side quieter than the other", "" if abs(side[0] - side[1]) < 6 else f"{abs(side[0] - side[1]):.0f} dB apart")
    fault("sides cancel on a phone speaker", "" if db((x ** 2).mean()) > side.max() - 6 else "left and right are out of phase")
    q = db(power(x, 2))
    loud = np.where(q > SILENT_DB)[0]
    if not len(loud):
        return {"no sound": "the whole file is silent"}, num
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)],
                               capture_output=True, text=True, check=True).stdout)
    head, tail = loud[0] * HOP / SR, dur - (loud[-1] + 2) * HOP / SR
    num.update(silent_start_s=round(head, 2), silent_end_s=round(max(tail, 0), 2))
    fault("silence at the start", "" if head <= 0.3 else f"first {head:.1f} s")
    fault("silence at the end", "" if tail <= 1.5 else f"last {tail:.1f} s")
    fault("silence in the middle", [s for s in spans(np.where(q <= SILENT_DB)[0], 2 * HOP / SR, least=0.3) if s[0] > head and s[1] < dur - max(tail, 0) - 0.1])

    # line the voice take up with the finished sound; the small filter takes care of resampling and level
    L = lag(x, v)
    num["voice_shift_s"] = round(L / SR, 3)
    fault("voice out of step with the picture", "" if abs(L) <= 0.1 * SR else f"{L / SR:+.2f} s")
    m = x[L:] if L >= 0 else np.pad(x, (-L, 0))
    short = (len(v) - len(m)) / SR
    m = np.pad(m, (0, max(0, len(v) - len(m))))[:len(v)]
    fault("sound ends before the voice does", "" if short <= 0.05 else f"{short:.1f} s missing")
    ms, vs = band(m, 280, 4500), band(v, 280, 4500)
    A = np.stack([np.roll(vs, k) for k in range(-3, 4)])
    p = np.linalg.solve(A @ A.T + 1e-6 * np.eye(7), A @ ms) @ A  # the voice as it should sound in the mix

    def follow(k):
        e = lambda a, b: np.convolve((a[:len(a) // HOP * HOP] * b[:len(b) // HOP * HOP]).reshape(-1, HOP).mean(1), np.ones(k) / k, "valid")  # noqa: E731
        pp, mp, mm = e(p, p), e(ms, p), e(ms, ms)
        g = mp / np.maximum(pp, 1e-12)
        return g, db(pp), db(mm - mp * g)
    g, lv, lr = follow(4)  # 0.1 s
    usual = np.median(lv[lv > np.percentile(lv, 90) - 20])
    num["voice_level_db"] = round(float(usual), 1)
    ref = np.median(g[lv > usual - 6])
    low = (lv > usual - 10) & (lv > lr + 3) & (g < VOICE_LOW * ref)
    g5, lv5, lr5 = follow(20)  # 0.5 s: a softer, longer dip
    low5 = (lv5 > usual - 6) & (lv5 > lr5 + 3) & (g5 < 0.6 * ref)
    num["voice_lowest_db"] = round(float(20 * np.log10(max(1e-3, np.min(g5, initial=9 * ref, where=(lv5 > usual - 6) & (lv5 > lr5 + 3)) / ref))), 1)
    fault("voice missing, cut or too quiet", spans(sorted(set(np.where(low)[0]) | {i + j for i in np.where(low5)[0] for j in (0, 8, 16)}), 4 * HOP / SR))

    # music and effects = the finished sound minus the voice, following the slow level changes of the loudness step
    slow = np.convolve(np.pad(np.clip(np.where(lv5 > usual - 10, g5, ref), 0.6 * ref, 1.6 * ref), (10, 9), "edge"), np.ones(20) / 20, "same")
    rest = ms - p * np.interp(np.arange(len(p)), np.arange(len(slow)) * HOP + HOP / 2, slow)
    r2 = db(power(rest, 8))
    num["loudest_music_over_voice_db"] = round(float(r2.max() - usual), 1)
    fault("music or an effect far louder than the voice", spans(np.where(r2 > usual + BURST_DB)[0], 8 * HOP / SR))
    a = audibility(p * ref, rest)
    pw = power(p, 1)  # judge only stretches where he is speaking, not a pause after a loud syllable
    on = (db(np.convolve(pw, np.ones(16) / 16, "valid")) > usual - 8) & (np.convolve(db(pw) > usual - 12, np.ones(16), "valid") >= 9)
    on = on[:len(a)]
    num["least_audible_word"] = round(float(a[on].min()), 2)
    num["median_audible"] = round(float(np.median(a[on])), 2)
    fault("music or effects cover the voice", spans(np.where(on & (a[:len(on)] < COVERED))[0], 16 * HOP / SR))

    # clicks: the voice (24 kHz) and the music have nothing above 13 kHz, so a 1 ms spike there is a click; an effect lasts longer
    def spikes(s, lo, hi, floor, times):
        k = SR // 1000
        h = np.sqrt((band(s, lo, hi)[:len(s) // k * k].reshape(-1, k) ** 2).mean(1))
        z = np.pad(h, 20)
        near = lambda sign: np.max([z[20 + sign * d:20 + sign * d + len(h)] for d in range(4, 16)], 0)  # noqa: E731
        around = np.maximum(near(1), near(-1))
        num.setdefault("strongest_click", round(float((h * (h > times * around)).max()), 4))
        return np.where((h > floor) & (h > times * around))[0]
    fault("clicks", spans(spikes(x, 13500, 20000, 0.008, 4), 0.001, 0.001))

    # clipping: flat tops pile up right under the peak
    def pile(s):
        best = (0.0, 0.0)
        for i in range(0, len(s) - SR // 2, SR // 2):
            b = np.abs(s[i:i + SR // 2])
            top = b.max()
            n = (b > 0.97 * top).sum()
            if top > 0.2 and n >= 40:
                best = max(best, (n / max(1, ((b > 0.88 * top) & (b <= 0.97 * top)).sum()), i / SR))
        return best
    for s, where in ((x, "in the finished sound"), (v, "in the voice take")):
        r, at = pile(s)
        num["flat_tops " + where] = round(r, 2)
        fault("clipping " + where, "" if r < 2 else f"worst near {at:.1f} s")
    return out, num


def voice_take(audio):
    """Voice lost between Gemini's original recording and the cut-up voice take: {fault: detail}. Counts the seconds of sound
    in each line in both. A line boundary moved by hand takes from one line and gives to the next, so only a loss that never
    comes back counts. Quieter than -40 dB is breath, not voice. All 82 recordings so far: 0.1 s or less; a chopped word is more."""
    if not (audio / "take.json").exists() or not (audio / "take.wav").exists():
        return {}
    t = json.loads((audio / "timing.json").read_text())
    lines, cuts = t["lines"], json.loads((audio / "take.json").read_text()).get("report", {}).get("cuts_s")
    if cuts is None or len(cuts) != len(lines) - 1:
        return {}
    take, v = load(audio / "take.wav"), load(audio / "voice.wav")
    sound = lambda x, a, b: 0.01 * (db(power(x[int(a * SR):int(b * SR)], 1, SR // 100)) > -40).sum()  # noqa: E731
    edges, lost = [0, *cuts, len(take) / SR], []
    for i, ln in enumerate(lines):
        speed = (t.get("tempo") or 1) * ln.get("tempo", 1)
        lost.append(sound(take, edges[i], edges[i + 1]) - speed * sound(v, ln["start"], ln["end"]))
    total = np.cumsum(lost)
    gone = [i for i in range(len(lines)) if total[i:].min() - max([0, *total[:i]]) > 0.15]
    return {"voice lost while cutting up the recording": [f"line {i}, {lines[i]['start']:.1f}-{lines[i]['end']:.1f} s" for i in gone]} if gone else {}


def words(video, timing):
    """Blind transcript of each line, cut out of the finished sound, against the script. Free Gemini key, text model."""
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        return {"verdict": "NOT RUN", "why": "no Gemini key here; run the yugyogii-sound workflow"}
    import asr_check
    with tempfile.TemporaryDirectory() as tmp:  # asr_check reads an episode folder: give it one with the finished sound as the voice
        d = pathlib.Path(tmp) / "teams/yugyogii/episodes/mix/audio"
        d.mkdir(parents=True)
        (d / "timing.json").write_text(timing.read_text())
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vn", "-ac", "1", "-ar", "24000", str(d / "voice.wav")], check=True)
        root, asr_check.ROOT = asr_check.ROOT, pathlib.Path(tmp)
        try:
            model, res = asr_check.listen("mix", key, asr_check.models(key))
        finally:
            asr_check.ROOT = root
    final = re.search(r"FINAL: (.*)", res)
    if not final:
        return {"verdict": "NOT RUN", "why": res[:200]}
    lines = [int(i) for i in re.findall(r"\d+", final.group(1))]
    said = res.split("Raw transcript:")[0].splitlines()
    last = {int(l.split(":")[0]): l for l in said if re.match(r"\d+:", l)}  # the line heard alone comes last and wins
    return {"verdict": "CHECK" if lines else "PASS", "model": model, "lines": [last[i] for i in lines if i in last]}


def queued(new_only=True):
    """{episode: video address} of unposted queue entries; new_only leaves out exempt ones and those with a passed report."""
    done, out = json.loads((Y / "yt_done.json").read_text()), {}
    for q in ("meta_queue.json", "yt_queue.json"):
        for e in json.loads((Y / q).read_text()):
            d = e.get("done") or {}
            if e["id"] in done or e.get("yt_hold") or (d.get("ig") and d.get("fb")):
                continue
            for url in sound_gate.files(e):
                if not new_only or sound_gate.problem(url, folder=Y / "sound"):
                    out[episode_of(url)] = url
    return out


def episode_of(url):
    return re.sub(r"-puppet$", "", pathlib.PurePosixPath(url).stem)


def run(eps, video=None):
    """Checks each episode's hosted video (or the local file `video`, which will be hosted at the same name)."""
    media = "https://raw.githubusercontent.com/sidryder510-spec/hanuman-hq/media/yugyogi/"
    todo = {e: media + f"{e}-puppet.mp4" for e in eps} or queued()
    failed = []
    (Y / "sound").mkdir(exist_ok=True)
    for ep, url in todo.items():
        assert re.fullmatch(r"[a-z0-9-]+", ep), ep
        a = Y / "episodes" / ep / "audio"
        with tempfile.TemporaryDirectory() as tmp:
            f = pathlib.Path(video) if video else pathlib.Path(tmp) / "v.mp4"
            if not video:
                f.write_bytes(sound_gate.fetch(url))
            if (a / "voice.wav").exists() and (a / "timing.json").exists():
                try:
                    bad, num = measure(f, a / "voice.wav")
                    bad.update(voice_take(a))
                except Exception as e:  # noqa: BLE001  not passed, and the other videos still get their check
                    bad, num = {"the check could not run": f"{type(e).__name__}: {e}"[:200]}, {}
                w = words(f, a / "timing.json")
            else:
                bad, num, w = {"voice take not found": f"put voice.wav and timing.json in {a.relative_to(ROOT)}"}, {}, {"verdict": "NOT RUN"}
            rep = {"episode": ep, "url": url, "sha256": hashlib.sha256(f.read_bytes()).hexdigest(),
                   "checked": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"), "faults": bad, "words": w, "numbers": num}
        (Y / "sound" / f"{ep}.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1) + "\n")
        ok = not bad and w["verdict"] == "PASS"
        print(f"{'PASS' if ok else 'FAIL'} {ep}: {bad or 'no measured faults'}; words {w}", flush=True)
        if not ok:
            failed.append(ep)
    return failed


def clear(ep, reason):
    assert len(reason) > 15 and ":" in reason, 'say who listened and what they heard, e.g. "Reviewer: line 7 is clear, the name is spelled differently"'
    f = Y / "sound" / f"{ep}.json"
    rep = json.loads(f.read_text())
    assert not rep["faults"], f"measured faults can't be cleared, fix them: {rep['faults']}"
    rep["words"]["cleared"] = reason
    f.write_text(json.dumps(rep, ensure_ascii=False, indent=1) + "\n")


if __name__ == "__main__":
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "measure":
        bad, num = measure(*args)
        print(json.dumps({"faults": bad, "numbers": num}, ensure_ascii=False, indent=1))
        sys.exit(bool(bad))
    elif cmd == "clear":
        clear(*args)
    elif cmd == "run":
        vid = args.pop(args.index("--file") + 1) if "--file" in args else None
        sys.exit(bool(run([a for a in args if a != "--file"], vid)))
    else:
        sys.exit(__doc__)
