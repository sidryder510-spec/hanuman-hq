"""Offline tests for one-request voicing (split_take.py + voice.py). No Gemini key or network needed; needs ffmpeg.

  python tools/yugyogii/puppet/test_voice_split.py      (or: python -m pytest tools/yugyogii/puppet/test_voice_split.py)

What only the first live run can show: whether Gemini leaves clear pauses between lines in one take, its pace over a
whole part, and the real line lengths. The splitter refuses a split it doesn't trust, and the take is kept for a free retry.
Known limit: one skipped or added short phrase can pass the length checks, so the ear check before Sid's approval stays.
"""
import array, json, math, os, random, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, HERE)
import split_take as S  # noqa: E402
import voice  # noqa: E402

SR = 24000
P2 = os.path.join(ROOT, "teams/yugyogii/episodes/hanuman-02")
P4 = os.path.join(ROOT, "teams/yugyogii/episodes/hanuman-04")


def speech(n_s, rng, amp=9000):
    """Noise with a ~6 Hz syllable envelope that never drops to silence."""
    n = int(n_s * SR)
    return [max(-32000, min(32000, int(rng.gauss(0, 1) * amp * (0.55 + 0.45 * math.sin(2 * math.pi * 6.3 * i / SR)))))
            for i in range(n)]


def quiet(n_s, rng, floor=30):
    return [int(rng.gauss(0, 1) * floor) for _ in range(int(n_s * SR))]


def synth_take(texts, seed, line_gap=(0.5, 1.0), inner_gap=(0.3, 0.65), jitter=0.2):
    """A fake whole-part take: syllable-paced speech, pauses at commas/dandas inside lines, longer pauses between lines."""
    rng = random.Random(seed)
    out, cuts, t = quiet(0.3, rng), [], 0.3
    for k, text in enumerate(texts):
        pace = 0.15 * (1 + rng.uniform(-jitter, jitter))
        chunks = [c for c in text.replace("?", "?|").replace("।", "।|").replace(",", ",|").split("|") if c.strip()]
        for j, ch in enumerate(chunks):
            d = S.syllables(ch) * pace
            out += speech(d, rng); t += d
            if j < len(chunks) - 1:
                g = rng.uniform(*inner_gap); out += quiet(g, rng); t += g
        if k < len(texts) - 1:
            g = rng.uniform(*line_gap); cuts.append(t + g / 2); out += quiet(g, rng); t += g
    out += quiet(0.4, rng)
    return out, cuts


def lines(ep_dir):
    return [l["text"] for l in json.load(open(os.path.join(ep_dir, "lines.json"), encoding="utf-8"))["lines"]]


def close(a, b, tol):
    return len(a) == len(b) and all(abs(x - y) <= tol for x, y in zip(a, b))


def test_real_charon_part2_as_is():
    # Real Charon narration of Part 2 (per-line takes joined by 0.35 s): some pauses INSIDE lines (0.46-0.69 s)
    # are longer than the gaps between lines, so pause length alone would cut in the wrong place.
    tm = json.load(open(f"{P2}/audio/timing.json", encoding="utf-8"))
    truth = [(a["end"] + b["start"]) / 2 for a, b in zip(tm["lines"], tm["lines"][1:])]
    _, _, cuts, rep = S.split(f"{P2}/audio/voice.wav", [l["text"] for l in tm["lines"]])
    assert close(cuts, truth, 0.05), (cuts, truth)


def test_real_charon_part2_restitched_with_uneven_gaps():
    tm = json.load(open(f"{P2}/audio/timing.json", encoding="utf-8"))
    samples, sr = S.read_wav(f"{P2}/audio/voice.wav")
    rng = random.Random(7)
    for trial in range(5):
        out, truth, t = [], [], 0.0
        for k, l in enumerate(tm["lines"]):
            seg = samples[int(l["start"] * sr):int(l["end"] * sr)]
            out += list(seg); t += len(seg) / sr
            if k < len(tm["lines"]) - 1:
                g = rng.uniform(0.3, 1.1); truth.append(t + g / 2); out += quiet(g, rng); t += g
        d = tempfile.mkdtemp(); S.write_wav(f"{d}/take.wav", out, sr)
        _, _, cuts, _ = S.split(f"{d}/take.wav", [l["text"] for l in tm["lines"]])
        assert close(cuts, truth, 0.05), (trial, cuts, truth)


def test_synthetic_part4_takes():
    texts = lines(P4)
    for seed in range(6):
        take, truth = synth_take(texts, seed)
        d = tempfile.mkdtemp(); S.write_wav(f"{d}/take.wav", take, SR)
        _, _, cuts, rep = S.split(f"{d}/take.wav", texts)
        assert close(cuts, truth, 0.06), (seed, cuts, truth, rep["ratios"])


def test_refuses_truncated_take():
    # Long TTS inputs can come back cut short: here Gemini stopped after line 5 of 11.
    texts = lines(P4)
    for seed in range(3):
        take, _ = synth_take(texts[:5], seed)
        d = tempfile.mkdtemp(); S.write_wav(f"{d}/take.wav", take, SR)
        try:
            S.split(f"{d}/take.wav", texts)
        except S.SplitError as e:
            assert "per syllable" in str(e)
            continue
        raise AssertionError("a truncated take must be refused")


def test_pace_of_real_charon_is_inside_the_band():
    _, _, _, rep = S.split(f"{P2}/audio/voice.wav", lines(P2))
    assert S.DEFAULTS["min_s_per_syllable"] < rep["s_per_syllable"] < S.DEFAULTS["max_s_per_syllable"], rep["s_per_syllable"]


def test_refuses_take_without_pauses():
    texts = lines(P4)
    rng = random.Random(1)
    d = tempfile.mkdtemp(); S.write_wav(f"{d}/take.wav", quiet(0.3, rng) + speech(40, rng) + quiet(0.3, rng), SR)
    try:
        S.split(f"{d}/take.wav", texts)
    except S.SplitError as e:
        assert "pauses" in str(e)
        return
    raise AssertionError("a take with no pauses must be refused")


def _episode_copy():
    d = tempfile.mkdtemp(prefix="yy_voice_")
    ep = os.path.join(d, "hanuman-04"); os.makedirs(ep)
    shutil.copy(f"{P4}/lines.json", ep)
    return ep


def _run_even_pace(ep):
    subprocess.run([sys.executable, os.path.join(HERE, "even_pace.py"), ep], check=True, capture_output=True)


def test_dry_run_whole_mode_one_request_then_cached():
    ep = _episode_copy()
    texts = lines(P4)
    calls = []

    def fake(epj, text, style):
        calls.append(text)
        assert text == "\n\n".join(texts) and epj["voice"] == "Charon" and voice.WHOLE_STYLE in style
        take, _ = synth_take(texts, 11)
        a = array.array("h", take)
        if sys.byteorder == "big":
            a.byteswap()
        return a.tobytes()

    os.environ.pop("VOICE_MODE", None)
    voice.main(ep, request=fake)
    tm = json.load(open(f"{ep}/audio/timing.json", encoding="utf-8"))
    assert len(calls) == 1 and tm["mode"] == "whole" and len(tm["lines"]) == len(texts)
    assert tm["total_s"] <= 46.0, tm["total_s"]
    meta = json.load(open(f"{ep}/audio/take.json", encoding="utf-8"))
    assert meta["split_ok"] and meta["requests"] == 1
    assert sorted(os.listdir(f"{ep}/audio")) == ["take.json", "take.wav", "timing.json", "voice.wav"]
    _run_even_pace(ep)  # the existing pace step runs unchanged on the result
    voice.main(ep, request=fake)  # re-run: saved take reused, no second request
    assert len(calls) == 1


def test_dry_run_on_real_charon_audio_matches_per_line_timing():
    # Part 2's real Charon lines joined into one fake "whole take" with uneven pauses: the per-line timing that
    # comes out must match what the old per-line path produced for the same audio.
    tm = json.load(open(f"{P2}/audio/timing.json", encoding="utf-8"))
    samples, sr = S.read_wav(f"{P2}/audio/voice.wav")
    rng = random.Random(21)
    take = []
    for k, l in enumerate(tm["lines"]):
        take += list(samples[int(l["start"] * sr):int(l["end"] * sr)])
        take += quiet(rng.uniform(0.4, 1.0), rng)
    d = tempfile.mkdtemp(prefix="yy_voice_"); ep = os.path.join(d, "hanuman-02"); os.makedirs(ep)
    cfg = json.load(open(f"{P2}/lines.json", encoding="utf-8")); cfg["max_total_s"] = 60
    json.dump(cfg, open(f"{ep}/lines.json", "w", encoding="utf-8"), ensure_ascii=False)
    x = array.array("h", take)
    if sys.byteorder == "big":
        x.byteswap()
    voice.main(ep, request=lambda *a: x.tobytes())
    out = json.load(open(f"{ep}/audio/timing.json", encoding="utf-8"))
    got = [l["end"] - l["start"] for l in out["lines"]]
    want = [l["end"] - l["start"] for l in tm["lines"]]
    assert close(got, want, 0.06), [round(g - w, 3) for g, w in zip(got, want)]
    _run_even_pace(ep)


def test_manual_cuts_override():
    ep = _episode_copy()
    texts = lines(P4)
    take, truth = synth_take(texts, 5)
    os.makedirs(f"{ep}/audio")
    S.write_wav(f"{ep}/audio/take.wav", take, SR)
    cfg = json.load(open(f"{ep}/lines.json", encoding="utf-8"))
    cfg["split"] = {"cuts_s": [round(c, 2) for c in truth]}
    json.dump(cfg, open(f"{ep}/lines.json", "w", encoding="utf-8"), ensure_ascii=False)
    key = voice.take_key(cfg, "\n\n".join(texts), cfg["style"] + voice.WHOLE_STYLE)
    json.dump({"key": key}, open(f"{ep}/audio/take.json", "w"))

    def never(*a):
        raise AssertionError("must not call Gemini when a take is saved")
    voice.main(ep, request=never)
    assert json.load(open(f"{ep}/audio/take.json"))["report"]["cuts_s"] == cfg["split"]["cuts_s"]


def test_split_refusal_keeps_take_and_exits():
    ep = _episode_copy()
    texts = lines(P4)

    def fake(*a):
        rng = random.Random(2)
        x = array.array("h", quiet(0.3, rng) + speech(45, rng) + quiet(0.3, rng))
        return x.tobytes()
    try:
        voice.main(ep, request=fake)
    except SystemExit as e:
        assert "split refused" in str(e)
        meta = json.load(open(f"{ep}/audio/take.json"))
        assert os.path.exists(f"{ep}/audio/take.wav") and meta["split_ok"] is False and meta["report"]["pauses"] == []
        assert not os.path.exists(f"{ep}/audio/voice.wav")
        return
    raise AssertionError("expected the split to be refused")


def test_per_line_fallback_switch():
    ep = _episode_copy()
    texts = lines(P4)
    rng = random.Random(4)
    calls = []

    def fake(epj, text, style):
        calls.append(text)
        x = array.array("h", quiet(0.1, rng) + speech(S.syllables(text) * 0.15, rng) + quiet(0.1, rng))
        return x.tobytes()
    os.environ["VOICE_MODE"] = "per_line"; os.environ["GEMINI_GAP_S"] = "0"
    try:
        voice.main(ep, request=fake)
    finally:
        os.environ.pop("VOICE_MODE"); os.environ.pop("GEMINI_GAP_S")
    tm = json.load(open(f"{ep}/audio/timing.json", encoding="utf-8"))
    assert calls == texts and tm["mode"] == "per_line" and not os.path.exists(f"{ep}/audio/take.wav")


def test_charon_only_guard_still_holds():
    ep = _episode_copy()
    cfg = json.load(open(f"{ep}/lines.json", encoding="utf-8")); cfg["engine"] = "edge"
    json.dump(cfg, open(f"{ep}/lines.json", "w", encoding="utf-8"), ensure_ascii=False)
    try:
        voice.main(ep, request=lambda *a: b"")
    except SystemExit as e:
        assert "Charon only" in str(e)
        return
    raise AssertionError("non-Gemini engine must be refused")


if __name__ == "__main__":
    tests = [(n, f) for n, f in sorted(globals().items()) if n.startswith("test_")]
    for n, f in tests:
        f(); print("ok", n, flush=True)
    print(f"{len(tests)} tests passed")
