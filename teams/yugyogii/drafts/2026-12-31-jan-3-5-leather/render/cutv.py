"""cutv.py REEL [EXTRA.wav FROM TO AT]: voice, length and sound follow cut.json. v.full.wav is the voice on the film's own clock; an extra line (seconds FROM..TO of EXTRA.wav) is laid at AT seconds first."""
import sys, json, os, wave, numpy as np
def rd(p): w = wave.open(p); assert w.getframerate() == 24000; return np.frombuffer(w.readframes(w.getnframes()), '<i2')
def wr(p, x): W = wave.open(p, 'wb'); W.setnchannels(1); W.setsampwidth(2); W.setframerate(24000); W.writeframes(x.tobytes()); W.close()
ex = [os.path.abspath(sys.argv[2]), *map(float, sys.argv[3:6])] if len(sys.argv) > 2 else None; os.chdir(sys.argv[1]); S = json.load(open('cut.json')); v = rd('v.full.wav')
if ex: a, b, at = [int(x * 24000) for x in ex[1:]]; v = np.pad(v, (0, max(0, S and max(q for _, q in S) * 800 - len(v)))).copy(); v[at:at + b - a] = rd(ex[0])[a:b]; wr('v.full.wav', v)
for p, q in S:
    for f in (p, q):
        if 0 < f * 800 < len(v): assert np.abs(v[max(0, f * 800 - 200):f * 800 + 200]).max(initial=0) < 300, f'frame {f} is not in a silence'
o = np.concatenate([np.pad(v[p * 800:q * 800], (0, max(0, (q - p) * 800 - len(v[p * 800:q * 800])))) for p, q in S]); wr('v.wav', o); json.dump(round(len(o) / 24000, 4), open('dur.json', 'w')); print(len(o) / 24000)
