"""Mix a sample's sound: existing Charon take (unchanged words), the channel's own music bed, synth effects. usage: audio.py a|b"""
import sys, wave, numpy as np, subprocess
SR = 44100; DUR = 17.95; N = int(SR * DUR); rng = np.random.default_rng(3)
def load(p):
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).copy()
V = load('/home/claude/hanuman-hq/teams/yugyogii/episodes/yt-ravan-seekh/audio/voice.wav'); M = load('music.wav')[:N]
mix = np.zeros(N)
def put(x, at, g=1):
    i = int(at * SR); n = min(len(x), N - i); mix[i:i + n] += g * x[:n]
def tt(d): return np.arange(int(d * SR)) / SR
def lp(x, a):  # one-pole low-pass, a in Hz
    k = 1 - np.exp(-2 * np.pi * a / SR); y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s += k * (v - s); y[i] = s
    return y
def boom(d=1.4, f=62): t = tt(d); return np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-9 * t)) / 9)) * np.exp(-3.2 * t) * (1 - np.exp(-t * 400))
def whoosh(d=0.6): t = tt(d); return lp(rng.normal(size=len(t)), 1800) * np.sin(np.pi * (t / d) ** 1.6) ** 2 * 3
def twang(): t = tt(0.7); return sum(np.sin(2 * np.pi * 98 * k * t + 2 * np.sin(40 * t) * np.exp(-6 * t)) / k for k in range(1, 7)) * np.exp(-7 * t)
def thud(): t = tt(0.5); return lp(rng.normal(size=len(t)), 500) * np.exp(-16 * t) * 5 + boom(0.5, 80)
def beat(): x = boom(0.35, 48); y = np.zeros(int(0.7 * SR)); y[:len(x)] += x; j = int(0.24 * SR); y[j:j + len(x)] += 0.6 * x[:len(y) - j]; return y
def fire(d):
    n = int(d * SR); x = lp(rng.normal(size=n), 420) * 0.8
    for _ in range(int(d * 16)):
        i = rng.integers(0, n - 900); x[i:i + 900] += rng.normal(size=900) * np.exp(-np.arange(900) / 130) * rng.uniform(0.1, 0.5)
    return x
if sys.argv[1] == 'a':
    put(V[:N], 0); hits = dict(boom=[0.28, 9.65], whoosh=[1.55, 3.7, 7.25, 12.78], twang=[12.74], thud=[13.38], beat=[14.9, 15.95, 17.0]); fires = [(0, 3.7, .10), (9.65, 5, .16)]
else:
    for a, b, at in [(0, 3.6, 0), (9.80, 14.45, 3.73), (14.65, 17.85, 8.56), (18.02, 23.9, 11.88)]:
        x = V[int(a * SR):int(b * SR)].copy(); f = int(.02 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); put(x, at)
    hits = dict(boom=[0.32, 3.7, 7.18, 11.95], whoosh=[1.8, 6.72, 14.4], twang=[6.6], thud=[7.14], beat=[8.7, 9.75, 10.8]); fires = [(0, 6, .15), (6, 6, .09), (15.5, 2.4, .1)]
g = dict(boom=.42, whoosh=.13, twang=.10, thud=.40, beat=.5)
for k, v in hits.items():
    for at in v: put(globals()[k](), at, g[k])
for at, d, q in fires: put(fire(d), at, q * .55)
mix[:len(M)] += 0.35 * M
mix *= np.minimum(1, (DUR - np.arange(N) / SR) / 0.25)
mix = np.tanh(mix * 0.9)
w = wave.open(sys.argv[1] + '.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32000).astype('<i2').tobytes()); w.close()
