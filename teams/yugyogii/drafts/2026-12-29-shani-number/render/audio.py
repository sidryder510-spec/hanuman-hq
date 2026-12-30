"""Charon take, the channel's own music bed, made-up effects under the pictures (pilot's recipe)."""
import wave, subprocess, numpy as np
SR = 44100; DUR = 66.9; N = int(SR * DUR); rng = np.random.default_rng(3); mix = np.zeros(N)
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).copy()
V = load('v.wav')[:N]; V = np.pad(V, (0, N - len(V))); M = load('music.wav')[:N]
def put(x, at, g=1): i = int(at * SR); n = min(len(x), N - i); mix[i:i + n] += g * x[:n]
def tt(d): return np.arange(int(d * SR)) / SR
def lp(x, a):
    k = 1 - np.exp(-2 * np.pi * a / SR); y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s += k * (v - s); y[i] = s
    return y
def boom(d=1.4, f=62): t = tt(d); return np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-9 * t)) / 9)) * np.exp(-3.2 * t) * (1 - np.exp(-t * 400))
def whoosh(d=.6): t = tt(d); return lp(rng.normal(size=len(t)), 1800) * np.sin(np.pi * (t / d) ** 1.6) ** 2 * 3
def thud(): t = tt(.5); return lp(rng.normal(size=len(t)), 500) * np.exp(-16 * t) * 5 + boom(.5, 80)
def knock(): t = tt(.18); return (np.sin(2 * np.pi * 190 * t) + .5 * np.sin(2 * np.pi * 410 * t)) * np.exp(-34 * t) * (1 - np.exp(-t * 900))
def bell(f=1320, d=1.6): t = tt(d); return sum(np.sin(2 * np.pi * f * k * t) * a for k, a in [(1, 1), (2.01, .5), (2.98, .3)]) * np.exp(-3.5 * t) * (1 - np.exp(-t * 900))
def crack(): return rng.normal(size=int(.35 * SR)) * np.exp(-tt(.35) * 22) * 1.6
def creak(): t = tt(.7); return np.sin(2 * np.pi * (180 * t + 60 * t * t) + 3 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.pi * t / .7) * .6
def tick(): t = tt(.06); return np.sin(2 * np.pi * 1500 * t) * np.exp(-90 * t)
def caw(): t = tt(.28); return np.sign(np.sin(2 * np.pi * (560 * t - 260 * t * t))) * (.6 + .4 * np.sin(2 * np.pi * 70 * t)) * np.sin(np.pi * t / .28) * .35
env = np.convolve(np.abs(V), np.ones(SR // 4) / (SR // 4), 'same'); duck = 1 - .5 * np.clip(env / .05, 0, 1)
ev = [(boom, .42, [.34, 5.12, 20.15, 39.42]), (creak, .13, [.0, 5.7, 39.5, 53.4]), (whoosh, .13, [2.85, 6.7, 8.95, 14.1, 22.0, 25.2, 29.95, 32.1, 40.65, 45.0, 49.6, 53.3, 57.9, 63.0]), (thud, .30, [.34, 5.12, 20.15]), (thud, .10, [15.9]), (crack, .26, [20.15]), (knock, .5, [52.05, 52.35, 52.65]), (bell, .12, [4.4, 28.5, 30.8, 32.9, 41.05, 44.3, 55.44, 59.0, 60.0, 63.25]), (tick, .3, [.68, .76, .86, .98, 1.14, 1.4, 3.05, 3.12, 3.2, 3.29, 3.39, 3.5, 3.63, 3.79, 3.98, 4.22] + [32.3 + i * .09 for i in range(7)] + [60.7, 61.05, 61.4, 64.2]), (caw, .10, [2.1, 24.9, 38.4, 38.75])]
for f, g, ats in ev:
    for a in ats: put(f(), a + (a > 55.45), g * .62)
mix += .42 * np.pad(M, (0, N - len(M))); mix *= duck * .62; mix += 1.75 * V
mix *= np.minimum(1, (DUR - np.arange(N) / SR) / .12); mix = np.tanh(mix)
w = wave.open('mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32000).astype('<i2').tobytes()); w.close()
