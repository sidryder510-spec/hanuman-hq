"""Sample B engine: turns a still into a moving shot (camera, parallax, breathing, fire, smoke, embers). All local, free."""
import cv2, numpy as np
W, H, FPS = 1080, 1920, 30
rng = np.random.default_rng(5)
def ez(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
def eo(x): x = np.clip(x, 0, 1); return 1 - (1 - x) ** 3
def load(p):
    im = cv2.imread(p); assert im is not None, p
    h, w = im.shape[:2]  # normalise to 1440 wide
    return cv2.resize(im, (1440, round(h * 1440 / w)), interpolation=cv2.INTER_LANCZOS4)
def noise(n=512, oct=5):
    z = np.zeros((n, n), np.float32)
    for o in range(oct):
        k = 4 * 2 ** o; g = rng.random((k, k)).astype(np.float32); g = np.pad(g, ((0, 1), (0, 1)), mode='wrap')
        z += cv2.resize(g, (n, n), interpolation=cv2.INTER_CUBIC) / 2 ** o
    z = np.concatenate([z, z[:, ::-1]], 1); z = np.concatenate([z, z[::-1]], 0)  # mirrored = tiles
    return (z - z.min()) / (z.max() - z.min())
NOI = noise()
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def smoke(t, dens=0.35, col=(60, 45, 60), vy=60, y0=0.35, seed=0):
    a = cv2.remap(NOI, ((xx * 0.55 + 70 * t + 200 * seed) % 1023), ((yy * 0.45 + vy * t + 333 * seed) % 1023), cv2.INTER_LINEAR)
    b = cv2.remap(NOI, ((xx * 0.9 - 50 * t + 99 * seed) % 1023), ((yy * 0.8 + 1.5 * vy * t) % 1023), cv2.INTER_LINEAR)
    m = np.clip((a * 0.65 + b * 0.35 - 0.42) * 3.2, 0, 1) * np.clip((yy / H - y0) / 0.35, 0, 1) * dens
    return m[..., None], np.array(col, np.float32)
class Embers:
    def __init__(s, n=70, seed=1, spd=1):
        r = np.random.default_rng(seed); s.p = r.random((n, 6)); s.spd = spd
    def add(s, f, t, o=1.0):
        lay = np.zeros((H // 2, W // 2, 3), np.float32)
        for a, b, c, d, e, g in s.p:
            k = (a + t * (0.12 + 0.28 * b) * s.spd) % 1; y = (1.08 - 1.16 * k) * H / 2; x = (c * W + np.sin(t * (1 + 2 * d) + e * 9) * 50 + 120 * k * (g - 0.3)) / 2
            r = .8 + 4.2 * d ** 3; br = np.sin(np.pi * k) * (0.6 + 0.4 * np.sin(t * 14 + e * 20))
            br *= 1 - .75 * np.exp(-((x * 2 / W - .5) / .3) ** 2 - ((y * 2 / H - .42) / .24) ** 2)  # keep sparks off the faces
            cv2.circle(lay, (int(x * 8), int(y * 8)), int(r * 8), (60 * br, 150 * br, 255 * br), -1, cv2.LINE_AA, 3)
        lay = lay + 1.6 * cv2.GaussianBlur(lay, (0, 0), 7)
        return f + o * cv2.resize(lay, (W, H))
def glow(f, x, y, r, c, a):  # additive light, frame coords
    d = np.clip(1 - np.hypot(xx - x, yy - y) / r, 0, 1) ** 2 * a
    return f + d[..., None] * np.array(c, np.float32) / 255
def cam(im, z, cx, cy, rot=0, dx=0, dy=0, warp=None):
    """sample source around (cx,cy) in 0..1; z=1 -> source width fills the frame width"""
    h, w = im.shape[:2]; s = w / W / z; r = np.deg2rad(rot); c, n = np.cos(r) * s, np.sin(r) * s
    X = xx - W / 2 - dx; Y = yy - H / 2 - dy
    mx = c * X - n * Y + cx * w; my = n * X + c * Y + cy * h
    if warp is not None: ox, oy = warp(mx / w, my / h); mx = mx + ox * w; my = my + oy * w
    return cv2.remap(im, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_CUBIC if im.ndim == 3 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101)
def bump(u, v, x, y, rx, ry): return np.exp(-(((u - x) / rx) ** 2 + ((v - y) / ry) ** 2) * 1.5)
def warps(t, L):
    def f(u, v):
        ox = np.zeros_like(u); oy = np.zeros_like(v)
        for w in L:
            k, x, y, rx, ry, amp, hz = w; b = bump(u, v, x, y, rx, ry)
            if k == 'breath': s = amp * np.sin(2 * np.pi * hz * t); ox -= b * (u - x) * s; oy -= b * (v - y) * s * 1.6 + b * s * 0.012
            elif k == 'sway': ox += b * amp * np.sin(2 * np.pi * hz * t + v * 9)
            elif k == 'flame': ox += b * amp * np.sin(2 * np.pi * hz * t + v * 90); oy += b * amp * 0.7 * np.sin(2 * np.pi * hz * 1.3 * t + u * 70 + v * 40)
        return ox, oy
    return f
def cut(im, rect, hint=None, it=5):
    """foreground mask by GrabCut on a small copy; rect = x0,y0,x1,y1 in 0..1; hint: list of (x,y,rx,ry) sure foreground"""
    h, w = im.shape[:2]; sw = 360; sh = round(h * sw / w); s = cv2.resize(im, (sw, sh), interpolation=cv2.INTER_AREA)
    m = np.full((sh, sw), cv2.GC_BGD, np.uint8); x0, y0, x1, y1 = [int(a * b) for a, b in zip(rect, (sw, sh, sw, sh))]; m[y0:y1, x0:x1] = cv2.GC_PR_BGD
    for x, y, rx, ry in hint or []: cv2.ellipse(m, (int(x * sw), int(y * sh)), (int(rx * sw), int(ry * sh)), 0, 0, 360, cv2.GC_FGD, -1)
    for x, y, rx, ry in hint or []:
        z = np.zeros_like(m); cv2.ellipse(z, (int(x * sw), int(y * sh)), (int(rx * sw * 1.5), int(ry * sh * 1.5)), 0, 0, 360, 1, -1); m[(z == 1) & (m == cv2.GC_PR_BGD)] = cv2.GC_PR_FGD
    cv2.grabCut(s, m, None, np.zeros((1, 65)), np.zeros((1, 65)), it, cv2.GC_INIT_WITH_MASK)
    a = ((m == 1) | (m == 3)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(a); keep = np.zeros_like(a)
    for i in range(1, n):
        if st[i, 4] > 0.02 * a.size: keep[lab == i] = 1
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    A = cv2.GaussianBlur(cv2.resize(keep.astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC), (0, 0), 3)
    return np.clip((A - 0.35) / 0.5, 0, 1)
def plate(im, a):  # background with the figure smeared out, only seen at the parallax rim
    s = cv2.resize(im, (360, round(im.shape[0] * 360 / im.shape[1])), interpolation=cv2.INTER_AREA); m = (cv2.dilate(cv2.resize(a, (s.shape[1], s.shape[0])), np.ones((9, 9))) > 0.05).astype(np.uint8)
    p = cv2.resize(cv2.inpaint(s, m, 5, cv2.INPAINT_TELEA), (im.shape[1], im.shape[0]), interpolation=cv2.INTER_CUBIC); M = cv2.GaussianBlur(cv2.dilate(a, np.ones((41, 41))), (0, 0), 6)[..., None]
    return (im * (1 - M) + p * M).astype(np.uint8)
VIG = (1 - 0.42 * np.clip((np.hypot((xx - W / 2) / W, (yy - H * 0.47) / H * 0.95) - 0.36) / 0.42, 0, 1) ** 1.5)[..., None]
def grade(f):
    f = np.clip(f, 0, 400) / 255; f = np.where(f > 0.85, 0.85 + (1 - np.exp(-(f - 0.85) * 3)) * 0.15, f)
    f = f * VIG; f = f + 0.07 * (f - f * f) * (f - 0.45) * 6
    return np.clip(f * 255, 0, 255).astype(np.uint8)
def sharp(f): return cv2.addWeighted(f, 1.35, cv2.GaussianBlur(f, (0, 0), 2.2), -0.35, 0)
