"""cutv.py REEL FRAME N TOTAL: drop N frames from FRAME on (a cut line); sound and dur.json follow, the film keeps its own clock (render.mjs reads cut.json)."""
import sys, json, os, shutil, wave, numpy as np
r, f, n, tot = sys.argv[1], *map(int, sys.argv[2:5]); os.chdir(r); json.dump([f, n], open('cut.json', 'w'))
if not os.path.exists('v.full.wav'): shutil.copy('v.wav', 'v.full.wav')
w = wave.open('v.full.wav'); sr = w.getframerate(); v = np.frombuffer(w.readframes(w.getnframes()), '<i2'); a, b = round(f / 30 * sr), round((f + n) / 30 * sr); h = sr // 100
assert max(np.abs(v[a - h:a + h]).max(), np.abs(v[b - h:b + h]).max()) < 200, 'cut is not in a silence'
W = wave.open('v.wav', 'wb'); W.setnchannels(1); W.setsampwidth(2); W.setframerate(sr); W.writeframes(np.concatenate([v[:a], v[b:]]).tobytes()); W.close(); json.dump(round((tot - n) / 30, 4), open('dur.json', 'w'))
