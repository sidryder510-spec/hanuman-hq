# Synth SFX bed for Hanuman ep1 (puppet cut): wind, thunder, whoosh, chimes, bell.
import numpy as np, wave
sr, T = 44100, 58.6
n = int(sr * T); out = np.zeros(n); rs = np.random.RandomState(3)

def lp(x, a):  # one-pole low-pass, a in (0,1): smaller = darker
    y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s += a * (v - s); y[i] = s
    return y

def put(x, at, g=1.0):
    j = int(at * sr); e = min(len(x), n - j)
    if e > 0: out[j:j + e] += g * x[:e]

def wind(dur, g):
    L = int(dur * sr); x = lp(rs.randn(L), 0.02)
    m = 0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * np.arange(L) / sr + 1.3)
    f = np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / (0.8 * sr))
    return g * x * m * f / (np.abs(x).max() + 1e-9)

def thunder(g, dur=3.5):
    L = int(dur * sr); t = np.arange(L) / sr
    crack = lp(rs.randn(L), 0.5) * np.exp(-t * 18)
    rumble = lp(rs.randn(L), 0.008) * np.exp(-t * 1.1) * (1 + 0.5 * np.sin(2 * np.pi * 2.1 * t))
    x = 0.6 * crack / np.abs(crack).max() + rumble / np.abs(rumble).max()
    return g * x

def whoosh(g, dur=1.0):
    L = int(dur * sr); t = np.arange(L) / sr
    return g * lp(rs.randn(L), 0.08) * np.sin(np.pi * t / dur) ** 2 / 3

def chime(f0, g, dur=2.5):
    t = np.arange(int(dur * sr)) / sr
    return g * sum(a * np.sin(2 * np.pi * f0 * h * t) * np.exp(-t * (2 + h)) for h, a in [(1, 1), (2.76, .5), (5.4, .25)])

put(wind(23.8, 0.10), 2.2)          # morning air until Vayu stops it
put(thunder(0.35, 2.0), 0.9)         # vajra raised
put(whoosh(0.5), 8.5)                # the leap
put(whoosh(0.35, 0.8), 11.6)         # Rahu flees
put(thunder(0.9), 20.9)              # vajra strikes
put(wind(8.0, 0.06), 33.0)           # air returns after the boon
put(chime(880, 0.25), 31.4)          # boon
put(chime(660, 0.3, 3), 37.8)        # name reveal
put(chime(392, 0.35, 5), 47.1)       # bell: close your eyes

assert np.abs(out).max() < 4
out = out / max(1.0, np.abs(out).max()) * 0.9
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((out * 32767).astype('<i2').tobytes())
print('ok', T)
