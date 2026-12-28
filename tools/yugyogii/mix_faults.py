#!/usr/bin/env python3
"""Measured fault check of a finished soundtrack against its bare voice take (needs numpy, ffmpeg; no network).

    python tools/yugyogii/mix_faults.py final.mp4 voice.wav

Finds: voice missing or suddenly quiet, music/effects within 6 dB of the voice, clicks. The AI listen (listen_mix.py)
missed all four faults planted in the Kaushalya pilot on 28 Dec 2026, this finds them, so use this for faults.
The voice must start within 1 s of the final file's start. `--selftest` checks it on made-up sound.
"""
import subprocess
import sys

import numpy as np

SR, W = 24000, 4800  # 0.2 s windows


def load(f):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(p.stdout, "f4").astype(float)


def spans(ts, least=1):
    out = []
    for t in ts:
        if out and t - out[-1][1] <= 0.41:
            out[-1][1] = t
        else:
            out.append([t, t])
    return [f"{a:.1f}-{b + W / SR:.1f}s" for a, b in out if b - a > (least - 1.5) * W / SR]


def align(mix, voice):
    """Encoders shift the sound by a few milliseconds: slide the mix back onto the voice."""
    k = min(len(mix), len(voice), 60 * SR)
    n = 2 ** int(np.ceil(np.log2(2 * k)))
    c = np.fft.irfft(np.fft.rfft(mix[:k], n) * np.conj(np.fft.rfft(voice[:k], n)))
    lag = int(np.argmax(np.concatenate([c[-SR:], c[:SR]]))) - SR
    return mix[lag:] if lag >= 0 else np.pad(mix, (-lag, 0))


def faults(mix, voice):
    mix = align(mix, voice)
    n = min(len(mix), len(voice)) // W * W
    m, v = mix[:n].reshape(-1, W), voice[:n].reshape(-1, W)
    pv = (v ** 2).mean(1)
    on = pv > 0.05 * np.median(pv[pv > 1e-5])  # windows where the narrator is speaking
    gain = (m * v).sum(1) / np.maximum((v ** 2).sum(1), 1e-9)
    rest = ((m - gain[:, None] * v) ** 2).mean(1)
    db = 10 * np.log10(np.maximum(gain ** 2 * pv, 1e-12) / np.maximum(rest, 1e-12))
    ref = np.median(gain[on])
    t = np.arange(len(pv)) * W / SR
    d = np.abs(np.diff(mix[:n] - ref * voice[:n]))  # without the voice: hard consonants look like clicks
    k = SR // 500  # 2 ms slices: a click is one or two loud slices with calm on both sides, an effect lasts longer
    e = d[:len(d) // k * k].reshape(-1, k).max(1)
    calm = np.array([max(np.max(e[max(0, i - 12):max(1, i - 2)], initial=0), np.max(e[i + 3:i + 13], initial=0)) for i in range(len(e))])
    clicks = np.where((e > 0.25) & (e > 4 * calm))[0] * k / SR
    return {"voice missing or quiet": spans(t[on & (gain < 0.5 * ref)]),
            "music or effects close to the voice (under 6 dB for 0.4 s or more)": spans(t[on & (db < 6) & (gain >= 0.5 * ref)], 2),
            "clicks": spans(clicks), "voice above the rest, median dB": round(float(np.median(db[on])), 1)}


def selftest():
    rng, t = np.random.default_rng(1), np.arange(SR * 10) / SR
    v = np.sin(2 * np.pi * (200 + 30 * t) * t) * 0.3
    m = v + rng.normal(size=len(t)) * 0.02
    assert not any(faults(m, v)[k] for k in list(faults(m, v))[:3])
    m[2 * SR:3 * SR] = 0
    m[5 * SR:6 * SR] += rng.normal(size=SR) * 0.4
    m[8 * SR] += 0.9
    r = list(faults(m, v).values())
    assert r[0] == ["2.0-3.0s"] and r[1] == ["5.0-6.0s"] and r[2] == ["8.0-8.2s"], r


if __name__ == "__main__":
    if sys.argv[1] == "--selftest":
        selftest()
        print("ok")
    else:
        for k, x in faults(load(sys.argv[1]), load(sys.argv[2])).items():
            print(f"{k}: {x or 'none'}")
