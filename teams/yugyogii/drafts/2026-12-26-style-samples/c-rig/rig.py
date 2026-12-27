"""Picture rig: one drawing cut into layers, moved with joints. Everything maps output pixels back to the drawing, so there are no seams or holes.
Canvas = 1440x2560 (the drawings); frame = 1080x1920. All positions below are canvas pixels, angles in degrees, + = clockwise on screen."""
import cv2, numpy as np
CW, CH, W, H = 1440, 2560, 1080, 1920
ez = lambda x: (lambda q: q * q * (3 - 2 * q))(np.clip(x, 0, 1))
def key(t, K):  # [(time, value)], eased between, with (time, value, 'over') overshooting its target a little and settling
    if t <= K[0][0]: return K[0][1]
    for a, b in zip(K, K[1:]):
        if t < b[0]:
            q = (t - a[0]) / (b[0] - a[0]); k = 1 + 2.3 * (q - 1) ** 3 + 1.3 * (q - 1) ** 2 if len(b) > 2 else ez(q); return a[1] + (b[1] - a[1]) * k
    return K[-1][1]
def spring(x, dt=1 / 30, hz=2.2, z=.28):  # what hangs follows what it hangs from: late, past it, then back
    w = 2 * np.pi * hz; y = np.empty(len(x)); p, v = x[0], 0.; n = 8
    for i, g in enumerate(x):
        for _ in range(n): v += (w * w * (g - p) - 2 * z * w * v) * dt / n; p += v * dt / n
        y[i] = p
    return y
class B:  # a bone: turn about a pivot, then shift; parent first
    def __init__(s, px, py, a=0, dx=0, dy=0, sc=1, up=None):
        r = np.deg2rad(a); c, q = np.cos(r) * sc, np.sin(r) * sc; M = np.array([[c, -q, px - c * px + q * py + dx], [q, c, py - q * px - c * py + dy], [0, 0, 1.]]); s.M = M if up is None else up.M @ M; s.I = np.linalg.inv(s.M)
    def inv(s, X, Y): I = s.I; return I[0, 0] * X + I[0, 1] * Y + I[0, 2], I[1, 0] * X + I[1, 1] * Y + I[1, 2]
    def at(s, x, y): v = s.M @ [x, y, 1]; return v[0], v[1]
def view(z=1, cx=CW / 2, cy=CH / 2, rot=0, step=1):  # camera: canvas point under every frame pixel
    y, x = np.mgrid[0:H:step, 0:W:step].astype(np.float32); s = CW / W / z; r = np.deg2rad(rot); c, n = np.cos(r) * s, np.sin(r) * s; X, Y = x - W / 2, y - H / 2; return c * X - n * Y + cx, n * X + c * Y + cy
def limb(X, Y, A, C, j0, j1, j2, soft=70):  # joints in the drawing: shoulder j0, elbow j1, wrist j2
    e = np.array(A.at(*j1)); s = np.array(A.at(*j0)); w = np.array(C.at(*j2)); d = (w - e) / np.linalg.norm(w - e) + (e - s) / np.linalg.norm(e - s); d /= np.linalg.norm(d); k = ez(((X - e[0]) * d[0] + (Y - e[1]) * d[1]) / (2 * soft) + .5).astype(np.float32)
    x0, y0 = A.inv(X, Y); x1, y1 = C.inv(X, Y); return x0 * (1 - k) + x1 * k, y0 * (1 - k) + y1 * k
def turn(x, y, yaw, pitch, Z, cx, cy, n=5):  # a flat head seen as a round one: Z = depth map (canvas px, + towards us)
    a, b = np.deg2rad(yaw), np.deg2rad(pitch); sx, sy = x, y
    for _ in range(n):
        z = cv2.remap(Z, sx.astype(np.float32), sy.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT); sx = cx + (x - cx - z * np.sin(a)) / np.cos(a * .9); sy = cy + (y - cy - z * np.sin(b)) / np.cos(b * .9)
    return sx, sy
def over(F, im, al, x, y, light=1.):  # im: BGR drawing, al: its cut-out 0..1
    x, y = x.astype(np.float32), y.astype(np.float32); c = cv2.remap(im, x, y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32) * light
    if al is None: return c
    a = cv2.remap(al, x, y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)[..., None]; return F * (1 - a) + c * a
def shade(F, al, x, y, k=.4, r=26):  # soft contact shadow of a layer on what is behind it
    a = cv2.remap(al, x.astype(np.float32), y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT); a = cv2.resize(cv2.GaussianBlur(cv2.resize(a, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA), (0, 0), r / 4), (a.shape[1], a.shape[0])); return F * (1 - k * a[..., None])
def green(im, lo=.18, hi=.42):  # cut-out from a green sheet, with the green taken off the edges
    f = im.astype(np.float32); g = f[..., 1] - np.maximum(f[..., 0], f[..., 2]); a = 1 - np.clip((g / 255 - lo) / (hi - lo), 0, 1); a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3))), (0, 0), 1.2); f[..., 1] = np.minimum(f[..., 1], np.maximum(f[..., 0], f[..., 2]) + 6); return f.astype(np.uint8), a
if __name__ == '__main__':  # self-check: a bent limb keeps its joints where the bones put them; a spring settles on its target
    A = B(100, 100, 20); C = B(100, 300, 40, up=A); ex, ey = C.at(100, 500); x, y = limb(np.float32([[ex]]), np.float32([[ey]]), A, C, (100, 100), (100, 300), (100, 500)); assert abs(x[0, 0] - 100) < 1 and abs(y[0, 0] - 500) < 1; assert abs(spring(np.r_[0, np.ones(120)])[-1] - 1) < .01; print('ok')
