"""Acting without drift: moves between drawn expressions of the same still (flow morph, face area only)."""
import cv2, numpy as np, functools, os
from eng import load, ez
@functools.lru_cache(None)
def face(n): return load(f'fx/{n}.jpg')
@functools.lru_cache(None)
def pair(a, b, box):  # flow a->b and b->a at half size, plus the area that may change
    A, B = [cv2.resize(face(x), (720, 1280), interpolation=cv2.INTER_AREA) for x in (a, b)]; g = [cv2.cvtColor(x, cv2.COLOR_BGR2GRAY) for x in (A, B)]
    d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); f, r = [cv2.GaussianBlur(d.calc(*q, None), (0, 0), 4) for q in ((g[0], g[1]), (g[1], g[0]))]
    m = np.zeros((2560, 1440), np.float32)
    for x, y, rx, ry in (box if isinstance(box[0], tuple) else (box,)): cv2.ellipse(m, (int(x * 1440), int(y * 2560)), (int(rx * 1440), int(ry * 2560)), 0, 0, 360, 1, -1)
    m = cv2.GaussianBlur(m, (0, 0), 28)[..., None]
    # match B's light to A's just outside the face, so nothing flickers at the edge
    ring = ((m > .02) & (m < .25))[..., 0]; gain = (face(a)[ring].mean(0) + 1) / (face(b)[ring].mean(0) + 1); return [cv2.resize(z, (1440, 2560)) * 2 for z in (f, r)], m, np.clip(gain, .85, 1.18).astype(np.float32)
YY, XX = np.mgrid[0:2560, 0:1440].astype(np.float32)
def mix(a, b, k, box):  # k=0 is a, k=1 is b
    k = float(k)
    if k <= .001 or a == b: return face(a)
    (f, r), m, g = pair(a, b, box); wa = cv2.remap(face(a), XX - f[..., 0] * k, YY - f[..., 1] * k, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    wb = cv2.remap(face(b), XX - r[..., 0] * (1 - k), YY - r[..., 1] * (1 - k), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) * g; q = np.clip((k - .42) / .16, 0, 1); q = q * q * (3 - 2 * q)
    return np.clip(face(a) * (1 - m) + (wa * (1 - q) + wb * q) * m, 0, 255).astype(np.uint8)
@functools.lru_cache(None)
def on(base, e, box):  # expression e laid over the base picture, face area only: the rest can never change
    if e == base: return face(base)
    _, m, g = pair(base, e, box); return np.clip(face(base) * (1 - m) + face(e) * g * m, 0, 255).astype(np.uint8)
def play(keys, t, box, base=None):  # keys: [(time, expression)], eased between
    base = base or keys[0][1]; n = keys[-1][1]
    for (t0, a), (t1, b) in zip(keys, keys[1:]):
        if t < t1:
            k = float(ez((t - t0) / (t1 - t0)))
            if a == b or k <= .001: return on(base, a, box)
            (f, r), m, _ = pair(a, b, box); A, B = on(base, a, box), on(base, b, box); q = np.clip((k - .42) / .16, 0, 1); q = q * q * (3 - 2 * q)
            wa = cv2.remap(A, XX - f[..., 0] * k, YY - f[..., 1] * k, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); wb = cv2.remap(B, XX - r[..., 0] * (1 - k), YY - r[..., 1] * (1 - k), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            return np.clip(A * (1 - m) + (wa * (1 - q) + wb * q) * m, 0, 255).astype(np.uint8)
    return on(base, n, box)
if __name__ == '__main__':
    cv2.imwrite('t.jpg', cv2.resize(np.hstack([mix('rav', 'hit', k, (.5, .5, .2, .13)) for k in (0, .25, .5, .75, 1)]), None, fx=.22, fy=.22, interpolation=cv2.INTER_AREA))
