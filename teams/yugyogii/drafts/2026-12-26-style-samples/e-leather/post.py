import numpy as np, cv2
H, W = 1920, 1080
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
rng = np.random.default_rng(5)
def low(s, k): return cv2.resize(rng.random((max(2, H // s), max(2, W // s)), np.float32), (W, H), interpolation=cv2.INTER_CUBIC) - .5 if k else 0
weave = .5 + .5 * np.sin(X * 1.9 + low(9, 1) * 4) * np.sin(Y * 1.9 + low(9, 1) * 4)
CLOTH = 1 - (.055 * weave + .07 * (low(3, 1) + .5) + .16 * low(170, 1) + .08 * low(60, 1))
edge = np.clip(np.minimum(np.minimum(X, W - X) / 60, np.minimum(Y, H - Y) / 60), 0, 1); CLOTH *= .8 + .2 * edge * edge * (3 - 2 * edge)
CLOTH = CLOTH[..., None]
d = ((X / W - .5) * 1.15) ** 2 + ((Y / H - .5) * 1.0) ** 2
VIG = np.clip((d - .12) / .42, 0, 1); VIG = (VIG * VIG * (3 - 2 * VIG))[..., None]
WARM = np.array([1, .84, .56], np.float32); AMB = np.array([1, .72, .38], np.float32); HOT = np.array([1, .93, .72], np.float32)
def light(T, lamps, amb=.3, expo=1.75, vig=.8):
    """T: HxWx3 float 0..1 what the hide lets through; lamps: [x, y, power, spread, core]"""
    tint = np.array(next((q['c'] for q in lamps if isinstance(q, dict)), [1, 1, 1]), np.float32); lamps = [q for q in lamps if not isinstance(q, dict)]
    soft = np.zeros((H // 4, W // 4), np.float32); core = soft.copy(); x, y = X[::4, ::4], Y[::4, ::4]
    for lx, ly, p, s, c in lamps:
        r = (x - lx) ** 2 + (y - ly) ** 2; soft += p * np.exp(-r / (2 * s * s)); core += p * c * np.exp(-r / (2 * (s * .24) ** 2))
    soft, core = (cv2.resize(q, (W, H))[..., None] for q in (soft, core))
    T = T ** 1.55  # deeper dyes
    c = 1 - np.exp(-((soft * WARM * tint + amb * AMB * tint + core * HOT * (.5 + .5 * tint)) * T * CLOTH * expo))
    s = cv2.resize(c, (W // 4, H // 4), interpolation=cv2.INTER_AREA); l = s @ np.array([.3, .55, .15], np.float32); s = s * np.clip((l - .62) / .25, 0, 1)[..., None]
    b = cv2.GaussianBlur(s, (0, 0), 7) * .5 + cv2.GaussianBlur(s, (0, 0), 26) * .6
    c = np.clip(c + cv2.resize(b, (W, H)) * np.array([.42, .32, .18], np.float32), 0, 1)
    l = (c @ np.array([.299, .587, .114], np.float32))[..., None]; c = l + (c - l) * 1.16
    c = np.clip(c, 0, 1); c = c + (c * c * (3 - 2 * c) - c) * .25
    return c * (1 - VIG * vig * np.array([.35, .6, .82], np.float32))
