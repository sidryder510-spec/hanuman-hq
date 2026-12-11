"""Split one whole-part narration take back into one clip per script line.

voice.py (one-request mode) asks Gemini for the whole part at once, so a part costs one request
instead of one per line. This module finds the line boundaries again, so even_pace.py, the
42-46 s cap and the render pipeline see the same per-line timing.json as before.

How the cut points are chosen:
1. Pauses: 10 ms frames, a frame is quiet when it is 30 dB under the take's speech level;
   quiet runs of at least `min_silence_s` inside the take are candidate cut points.
2. Expected length of each line: a syllable count of its Hindi text (consonants and
   independent vowels, minus viramas, plus a little for each comma or danda inside the line).
3. A dynamic programme picks N-1 pauses, in order, so each line's spoken length is as close as
   possible to its share of the take (log-ratio error), with a small bonus for longer pauses.
   Comparing line lengths, not absolute times, means one slow line does not drag later cuts.
4. Checks: the take must run 0.13-0.32 s per syllable overall (Charon runs about 0.15 s per
   syllable plus pauses; much faster means Gemini cut the take short or skipped lines), and every
   line must run 0.5x to 2x its expected length. Otherwise the split is refused and nothing
   downstream runs. A single skipped or extra phrase can still pass: the ear check before Sid's
   approval stays. The take stays saved, so a fix (tuning `split` or giving manual
   `cuts_s` in lines.json) costs no new Gemini request.

Offline use on a saved take (no API call):
  python split_take.py teams/yugyogii/episodes/hanuman-04          # prints the cuts it would use
Stdlib only (wave, array, math), so it runs on the plain GitHub runner.
"""
import array, json, math, os, sys, unicodedata, wave

FRAME_S = 0.01
DEFAULTS = {"min_silence_s": 0.12, "below_speech_db": 30.0, "pause_bonus": 0.15, "min_ratio": 0.5, "max_ratio": 2.0,
            "min_s_per_syllable": 0.13, "max_s_per_syllable": 0.32}
VIRAMA = "्"
INNER_PUNCT = set(",।?!;:—-")


class SplitError(Exception):
    def __init__(self, msg, report):
        super().__init__(msg)
        self.report = report


def read_wav(path):
    """Mono 16-bit PCM samples and the sample rate."""
    with wave.open(path, "rb") as w:
        if w.getsampwidth() != 2:
            raise ValueError(f"{path}: need 16-bit PCM")
        ch, sr, raw = w.getnchannels(), w.getframerate(), w.readframes(w.getnframes())
    s = array.array("h"); s.frombytes(raw)
    if sys.byteorder == "big":
        s.byteswap()
    if ch > 1:
        s = array.array("h", s[::ch])
    return s, sr


def write_wav(path, samples, sr):
    out = array.array("h", samples)
    if sys.byteorder == "big":
        out.byteswap()
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(out.tobytes())


def frame_db(samples, sr):
    n = max(1, int(sr * FRAME_S))
    db = []
    for i in range(0, len(samples) - n + 1, n):
        seg = samples[i:i + n]
        ms = sum(x * x for x in seg) / n
        db.append(10 * math.log10(ms / (32768.0 ** 2)) if ms > 0 else -120.0)
    return db


def find_pauses(db, cfg):
    """Speech span (s, s) and the quiet runs inside it [(start_s, end_s)]."""
    loud = sorted(db)
    level = loud[int(0.9 * (len(loud) - 1))] if loud else -120.0
    thr = max(level - cfg["below_speech_db"], -70.0)
    voiced = [d > thr for d in db]
    if not any(voiced):
        return (0.0, 0.0), [], thr
    first = voiced.index(True); last = len(voiced) - 1 - voiced[::-1].index(True)
    pauses, run = [], None
    for i in range(first, last + 1):
        if not voiced[i]:
            run = i if run is None else run
        elif run is not None:
            if (i - run) * FRAME_S >= cfg["min_silence_s"]:
                pauses.append((round(run * FRAME_S, 3), round(i * FRAME_S, 3)))
            run = None
    return (first * FRAME_S, (last + 1) * FRAME_S), pauses, thr


def syllables(text):
    """Rough spoken length of a Hindi line: syllable count plus a little per inner pause mark."""
    body = text.rstrip(" ।?!.")
    letters = sum(1 for c in body if unicodedata.category(c) == "Lo")
    letters -= body.count(VIRAMA)  # a conjunct is one syllable
    pauses = sum(1 for c in body if c in INNER_PUNCT)
    letters += 2 * body.count("ॐ")  # chanted long
    latin = sum(1 for c in body if c.isascii() and c.isalpha()) / 2.5  # stray Latin words, if any
    return max(1.0, letters + latin + 1.5 * pauses)


def choose_cuts(span, pauses, weights, cfg):
    """Pick len(weights)-1 pauses in order; returns cut times (pause midpoints) and the report."""
    n = len(weights)
    if n == 1:
        return [], {"ratios": [1.0]}
    if len(pauses) < n - 1:
        raise SplitError(f"found {len(pauses)} pauses, need {n - 1}: the take has too few clear breaks between lines",
                         {"pauses": pauses})
    t0, t1 = span
    W = float(sum(weights))
    exp = [(t1 - t0) * w / W for w in weights]
    mids = [(a + b) / 2 for a, b in pauses]
    lens = [b - a for a, b in pauses]
    bonus = [cfg["pause_bonus"] * math.log(max(l, cfg["min_silence_s"]) / cfg["min_silence_s"]) for l in lens]
    M = len(pauses)

    def seg_cost(k, a, b):
        d = b - a
        return 1e9 if d <= 0.05 else math.log(d / exp[k]) ** 2

    INF = float("inf")
    # best[k][j]: cost when cut k (between line k and k+1) is pause j
    best = [[INF] * M for _ in range(n - 1)]
    back = [[-1] * M for _ in range(n - 1)]
    for j in range(M):
        best[0][j] = seg_cost(0, t0, mids[j]) - bonus[j]
    for k in range(1, n - 1):
        for j in range(k, M):
            for p in range(k - 1, j):
                if best[k - 1][p] == INF:
                    continue
                c = best[k - 1][p] + seg_cost(k, mids[p], mids[j]) - bonus[j]
                if c < best[k][j]:
                    best[k][j], back[k][j] = c, p
    tot, jend = INF, -1
    for j in range(n - 2, M):
        if best[n - 2][j] == INF:
            continue
        c = best[n - 2][j] + seg_cost(n - 1, mids[j], t1)
        if c < tot:
            tot, jend = c, j
    idx = [jend]
    for k in range(n - 2, 0, -1):
        idx.append(back[k][idx[-1]])
    idx.reverse()
    cuts = [round(mids[j], 3) for j in idx]
    return cuts, check(span, cuts, exp, cfg, pauses)


def check(span, cuts, exp, cfg, pauses=None):
    edges = [span[0]] + list(cuts) + [span[1]]
    ratios = [round((edges[k + 1] - edges[k]) / exp[k], 2) for k in range(len(exp))]
    report = {"span": [round(span[0], 3), round(span[1], 3)], "cuts_s": list(cuts), "ratios": ratios,
              "pauses": pauses if pauses is not None else []}
    bad = [k for k, r in enumerate(ratios) if not cfg["min_ratio"] <= r <= cfg["max_ratio"]]
    if bad or any(b <= a for a, b in zip(edges, edges[1:])):
        raise SplitError(f"split looks wrong: lines {bad} run {[ratios[k] for k in bad]}x their expected length "
                         f"(allowed {cfg['min_ratio']}-{cfg['max_ratio']}x). Set split.cuts_s in lines.json from take.json, "
                         "or retune split.*; the saved take is reused, no new request.", report)
    return report


def split(take_path, texts, cfg=None, manual_cuts=None):
    """Returns (samples, sr, cuts_s, report). Raises SplitError when the split is not trustworthy."""
    cfg = {**DEFAULTS, **(cfg or {})}
    samples, sr = read_wav(take_path)
    db = frame_db(samples, sr)
    span, pauses, thr = find_pauses(db, cfg)
    weights = [syllables(t) for t in texts]
    pace = (span[1] - span[0]) / sum(weights)
    if not cfg["min_s_per_syllable"] <= pace <= cfg["max_s_per_syllable"]:
        raise SplitError(f"take runs {pace:.3f} s per syllable, outside {cfg['min_s_per_syllable']}-{cfg['max_s_per_syllable']}: "
                         "Gemini likely cut the take short, skipped lines or added speech. Listen to audio/take.wav; "
                         "a new take needs a new request (delete audio/take.wav).", {"pauses": pauses, "s_per_syllable": round(pace, 3)})
    if manual_cuts:
        if len(manual_cuts) != len(texts) - 1:
            raise SplitError(f"split.cuts_s has {len(manual_cuts)} times, need {len(texts) - 1}", {"pauses": pauses})
        W = float(sum(weights)); exp = [(span[1] - span[0]) * w / W for w in weights]
        report = check(span, [float(c) for c in manual_cuts], exp, {**cfg, "min_ratio": 0.0, "max_ratio": 99.0}, pauses)
        cuts = [float(c) for c in manual_cuts]
    else:
        cuts, report = choose_cuts(span, pauses, weights, cfg)
    report["threshold_db"] = round(thr, 1)
    report["s_per_syllable"] = round(pace, 3)
    return samples, sr, cuts, report


def write_clips(samples, sr, cuts, paths):
    """Cut the take at the given times; each clip still carries its edge silence (voice.py trims it)."""
    edges = [0] + [int(c * sr) for c in cuts] + [len(samples)]
    for k, p in enumerate(paths):
        write_wav(p, samples[edges[k]:edges[k + 1]], sr)


if __name__ == "__main__":
    ep_dir = sys.argv[1]
    ep = json.load(open(os.path.join(ep_dir, "lines.json"), encoding="utf-8"))
    sp = ep.get("split", {})
    try:
        _, _, cuts, rep = split(os.path.join(ep_dir, "audio", "take.wav"), [l["text"] for l in ep["lines"]],
                                {k: v for k, v in sp.items() if k in DEFAULTS}, sp.get("cuts_s"))
        print(json.dumps(rep, ensure_ascii=False))
    except SplitError as e:
        print(e); print(json.dumps(e.report, ensure_ascii=False)); sys.exit(1)
