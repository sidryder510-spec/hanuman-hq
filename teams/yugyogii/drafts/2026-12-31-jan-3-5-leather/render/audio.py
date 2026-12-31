"""Charon take, the channel's own music bed, made-up effects under the pictures (pilot's recipe)."""
import wave, subprocess, numpy as np
SR = 44100; import json, pathlib; DUR = json.load(open('dur.json')); N = int(SR * DUR); rng = np.random.default_rng(3); mix = np.zeros(N)
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).copy()
V = load('v.wav')[:N]; V = np.pad(V, (0, N - len(V))); M = load('music.wav')[:N]
def put(x, at, g=1): i = int(at * SR); n = min(len(x), N - i); mix[i:i + n] += g * x[:n]
def tt(d): return np.arange(int(d * SR)) / SR
def lp(x, a):  # one-pole low-pass as a convolution with its own decay
    k = 1 - np.exp(-2 * np.pi * a / SR); m = min(len(x), int(14 / k) + 1); n = len(x) + m; h = k * (1 - k) ** np.arange(m); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
def boom(d=1.4, f=62): t = tt(d); return np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-9 * t)) / 9)) * np.exp(-3.2 * t) * (1 - np.exp(-t * 400))
def whoosh(d=.6): t = tt(d); return lp(rng.normal(size=len(t)), 1800) * np.sin(np.pi * (t / d) ** 1.6) ** 2 * 3
def thud(): t = tt(.5); return lp(rng.normal(size=len(t)), 500) * np.exp(-16 * t) * 5 + boom(.5, 80)
def knock(): t = tt(.18); return (np.sin(2 * np.pi * 190 * t) + .5 * np.sin(2 * np.pi * 410 * t)) * np.exp(-34 * t) * (1 - np.exp(-t * 900))
def bell(f=1320, d=1.6): t = tt(d); return sum(np.sin(2 * np.pi * f * k * t) * a for k, a in [(1, 1), (2.01, .5), (2.98, .3)]) * np.exp(-3.5 * t) * (1 - np.exp(-t * 900))
def crack(): return rng.normal(size=int(.35 * SR)) * np.exp(-tt(.35) * 22) * 1.6
def creak(): t = tt(.7); return np.sin(2 * np.pi * (180 * t + 60 * t * t) + 3 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.pi * t / .7) * .6
def tick(): t = tt(.06); return np.sin(2 * np.pi * 1500 * t) * np.exp(-90 * t)
def caw(): t = tt(.28); return np.sign(np.sin(2 * np.pi * (560 * t - 260 * t * t))) * (.6 + .4 * np.sin(2 * np.pi * 70 * t)) * np.sin(np.pi * t / .28) * .35
cs = np.cumsum(np.pad(np.abs(V), (SR // 8 + 1, SR // 8))); env = (cs[SR // 4:] - cs[:-SR // 4])[:N] / (SR // 4); duck = 1 - .5 * np.clip(env / .05, 0, 1)
def steps(a, b, hz, g=1):  # running feet: soft pats, two a cycle, every other a little lighter
    for i in range(int((b - a) * hz)): put(pat(), a + i / hz, g * (.30 if i % 2 else .22))
def pat(): t = tt(.11); return lp(rng.normal(size=len(t)), 420) * np.exp(-42 * t) * 6
def sizzle(d): t = tt(d); x = rng.normal(size=len(t)); x = x - lp(x, 3500); return x * (.5 + .5 * np.abs(np.interp(t, np.arange(0, d + .06, .05), rng.random(int(d / .05) + 3)[:len(np.arange(0, d + .06, .05))]))) * np.minimum(1, t / .15) * np.minimum(1, (d - t) / .2) * .5
def pourS(d): t = tt(d); return lp(rng.normal(size=len(t)), 700) * (1 + .5 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .25) * 2.2
def skid(): t = tt(.55); x = rng.normal(size=len(t)); return (x - lp(x, 900)) * np.exp(-5 * t) * .7
def shimmer(d=2.2): return sum(np.pad(bell(f, 1.6), (int(k * .07 * SR), int((d - 1.6 - k * .07) * SR) + 9))[:int(d * SR)] for k, f in enumerate([784, 988, 1175, 1568, 1976])) * .5
def splash(d=.9): t = tt(d); return lp(rng.normal(size=len(t)), 1400) * np.exp(-6 * t) * (1 - np.exp(-t * 60)) * 4
def roar(d=1.6): t = tt(d); f = 95 - 30 * t / d; return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR + 2 * np.sin(2 * np.pi * 27 * t))) * (.7 + .5 * rng.random(len(t))), 700) * np.sin(np.pi * np.minimum(1, t / d) ** .6) ** 1.2 * 1.3
def boing(): t = tt(.45); return np.sin(2 * np.pi * (120 * t + 190 * t * t) + 2.2 * np.sin(2 * np.pi * 19 * t)) * np.exp(-6 * t) * (1 - np.exp(-t * 300))
def burp(): t = tt(.42); f = 105 - 45 * t / .42; return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (.6 + .4 * np.sin(2 * np.pi * 31 * t)), 520) * np.sin(np.pi * t / .42) ** .6 * 1.4
def fire(d): t = tt(d); return (lp(rng.normal(size=len(t)), 500) * 2.4 + lp((rng.random(len(t)) > .9994) * 9., 1500)) * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .3)
def clang(): t = tt(.9); return sum(np.sin(2 * np.pi * f * t) * a for f, a in [(870, 1), (1493, .7), (2311, .5), (3170, .35)]) * np.exp(-6 * t) * (1 - np.exp(-t * 1500))
if pathlib.Path('cut.json').exists():  # effects are listed on the film's own clock; those in a dropped stretch go with it
    _put, _S = put, json.load(open('cut.json'))
    def put(x, at, g=1):
        o = 0
        for p, q in _S:
            if p / 30 - .1 <= at < q / 30 - .1: return _put(x, max(0, o + at - p / 30), g)
            o += (q - p) / 30
exec(open('ev.py').read())
mix += .42 * np.pad(M, (0, N - len(M))); mix *= duck * .62; mix += 1.75 * V
mix *= np.minimum(1, (DUR - np.arange(N) / SR) / .12); mix = np.tanh(mix)
w = wave.open('mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32000).astype('<i2').tobytes()); w.close()
