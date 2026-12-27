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
def lie(): return lift(sink(L('lie_a'), 738, 2060, 733, 2370, 64))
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
@fx
def wide():  # night light over the redrawn dhoti picture, ash stripes added
    im = L('wd_a'); im = paint(im, [curve(741 - 36, 943 + k * 12, 741 + 36, 943 + k * 12, 5) for k in (-1, 0, 1)], 5, (222, 230, 236)); cv2.circle(im, (741, 939), 6, (30, 30, 175), -1, cv2.LINE_AA)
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
def lie_e1(): return L('lie_e1')
@fx
def lie_e2():  # tense eyes, speaking mouth
    a, b = L('lie_e1'), L('lie_e2'); m = np.zeros(a.shape[:2], np.float32); cv2.ellipse(m, (735, 1470), (215, 135), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 16)[..., None]; return (a * (1 - m) + b * m).astype(np.uint8)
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
def slab(im):  # grey board behind the right-hand heads becomes the palace dome in shadow
    hv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array([(930, 770), (1090, 740), (1100, 900), (1000, 960), (930, 900)])], 1)
    m = (m & (hv[..., 1] < 150) & (hv[..., 2] > 40) & (hv[..., 2] < 190)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9))); k = cv2.GaussianBlur(cv2.dilate(m, np.ones((9, 9))).astype(np.float32), (0, 0), 4)[..., None]; l = im.max(2, keepdims=True) / 150.; im = np.clip(im * (1 - k) + np.array([12, 70, 150]) * l * k, 0, 255).astype(np.uint8)
    m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array([(955, 985), (992, 985), (992, 1070), (955, 1070)])], 1); m = cv2.dilate(m & (hv[..., 2] > 150).astype(np.uint8), np.ones((5, 5))); k = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2)[..., None]; c = np.median(im[1030:1060, 925:945].reshape(-1, 3), 0)  # gold flake on a side head's nose
    return (im * (1 - k) + c * k).astype(np.uint8)
@fx
def pw0(): return slab(L('pw0'))
@fx
def pw1():
    im = slab(L('pw1')); m = np.zeros(im.shape[:2], np.float32); cv2.ellipse(m, (735, 1018), (88, 44), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 9)[..., None]; h = im.max(2, keepdims=True) > 110; im = (im * (1 - m * h) + im * np.array([.52, .60, .72]) * m * h).astype(np.uint8)  # forehead back to his skin tone
    return paint(im, [curve(735 - 54, 1017 + k * 13, 735 + 54, 1017 + k * 13, 6) for k in (-1, 0, 1)], 7, (222, 230, 240))
if __name__ == '__main__':
    for n in sys.argv[1:] or F: cv2.imwrite(f'fx/{n}.jpg', F[n](), [1, 95]); print(n)
