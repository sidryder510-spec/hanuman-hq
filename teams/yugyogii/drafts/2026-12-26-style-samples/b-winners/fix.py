"""Hand fixes on the ten-head stills before they are animated: light, arrow going in, forehead marks. Writes fx/."""
import cv2, numpy as np, sys
from tilak import paint, curve
def L(n): im = cv2.imread(f'src/{n}.jpg'); return cv2.resize(im, (1440, 2560), interpolation=cv2.INTER_LANCZOS4)
def lift(im, g=.72, gain=(1.02, 1.03, 1.1), sat=1.12):
    f = (im / 255.) ** g * np.array(gain); m = f.mean(2, keepdims=True); return np.clip((m + (f - m) * sat) * 255, 0, 255).astype(np.uint8)
def glowat(im, x, y, r, a, c=(110, 200, 255)):
    yy, xx = np.mgrid[0:im.shape[0], 0:im.shape[1]]; d = np.clip(1 - np.hypot(xx - x, yy - y) / r, 0, 1) ** 2 * a; return np.clip(im + d[..., None] * np.array(c) / 255., 0, 255).astype(np.uint8)
def sink(im, x0, y0, x1, y1, w):  # wipe the shaft below the feathers, leave a lit wound where it goes in
    m = np.zeros(im.shape[:2], np.uint8); cv2.line(m, (x0, y0), (x1, y1), 255, w); o = cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)
    n = cv2.GaussianBlur(o, (0, 0), 9); k = cv2.GaussianBlur(cv2.dilate(m, np.ones((9, 9))), (0, 0), 5)[..., None] / 255.; o = (o * (1 - k) + n * k).astype(np.uint8)
    e = np.zeros(im.shape[:2], np.float32); cv2.ellipse(e, (x0, y0), (20, 11), 0, 0, 360, 1, -1); e = cv2.GaussianBlur(e, (0, 0), 3)[..., None] * .8
    return glowat((o * (1 - e) + np.array([20, 20, 70]) * e).astype(np.uint8), x0, y0, 230, 120)
def U(im, x, y, s): return paint(im, [np.array([(x - 1.0 * s, y - 2.6 * s), (x - .98 * s, y - .6 * s), (x - .6 * s, y + 1.0 * s), (x, y + 1.6 * s), (x + .6 * s, y + 1.0 * s), (x + .98 * s, y - .6 * s), (x + 1.0 * s, y - 2.6 * s)])], max(4, int(s * .38)), (215, 238, 250))
F = {}
def fx(f): F[f.__name__] = f; return f
@fx
def lie(): return dark(lift(sink(L("lie_a"), 738, 2060, 733, 2370, 64)))
K = 2.4  # notes below were read on a 600 wide view
def rect(im, x0, y0, x1, y1, b=14):
    m = np.zeros(im.shape[:2], np.float32); m[int(y0 * K):int(y1 * K), int(x0 * K):int(x1 * K)] = 1; return cv2.GaussianBlur(m, (0, 0), b)[..., None]
def clean(im):  # olive smear left of the arrow repair: take the hue of the skin beside it
    f = im.astype(np.float32); yy, xx = np.mgrid[0:2560, 0:1440]; k = np.exp(-(((xx - 845) / 75.) ** 2 + ((yy - 2350) / 190.) ** 2) ** 2)[..., None] * .55; c = f[2200:2330, 560:640].reshape(-1, 3).mean(0); l = f.mean(2, keepdims=True); return np.clip(f * (1 - k) + c / c.mean() * l * k, 0, 255).astype(np.uint8)
@fx
def two_e1():  # both eyes get the same iris
    im = clean(L('two_e1')); m = np.zeros(im.shape[:2], np.float32); cv2.circle(m, (816, 1688), 18, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 1.5)[..., None]; return (im * (1 - m) + np.roll(im, 153, 1) * m).astype(np.uint8)
@fx
def two():
    im = L('twoh_b'); fl = im[:, ::-1].copy(); m = rect(im, 446, 352, 640, 512, 26); im = (im * (1 - m) + fl * m).astype(np.uint8)  # the left wheel, mirrored, replaces the heart-shaped one
    a = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(a, [np.int32(np.array([(296, 840), (314, 840), (320, 905), (346, 912), (334, 1067), (248, 1067), (254, 905), (292, 905)]) * K)], 255)
    s = cv2.resize(im, (360, 640), interpolation=cv2.INTER_AREA); p = cv2.inpaint(s, (cv2.resize(cv2.dilate(a, np.ones((41, 41))), (360, 640)) > 40).astype(np.uint8), 5, cv2.INPAINT_TELEA)
    p = cv2.GaussianBlur(cv2.resize(p, (1440, 2560), interpolation=cv2.INTER_CUBIC), (0, 0), 8); k = cv2.GaussianBlur(cv2.dilate(a, np.ones((31, 31))), (0, 0), 9)[..., None] / 255.; im = (im * (1 - k) + p * k).astype(np.uint8)
    li = lie(); dy = int(188 * K); b = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(b, [np.int32(np.array([(281, 703), (296, 712), (305, 706), (318, 710), (334, 704), (334, 806), (326, 830), (311, 838), (311, 858), (302, 858), (302, 836), (288, 818), (281, 800)]) * K)], 255)
    b = cv2.GaussianBlur(b, (0, 0), 3)[..., None] / 255.; b = np.roll(b, dy, 0); lr = np.roll(li, dy, 0); b[:dy] = 0; im = (im * (1 - b) + lr * b).astype(np.uint8); im = glowat(im, 306 * K, (855 + 188) * K, 260, 130)
    return clean(U(lift(im, .9, (1, 1, 1.02), 1.04), 598, 500, 13))
def thin(im):  # the broad collar gives way to the thin necklace he wears in every other scene
    n = L('wdc').astype(np.float32); m = np.zeros(im.shape[:2], np.uint8)
    for p in ([(652, 1138), (654, 1175), (675, 1215), (741, 1312)], [(818, 1138), (812, 1170), (800, 1205), (741, 1312)]): cv2.polylines(m, [np.array(p)], False, 255, 13)
    cv2.circle(m, (741, 1332), 29, 255, -1); n = cv2.inpaint(n.astype(np.uint8), m, 5, cv2.INPAINT_TELEA).astype(np.float32)
    c = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(c, [np.array([(585, 1105), (655, 1105), (668, 1165), (690, 1215), (741, 1238), (790, 1215), (812, 1160), (815, 1105), (885, 1130), (880, 1220), (830, 1290), (768, 1312), (768, 1250), (706, 1250), (706, 1312), (640, 1290), (590, 1220)])], 255)
    c = cv2.dilate(c, np.ones((7, 7))); k = (1 - (c > 0).astype(np.float32))[..., None]; k[1090:1500, 560:940] *= (n[1090:1500, 560:940].max(2, keepdims=True) > 60); B = lambda z: cv2.GaussianBlur(z, (0, 0), 45); w = B(k)[..., None] + 1e-3; g = np.clip((B(im.astype(np.float32) * k) / w + 2) / (B(n * k) / w + 2), .4, 1.6)
    a = cv2.GaussianBlur(c, (0, 0), 3)[..., None] / 255.; o = im * (1 - a) + n * g * a
    li = cv2.imread('fx/lie.jpg'); b = np.zeros(li.shape[:2], np.uint8); L1 = [(500, 1590), (484, 1640), (520, 1712), (600, 1752), (684, 1764), (684, 1700), (610, 1684), (560, 1640), (540, 1590)]
    for p in (L1, [(1470 - x, y) for x, y in L1]): cv2.fillPoly(b, [np.array(p)], 255)
    M = np.float32([[.52, 0, 741 - 735 * .52], [0, .52, 1160 - 1590 * .52]]); q = cv2.warpAffine(li, M, (1440, 2560), flags=cv2.INTER_AREA).astype(np.float32); b = cv2.GaussianBlur(cv2.warpAffine(b, M, (1440, 2560)), (0, 0), 1.2)[..., None] / 255.; o = np.clip(o * (1 - b) + q * 1.1 * b, 0, 255).astype(np.uint8); g = o.copy()
    cv2.polylines(g, [np.array([(706, 1236), (741, 1246), (776, 1236)])], False, (22, 62, 118), 22, cv2.LINE_AA); cv2.polylines(g, [np.array([(706, 1230), (741, 1240), (776, 1230)])], False, (60, 140, 205), 7, cv2.LINE_AA); w = im.astype(np.float32); t = (np.clip((w.min(2) - 150) / 40, 0, 1))[..., None]; t[:1236] *= 0; t[:, :704] *= 0; t[:, 774:] *= 0; return (g * (1 - t) + im * t).astype(np.uint8)
@fx
def wide():  # night light over the redrawn dhoti picture, ash stripes added
    im = thin(L('wd_a')); im = paint(im, [curve(741 - 36, 943 + k * 12, 741 + 36, 943 + k * 12, 5) for k in (-1, 0, 1)], 5, (222, 230, 236)); cv2.circle(im, (741, 939), 6, (30, 30, 175), -1, cv2.LINE_AA)
    f = (im / 255.) ** 1.18; m = f.mean(2, keepdims=True); f = (m + (f - m) * 1.18) * np.array([1.10, .97, 1.0]); o = np.clip(f * 255, 0, 255).astype(np.uint8); o = glowat(o, 1380, 420, 1100, 95, (40, 120, 255)); o = glowat(o, 60, 1900, 1100, 80, (50, 120, 255)); return glowat(o, 741, 1400, 420, 95)
@fx
def dk():  # the side heads wear no upright mark
    im = clean(L('dk0')); m = np.zeros(im.shape[:2], np.uint8)
    for a, b in (((1000, 1240), (988, 1300)), ((473, 1456), (469, 1520)), ((1005, 1455), (1003, 1503)), ((1137, 1582), (1134, 1634)), ((318, 1594), (317, 1630))): cv2.line(m, a, b, 255, 24)
    return cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA)
@fx
def rav(): return bare(warm(lift(stripes(ten(L('rav_a')), 750, 1258, 74, 24, (752, 1255, 30, 66)), .9, (.90, 1.0, 1.07), 1.0)))
@fx
def hit(): return bare(warm(lift(stripes(ten(L('hit_a')), 750, 1246, 62, 20, (750, 1238, 27, 48)), .94, (.92, 1.0, 1.05), 1.0)))
@fx
def glory():
    im = L('power_b'); c = np.median(np.concatenate([im[1000:1030, 672:690].reshape(-1, 3), im[1000:1030, 794:812].reshape(-1, 3)]), 0); m = np.zeros(im.shape[:2], np.float32)
    cv2.ellipse(m, (742, 1008), (48, 50), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 7)[..., None]; im = (im * (1 - m) + c * m).astype(np.uint8)
    return stripes(im, 742, 1022, 56, 18, (742, 1018, 4, 4))
@fx
def lie_e1(): return dark(L('lie_e1'))
@fx
def lie_e2():  # tense eyes, speaking mouth
    a, b = L('lie_e1'), L('lie_e2'); m = np.zeros(a.shape[:2], np.float32); cv2.ellipse(m, (735, 1470), (215, 135), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 16)[..., None]; return dark((a * (1 - m) + b * m).astype(np.uint8))
@fx
def rav_e1(): return warm(lift(L('rav_e1'), .9, (.90, 1.0, 1.07), 1.0))
@fx
def lak_e1(): return L('lak_e1')
@fx
def lak_e2():
    im = L('lak_e2'); m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, (756, 850), (78, 62), 0, 0, 360, 255, -1); s = cv2.GaussianBlur(cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA), (0, 0), 7); k = cv2.GaussianBlur(m, (0, 0), 9)[..., None] / 255.; return (im * (1 - k) + s * k).astype(np.uint8)
@fx
def lak_e3():  # sad eyes, mouth shut
    a, b = lak_e2(), L('lak_e1'); m = np.zeros(a.shape[:2], np.float32); cv2.ellipse(m, (872, 1388), (140, 78), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 18)[..., None]; return (a * (1 - m) + b * m).astype(np.uint8)
@fx
def ft(): return U(L('ft_b'), 720, 456, 10)
@fx
def ft1(): return U(L('ft_b1'), 717, 498, 10)
@fx
def lk1():
    im = L('lk1').astype(np.float32); m = np.zeros(im.shape[:2], np.float32); cv2.ellipse(m, (900, 876), (16, 66), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 1.6)[..., None]; return U((im * (1 - m) + np.array([28, 28, 170]) * m).astype(np.uint8), 900, 905, 35)
@fx
def lk2(): return L('lk2')
@fx
def cr():  # upright crown, sunk deeper into the dust: a band of plain metal is taken out, and it leans
    im = L('cr_d').astype(np.float32); s, y0 = 250, 1500; lo = im.copy(); lo[y0:] = cv2.resize(im[y0 + s:], (1440, 2560 - y0), interpolation=cv2.INTER_CUBIC); k = np.clip((np.arange(2560) - y0) / 90., 0, 1)[:, None, None]; im = (im * (1 - k) + lo * k).astype(np.uint8)
    M = cv2.getRotationMatrix2D((740, 1700), -5, 1.06); return lift(cv2.warpAffine(im, M, (1440, 2560), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT), .95, (1, 1, 1.02), 1.06)
def two_more(im):  # nine heads in the court picture: the tenth looks over the back row
    q = 3.0; o = im.astype(np.float32); sx0, sy0, sx1, sy1 = [int(v * q) for v in (130, 318, 194, 452)]; c = im[sy0:sy1, sx0:sx1]; h, w = c.shape[:2]
    m = np.zeros((h, w), np.float32); cv2.ellipse(m, (int(w * .47), int(h * .36)), (int(w * .37), int(h * .37)), 0, 0, 360, 1, -1); cv2.ellipse(m, (int(w * .5), int(h * .66)), (int(w * .33), int(h * .31)), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 4)
    keep = (im[..., 1] > 42); keep = cv2.morphologyEx(keep.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((13, 13))); keep = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), 2)
    for x, y, fl in ((352, 352, 1),):
        C, M = (c[:, ::-1], m[:, ::-1]) if fl else (c, m); C = cv2.resize(C, None, fx=.86, fy=.86, interpolation=cv2.INTER_AREA).astype(np.float32); M = cv2.resize(M, (C.shape[1], C.shape[0])); X, Y = int(x * q - C.shape[1] / 2), int(y * q - C.shape[0] / 2); s = np.s_[Y:Y + C.shape[0], X:X + C.shape[1]]
        a = (M * (1 - keep[s]))[..., None]; o[s] = o[s] * (1 - a) + C * .9 * a
    return o.astype(np.uint8)
@fx
def gd1(): return two_more(L('gd1'))
@fx
def gd0(): return two_more(L('gd0'))
@fx
def hit2(): return cv2.resize(cv2.imread('src/hit2.jpg'), (1440, 2560), interpolation=cv2.INTER_LANCZOS4)  # drawn from the finished fx/hit.jpg
@fx
def rm0(): return L('rm0')
@fx
def rm1():  # the string is straight once the arrow has gone
    im = L('rm1'); m = np.zeros(im.shape[:2], np.uint8); cv2.line(m, (812, 60), (722, 415), 255, 26); im = cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA); o = im.copy(); cv2.line(o, (816, 30), (884, 2500), (40, 30, 95), 5, cv2.LINE_AA); return cv2.addWeighted(o, .85, im, .15, 0)
@fx
def rmh():  # the arrow keeps its white feathers as his fingers open
    im = L('rmh'); o = im.copy()
    for g in (-1, 1): p = np.array([(596, 1062 + g * 7), (578, 1061 + g * 34), (640, 1064 + g * 34), (672, 1065 + g * 7)]); cv2.fillPoly(o, [p], (235, 240, 246) if g < 0 else (200, 208, 218), cv2.LINE_AA); [cv2.line(o, (604 + q * 13, 1062 + g * 8), (588 + q * 13, 1062 + g * 31), (160, 172, 186), 2, cv2.LINE_AA) for q in range(5)]
    return o
def bridge(im, x0, y0, x1, y1, h, top=()):  # a thin shaft disappears: each column runs from the picture above it to the picture below; in the spans of `top` only from above
    o = im.astype(np.float32); s = cv2.blur(o, (13, 3)); rng = np.random.default_rng(1)
    for x in range(x0, x1):
        c = y0 + (y1 - y0) * (x - x0) / (x1 - x0); a, b = int(c - h), int(c + h); t = np.linspace(0, 1, b - a)[:, None]; t = t * t * (3 - 2 * t); up = any(p <= x < q for p, q in top)
        o[a:b, x] = s[a - 4, x] if up else s[a - 4, x] * (1 - t) + s[b + 4, x] * t
    k = np.zeros(im.shape[:2], np.float32); cv2.line(k, (x0, y0), (x1, y1), 1, int(2 * h + 2)); k = cv2.GaussianBlur(k, (0, 0), 2)[..., None]; return (o * (1 - k) + cv2.GaussianBlur(o, (0, 0), 3.5) * k).astype(np.uint8)
def slab(im):  # grey board behind the right-hand heads becomes the palace dome in shadow
    hv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array([(930, 770), (1090, 740), (1100, 900), (1000, 960), (930, 900)])], 1)
    m = (m & (hv[..., 1] < 150) & (hv[..., 2] > 40) & (hv[..., 2] < 190)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9))); k = cv2.GaussianBlur(cv2.dilate(m, np.ones((9, 9))).astype(np.float32), (0, 0), 4)[..., None]; l = im.max(2, keepdims=True) / 150.; im = np.clip(im * (1 - k) + np.array([12, 70, 150]) * l * k, 0, 255).astype(np.uint8)
    m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array([(955, 985), (992, 985), (992, 1070), (955, 1070)])], 1); m = cv2.dilate(m & (hv[..., 2] > 150).astype(np.uint8), np.ones((5, 5))); k = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2)[..., None]; c = np.median(im[1030:1060, 925:945].reshape(-1, 3), 0)  # gold flake on a side head's nose
    return (im * (1 - k) + c * k).astype(np.uint8)
@fx
def pw0():  # wide stripes become the short three with a red dot that he wears everywhere else
    im = slab(L('pw0')); hv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array([(640, 1000), (735, 985), (838, 1000), (846, 1062), (735, 1052), (630, 1062)])], 1)
    m = cv2.dilate(m & ((hv[..., 1] < 120) & (hv[..., 2] > 120)).astype(np.uint8), np.ones((9, 9))); k = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3)[..., None]; c = np.median(im[1110:1140, 690:705].reshape(-1, 3), 0); xx = np.abs(np.arange(1440) - 735)[None, :, None] / 110.
    im = (im * (1 - k) + c * (1.02 - .22 * np.clip(xx, 0, 1.2) ** 2) * k).clip(0, 255).astype(np.uint8); im = paint(im, [curve(735 - 50, 1019 + q * 13, 735 + 50, 1019 + q * 13, 5) for q in (-1, 0, 1)], 6, (222, 230, 240)); cv2.circle(im, (735, 1014), 6, (30, 30, 175), -1, cv2.LINE_AA); return im
@fx
def pw1(): return pwm(L('pw1'))
@fx
def pw2(): return pwm(L('pw2'), 744, 1012, (.62, .70, .80))
@fx
def hc():  # the sky keeps the orange of the shot before
    im = skin(L('hc2_b')); h = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32); m = ((h[..., 2] > 150) & ((h[..., 0] < 45) | (h[..., 0] > 165))).astype(np.float32); m[1750:] = 0; m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((25, 25))); m = cv2.GaussianBlur(m, (0, 0), 6)[..., None]
    r = cv2.imread('fx/hx.jpg'); B = lambda z: cv2.GaussianBlur(z.astype(np.float32), (0, 0), 90); y = np.arange(2560); g = np.stack([np.median(r[k:k + 40, 200:1240].reshape(-1, 3), 0) for k in range(0, 860, 40)]); t = np.stack([np.interp(y, np.arange(0, 860, 40) + 20, g[:, c]) for c in range(3)], 1)[:, None]
    a = np.stack([np.median(im[k:k + 40, 200:1240].reshape(-1, 3), 0) for k in range(0, 860, 40)]); b = np.stack([np.interp(y, np.arange(0, 860, 40) + 20, a[:, c]) for c in range(3)], 1)[:, None]; return np.clip(im * (1 - m) + im * np.clip((t + 4) / (b + 4), .35, 1.15) * m, 0, 255).astype(np.uint8)
def pwm(im, x=735, y=1017, tone=(.52, .60, .72)):  # forehead back to his skin tone, then the short three stripes with a red dot
    im = slab(im); m = np.zeros(im.shape[:2], np.float32); cv2.ellipse(m, (x, y + 1), (88, 44), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 9)[..., None]; h = im.max(2, keepdims=True) > 110; im = (im * (1 - m * h) + im * np.array(tone) * m * h).astype(np.uint8)
    im = paint(im, [curve(x - 50, y + k * 13, x + 50, y + k * 13, 6) for k in (-1, 0, 1)], 7, (222, 230, 240)); cv2.circle(im, (x, y - 6), 6, (30, 30, 175), -1, cv2.LINE_AA); return im
def skin(im, dh=6, v=1.06):  # maroon skin back to the brown he has in the other scenes; fire, sky and gold stay
    h = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32); H = np.where(h[..., 0] > 160, h[..., 0] - 180, h[..., 0]); m = np.clip((11 - H) / 5, 0, 1) * np.clip((235 - h[..., 1]) / 40, 0, 1) * np.clip((h[..., 2] - 25) / 30, 0, 1); m[:1000] = 0; m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3)
    H = np.clip(H + (np.clip(8.5 - H, 0, dh)) * m, -15, 179); h[..., 0] = np.where(H < 0, H + 180, H); h[..., 1] *= 1 - .06 * m; h[..., 2] = np.clip(h[..., 2] * (1 + (v - 1) * m), 0, 255); return cv2.cvtColor(h.astype(np.uint8), cv2.COLOR_HSV2BGR)
@fx
def rmk(): return F['rm1']()  # after the shot only this fully drawn pose, never a patched neck
def dark(im):  # his beard as black in the first shot as everywhere else
    m = np.zeros(im.shape[:2], np.float32); cv2.ellipse(m, (735, 1580), (185, 85), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 16); h = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32); a = im.astype(np.float32); d = np.clip((a[..., 2] - a[..., 0] - 34) / 22, 0, 1)
    m = (m * (1 - d) * (h[..., 2] < 150))[..., None]; return np.clip(a * (1 - .5 * m), 0, 255).astype(np.uint8)
def matte(im, x0, y0, x1, y1, core):  # one side head cut out of its picture
    c = im[y0:y1, x0:x1]; m = np.full(c.shape[:2], cv2.GC_PR_BGD, np.uint8); m[:4] = m[-4:] = 0
    for x, y, rx, ry in core: cv2.ellipse(m, (x - x0, y - y0), (int(rx * 1.45), int(ry * 1.45)), 0, 0, 360, cv2.GC_PR_FGD, -1)
    for x, y, rx, ry in core: cv2.ellipse(m, (x - x0, y - y0), (rx, ry), 0, 0, 360, cv2.GC_FGD, -1)
    cv2.grabCut(c, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK); a = ((m == 1) | (m == 3)).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(a)
    return c, cv2.GaussianBlur((lab == 1 + st[1:, 4].argmax()).astype(np.float32), (0, 0), 1.5)
def put(im, ca, x, y, s, keep=None):  # keep: mask of what stays in front
    c, a = [cv2.resize(z, None, fx=s, fy=s, interpolation=cv2.INTER_AREA) for z in ca]; o = im.astype(np.float32); h, w = a.shape; x0, y0 = int(x - w / 2), int(y - h / 2); X0, X1 = max(0, x0), min(1440, x0 + w)
    a = a[:, X0 - x0:X1 - x0, None]; c = c[:, X0 - x0:X1 - x0]; q = np.s_[y0:y0 + h, X0:X1]; a = a if keep is None else a * (1 - keep[q][..., None]); o[q] = o[q] * (1 - a) + c * a; return o.astype(np.uint8)
@fx
def hx(): return skin(hx0())
def hx0():  # thrown back by the arrow, arms wide; two more heads so that ten crowns show
    im = L('hitb_a'); h = cv2.imread('fx/hit.jpg')
    c, a = matte(h, 85, 920, 290, 1405, [(175, 1090, 55, 45), (165, 1230, 50, 90)]); im = put(im, (c, a), 138, 1062, .84); im = put(im, (c[:, ::-1].copy(), a[:, ::-1].copy()), 1334, 1058, .80)
    return im
def shaft(im, x, y, ang, n, w, head=0, fletch=1):  # an arrow going into the picture at x, y
    m = np.zeros((*im.shape[:2], 4), np.float32); c, s = np.cos(ang), np.sin(ang); R = lambda a, b: (int((x + a * c - b * s) * 16), int((y + a * s + b * c) * 16)); P = lambda p, col: cv2.fillPoly(m, [np.array([R(*q) for q in p])], (*col, 1), cv2.LINE_AA, 4)
    if fletch:
        for g in (-1, 1): P([(-n * .97, g * w), (-n * 1.05, g * w * 5.5), (-n * .74, g * w * 5.5), (-n * .62, g * w)], (232, 238, 245) if g < 0 else (190, 200, 212)); [cv2.line(m, R(-n * (.96 - .05 * q), g * w), R(-n * (1.02 - .047 * q), g * w * 5.2), (150, 165, 180, 1), 2, cv2.LINE_AA, 4) for q in range(6)]
    P([(-n, -w), (0, -w), (0, w), (-n, w)], (35, 120, 195)); P([(-n, -w), (0, -w), (0, -w * .1), (-n, -w * .1)], (120, 210, 250)); a = m[..., 3:]; sh = cv2.GaussianBlur(np.roll(a[..., 0], (14, 10), (0, 1)), (0, 0), 6)[..., None] * .45
    o = im * (1 - sh) * (1 - a) + m[..., :3] * a; e = np.zeros(im.shape[:2], np.float32); cv2.ellipse(e, (int(x), int(y)), (int(w * 2.4), int(w * 1.5)), 20, 0, 360, 1, -1); e = cv2.GaussianBlur(e, (0, 0), 3)[..., None] * .85
    return glowat(np.clip(o * (1 - e) + np.array([18, 18, 70]) * e, 0, 255).astype(np.uint8), int(x), int(y), 200, 90)
@fx
def dh():  # he teaches with a raised finger, one arrow in his chest; the extra wounds the drawing added are painted out
    im = L('dh2_b'); m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, (562, 2285), (88, 82), 0, 0, 360, 255, -1); cv2.ellipse(m, (594, 2436), (52, 62), 0, 0, 360, 255, -1); cv2.line(m, (560, 2010), (668, 2350), 0, 44); s = cv2.resize(im, (360, 640), interpolation=cv2.INTER_AREA)
    p = cv2.resize(cv2.inpaint(s, (cv2.resize(m, (360, 640)) > 60).astype(np.uint8), 7, cv2.INPAINT_TELEA), (1440, 2560), interpolation=cv2.INTER_CUBIC); p = cv2.GaussianBlur(p, (0, 0), 8); k = cv2.GaussianBlur(m, (0, 0), 6)[..., None] / 255.; return (im * (1 - k) + p * k).astype(np.uint8)
@fx
def gd3():  # no torch behind the raised hand: the pillar and curtain run on
    im = L('gd3'); o = im.astype(np.float32); k = np.zeros((2560, 1440), np.float32); k[985:1352, :158] = 1; k = cv2.GaussianBlur(k, (0, 0), 6)[..., None]; o = o * (1 - k) + np.roll(o, 345, 0) * k
    n = np.zeros((2560, 1440), np.float32); cv2.ellipse(n, (738, 1268), (62, 52), 0, 0, 360, 1, -1); n = cv2.GaussianBlur(n, (0, 0), 16)[..., None]; hv = cv2.cvtColor(o.clip(0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32); hv[..., 1] *= .72; hv[..., 0] = np.where((hv[..., 0] < 6) | (hv[..., 0] > 165), 7, hv[..., 0]); o = o * (1 - n) + cv2.cvtColor(hv.astype(np.uint8), cv2.COLOR_HSV2BGR) * n  # his nose keeps his skin colour
    Y, X = np.mgrid[0:2560, 0:1440].astype(np.float32); b = np.exp(-(((X - 737) / 135) ** 4 + ((Y - 1362) / 75) ** 4)); d = b * (46 * np.minimum(((X - 737) / 85) ** 2, 1.3) - 20); return cv2.remap(o.astype(np.uint8), X, Y + d, cv2.INTER_CUBIC)  # corners of his mouth up: a laugh, not a sob
if __name__ == '__main__':
    for n in sys.argv[1:] or F: cv2.imwrite(f'fx/{n}.jpg', F[n](), [1, 95]); print(n)
