"""Winners' style sample, round 2: acted clips over the stills, ten heads everywhere, arrow with a hit. python3 shots2.py at t1,t2 | render i a b"""
import sys, subprocess, os
import shots as S
from shots import *
P = dict(lak='lakshman_ref', ram='ram_bow', lanka='lanka_b')  # picked stills
@functools.lru_cache(None)
def clip(n):  # frames at 30 fps, made by clip30.sh
    c = cv2.VideoCapture(f'c30/{n}.mp4'); L = []
    while True:
        ok, f = c.read()
        if not ok: break
        L.append(f)
    return L
@functools.lru_cache(4)
def up(n, i): f = clip(n)[i]; return cv2.resize(f, (1440, round(f.shape[0] * 1440 / f.shape[1])), interpolation=cv2.INTER_LANCZOS4)
@functools.lru_cache(None)
def fx(n): return load(f'fx/{n}.jpg')
def src(k, u, a=0., sp=1.):  # clip frame at u seconds into the shot if a clip exists, else the still
    n = P.get(k, k)
    if os.path.exists(f'c30/{n}.mp4'): return up(n, int(np.clip((a + u * sp) * FPS, 0, len(clip(n)) - 1)))
    return fx(n) if os.path.exists(f'fx/{n}.jpg') else im(n)
# --- arrow: gold shaft, white feathers, steel head; tip at x,y pointing along ang
def arrow(f, x, y, ang, L, w, blur=0, lit=1., head=1):
    o = np.zeros((H, W, 4), np.float32); c, s = np.cos(ang), np.sin(ang); R = lambda a, b: (int((x + a * c - b * s) * 16), int((y + a * s + b * c) * 16))
    poly = lambda pts, col: cv2.fillPoly(o, [np.array([R(*p) for p in pts])], (*col, 1), cv2.LINE_AA, 4)
    poly([(-L, -w), (-w * 3, -w), (-w * 3, w), (-L, w)], (40, 130, 200)); poly([(-L, -w), (-w * 3, -w), (-w * 3, -w * .2), (-L, -w * .2)], (120, 210, 250))
    if head: poly([(0, 0), (-w * 6, -w * 2.6), (-w * 4.6, 0), (-w * 6, w * 2.6)], (190, 200, 205))
    for sg in (-1, 1):
        poly([(-L * .98, sg * w), (-L * 1.04, sg * w * 6.5), (-L * .80, sg * w * 6.5), (-L * .70, sg * w)], (215, 232, 240) if sg < 0 else (170, 190, 205))
        for q in range(6): a, b = R(-L * (.97 - .045 * q), sg * w), R(-L * (1.02 - .042 * q), sg * w * 6.2); cv2.line(o, a, b, (130, 150, 170, 1), 2, cv2.LINE_AA, 4)
    if blur: k = np.zeros((blur, blur), np.float32); cv2.line(k, (0, int(blur / 2 - blur / 2 * np.tan(ang))), (blur - 1, int(blur / 2 + blur / 2 * np.tan(ang))), 1, 1); o = cv2.filter2D(o, -1, k / k.sum())
    a = np.clip(o[..., 3:], 0, 1); return f * (1 - a) + o[..., :3] * lit
ANG = .80
RAYS = [(np.random.default_rng(i).uniform(0, 6.283), np.random.default_rng(i + 99).uniform(.4, 1)) for i in range(46)]
def burst(f, x, y, u):  # sparks and shock ring u seconds after the hit
    if u < 0 or u > .7: return f
    l = np.zeros((H, W, 3), np.float32); r = eo(u / .5)
    for a, q in RAYS:
        r1 = 80 + 950 * r * q; r0 = r1 * (.55 + .4 * u); cv2.line(l, (int(x + np.cos(a) * r0), int(y + np.sin(a) * r0)), (int(x + np.cos(a) * r1), int(y + np.sin(a) * r1 + 500 * u * u)), (90, 200, 255), int(2 + 7 * (1 - u / .7) * q), cv2.LINE_AA)
    l = (l + 1.8 * cv2.GaussianBlur(l, (0, 0), 18)) * (1 - u / .7) ** 1.3; return glow(f + l, x, y, 900, (150, 220, 255), 400 * np.exp(-u * 9))
import act
BOX = dict(lie=(.51, .455, .20, .145), two=((.45, .215, .16, .085), (.51, .70, .15, .095)), rav=(.52, .505, .20, .125), hit=(.52, .53, .20, .165), lak=(.52, .40, .30, .17), ram=(.44, .30, .2, .12), ft=(.5, .185, .11, .085), lk2=(.52, .40, .27, .165), gd1=(.51, .508, .105, .030), pw0=(.515, .43, .125, .105), dk=(.51, .70, .15, .095))
def talk(a, b, t0, t1, d=.17):  # mouth opens and shuts between two expressions
    K, t, k = [], t0, 0
    while t < t1: K.append((t, (a, b)[k % 2])); k += 1; t += d * (1 + .35 * np.sin(k * 2.3))
    return K
def A(k, u, keys):  # acted still; expressions that are not drawn yet fall back to the base
    ks = [(q, e if os.path.exists(f'fx/{e}.jpg') else k) for q, e in keys]; return act.play(ks, u, BOX[k], k)
def nod(x, y, rx, ry, t, ax=.004, ay=.004, hz=.45, ph=0):  # small head movement around the face
    def f(u, v): b = bump(u, v, x, y, rx, ry); return b * ax * np.sin(2 * np.pi * hz * t + ph), b * ay * np.sin(2 * np.pi * hz * 1.7 * t + ph)
    return f
def hair(t, *L): return warps(t, [('sway', x, y, rx, ry, a, 1.1 + .13 * i) for i, (x, y, rx, ry, a) in enumerate(L)])
def s1(t):  # the dying king opens his eyes and speaks
    sx, sy = shk(t, .22, .4, 12); g = A('lie', t, [(0, 'lie'), (.12, 'lie'), (.26, 'lie_e1')] + talk('lie_e2', 'lie_e1', .52, 1.6))
    w = both(warps(t, [('breath', .5, .72, .30, .12, .035, .6), ('flame', .2, .13, .05, .05, .006, 1.8), ('flame', .14, .25, .04, .04, .006, 2.1)]), nod(.51, .42, .2, .14, t, .003, .005, .7))
    f = cam(g, 1.52 + .14 * eo(t / 1.6), .5, .485, rot=-3 + 1.6 * t, dx=sx, dy=sy, warp=w).astype(np.float32)
    f = 255 * np.clip(f / 255, 0, 1) ** .84 * np.array([1.06, 1.15, 1.24], np.float32); f = glow(f, 540, 1480, 420, (110, 200, 255), 40 + 40 * np.sin(t * 5)); return fin(glow(f, 60, 500, 900, (20, 90, 255), 45 + 20 * np.sin(t * 13)), t)
def s2(t):  # Lakshman at the feet of the dying king, palms joined
    u = t - 1.8; g = A('ft', u, [(0, 'ft'), (.30, 'ft'), (.55, 'ft1')])
    w = both(nod(.5, .2, .16, .12, t, .003, .010 * ez((u - .25) / .3), .3), warps(t, [('sway', .5, .62, .22, .12, .004, .7), ('flame', .86, .5, .05, .05, .007, 1.9), ('flame', .13, .69, .06, .03, .006, 2.1), ('flame', .84, .69, .06, .03, .006, 1.7)]), hair(t, (.62, .22, .06, .08, .005)))
    z = 1.04 + .34 * ez(u / 1.2); return fin(1.18 * cam(g, z, .5, .5 - .14 * ez(u / 1.2), warp=w).astype(np.float32), t, .25, .5, seed=1)
def s2b(t):  # his face: he listens, then asks
    u = t - 2.95; g = A('lk2', u, [(0, 'lk1'), (.16, 'lk1'), (.28, 'lk2'), (.44, 'lk2'), (.54, 'lk1'), (.66, 'lk2')])
    w = both(nod(.52, .38, .32, .2, t, .005, .006, .5), hair(t, (.18, .55, .12, .25, .006), (.86, .55, .1, .25, .006), (.7, .85, .25, .15, .004)))
    return fin(cam(g, 1.05 + .08 * u, .5, .47, warp=w).astype(np.float32), t, .25, .55, seed=1)
FIRES = [(.30, .800, 60), (.62, .815, 46), (.085, .770, 40), (.93, .775, 50), (.47, .765, 26)]
def s3(t):  # Lanka at night after the war: smoke, small ground fires, no fire on the city
    u = t - 3.72; f = cam(im('lanka_b'), 1.10 + .30 * (u / 1.9), .5, .56 - .05 * (u / 1.9), warp=warps(t, [('sway', .03, .64, .05, .03, .008, 1.6), ('sway', .81, .65, .03, .03, .006, 1.9)])).astype(np.float32) / 255
    f = np.clip((f - .035) / .42, 0, 1) ** .72; m = f.mean(2, keepdims=True); f = np.clip(m + (f - m) * 1.35, 0, 1.2) * np.array([1.12, .98, .92], np.float32) * 235
    z = 1.10 + .30 * (u / 1.9); cy = .56 - .05 * (u / 1.9)
    for i, (x, y, r) in enumerate(FIRES):
        X, Y = W / 2 + (x - .5) * W * z, H / 2 + (y - cy) * 1920 * z; q = 1 + .18 * np.sin(t * 13 + i * 2) + .1 * np.sin(t * 29 + i); R = r * z
        f = glow(f, X, Y - R * .4, R * 6.5, (40, 120, 255), 105 * q)
        for k in range(9):  # tongues of flame
            p = (t * (1.5 + .13 * i) + k / 9.) % 1; a = (1 - p) ** 1.3; xx0 = X + np.sin(k * 2.4 + t * 6) * R * .5 * (1 - p); yy0 = Y - p * R * 2.6; f = glow(f, xx0, yy0, R * (1.05 - .6 * p), (30 + 90 * (1 - p), 130 + 90 * (1 - p), 255), 300 * a)
    return fin(f, t, .26, .30, E2, seed=2, col=(70, 48, 52))
def s4(t):  # Shri Ram lets go
    r = 6.6; u = t - 5.6; sx, sy = shk(t, r, .3, 16); k = ez(u / .85); q = eo((t - r) / .25) if t >= r else 0; g = act.mix('rm0', 'rm1', np.clip((t - r + .03) / .10, 0, 1), (.42, .42, .55, .34)) if t < r + .08 else fx('rm1')
    w = both(hair(t, (.36, .34, .07, .12, .006), (.7, .72, .1, .16, .008), (.3, .3, .12, .1, .012 if t >= r else .004)), nod(.44, .30, .2, .14, t, .003, .003, .6), lambda a, b: (bump(a, b, .28, .41, .22, .1) * .022 * k * (t < r), 0 * a))
    f = cam(g, 1.06 + .14 * k + .08 * q, .52, .40, rot=-1.5 * k, dx=sx, dy=sy, warp=w).astype(np.float32); X, Y = W * .93, H * .42
    f = glow(f, X, Y, 620, (150, 220, 255), 40 + 90 * k if t < r else 330 * np.exp(-(t - r) * 9))
    return fin(f, t, .22, .6, E1, seed=3)
HIT, HX, HY = 7.16, .515, .815  # time of the hit, and where it lands in the still
def s5(t):
    u = t - HIT; z = 1.12; bz = both(hair(t, (.2, .75, .12, .12, .006), (.82, .75, .12, .12, .006)), warps(t, [('breath', .5, .9, .4, .1, .015, .6), ('flame', .15, .6, .1, .1, .006, 2), ('flame', .9, .6, .1, .1, .006, 1.7)]))
    if u < 0:
        k = np.clip((t - 6.86) / (HIT - 6.86), 0, 1); f = cam(fx('rav'), z + .05 * k, .5, .47, warp=bz).astype(np.float32); x1, y1 = W * .5 + (HX - .5) * W * z, H / 2 + (HY - .47) * 1920 * z
        a = ANG; d = (1 - k) * 1500; f = arrow(f, x1 - np.cos(a) * d, y1 - np.sin(a) * d, a, 510, 13, 61); return fin(f, t, .25, .5, E2, seed=4)
    sx, sy = shk(t, HIT, .7, 40); g = A('hit', u, [(0, 'hit'), (.48, 'hit'), (.515, 'hit2'), (.945, 'hit2'), (.965, 'hit')])  # roars, shuts his eyes in pain, roars again
    w = both(bz, nod(.5, .5, .25, .16, t, .005, .014, 1.6), warps(t, [('breath', .5, .84, .34, .12, .05, 1.9)])); f = cam(g, z + .12 * eo(u / .2) + .03 * u, .5, .47, rot=2.5 * eo(u / .25) - 1.2 * u, dx=sx, dy=sy, warp=w).astype(np.float32)
    f = burst(f, W * .5 + (HX - .5) * W * z, H / 2 + (HY - .47) * 1920 * z, u); return fin(f, t, .25, .5, E2, seed=4)
def s6(t):
    u = t - 8.5; w = warps(t, [('breath', .5, .55, .22, .1, .035, .6), ('flame', .88, .14, .06, .06, .007, 1.9), ('sway', .06, .33, .06, .04, .006, .5), ('sway', .93, .33, .06, .04, .006, .6), ('sway', .04, .57, .06, .04, .005, .4)])
    return fin(1.12 * cam(fx('wide'), 1.45 - .42 * ez(u / 1.5), .5, .45, rot=-7 + 6 * ez(u / 1.5), warp=w).astype(np.float32), t, .3, .1, seed=5)
def s7(t):  # last breaths at dusk: he looks up, tries to speak, his eyes fall shut
    u = t - 10.05; g = A('dk', u, [(0, 'dk'), (.10, 'dk'), (.22, 'two_e1'), (.95, 'two_e1'), (1.12, 'dk')])
    w = both(warps(t, [('breath', .5, .92, .25, .1, .045, .6), ('flame', .02, .37, .06, .07, .006, 1.8), ('flame', .97, .37, .06, .07, .006, 2), ('flame', .95, .88, .08, .1, .006, 1.7)]), nod(.51, .70, .2, .12, t, .004, .006, .5))
    f = 1.1 * cam(g, 1.42 + .10 * u, .51, .66, rot=2 - 1.2 * u, warp=w).astype(np.float32); return fin(f * (1 - .15 * ez((u - 1.1) / .6)), t, .28, .5, seed=6)
PW = os.path.exists('fx/pw1.jpg')
def s8(t):  # ten heads, many arms, he shouts
    u = t - 11.86; z8 = 2.05 - .88 * eo(u / 1.5) + .16 * max(0, u - 1.2); g = A('pw0', u, [(0, 'pw0'), (.95, 'pw0'), (1.12, 'pw1')]) if PW else fx('glory')
    w = both(warps(t, [('breath', .5, .55, .2, .1, .03, .7)] + [('sway', x, y, .1, .07, .009, .8 + .1 * i) for i, (x, y) in enumerate([(.08, .47), (.92, .47), (.08, .62), (.92, .62), (.15, .4), (.85, .4)])]), nod(.51, .42, .12, .09, t, .003 + .003 * (u > 1), .005 + .009 * (u > 1), 1.5))
    return fin(bolt(cam(g, z8, .5, .42 + .06 * eo(u / 1.7), warp=w).astype(np.float32), t, [11.95, 12.95, 13.6]), t, .18, .6, E2, seed=7, col=(40, 25, 60))
def s9(t):  # in his court: he laughs; only the eyes change, so his beard stays the same
    u = t - 14.36; g = A('gd1', u, [(0, 'gd0'), (.40, 'gd0'), (.47, 'gd1'), (1.40, 'gd1'), (1.47, 'gd0')]); q = ez((u - .45) / .2)
    w = both(nod(.51, .53, .16, .12, t, .002, .002 + .012 * q * (u < 1.4), 2.6), warps(t, [('breath', .5, .73, .25, .09, .02 + .045 * q, 2.6 if u > .5 else .6), ('flame', .065, .47, .04, .08, .006, 2.2), ('flame', .945, .47, .04, .08, .006, 1.9)]))
    f = cam(g, 1.34 + .30 * (u / 2.1), .505, .52, warp=w).astype(np.float32); return fin(1.08 * glow(f, 60, 850, 700, (40, 130, 255), 35 + 16 * np.sin(t * 12)), t, .12, .7, E1, seed=8, col=(30, 30, 60))
def s10(t):  # and today: his crown in the dust
    u = t - 16.45; w = warps(t, [('flame', .25, .44, .1, .06, .008, 1.8), ('flame', .88, .44, .1, .06, .008, 2.1)]); f = 1.12 * cam(fx('cr'), 1.04 + .13 * u, .51, .50, rot=-1 + 1 * u, warp=w).astype(np.float32)
    f = glow(f, 560, 880, 260, (170, 230, 255), 110 * np.exp(-((u - .55) / .16) ** 2)); return fin(f, t, .30, .45, seed=9) * (1 - .25 * ez((t - 17.6) / .35))
SH2 = [(0, s1), (1.8, s2), (2.95, s2b), (3.72, s3), (5.6, s4), (6.86, s5), (8.5, s6), (10.05, s7), (11.86, s8), (14.36, s9), (16.45, s10)]
FB = lambda z: ImageFont.truetype('/home/claude/w/fonts/' + next(x for x in sorted(os.listdir('/home/claude/w/fonts')) if 'ExtraBold' in x or 'Black' in x or 'Bold' in x), z, layout_engine=ImageFont.Layout.RAQM)
def txt(rows, y):  # rows of (text, size, colour); returns rgb, alpha
    I = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(I)
    for s, z, c in rows:
        d.text((W / 2, y), s, font=FB(z), fill=c, anchor='mm', stroke_width=int(z * .10), stroke_fill=(18, 6, 4)); y += z * 1.52
    A = np.array(I, np.float32); return A[..., 2::-1], A[..., 3:] / 255
_l = Image.new('L', (W, H)); ImageDraw.Draw(_l).text((58, 150), 'लोक कथा', font=FB(56), fill=255); LAB = np.array(_l, np.float32)[..., None] / 255; LSH = cv2.GaussianBlur(LAB[..., 0], (0, 0), 8)[..., None]
HOOK = txt([('मरते रावण की', 104, (255, 255, 255)), ('3 सीख', 168, (255, 205, 40))], 1440)
def frame(t):
    g = [s for a, s in SH2 if a <= t][-1]; f = sharp(grade(g(t))).astype(np.float32); o = ez((t - 1.7) / .3)
    if o > 0: f = f * (1 - .55 * np.clip(LSH * 1.5, 0, 1) * o); f = f * (1 - LAB * o * .92) + 255 * LAB * o * .92
    if t < 1.8:
        q = 1 - ez((t - 1.62) / .18); c, a = HOOK; sh = cv2.GaussianBlur(a[..., 0], (0, 0), 16)[..., None]; f = f * (1 - .5 * sh * q); f = f * (1 - a * q) + c * a * q
    return np.clip(f, 0, 255).astype(np.uint8)
if __name__ == '__main__':
    cv2.setNumThreads(1)
    if sys.argv[1] == 'at': [cv2.imwrite(f'fr2/{float(x):05.2f}.jpg', cv2.resize(frame(float(x)), (360, 640), interpolation=cv2.INTER_AREA)) for x in sys.argv[2].split(',')]
    else:
        i, a, b = map(int, sys.argv[2:5])
        p = subprocess.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p seg2/{i}.mp4'.split(), stdin=subprocess.PIPE)
        for k in range(a, b): p.stdin.write(frame(k / FPS).tobytes())
        p.stdin.close(); sys.exit(p.wait())
