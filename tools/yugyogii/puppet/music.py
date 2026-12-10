"""Soft devotional bed, made from scratch (no third-party audio): tanpura drone in D (Pa-Sa-Sa-Sa cycle),
a quiet bansuri-like melody in raag Bhupali (Sa Re Ga Pa Dha), and a low pad. Sits about 18 dB under the voice.
Usage: python music.py out.wav seconds"""
import sys, wave
import numpy as np

out, dur = sys.argv[1], float(sys.argv[2])
SR = 44100
n = int(SR * dur)
t = np.arange(n) / SR
mix = np.zeros(n)
SA = 146.83  # D3

def pluck(f0, start, length, amp):
    i0, m = int(start * SR), int(length * SR)
    if i0 >= n:
        return
    m = min(m, n - i0)
    tt = np.arange(m) / SR
    env = np.exp(-tt * 0.9) * (1 - np.exp(-tt * 60))
    # tanpura buzz: many harmonics, slowly beating (jawari)
    sig = sum((0.6 ** k) * np.sin(2 * np.pi * f0 * (k + 1) * tt + 0.3 * np.sin(2 * np.pi * 0.7 * tt * (k + 1))) for k in range(10))
    mix[i0:i0 + m] += amp * env * sig

# tanpura: Pa, Sa', Sa', Sa (low), one pluck every 1.1 s, cycle repeats
cyc = [SA * 1.5 / 2, SA, SA, SA / 2]
k = 0
for s in np.arange(0, dur, 1.1):
    pluck(cyc[k % 4], s, 4.5, 0.09)
    k += 1

# bansuri melody: Bhupali phrases, soft breathy sine with vibrato, sparse
B = {'S': SA * 2, 'R': SA * 2 * 9 / 8, 'G': SA * 2 * 5 / 4, 'P': SA * 2 * 3 / 2, 'D': SA * 2 * 5 / 3, "S'": SA * 4}
phr = [('G', 1.6), ('R', 0.8), ('S', 2.4), (None, 2.0), ('P', 1.2), ('G', 0.8), ('D', 1.6), ('P', 2.4), (None, 2.4),
       ('G', 1.2), ('P', 1.2), ('D', 0.8), ("S'", 2.4), ('D', 1.2), ('P', 2.4), (None, 3.0), ('R', 1.2), ('G', 1.6), ('S', 3.2), (None, 3.0)]
s = 3.0
rng = np.random.default_rng(7)
while s < dur - 3:
    for note, L in phr:
        if s >= dur - 3:
            break
        if note:
            i0, m = int(s * SR), int(min(L + 0.3, dur - s) * SR)
            tt = np.arange(m) / SR
            f = B[note] * (1 + 0.006 * np.sin(2 * np.pi * 5.2 * tt) * np.clip(tt / 0.5, 0, 1))
            env = np.clip(tt / 0.15, 0, 1) * np.clip((L + 0.3 - tt) / 0.35, 0, 1)
            breath = rng.normal(0, 1, m)
            breath = np.convolve(breath, np.ones(40) / 40, 'same') * 0.15
            mix[i0:i0 + m] += 0.07 * env * (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * np.sin(4 * np.pi * np.cumsum(f) / SR) + breath)
        s += L

# low pad on Sa and Pa, very slow swell
mix += 0.05 * (np.sin(2 * np.pi * SA / 2 * t) + 0.6 * np.sin(2 * np.pi * SA * 0.75 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * t / 9))

# simple room reverb: a few decaying echoes
rev = mix.copy()
for d, g in [(0.043, 0.35), (0.071, 0.28), (0.113, 0.22), (0.173, 0.15), (0.29, 0.1)]:
    o = int(d * SR)
    rev[o:] += g * mix[:-o]
fade = np.clip(t / 2.0, 0, 1) * np.clip((dur - t) / 3.0, 0, 1)
y = rev * fade
y = y / (np.abs(y).max() + 1e-9) * 0.5
st = np.stack([y, np.roll(y, int(0.012 * SR))], axis=1)  # slight width
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
assert len(y) == n and np.isfinite(y).all()
