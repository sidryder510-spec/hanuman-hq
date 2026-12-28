"""Sample B: the winners' style. python3 shots.py sheet | render i n"""
import sys, subprocess, os, functools
from eng import *
from PIL import Image, ImageDraw, ImageFont
OUT = 'out/'; 
@functools.lru_cache(None)
def im(n):
    for p in (f'{OUT}{n}.jpg', f'{OUT}{n}_up.jpg', f'{n}.webp'):
        if os.path.exists(p): return load(p)
    raise SystemExit('missing ' + n)
@functools.lru_cache(None)
def soft(n, rect, hint, s=22):  # blurred figure mask, 1440 wide
    return cv2.GaussianBlur(cut(im(n), rect, list(hint)), (0, 0), s)
E1, E2 = Embers(80, 1), Embers(120, 2, 1.8)
def shk(t, a, d=0.5, amp=20):
    k = max(0, 1 - (t - a) / d) if t >= a else 0; return amp * k * np.sin((t - a) * 88), amp * k * np.cos((t - a) * 71)
def dep(m, amt):  # nearer figure grows a little faster than what is behind it
    h, w = m.shape
    def f(u, v):
        M = cv2.remap(m, (u * w).astype(np.float32), (v * h).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        return -M * (u - .5) * amt, -M * (v - .5) * amt
    return f
def both(*fs):
    def f(u, v):
        X = [g(u, v) for g in fs]; return sum(a for a, _ in X), sum(b for _, b in X)
    return f
def fin(f, t, dens=.3, y0=.45, e=E1, eo_=1, seed=0, col=(70, 50, 70)):
    m, c = smoke(t, dens, y0=y0, seed=seed, col=col); f = f * (1 - m) + c * m; return e.add(f, t + seed, eo_)
HR = (((.5, .5, .18, .2), (.5, .85, .4, .1), (.14, .42, .08, .08), (.86, .42, .08, .08))); HL = ((.55, .4, .2, .14), (.5, .75, .3, .2), (.5, .1, .1, .04))
# ---- each shot: f(t) with t = seconds in the finished sample
def b1(t):  # the dying king, eyes snap open
    u = t; o = ez((t - .30) / .10); sx, sy = shk(t, .30, .5, 18)
    W1 = warps(t, [('breath', .5, .7, .36, .16, .02, .5), ('flame', .04, .15, .1, .12, .004, 1.7), ('flame', .9, .46, .08, .07, .004, 1.9)])
    c = dict(z=1.94 + .16 * eo((t - .28) / 1.3), cx=.505, cy=.342, rot=-5 + 2.2 * u, dx=sx, dy=sy, warp=W1)
    f = cam(im('arrow'), **c).astype(np.float32)
    if o > 0: f = f * (1 - o) + o * cam(im('arrow_open'), **c)
    f = glow(f, 60, 500, 900, (20, 90, 255), 70 + 25 * np.sin(t * 13)); return fin(f, t)
def b2a(t):  # Lakshman bends over the fallen king
    u = t - 1.65; f = 1.12 * cam(im('two'), 1.04 + .10 * u, .52, .5, rot=1 - 1.2 * u, warp=warps(t, [('breath', .4, .68, .25, .1, .02, .5), ('flame', .1, .42, .1, .08, .006, 1.8), ('flame', .8, .45, .1, .08, .006, 2)])).astype(np.float32)
    return fin(f, t, .3, .5, seed=1)
def b2(t):  # his face, close
    u = t - 2.52; f = cam(im('lakshman_ref'), 1.06 + .06 * u, .5, .47, rot=1.5 - 1.2 * u, warp=both(dep(soft('lakshman_ref', (0, .02, 1, 1), HL), .02 + .03 * u), warps(t, [('sway', .2, .5, .14, .25, .004, .7), ('sway', .84, .5, .1, .25, .004, .8), ('breath', .45, .8, .4, .2, .012, .5)]))).astype(np.float32)
    f = glow(f, 1080, 1000, 900, (20, 100, 255), 60 + 25 * np.sin(t * 12)); return fin(f, t, .28, .55, seed=1)
def b3(t):  # Lanka at night, after the fight
    u = t - 3.72
    f = cam(im(LK), 1.04 + .34 * (u / 2.2), .5, .52 - .09 * (u / 2.2)).astype(np.float32)
    f = 255 * (f / 255) ** .62 * np.array([1.12, 1.0, .96], np.float32)  # the drawing is too dark for a phone
    f = glow(f, 540, 1000, 900, (60, 120, 220), 30); return fin(f, t, .5, .25, E2, seed=2, col=(55, 40, 60))
def b4(t):  # Shri Ram draws and releases
    r = 6.6; p = 'ram_rel' if t >= r and have('ram_rel') else 'ram_bow'; sx, sy = shk(t, r, .35, 16)
    k = ez((t - 5.86) / .7); z = 1.12 + .14 * k + (.10 * eo((t - r) / .3) if t >= r else 0)
    f = cam(im(p), z, .50, .37, rot=-1.5 + 1.5 * k, dx=sx, dy=sy, warp=warps(t, [('sway', .36, .34, .07, .12, .004, 1.1), ('sway', .7, .72, .1, .16, .006, .9)])).astype(np.float32)
    X, Y = 540 + (.93 - .5) * W * z, H / 2 + (.425 - .37) * H * z
    f = glow(f, X, Y, 620, (150, 220, 255), 50 + 60 * k if t < r else 260 * (1 - (t - r) / .45)); return fin(f, t, .22, .6, E1, seed=3)
def b5(t):  # the arrow strikes
    h = 7.05; sx, sy = shk(t, h, .8, 34); hit = t >= h
    f = cam(im('ravana_ref'), 1.42 + (.16 * eo((t - h) / .25) if hit else .02 * (t - 6.98)), .5, .425, rot=(3.5 * eo((t - h) / .3) if hit else 0), dx=sx, dy=sy, warp=warps(t, [('sway', .15, .75, .1, .12, .006, 1.3), ('sway', .85, .75, .1, .12, .006, 1.2), ('flame', .93, .55, .1, .08, .006, 2)])).astype(np.float32)
    k = min(1, (t - 6.98) / .07); hx, hy = 560, 1690; x = -300 + (hx + 300) * k; y = 1210 + (hy - 1210) * k
    L = np.zeros((H, W, 3), np.float32); cv2.line(L, (int(x - 760), int(y - 425)), (int(x), int(y)), (120, 210, 255), 16, cv2.LINE_AA); L = L + 2 * cv2.GaussianBlur(L, (0, 0), 16)
    f = f + L * (1 if not hit else max(.0, 1 - (t - h) / .5)); f = glow(f, hx, hy, 900, (120, 200, 255), 0 if not hit else 420 * np.exp(-(t - h) * 5))
    if hit: f = f + 150 * np.exp(-(t - h) * 14)
    return fin(f, t, .3, .5, E2, seed=4)
def b6(t):  # from above: the fallen king on the battlefield
    u = t - 8.5; f = 1.25 * cam(im('wide'), 1.85 - .33 * ez(u / 1.6), .5, .36, rot=-9 + 7 * ez(u / 1.6), warp=warps(t, [('breath', .5, .45, .14, .08, .02, .5)])).astype(np.float32)
    return fin(f, t, .34, .1, seed=5)
def b7(t):  # last breaths, close
    u = t - 10.05; f = cam(im('arrow'), 2.1 + .12 * u, .5, .348, rot=6 - 2.5 * u, warp=warps(t, [('breath', .5, .62, .3, .16, .035, .55), ('flame', .9, .46, .08, .07, .004, 1.9)])).astype(np.float32)
    f = f * (1 - .16 * ez((u - .8) / .8)); f = f * (.16 + .84 * np.exp(-(np.abs(xx - 540) / 470) ** 6))[..., None]; f = glow(f, 1000, 1500, 900, (20, 90, 255), 55 + 25 * np.sin(t * 9)); return fin(f, t, .4, .2, seed=6)
def bolt(f, t, ts):
    for a in ts:
        if a <= t < a + .28: f = f * (1 + .28 * np.exp(-(t - a) * 16) * (.6 + .4 * np.cos((t - a) * 90))) + np.array([60, 25, 45]) * np.exp(-(t - a) * 12)
    return f
def b8(t):  # in his power: ten heads
    u = t - 11.86; f = cam(im('ten_b'), 1.75 - .74 * eo(u / 1.5), .5, .5, warp=warps(t, [('breath', .5, .78, .4, .16, .012, .5)])).astype(np.float32)
    return fin(bolt(f, t, [11.95, 12.95, 13.6]), t, .2, .6, E2, seed=7, col=(40, 25, 60))
def b9(t):  # many arms, weapons raised
    u = t - 14.36; f = cam(im('ten_a'), 1.0 + .22 * (u / 2.1), .5, .5 - .03 * (u / 2.1), rot=0, warp=warps(t, [('breath', .5, .78, .4, .16, .012, .5)])).astype(np.float32)
    return fin(bolt(f, t, [14.42, 15.5]), t, .2, .6, E2, seed=8, col=(40, 25, 60))
def b10(t):  # and today, in the dust
    u = t - 16.45; f = 1.12 * cam(im('two'), 2.05 - .12 * u, .72, .64, rot=-4 + 2 * u, warp=warps(t, [('breath', .4, .68, .25, .1, .02, .5)])).astype(np.float32)
    f = fin(f, t, .4, .3, seed=9, col=(75, 85, 120)); return f * (1 - .3 * ez((t - 17.5) / .45))
LK = next((n for n in ('lanka_a', 'lanka_b') if os.path.exists(f'{OUT}{n}.jpg')), 'lanka')
def have(n): return os.path.exists(f'{OUT}{n}.jpg')
SH = [(0, b1), (1.65, b2a), (2.52, b2), (3.72, b3), (5.86, b4), (6.98, b5), (8.5, b6), (10.05, b7), (11.86, b8), (14.36, b9), (16.45, b10)]
f_ = ImageFont.truetype('/home/claude/w/fonts/Poppins-SemiBold.ttf', 44, layout_engine=ImageFont.Layout.RAQM)
_l = Image.new('L', (W, H)); ImageDraw.Draw(_l).text((60, 150), 'लोक कथा', font=f_, fill=255); LAB = np.array(_l, np.float32)[..., None] / 255; LSH = cv2.GaussianBlur(LAB[..., 0], (0, 0), 7)[..., None]
def frame(t):
    g = [s for a, s in SH if a <= t][-1]; f = sharp(grade(g(t))).astype(np.float32)
    o = ez((t - 1.7) / .3)
    if o > 0: f = f * (1 - .55 * np.clip(LSH * 1.5, 0, 1) * o); f = f * (1 - LAB * o * .92) + 255 * LAB * o * .92
    return np.clip(f, 0, 255).astype(np.uint8)
if __name__ == '__main__':
    cv2.setNumThreads(1)
    if sys.argv[1] == 'at': [cv2.imwrite(f'fr/{float(x):05.2f}.jpg', cv2.resize(frame(float(x)), (360, 640), interpolation=cv2.INTER_AREA)) for x in sys.argv[2].split(',')]
    else:
        i, a, b = map(int, sys.argv[2:5])
        p = subprocess.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p seg/{i}.mp4'.split(), stdin=subprocess.PIPE)
        for k in range(a, b): p.stdin.write(frame(k / FPS).tobytes())
        p.stdin.close(); sys.exit(p.wait())
