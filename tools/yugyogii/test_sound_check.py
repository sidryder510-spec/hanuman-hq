#!/usr/bin/env python3
"""Proves the sound check: plants faults in a good soundtrack and expects each one to be named, near its place, and clean
sound to pass. Offline (numpy, ffmpeg), about 20 s. The yugyogii-sound workflow runs it before every real check.

    python tools/yugyogii/test_sound_check.py            # prints a table; exits 1 on any miss or false alarm
"""
import json
import pathlib
import subprocess
import sys
import tempfile
import wave
from concurrent.futures import ProcessPoolExecutor

import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import sound_check as S  # noqa: E402
import sound_gate as G  # noqa: E402

SR, EP = S.SR, HERE.parents[1] / "teams/yugyogii/episodes/ig-krodh/audio"
AT = 10  # planted around 10 s


def ff(*a, **k):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True, **k)


def make(tmp):
    """A good soundtrack made the way the render makes one: voice + music bed at 0.35, levelled."""
    end = max(ln["end"] for ln in json.loads((EP / "timing.json").read_text())["lines"] if ln["end"] < 24)
    ff("-i", EP / "voice.wav", "-t", end + 0.2, f"{tmp}/voice.wav")
    subprocess.run([sys.executable, str(HERE / "puppet/music.py"), f"{tmp}/music.wav", str(end + 1.6)], check=True)
    ff("-i", f"{tmp}/voice.wav", "-i", f"{tmp}/music.wav", "-filter_complex",
       "[0]aformat=channel_layouts=stereo,apad[v];[1]volume=0.35[m];[v][m]amix=2:duration=shortest:normalize=0,loudnorm=I=-15:TP=-1.5",
       "-ar", SR, f"{tmp}/mix.wav")


def shaped(n):
    return np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / (0.01 * SR), 0, 1)[:, None]


def plant(tmp, kind):
    x, v = S.load(f"{tmp}/mix.wav", 2).copy(), S.load(f"{tmp}/voice.wav")
    v = np.pad(v, (0, len(x) - len(v)))
    v *= x.mean(1) @ v / (v @ v)  # the voice as it sits in the mix
    t = AT * SR
    word = lambda s: t + int(np.argmax(np.convolve(v[t:t + 2 * SR] ** 2, np.ones(int(s * SR)), "valid")))  # noqa: E731  loudest stretch
    level = np.sqrt(np.mean(v[np.abs(v) > 0.02] ** 2))
    tune = lambda n: (lambda s: s / s.std())(sum(np.sin(2 * np.pi * f * np.arange(n) / SR) / k ** 0.5  # noqa: E731
                      for k, f in enumerate([c * h for h in range(1, 11) for c in (220, 277, 330)], 1)))[:, None] * shaped(n)
    if kind == "click":
        x[t:t + 2] += 0.3
    elif kind == "loud burst of music":
        n = SR // 2
        x[t:t + n] += tune(n) * level * 2
    elif kind == "voice drops for 2 s":
        x[t:t + 2 * SR] -= 0.6 * v[t:t + 2 * SR, None]
    elif kind == "word cut off":
        b, n = word(0.2), SR // 5
        x[b:b + n] -= v[b:b + n, None]
    elif kind == "music covers a word":
        b, n = word(0.6), int(0.6 * SR)
        x[b:b + n] += tune(n) * np.sqrt((v[b:b + n] ** 2).mean()) * 1.4
    elif kind == "clipping":
        c = np.abs(x).max() * 0.3
        x = np.clip(x, -c, c) * 0.85 / c * 0.6
    elif kind == "silence at the start":
        x = np.concatenate([np.zeros((SR // 2, 2)), x])
    elif kind == "silence at the end":
        x = np.concatenate([x, np.zeros((2 * SR, 2))])
    elif kind == "sound drops out in the middle":
        x[t:t + SR // 2] = 0
    elif kind == "too quiet overall":
        x *= 0.4
    elif kind == "too loud overall":
        x = np.clip(x * 1.8, -1, 1)
    elif kind == "voice late against the picture":
        x = np.concatenate([x[:SR // 4][::-1] * 0.05, x])
    elif kind == "one side missing":
        x[:, 1] *= 0.05
    elif kind == "sides cancel out":
        x[:, 1] *= -1
    elif kind == "clean, with a drum hit":  # an effect is not a fault
        n = np.arange(SR // 2)
        x[t:t + len(n)] += ((np.sin(2 * np.pi * 90 * n / SR) + 0.5 * np.random.default_rng(1).normal(size=len(n))) * np.exp(-n / SR * 14) * 0.18)[:, None]
    return x


WANT = {  # what each planted fault must be called; None = must pass
    "clean": None, "clean, with a drum hit": None, "click": "clicks", "loud burst of music": "music or an effect far louder than the voice",
    "voice drops for 2 s": "voice missing, cut or too quiet", "word cut off": "voice missing, cut or too quiet",
    "music covers a word": "music or effects cover the voice", "clipping": "clipping in the finished sound",
    "silence at the start": "silence at the start", "silence at the end": "silence at the end",
    "sound drops out in the middle": "silence in the middle", "too quiet overall": "overall loudness off",
    "too loud overall": "overall loudness off", "voice late against the picture": "voice out of step with the picture",
    "one side missing": "one side quieter than the other", "sides cancel out": "sides cancel on a phone speaker"}


def one(job):
    tmp, i, kind = job
    f = f"{tmp}/{i}.m4a"
    ff("-f", "f32le", "-ar", SR, "-ac", 2, "-i", "-", "-c:a", "aac", "-b:a", "192k", f, input=plant(tmp, kind).astype("f4").tobytes())
    return kind, S.measure(f, f"{tmp}/voice.wav")[0]


def chopped():
    """A word's end lost while the recording was cut into lines; the shipped take of the same episode must pass."""
    assert S.voice_take(EP) == {}
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d)
        for n in ("take.wav", "take.json", "timing.json"):
            (d / n).write_bytes((EP / n).read_bytes())
        with wave.open(str(EP / "voice.wav")) as w:
            head, x = w.getparams(), np.frombuffer(w.readframes(w.getnframes()), "<i2").copy()
        end = json.loads((d / "timing.json").read_text())["lines"][3]["end"]
        x[int((end - 0.3) * head.framerate):int(end * head.framerate)] = 0
        with wave.open(str(d / "voice.wav"), "wb") as w:
            w.setparams(head)
            w.writeframes(x.tobytes())
        got = S.voice_take(d)
        assert list(got.values()) and got["voice lost while cutting up the recording"][0].startswith("line 3"), got
    print("ok   last 0.3 s of a line lost in the voice take:", got)


def gate():
    """A new video goes out only with a passed report for exactly its bytes; older approved ones always pass."""
    with tempfile.TemporaryDirectory() as d:
        put = lambda n, o: pathlib.Path(d, n).write_text(json.dumps(o))  # noqa: E731
        put("exempt.json", ["old"])
        sha = G.hashlib.sha256(b"film").hexdigest()
        good = {"url": "new", "sha256": sha, "faults": {}, "words": {"verdict": "PASS"}}
        ask = lambda u="new", b=b"film": G.problem(u, b, d)  # noqa: E731
        assert ask("old") == "" and "no sound report" in ask()
        put("new.json", good)
        assert ask() == "" and "changed" in ask(b=b"other film")
        put("new.json", {**good, "faults": {"clicks": [[1, 1]]}, "words": {"verdict": "PASS", "cleared": "x"}})
        assert "clicks" in ask()
        for v in ("CHECK", "NOT RUN"):
            put("new.json", {**good, "words": {"verdict": v}})
            assert "words check" in ask()
        put("new.json", {**good, "words": {"verdict": "CHECK", "cleared": "Reviewer: clear"}})
        assert ask() == ""
        pathlib.Path(d, "new.json").write_text("{broken")
        assert "could not be read" in ask() and ask("old") == ""


if __name__ == "__main__":
    gate()
    chopped()
    with tempfile.TemporaryDirectory() as tmp:
        make(tmp)
        with ProcessPoolExecutor(4) as pool:
            res = list(pool.map(one, [(tmp, i, k) for i, k in enumerate(WANT)]))
    bad = 0
    for kind, got in res:
        want = WANT[kind]
        ok = not got if want is None else want in got
        if ok and isinstance(got.get(want), list):
            ok = any(AT - 0.6 <= a <= AT + 2.6 for a, _ in got[want])
        bad += not ok
        print(f"{'ok  ' if ok else 'MISS'} {kind}: {got or 'passes'}")
    planted = [k for k in WANT if WANT[k]]
    print(f"{len(res) - bad + 1} of {len(res) + 1} right ({len(planted) + 1} planted faults, {len(WANT) - len(planted)} clean)")
    sys.exit(bool(bad))
