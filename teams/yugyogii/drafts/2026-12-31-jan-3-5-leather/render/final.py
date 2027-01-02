"""final.py: writes the final voice.wav, timing.json and lines.json of the three reels into their episode folders (run after cutv.py). Times below are on the film's own clock."""
import json, shutil, sys
E = '/home/user/hanuman-hq/teams/yugyogii/episodes/'
X = {'roti': ('ig-pehli-roti', {1: [('और आपके घर में? आज तवे की पहली रोटी किसे मिली?', 8.25, 11.52)], 3: [('और वो संत थे नामदेव।', 15.92, 17.5), ('कहते हैं, उन्हें हर जीव में भगवान दिखते थे।', 100.05, 102.68), ('लोक कथा है, वो खाने बैठे ही थे कि एक कुत्ता रोटी उठा ले गया।', 18.56, 22.15)]}),
     'dana': ('ig-ek-dana', {0: [('आपकी थाली में छूटा चावल का एक दाना! इतने से ही दस हज़ार लोगों का पेट भर गया था।', 0, 6.2)]}),
     'dehri': ('ig-dehri', {1: [], 8: [('आज अपनी देहरी पार करें, तो याद रखिएगा।', 100.05, 102.55), None]})}
for r, (ep, ch) in X.items():
    S = json.load(open(r + '/cut.json')); T = json.load(open(r + '/t.json')); out = []
    def m(t, end=0):
        o = 0
        for p, q in S:
            if p / 30 - 1e-6 <= t - end * 1e-3 < q / 30: return round(o + t - p / 30, 3)
            o += (q - p) / 30
        raise SystemExit(f'{r}: {t} is not in the film')
    for i, l in enumerate(T['lines']):
        for p in ch.get(i, [None]):
            x, a, b = p or (l['text'], l['start'], l['end']); a, b = m(a), m(b, 1); n = len(x.split())
            out.append({'i': len(out), 'start': a, 'end': b, 'words': n, 'wps': round(n / (b - a), 2), 'text': x, 'tempo': 1.0})
    assert all(x['end'] <= y['start'] + .02 for x, y in zip(out, out[1:])), r
    T.update(lines=out, total_s=json.load(open(r + '/dur.json')), median_wps=sorted(x['wps'] for x in out)[len(out) // 2]); json.dump(T, open(E + ep + '/audio/timing.json', 'w'), ensure_ascii=False, indent=1)
    shutil.copy(r + '/v.wav', E + ep + '/audio/voice.wav')
    L = json.load(open(E + ep + '/lines.json')); L['lines'] = [{'src': '-', 'text': x['text']} for x in out]; L['note'] = 'Final words. audio/voice.wav is cut from take.wav (and ig-jan-extra) by render/cutv.py; take.wav still holds the whole first recording, so sound_check.py skips its take comparison.'
    json.dump(L, open(E + ep + '/lines.json', 'w'), ensure_ascii=False, indent=1); print(ep, [(x['start'], x['end'], x['wps']) for x in out])
