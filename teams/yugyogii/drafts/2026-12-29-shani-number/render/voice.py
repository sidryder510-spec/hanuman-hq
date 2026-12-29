"""Charon take with longer breaths between some lines (nothing inside a line changes) -> v.wav, t.json, amp.json"""
import json, wave, numpy as np
w = wave.open('audio/voice.wav'); SR = w.getframerate(); assert w.getnchannels() == 1 and w.getsampwidth() == 2
v = np.frombuffer(w.readframes(w.getnframes()), '<i2'); T = json.load(open('audio/timing.json')); DUR = 66.9
OFF = [0, 0, 0, 0, .25, .4, 2.7, 2.7, 2.7, 4.5, 4.5]; o = np.zeros(int(DUR * SR), '<i2'); L = T['lines']
for i, (q, d) in enumerate(zip(L, OFF)):  # cut in the middle of the silence between lines
    a = 0 if i == 0 else (L[i - 1]['end'] + q['start']) / 2; b = len(v) / SR if i == 10 else (q['end'] + L[i + 1]['start']) / 2
    x = v[int(a * SR):int(b * SR)]; j = int((a + d) * SR); o[j:j + len(x)] = x; q['start'] = round(q['start'] + d, 3); q['end'] = round(q['end'] + d, 3)
T['total_s'] = DUR; json.dump(T, open('t.json', 'w'), ensure_ascii=False, indent=1)
W = wave.open('v.wav', 'wb'); W.setnchannels(1); W.setsampwidth(2); W.setframerate(SR); W.writeframes(o.tobytes()); W.close()
f = o.astype(float) / 32768; h = SR / 30; e = np.array([np.sqrt((f[int(i * h):int((i + 1) * h)] ** 2).mean()) for i in range(int(DUR * 30))]); p = np.percentile(e, 95); e = np.concatenate([e[:1664], e[1694:]])  # pictures: film time, without the held second
json.dump([round(float(min(1, x / p)), 3) for x in e], open('amp.json', 'w'))
print([(q['start'], q['end']) for q in L])
