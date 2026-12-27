"""A jaw joint: chin and beard drop away from the upper lip, the gap shows teeth, tongue and dark. Works in head-picture pixels, so it turns with the head."""
import numpy as np
CX, CY = 728., 1441.   # middle of the mouth line in the drawing
SH = dict(m=(46, 0, 0, 0), a=(47, 25, .8, .2), aa=(48, 46, .75, .8), ee=(58, 17, 1., .0), oo=(25, 25, .15, .0))  # half width, drop, upper teeth, tongue
def mix(a, b, k): k = k * k * (3 - 2 * k); return tuple(x * (1 - k) + y * k for x, y in zip(SH[a], SH[b]))
def line(x): return CY + 7 * ((x - CX) / 60) ** 2 * -1  # the mouth line rises a little to the corners
def split(x, y, s):  # -> picture position with the jaw closed, and (u, v) inside the gap (v outside 0..1 = no gap)
    hw, J, _, _ = s; u = (x - CX) / max(hw, 1); p = np.sqrt(np.clip(1 - np.abs(u) ** 2.4, 0, 1)); l = line(x); g = J * p + 1e-3; wide = J * np.exp(-(np.abs(x - CX) / 118) ** 4)  # chin and cheeks follow further out than the opening
    d = y - l; fall = np.where(d > 0, 1 - .35 * np.clip((d - J) / 150, 0, 1), 0); m = np.maximum(g, wide * np.clip((d - 0) / (J + 34), 0, 1)); m = np.minimum(m, np.maximum(d, 0)); return x, y - m * fall, u, d / g
def inside(u, v, s, F, alpha):  # paints the open mouth over F
    hw, J, teeth, tongue = s
    if J < 2.5: return F
    y = v * J * np.sqrt(np.clip(1 - np.abs(u) ** 2.4, 0, 1)); G = J * np.sqrt(np.clip(1 - np.abs(u) ** 2.4, 0, 1)); w = np.clip((G - y) / 2.5, 0, 1) * np.clip(y / 1.5 + .5, 0, 1) * (np.abs(u) < 1) * np.clip(G / 3, 0, 1); q = lambda c: np.array(c, np.float32)
    col = q([14, 12, 46]) + (q([30, 24, 92]) - q([14, 12, 46])) * np.clip(np.abs(u) - .2, 0, 1)[..., None] * .6
    if tongue > .05: t = np.clip((y - G * .56 - 9 * u ** 2) / 4, 0, 1) * np.clip((1 - (u / .72) ** 2) * 4, 0, 1) * min(1, tongue * 1.4); col = col * (1 - t[..., None]) + (q([72, 72, 190]) * (1 - .25 * np.abs(u))[..., None]) * t[..., None]
    h = (13 - 3.5 * u ** 2) * teeth; t = np.clip((h - y) / 1.6, 0, 1) * np.clip((.93 - np.abs(u)) * 8, 0, 1); x = u * hw; gap = 1 - .30 * np.exp(-((np.abs(((x + 5.5) % 11) - 5.5) - 0) / .9) ** 2); col = col * (1 - t[..., None]) + q([214, 230, 240]) * ((1 - .38 * u ** 2) * gap * (.80 + .2 * np.clip(y / 5, 0, 1)))[..., None] * t[..., None]
    if J < 22 and teeth > .9: t = np.clip((y - (G - 7)) / 1.6, 0, 1) * np.clip((.85 - np.abs(u)) * 8, 0, 1) * np.clip((22 - J) / 6, 0, 1); col = col * (1 - t[..., None]) + q([190, 206, 218]) * (gap * (1 - .4 * u ** 2))[..., None] * t[..., None]
    F = F * (1 - (w * alpha)[..., None]) + col * (w * alpha)[..., None]
    r = y - G; L = np.exp(-((r - 5.5) / 5.) ** 2) * (np.abs(u) < 1.12) * np.clip((1.12 - np.abs(u)) * 5, 0, 1) * np.clip(J / 10, 0, 1) * .8 * alpha; k = np.where(r > 0, 1, 0)[..., None]; lip = q([92, 98, 205]) * (.82 + .3 * np.exp(-((r - 4) / 2.6) ** 2) * (1 - u ** 2))[..., None]; return F * (1 - L[..., None] * k) + lip * L[..., None] * k  # lower lip
if __name__ == '__main__':  # self-check: a closed mouth moves nothing; an open one moves the chin, not the nose
    x, y = np.float32([[CX, CX]]), np.float32([[1340, 1520]]); assert np.allclose(split(x, y, SH['m'])[1], y); q = split(x, y, SH['aa'])[1]; assert q[0, 0] == 1340 and 1470 < q[0, 1] < 1520; print('ok')
