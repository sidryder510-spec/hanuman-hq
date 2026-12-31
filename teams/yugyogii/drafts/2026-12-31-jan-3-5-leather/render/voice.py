"""voice.py EPISODE_AUDIO_DIR DUR off,off,...: the Charon take with longer breaths between lines (nothing inside a line changes) -> v.wav, t.json, amp.json"""
import json, sys, wave, numpy as np
A, DUR, OFF = sys.argv[1], float(sys.argv[2]), [float(x) for x in sys.argv[3].split(',')]
w = wave.open(A + '/voice.wav'); SR = w.getframerate(); assert w.getnchannels() == 1 and w.getsampwidth() == 2
v = np.frombuffer(w.readframes(w.getnframes()), '<i2'); T = json.load(open(A + '/timing.json')); L = T['lines']; assert len(L) == len(OFF)
o = np.zeros(int(DUR * SR), '<i2'); S0 = [(q['start'], q['end']) for q in L]; cut = [0] + [int((S0[i - 1][1] + S0[i][0]) / 2 * SR) for i in range(1, len(L))] + [min(len(v), int((S0[-1][1] + .3) * SR))]
for i, (q, d) in enumerate(zip(L, OFF)):
    x = v[cut[i]:cut[i + 1]]; j = cut[i] + int(d * SR); o[j:j + len(x)] = x; q['start'] = round(q['start'] + d, 3); q['end'] = round(q['end'] + d, 3)
    assert np.array_equal(o[j:j + len(x)], x)
for i, d in enumerate(OFF): assert np.array_equal(v[cut[i]:cut[i + 1]], o[cut[i] + int(d * SR):][:cut[i + 1] - cut[i]]), f'line {i} lost sound'
T['total_s'] = DUR; json.dump(T, open('t.json', 'w'), ensure_ascii=False, indent=1)
W = wave.open('v.wav', 'wb'); W.setnchannels(1); W.setsampwidth(2); W.setframerate(SR); W.writeframes(o.tobytes()); W.close()
f = o.astype(float) / 32768; h = SR / 30; e = np.array([np.sqrt((f[int(i * h):int((i + 1) * h)] ** 2).mean()) for i in range(int(DUR * 30))]); p = np.percentile(e, 95)
json.dump([round(float(min(1, x / p)), 3) for x in e], open('amp.json', 'w')); print([(q['start'], q['end']) for q in L])
