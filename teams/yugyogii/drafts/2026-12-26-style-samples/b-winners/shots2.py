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
BOX = dict(lie=(.51, .455, .20, .145), two=((.45, .215, .16, .085), (.51, .70, .15, .095)), rav=(.52, .505, .20, .125), hit=(.52, .53, .20, .165), lak=(.52, .40, .30, .17), ram=(.44, .30, .2, .12), ft=(.5, .185, .11, .085), lk2=(.52, .40, .27, .165), gd1=(.51, .508, .105, .030), dh=(.51, .69, .125, .085), pw0=(.515, .43, .125, .105), dk=(.51, .70, .15, .095))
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
HD = dict(hit=[(40, 1250), (160, 1200), (330, 1270), (470, 1150), (1000, 1150), (1130, 1290), (1215, 1120), (1310, 1260), (1410, 1330)],
          hx=[(138, 1080), (300, 1200), (470, 1200), (990, 1180), (1120, 1310), (1230, 1180), (1334, 1080)],
          hc=[(470, 1130), (1000, 1110), (1115, 1290), (1200, 1090), (1310, 1260), (1405, 1330)],
          lie=[(185, 1370), (85, 1630), (350, 1180), (480, 1060), (985, 780), (990, 1060), (1120, 1180), (1240, 1370), (1320, 1620)],
          dk=[(370, 1590), (500, 1500), (965, 1310), (975, 1540), (1090, 1620), (210, 1820), (1210, 1820), (130, 2040), (1290, 2040)],
          gd1=[(225, 1180), (350, 1240), (480, 1140), (970, 1130), (1070, 990), (1075, 1270), (1200, 1190)],
          pw0=[(310, 1030), (395, 1010), (490, 1050), (575, 940), (885, 960), (965, 1060), (1010, 960), (1075, 1040), (1130, 1070)])
def heads(k, t, amp=3., kick=0., r=(88, 125)):  # every side head turns a little on its own; kick (degrees) throws them all outwards at once
    def f(u, v):
        X, Y = u * 1440, v * 2560; ox = np.zeros_like(u); oy = np.zeros_like(v); n = np.full_like(u, 1e-3)
        for i, (x, y) in enumerate(HD[k]):
            b = np.exp(-(((X - x) / r[0]) ** 2 + ((Y - y) / r[1]) ** 2) ** 1.5 * .7); a = np.deg2rad(amp * np.sin(2 * np.pi * (.45 + .07 * (i * 5 % 7)) * t + i * 1.9) + kick * (1 if x > 735 else -1)); c, q = np.cos(a) - 1, np.sin(a)
            ox += b * b * (c * (X - x) + q * (Y - y - 60) + 5 * np.sin(1.7 * t + i)); oy += b * b * (c * (Y - y - 60) - q * (X - x)); n += b
        return ox / np.maximum(n, 1) / 1440, oy / np.maximum(n, 1) / 2560
    return f
def limb(*L):  # (pivot x, y, centre x, y, reach x, y, degrees) in picture pixels: turns an arm about its joint, fading out around it
    def f(u, v):
        X, Y = u * 1440, v * 2560; ox = np.zeros_like(u); oy = np.zeros_like(v)
        for px, py, x, y, rx, ry, d in L: b = np.exp(-(((X - x) / rx) ** 2 + ((Y - y) / ry) ** 2) ** 2 * .7); a = np.deg2rad(d) * b; c, q = np.cos(a) - 1, np.sin(a); ox += (c * (X - px) + q * (Y - py)) / 1440; oy += (c * (Y - py) - q * (X - px)) / 2560
        return ox, oy
    return f
def s1(t):  # the dying king opens his eyes and speaks
    sx, sy = shk(t, .22, .4, 12); g = A('lie', t, [(0, 'lie'), (.06, 'lie'), (.34, 'lie_e1')] + talk('lie_e2', 'lie_e1', .52, 1.6))
    w = both(warps(t, [('breath', .5, .72, .30, .12, .035, .6), ('flame', .2, .13, .05, .05, .006, 1.8), ('flame', .14, .25, .04, .04, .006, 2.1)]), nod(.51, .42, .2, .14, t, .003, .005, .7), heads('lie', t, 1.6))
    f = cam(g, 1.52 + .14 * eo(t / 1.6), .5, .485, rot=-3 + 1.6 * t, dx=sx, dy=sy, warp=w).astype(np.float32)
    f = 255 * np.clip(f / 255, 0, 1) ** .84 * np.array([1.06, 1.15, 1.24], np.float32); f = glow(f, 540, 1480, 420, (110, 200, 255), 40 + 40 * np.sin(t * 5)); return fin(glow(f, 60, 500, 900, (20, 90, 255), 45 + 20 * np.sin(t * 13)), t)
def s2(t):  # Lakshman at the feet of the dying king, palms joined
    u = t - 1.8; g = A('ft', u, [(0, 'ft'), (.30, 'ft'), (.55, 'ft1')])
    w = both(nod(.5, .2, .16, .12, t, .003, .010 * ez((u - .25) / .3), .3), warps(t, [('sway', .5, .62, .22, .12, .004, .7), ('flame', .86, .5, .05, .05, .007, 1.9), ('flame', .13, .69, .06, .03, .006, 2.1), ('flame', .84, .69, .06, .03, .006, 1.7)]), hair(t, (.62, .22, .06, .08, .005)))
    z = 1.04 + .34 * ez(u / 1.2); return fin(1.18 * cam(g, z, .5 - .05 * ez(u / .9), .5 - .14 * ez(u / 1.2), warp=w).astype(np.float32), t, .25, .5, seed=1)
def s2b(t):  # his face: he listens, then asks
    u = t - 2.95; g = A('lk2', u, [(0, 'lk1'), (.08, 'lk1'), (.30, 'lk2'), (.74, 'lk2')])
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
    r = 6.6; u = t - 5.6; sx, sy = shk(t, r, .3, 16); k = ez(u / .85); q = eo((t - r) / .25) if t >= r else 0; g = fx('rm0') if t < r - .001 else fx('rmh') if t < r + .05 else fx('rmk')
    w = both(hair(t, (.36, .34, .07, .12, .006), (.7, .72, .1, .16, .008), (.3, .3, .12, .1, .012 if t >= r else .004), (.86, .66, .16, .16, .016 if t >= r else 0)), nod(.44, .30, .2, .14, t, .003, .003, .6), lambda a, b: (bump(a, b, .28, .41, .22, .1) * .022 * k * (t < r), 0 * a))
    f = cam(g, 1.06 + .14 * k + .08 * q, .52, .40, rot=-1.5 * k, dx=sx, dy=sy, warp=w).astype(np.float32); X, Y = W * .93, H * .42
    if r + .05 <= t < r + .16: q2 = (t - r - .0667) * 30; f = arrow(f, W * (1.36 + .40 * q2), H * (.532 + .006 * q2), .04, 660, 11, 41 + int(20 * q2) * 2)  # the arrow is seen leaving
    f = glow(f, X, Y, 620, (150, 220, 255), 40 + 90 * k if t < r else 330 * np.exp(-(t - r) * 9))
    return fin(f, t, .22, .6, E1, seed=3)
HIT, HX, HY = 7.16, .515, .815  # time of the hit, and where it lands in the still
def s5(t):
    u = t - HIT; z = 1.12; bz = both(hair(t, (.2, .75, .12, .12, .006), (.82, .75, .12, .12, .006)), warps(t, [('breath', .5, .9, .4, .1, .015, .6), ('flame', .15, .6, .1, .1, .006, 2), ('flame', .9, .6, .1, .1, .006, 1.7)]), heads('hit', t, 3, 0 if u < 0 else 16 * np.exp(-u * 3.2) * np.cos(u * 15)))
    if u < 0:
        k = np.clip((t - 6.86) / (HIT - 6.86), 0, 1); f = cam(fx('rav'), z + .05 * k, .5, .47, warp=bz).astype(np.float32); x1, y1 = W * .5 + (HX - .5) * W * z, H / 2 + (HY - .47) * 1920 * z
        a = ANG; d = (1 - k) * 1500; f = arrow(f, x1 - np.cos(a) * d, y1 - np.sin(a) * d, a, 510, 13, 61); return fin(f, t, .25, .5, E2, seed=4)
    D, sp = .45, lambda w, k: np.exp(-u * k) * np.sin(u * w)
    if u < D:  # thrown back, arms flung wide
        sx, sy = shk(t, HIT, .7, 40); q = eo(u / .3)
        w = both(heads('hx', t, 3, 18 * np.exp(-u * 3) * np.cos(u * 15), (80, 115)), limb((330, 1500, 90, 1380, 260, 300, 16 * (1 - q) - 5 * np.sin(u * 14)), (1120, 1500, 1360, 1400, 260, 300, -16 * (1 - q) + 5 * np.sin(u * 13))), nod(.51, .5, .2, .15, t, .004, .012, 2.4), warps(t, [('sway', .25, .72, .12, .12, .012, 2.2), ('sway', .85, .7, .12, .12, .012, 2.4), ('flame', .1, .62, .1, .1, .006, 2)]))
        f = cam(fx('hx'), z - .10 + .20 * q + .1 * u, .5, .47, rot=-5 * q + 2 * u, dx=sx, dy=sy, warp=w).astype(np.float32); f = burst(f, W * .5 + (HX - .5) * W * z, H / 2 + (HY - .47) * 1920 * z, u); return fin(f, t, .25, .5, E2, seed=4)
    v0 = u - D; w = both(heads('hc', t, 3.5, 7 * np.exp(-v0 * 4) * np.cos(v0 * 12)), nod(.51, .56, .2, .14, t, .004 + .003 * np.sin(t * 60), .014, 1.3), limb((560, 2300, 560, 2080, 330, 230, 8 * np.sin(v0 * 8)), (940, 2300, 930, 2080, 300, 230, -8 * np.sin(v0 * 8))),
        warps(t, [('breath', .5, .78, .34, .12, .11, 2.1), ('flame', .1, .6, .1, .08, .006, 2), ('flame', .9, .6, .1, .08, .006, 1.7)]))  # he grips the arrow with both hands and bends over it
    f = cam(fx('hc'), 1.22 + .22 * v0, .51, .60 + .02 * ez(v0 / .6), rot=2 - 5 * ez(v0 / .9), dx=5 * np.sin(t * 70) * np.exp(-v0 * 2), dy=60 * ez(v0 / .45) + 14 * np.sin(v0 * 13), warp=w).astype(np.float32); return fin(f, t, .25, .5, E2, seed=4)
def s6(t):
    u = t - 8.5; w = warps(t, [('breath', .5, .55, .22, .1, .035, .6), ('flame', .88, .14, .06, .06, .007, 1.9), ('sway', .06, .33, .06, .04, .006, .5), ('sway', .93, .33, .06, .04, .006, .6), ('sway', .04, .57, .06, .04, .005, .4)])
    return fin(1.12 * cam(fx('wide'), 1.45 - .42 * ez(u / 1.5), .5, .45, rot=-7 + 6 * ez(u / 1.5), warp=w).astype(np.float32), t, .3, .1, seed=5)
def s7(t):  # last breaths at dusk: he lifts a finger, tries to speak, his eyes fall shut and the hand sinks
    u = t - 10.05; q = ez((u - 1.05) / .7); g = A('dh', u, [(0, 'dh'), (1.12, 'dh'), (1.30, 'dk')])
    w = both(warps(t, [('breath', .53, .92, .25, .1, .05, .6), ('flame', .02, .37, .06, .07, .006, 1.8), ('flame', .97, .37, .06, .07, .006, 2), ('flame', .2, .40, .06, .05, .006, 1.7)]), nod(.51, .69, .2, .12, t, .004, .007 , .8), heads('dk', t, 2.6),
        limb((300, 2330, 325, 1960, 135, 260, 5 * np.sin(u * 5.5) * (1 - q) - 4 * q)))
    f = 1.1 * cam(g, 1.36 + .07 * u, .49, .612, rot=1.6 - 1.0 * u, warp=w).astype(np.float32); return fin(f * (1 - .15 * ez((u - 1.1) / .6)), t, .28, .5, seed=6)
PW = os.path.exists('fx/pw1.jpg')
def s8(t):  # ten heads, many arms, he shouts
    u = t - 11.86; z8 = 2.05 - .88 * eo(u / 1.5) + .16 * max(0, u - 1.2); z8 = z8 if u < 1.74 else 1.06 + .22 * eo((u - 1.74) / .5); g = A('pw0', u, [(0, 'pw0'), (.86, 'pw0'), (1.12, 'pw1')]) if u < 1.74 else fx('pw2')
    w = both(warps(t, [('breath', .5, .55, .2, .1, .03, .7)] + [('sway', x, y, .1, .07, .009, .8 + .1 * i) for i, (x, y) in enumerate([(.08, .47), (.92, .47), (.08, .62), (.92, .62), (.15, .4), (.85, .4)])]), nod(.51, .42, .12, .09, t, .003 + .003 * (u > 1), .005 + .009 * (u > 1), 1.5), heads('pw0', t, 3.5, 0 if u < 1.03 else 13 * np.exp(-(u - 1.03) * 3) * np.cos((u - 1.03) * 14), (62, 95)), limb((900, 1330, 1320, 1050, 330, 420, 10 * np.exp(-(u - 1.74) * 5) + 3 * np.sin(u * 9)), (560, 1330, 160, 1500, 330, 420, 5 * np.sin(u * 8))) if u >= 1.74 else (lambda a, b: (0 * a, 0 * a)))
    return fin(bolt(cam(g, z8, .5, .42 + .06 * eo(u / 1.7), warp=w).astype(np.float32), t, [11.95, 12.95, 13.6]), t, .18, .6, E2, seed=7, col=(40, 25, 60))
def s9(t):  # in his court: he laughs; only the eyes change, so his beard stays the same
    u = t - 14.36; g = A('gd1', u, [(0, 'gd0'), (.40, 'gd0'), (.47, 'gd1'), (2, 'gd1')]); q = ez((u - .45) / .2)
    w = both(nod(.51, .53, .16, .12, t, .002, .002 + .012 * q * (u < 1.4), 2.6), warps(t, [('breath', .5, .73, .25, .09, .02 + .045 * q, 2.6 if u > .5 else .6), ('flame', .065, .47, .04, .08, .006, 2.2), ('flame', .945, .47, .04, .08, .006, 1.9)]), heads('gd1', t * (1 + .8 * (q > .5)), 2.5 + 1.5 * q, 0, (80, 115)))
    if u < 1.0: f = cam(g, 1.44 + .14 * u, .505, .52, warp=w).astype(np.float32)
    else:  # wider: he leans back and throws up a hand
        v0 = u - 1.0; w = both(nod(.51, .51, .16, .12, t, .003, .014, 2.6), heads('gd1', t * 1.8, 4, 0, (80, 115)), warps(t, [('breath', .5, .73, .25, .09, .065, 2.6), ('flame', .945, .47, .04, .08, .006, 1.9)]), limb((270, 1900, 150, 1600, 170, 210, 6 * np.exp(-v0 * 4) * np.cos(v0 * 9) + 3 * np.sin(v0 * 11)))); f = cam(fx('gd3'), 1.12 + .10 * v0, .5, .53, rot=1.5 - 1.5 * v0, dy=8 * np.sin(v0 * 16), warp=w).astype(np.float32)
    f = f * 1; return fin(1.08 * glow(f, 60, 850, 700, (40, 130, 255), 35 + 16 * np.sin(t * 12)), t, .12, .7, E1, seed=8, col=(30, 30, 60))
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
