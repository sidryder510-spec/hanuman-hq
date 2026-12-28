"""Pilot sound: the unchanged Charon take, the channel's own music bed, synth effects under the pictures."""
import re
src = open('../audio.py').read().split("if sys.argv[1] == 'a':")[0]
src = src.replace('DUR = 17.95', 'DUR = 121.5').replace('/home/claude/hanuman-hq/teams/yugyogii/episodes/yt-ravan-seekh/audio/voice.wav', 'ep/audio/voice.wav')
exec(src)
def water(d):
    n = int(d * SR); x = lp(rng.normal(size=n), 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.45 * np.arange(n) / SR)); return x * np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.15 * SR))
def bell(f=1320, d=1.6): t = tt(d); return sum(np.sin(2 * np.pi * f * k * t) * a for k, a in [(1, 1), (2.01, .5), (2.98, .3)]) * np.exp(-3.5 * t)
def crack(): return (rng.normal(size=int(.35 * SR)) * np.exp(-tt(.35) * 22)) * 1.6
def creak(): t = tt(.7); return np.sin(2 * np.pi * (180 * t + 60 * t * t) + 3 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.pi * t / .7) * .6
def click(): t = tt(.06); return np.sin(2 * np.pi * 1900 * t) * np.exp(-90 * t)
if __name__ == '__main__':
    env = np.convolve(np.abs(V[:N]), np.ones(SR // 4) / (SR // 4), 'same'); duck = 1 - 0.5 * np.clip(env / 0.05, 0, 1); duck = np.pad(duck, (0, N - len(duck)), constant_values=1)
    ev = [(boom, .42, [0.02, 20.15, 33.0, 91.45, 95.0, 102.05]), (whoosh, .14, [1.9, 3.9, 12.7, 19.1, 21.2, 26.4, 40.5, 44.3, 53.9, 61.05, 74, 80.6, 96.4, 98.5, 106.1, 110.1, 118]), (thud, .17, [50.38]), (thud, .42, [29.95, 33.88, 44.12, 54.25, 92.5]), (crack, .3, [0.0, 2.5, 33.02, 33.86, 33.95]), (creak, .16, [43.6, 59.0]), (bell, .13, [18.3, 19.15, 59.8, 66.05, 72.95, 90.3, 95.05, 95.3, 95.55, 107.0, 109.3]), (click, .5, [115.3, 115.42, 115.54, 118.97, 119.47])]
    for f, g, ats in ev:
        for a in ats: put(f(), a, g * .62)
    for a, d, g in [(0, 3.9, .10), (31.05, 9.1, .16), (44.35, 10.6, .13), (54.6, 13.8, .12), (74, 6.6, .13)]: put(water(d), a, g * .45)
    for a, d, g in [(26.45, 4.6, .06), (83.35, 5.7, .05), (96.35, 2.2, .08)]: put(fire(d), a, g * .5)
    m = np.tile(M, int(np.ceil(N / len(M))))[:N] if len(M) < N else M; mix[:N] += .42 * m; mix *= duck; mix *= .62; put(V[:N], 0, 1.75)
    mix *= np.minimum(1, (DUR - np.arange(N) / SR) / .4); mix = np.tanh(mix * 1.0)
    w = wave.open('mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32000).astype('<i2').tobytes()); w.close()
