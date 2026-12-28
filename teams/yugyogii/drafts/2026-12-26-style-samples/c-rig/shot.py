"""The 5 second trial shot: Ravana on his throne speaks one recorded line. usage: shot.py render i a b | shot.py t0,t1,.. (sheet)"""
import sys, os, cv2, numpy as np, functools
sys.path[:0] = ['/home/claude/w/r', '/home/claude/w/b']; os.chdir('/home/claude/w/b')
from rig import *; import eyes, voice, jaw
from eng import glow
P = '/home/claude/w/r/p/'; T0 = .6; D = 5.0; N = int(D * 30); FR = np.arange(N) / 30.
@functools.lru_cache(None)
def pic(n): a = P + n + '_a.png'; return cv2.imread(P + n + '.png'), (cv2.imread(a, 0).astype(np.float32) / 255 if os.path.exists(a) else None)
Z = np.load(P + 'depth.npy').astype(np.float32); HX, HY = 733, 1545  # the head turns on the neck
# ---- acting: every key is (time, value[, 'over']); a small move the other way comes before each big one
K = dict(
 lean=[(0, 0), (.4, 1.8), (.66, 2.4), (1.0, -2.2, 'o'), (1.6, -1.6), (1.95, 1.6, 'o'), (2.25, 2.2), (2.75, -3.0, 'o'), (3.5, -2.6), (4.05, 2.4, 'o'), (5, 1.8)],         # chest turns about the hips
 rise=[(0, 0), (.45, 16), (.75, 20), (1.0, -10, 'o'), (2.4, -4), (2.75, 14), (3.0, -12, 'o'), (3.7, -6), (4.15, 14, 'o'), (5, 10)],               # he breathes in and draws up, sinks as he speaks
 fw=[(0, 0), (.45, -.018), (.72, -.022), (1.05, .03, 'o'), (2.1, .02), (2.55, -.02), (2.92, .075, 'o'), (3.55, .065), (4.15, -.025, 'o'), (5, -.02)],  # leans towards us on the point, back again after
 yaw=[(0, -9), (.35, -11), (.75, 8, 'o'), (1.45, 5), (1.75, -10, 'o'), (2.35, -8), (2.7, -3), (2.95, 9, 'o'), (3.6, 7), (3.95, 12), (4.3, 10), (4.62, -6, 'o'), (5, -6)],
 pitch=[(0, 4), (.45, -7), (.8, 5, 'o'), (1.35, -2), (1.7, 5, 'o'), (2.3, 0), (2.65, -5), (2.95, 8, 'o'), (3.6, 5), (4.05, -8, 'o'), (4.35, -8), (4.7, 3, 'o'), (5, 2)],
 roll=[(0, -1.5), (.5, 2), (.85, -3, 'o'), (1.6, -1), (1.85, 3.5, 'o'), (2.6, 1), (2.95, -5, 'o'), (3.7, -4), (4.1, 4, 'o'), (4.4, 4), (4.75, -2.5, 'o'), (5, -2)],
 brow=[(0, 0), (.5, .9, 'o'), (1.3, .3), (1.6, -.8, 'o'), (2.4, -.4), (2.75, -1.1, 'o'), (3.5, -1.0), (3.9, .2), (4.45, .1), (4.7, 1.3, 'o'), (5, 1.2)],                                             # up > 0, frown < 0
 gx=[(0, -.5), (.28, -.5), (.36, .35), (1.55, .25), (1.62, -.6), (2.2, -.5), (2.5, -.2), (2.57, -.75), (3.35, -.7), (3.42, .3), (3.8, .3), (3.87, .8), (4.45, .75), (4.52, -.05), (5, -.05)],
 gy=[(0, 0), (.36, 0), (2.5, 0), (2.57, .55), (3.35, .5), (3.42, 0), (3.87, -.25), (4.45, -.25), (4.52, 0), (5, 0)],                                                       # his eyes lead every turn of the head
 el=[(0, 0), (1.9, 0), (2.12, -.12), (2.55, 1.05), (2.75, .97), (3.55, .97), (3.72, 1.05), (4.2, 0), (5, 0)],                                                              # 0 forearm down on the arm rest, 1 up beside his face
 smirk=[(0, .6), (.4, .6), (.62, -.2), (2.5, -.3), (2.8, -1), (3.5, -1), (3.95, .1), (4.5, .2), (4.8, 1.1, 'o'), (5, 1.1)])
def blink(t): return max(np.clip(1 - abs(t - c) / .085, 0, 1) for c in (.32, 1.58, 2.42, 3.4, 4.5))
C = {k: np.array([key(t, v) for t in FR]) for k, v in K.items()}
C['yaw'] *= .9; C['roll'] *= .85; C['yaw'] += 1.0 * np.sin(FR * 2.1) ; C['roll'] += .6 * np.sin(FR * 1.7 + 1)
jw = np.array([voice.jaw((t - T0) * 30) for t in FR]); C['pitch'] += 2.2 * (np.convolve(np.pad(jw, 2, 'edge'), np.ones(5) / 5, 'valid') - .35) * ((FR > T0) & (FR < T0 + 3.4))  # stressed syllables nod the head
S = dict(hair=spring(C['roll'] * 1.0 + C['yaw'] * .5 + C['lean'], hz=1.6, z=.22), ear=spring(C['roll'] + C['yaw'] * .9, hz=2.6, z=.14), neck=spring(C['lean'] * 1.5 + C['yaw'] * .25, hz=2.0, z=.25))
g_ = lambda X, Y, x, y, rx, ry: np.exp(-(((X - x) / rx) ** 2 + ((Y - y) / ry) ** 2))
def mouth(i):  # half width, drop, teeth, tongue of the mouth in this frame
    t = FR[i]
    if not T0 < t < T0 + 3.34: return jaw.SH['m']
    q = np.array([jaw.mix(*voice.shape((t - T0) * 30 + 1.2 + d)) for d in (-1.4, -.5, .5, 1.4)]); m = tuple(q.T @ [.2, .3, .3, .2]); return m  # lips lead the sound by about a frame
BY = spring(np.r_[np.full(3, C['yaw'][0]), C['yaw'][:-3]] * .75, hz=1.8, z=.55); SR = spring(np.array([key(t, [(0, 0), (.5, 16), (.95, -6, 'o'), (1.6, 0), (2.3, 6), (2.65, 26, 'o'), (3.45, 20), (4.0, -8, 'o'), (5, 0)]) for t in FR]), hz=3, z=.5)
def body_warp(X, Y, i):  # chest leans and breathes; hips, right elbow and hand stay on the throne
    t = FR[i]; k = ez((2090 - Y) / 420); k = k * (1 - .92 * ez((X - 1010) / 170) * ez((Y - 1690) / 170)) * (1 - .92 * ez((440 - X) / 150) * ez((Y - 1690) / 200) * (1 - np.clip(C['el'][i], 0, 1))); B_ = B(735, 2120, C['lean'][i] * 1.9, dy=-C['rise'][i] + 260 * max(C['fw'][i], 0), sc=1 + C['fw'][i]); x, y = X, Y
    a = np.sin(2 * np.pi * .42 * t); 
    ix, iy = B_.inv(X, Y); x, y = X + (ix - X) * k, Y + (iy - Y) * k; b = g_(x, y, 735, 1780, 300, 190); q = .022 * a + .0012 * C['rise'][i]; x = x - (x - 735) * b * q; y = y - (y - 1850) * b * q * .8
    tw = np.sin(np.deg2rad(BY[i])); x = x - tw * (150 * g_(x, y, 735, 1760, 270, 230) + 60 * g_(x, y, 735, 2000, 230, 120)) * k; y = y + SR[i] * (g_(x, y, 400, 1630, 170, 120) + g_(x, y, 1070, 1630, 170, 120)) * k + BY[i] * 1.1 * (g_(x, y, 400, 1640, 160, 130) - g_(x, y, 1070, 1640, 160, 130)) * k
    sh = g_(x, y, 380, 1640, 130, 90) * 34 * np.clip(C['el'][i], 0, 1.1) + g_(x, y, 1080, 1640, 120, 80) * 8 * np.clip(C['el'][i], 0, 1); y = y + sh  # his shoulder lifts with the arm
    return x.astype(np.float32), y.astype(np.float32), B_
def frame(i, step=1):
    t = FR[i]; e = C['el'][i]; push = ez(t / 5); X, Y = view(1.25 + .04 * push + .07 * ez((t - 2.3) / .7), 708 - 8 * ez((t - 2.3) / .7), 1470 - 20 * ez((t - 2.3) / .7), .5 * np.sin(t * .7), step); w = lambda dx, dy: (X + dx, Y + dy)
    par = C['lean'][i] * 2.0
    im, _ = pic('bg'); qx, qy = nine_warp((X - 720) * .985 + 720 - par * .3, (Y - 1500) * .985 + 1500, i); sh_, _ = pic('bgshut'); F = over(None, im, None, qx, qy, .86 + .03 * np.sin(t * 13) + .02 * np.sin(t * 29))  # the court lies deeper: it moves less than he does; torches flicker
    bl = sum(np.exp(-(((qx - cx) / 60) ** 2 + ((qy - cy) / 60) ** 2) ** 4) * np.clip(1.3 - abs((t + .37 * n * (1 + n % 3)) % 2.6 - 1.2) / .07, 0, 1) for n, (cx, cy, _) in enumerate(HD)); F = F * (1 - np.clip(bl, 0, 1)[..., None]) + over(None, sh_, None, qx, qy, .86) * np.clip(bl, 0, 1)[..., None] if bl.max() > .01 else F; F = F * (1 + .28 * np.clip(sum(np.exp(-(((qx - cx) / 75) ** 2 + ((qy - cy) / 110) ** 2) ** 2) for cx, cy, _ in HD), 0, 1))[..., None]
    bx, by, BB = body_warp(X, Y, i); im, al = pic('legs2'); F = over(F, im, al, X, Y)
    N_ = B(HX, HY, C['roll'][i] * .9, up=BB); im, al = pic('hair'); s = S['hair'][i]; hx, hy = N_.inv(X, Y); d = ez((hy - 1380) / 260); hx = hx + d * (s - C['roll'][i]) * 5.5 + d * 4 * np.sin(t * 2.6 + hy / 60) - C['yaw'][i] * .8 * (1 - d); F = over(F, im, al, hx, hy)
    im, al = pic('body2'); F = shade(F, al, bx + 10, by - 8, .3, 30); n = g_(bx, by, 733, 1690, 60, 60); F = over(F, im, al, bx + n * (S['neck'][i] - C['lean'][i] * 1.5) * 2.4, by)
    # arm
    e = C['el'][i]; A = B(385, 1690, -9 - 4 * e, up=BB); im, al = pic('arm2'); ax, ay = A.inv(X, Y); al = al * UP; F = shade(F, al, ax + 16, ay - 10, .3, 26); F = over(F, im, al, ax, ay)
    F = hand(F, X, Y, A, e, i)
    # head
    hx, hy = N_.inv(X, Y); hx, hy = turn(hx, hy, C['yaw'][i], C['pitch'][i], Z, HX, 1420); 
    ms = mouth(i); ms = (ms[0], ms[1] * 1.22, ms[2], ms[3]); sn = max(-C['smirk'][i], 0); hy = hy + sn * (9 * g_(hx, hy, 812, 1412, 40, 30) + 5 * g_(hx, hy, 768, 1385, 34, 30) - 7 * g_(hx, hy, 650, 1425, 36, 24)); sk = 1 - min(C['smirk'][i] + sn, 1.1); hy = hy - sk * 15 * (g_(hx, hy, 655, 1424, 34, 22) + g_(hx, hy, 800, 1420, 34, 22)); hx, hy, mu, mv = jaw.split(hx, hy, ms)
    er = (np.exp(-(((hx - 577) / 26) ** 2 + ((hy - 1490) / 50) ** 2) ** 2) + np.exp(-(((hx - 876) / 26) ** 2 + ((hy - 1490) / 50) ** 2) ** 2)) * ez((hy - 1430) / 70); hx = hx + er * (S['ear'][i] - C['roll'][i] - C['yaw'][i] * .9) * 1.6  # earrings swing late
    br = C['brow'][i]; hy = hy + br * 11 * (g_(hx, hy, 660, 1256, 62, 26) + g_(hx, hy, 792, 1258, 62, 26)) * (1 if br > 0 else 1.1); hx = hx + min(br, 0) * 9 * (g_(hx, hy, 690, 1262, 34, 24) - g_(hx, hy, 762, 1262, 34, 24))
    f = eyes.draw(pic('head')[0], (C['gx'][i], C['gy'][i]), max(blink(t), .08 + .20 * max(-br, 0) + .06 * max(C['smirk'][i], 0) - .12 * max(br, 0))); al = pic('head')[1]; F = shade(F, al, hx + 6, hy - 26, .42, 34); F = over(F, f, al, hx, hy); return jaw.inside(mu, mv, ms, F, cv2.remap(al, hx.astype(np.float32), hy.astype(np.float32), cv2.INTER_LINEAR))
_y, _x = np.mgrid[0:2560, 0:1440].astype(np.float32); _t = ((_x - 270) * -.58 + (_y - 1846) * .81)  # past the elbow the upper arm ends in a round cap
UP = np.where(_t < 0, 1, 1 - ez((np.hypot(((_x - 270) * .81 + (_y - 1846) * .58 - 34) / 92, _t / 80) - 1) / .05)).astype(np.float32)
HD = [(225, 1180, 1), (345, 1240, 0), (425, 1260, 1), (490, 1140, 0), (980, 1170, 0), (1075, 1030, 1), (985, 1310, 1), (1105, 1240, 0), (1215, 1210, 1)]  # middle of each head; the last number groups the ones that act together
def nine_warp(x, y, i):  # each of the nine leans and nods a little on its own; they all look round when he makes his point
    dx = np.zeros_like(x); dy = np.zeros_like(x); W_ = np.full_like(x, 1e-4); t = FR[i]
    for n, (cx, cy, q) in enumerate(HD):
        a = 2.6 * np.sin(t * (1.1 + .13 * n) + n * 1.9) + (3.6 if n % 2 else -3.2) * (ez((t - 2.72 - .04 * n) / .3) - .7 * ez((t - 4.0 - .05 * n) / .5)); v = 5 * np.sin(t * 1.5 + n * 2.3) - 9 * np.exp(-((t - 1.0 - .03 * n) / .16) ** 2)
        w = np.exp(-(((x - cx) / 52) ** 2 + ((y - cy) / 95) ** 2) * 1.4); r = np.deg2rad(a); dx += w * ((y - cy - 90) * r); dy += w * (-(x - cx) * r + v); W_ += w
    k = np.minimum(1, W_ * 1.6) / W_; return (x + dx * k).astype(np.float32), (y + dy * k).astype(np.float32)
FA = spring(np.array([key(t, [(0, -52), (.4, -56), (.75, -40), (1.3, -46), (1.9, -48), (2.25, -62), (2.62, 9, 'o'), (3.5, 5), (3.68, 11), (4.15, -50, 'o'), (5, -46)]) for t in FR]), hz=5, z=.6)
WR = spring(np.gradient(FA) * -1.6 + np.array([key(t, [(0, -14), (.75, -4), (1.3, -12), (2.3, -20), (2.62, 6, 'o'), (2.85, -7), (3.0, 6), (3.18, -6), (3.4, 5), (3.7, 0), (4.2, -14, 'o'), (5, -12)]) for t in FR]), hz=3.4, z=.35)  # the hand trails the forearm, then ticks twice on the word
def hand(F, X, Y, A, e, i):  # forearm on the elbow, hand on the wrist
    ex, ey = A.at(258, 1880); LN = 1.32; ff = 1 - .16 * ez((-FA[i] - 15) / 40)  # a little shorter while it points outwards and towards us
    f = B(166, 440 + 132 * LN, FA[i], dx=ex - 166, dy=ey - 440 - 132 * LN); x, y = f.inv(X, Y); y0 = 440 + 132 * LN; y = y0 + (y - y0) / ff; y = np.where(y > 440, 440 + (y - 440) / LN, y); x = 166 + (x - 166) / (1 + .12 * ez((y - 440) / 120)); h = B(170, 430, WR[i]); hx, hy = h.inv(x, y); k = ez((470 - y) / 80); x = x * (1 - k) + hx * k; y = y * (1 - k) + hy * k
    im, al = pic(HAND); al = al * (1 - ez((np.arange(len(al), dtype=np.float32)[:, None] - 530) / 90)); F = shade(F, al, x + 14, y - 12, .38, 30); return over(F, im, al, x, y, .95)
HAND = 'pinch' if os.path.exists(P + 'pinch.png') else 'palm2'
def finish(F, t): v = np.clip(1.12 - .55 * (((np.mgrid[0:H, 0:W][1] - W / 2) / W) ** 2 + ((np.mgrid[0:H, 0:W][0] - 860) / H) ** 2), .55, 1.05)[..., None]; return np.clip(embers(F * v, t), 0, 255).astype(np.uint8)
RS = np.random.RandomState(7).rand(26, 6)
def embers(F, t):  # sparks from the torches drift up, a few in front of him
    G = np.zeros((H // 2, W // 2, 3), np.float32)
    for a, b, c, d, e, f in RS:
        u = (b + t * (.10 + .12 * c)) % 1; x = (a + .02 * np.sin(t * (1 + 2 * d) + 6 * e)) * W / 2; y = (1.05 - 1.1 * u) * H / 2; cv2.circle(G, (int(x * 8), int(y * 8)), int((1 + 2.2 * f) * 8), (60 * e, 150, 255), -1, cv2.LINE_AA, 3) if (np.sin(t * 7 * (d + .5) + 9 * a) > -.6) else 0
    G = cv2.GaussianBlur(G, (0, 0), 1.2) + cv2.GaussianBlur(G, (0, 0), 6) * 1.5; return F + cv2.resize(G, (W, H)) * .75
if __name__ == '__main__':
    if sys.argv[1] == 'render':
        import subprocess; n, a, b = sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); p = subprocess.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r 30 -i - -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p /home/claude/w/r/seg/{n}.mp4'.split(), stdin=subprocess.PIPE)
        for i in range(a, b): p.stdin.write(finish(frame(i), FR[i]).tobytes())
        p.stdin.close(); p.wait()
    else: cv2.imwrite('t.jpg', np.hstack([cv2.resize(finish(frame(int(float(q) * 30)), float(q)), (432, 768), interpolation=cv2.INTER_AREA) for q in sys.argv[1].split(',')]))
