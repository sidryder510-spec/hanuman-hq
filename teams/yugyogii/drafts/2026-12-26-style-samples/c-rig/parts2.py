"""Second cut: the court stays whole behind him (side heads keep their bodies); the resting arm keeps its hand; body skin warmed to the face."""
import cv2, numpy as np
from parts import poly, refine, fill, BODY
P = 'p/'; g = cv2.imread('/home/claude/w/b/fx/gd0.jpg'); y, x = np.mgrid[0:2560, 0:1440].astype(np.float32); hd = cv2.imread(P + 'head_a.png', 0); ha = cv2.imread(P + 'hair_a.png', 0)
ARM = [(420, 1640), (360, 1622), (322, 1660), (304, 1700), (270, 1722), (268, 1756), (250, 1800), (206, 1850), (150, 1880), (120, 1940), (124, 1985), (100, 2010), (66, 2060), (64, 2110), (120, 2140), (170, 2165), (205, 2160), (222, 2125), (262, 2098), (285, 2060), (283, 2010), (314, 1960), (390, 1895), (424, 1850), (440, 1800), (450, 1720), (470, 1690)]
am = refine(g, poly(ARM), 7); top = np.clip((y - 1640) / 70., 0, 1)
def warm(im, k):  # grey-brown skin to the warm brown of his face, gold and cloth left alone
    f = im.astype(np.float32); s = np.clip((f[..., 2] - f[..., 0] - 14) / 26, 0, 1) * np.clip((1.62 - f[..., 1] / np.maximum(f[..., 0], 1)) / .2, 0, 1); s = cv2.GaussianBlur(s, (0, 0), 2)[..., None] * k; L = (f @ np.float32([.114, .587, .299]))[..., None]; c = (L - 104) * 1.18 + 104
    w = c + (f - L) * 1.12; w = w * np.float32([.86, .955, 1.13]); return np.clip(f * (1 - s) + w * s, 0, 255).astype(np.uint8)
def main():
    global bg
    bg = g.copy(); h = cv2.resize(cv2.imread('/home/claude/w/b/src/rh_a.jpg'), (1440, 2560))
    m = cv2.dilate(am, np.ones((15, 15))); s = cv2.resize(bg, (360, 640), interpolation=cv2.INTER_AREA); body = cv2.dilate(refine(g, poly(BODY), 7), np.ones((9, 9))); q = (cv2.resize(cv2.max(m, body * (x < 480)), (360, 640)) > 30).astype(np.uint8)
    s[:, :][(cv2.resize(body, (360, 640)) > 30)] = (8, 8, 26); q &= (cv2.resize(m, (360, 640)) > 30).astype(np.uint8); p = cv2.resize(cv2.inpaint(s, q, 5, cv2.INPAINT_TELEA), (1440, 2560), interpolation=cv2.INTER_CUBIC); k = cv2.GaussianBlur(m, (0, 0), 3)[..., None] / 255.; bg = (bg * (1 - k) + p * k)
    bm = (body * np.clip((2090 - y) / 20, 0, 1)).astype(np.uint8); sm = cv2.resize(np.clip(bg, 0, 255).astype(np.uint8), (360, 640), interpolation=cv2.INTER_AREA); fl = cv2.resize(cv2.inpaint(sm, (cv2.resize(bm, (360, 640)) > 20).astype(np.uint8), 4, cv2.INPAINT_TELEA), (1440, 2560), interpolation=cv2.INTER_CUBIC) * .8; k = cv2.GaussianBlur(bm, (0, 0), 2.5)[..., None] / 255.; bg = bg * (1 - k) + fl * k  # nothing of him stays behind him
    k0 = h[1540:1860, 268:480]; kn = cv2.resize(k0, None, fx=1.12, fy=1.05) * .62; H, W = kn.shape[:2]; ky, kx = np.mgrid[0:H, 0:W]; r = np.clip(1 - np.maximum(np.abs(kx - W / 2) / (W / 2 - 4), 0) ** 6, 0, 1) * np.clip(ky / 14, 0, 1); lum = kn.max(2); r = cv2.GaussianBlur((r * np.clip((lum - 26) / 24, 0, 1)).astype(np.float32), (0, 0), 2)
    X0, Y0 = 34, 1968; w = (r * (cv2.GaussianBlur(m, (0, 0), 3)[Y0:Y0 + H, X0:X0 + W] / 255.))[..., None]; bg[Y0:Y0 + H, X0:X0 + W] = bg[Y0:Y0 + H, X0:X0 + W] * (1 - w) + kn * w
    k = np.maximum(cv2.GaussianBlur(cv2.dilate(cv2.max(hd, ha), np.ones((17, 17))), (0, 0), 7), cv2.GaussianBlur(cv2.dilate(hd, np.ones((51, 51))), (0, 0), 14) * np.clip((1110 - y) / 40, 0, 1))[..., None] / 255.; low = np.clip((y - 1250) / 160, 0, 1)[..., None]; dark = cv2.GaussianBlur(cv2.resize(cv2.inpaint(cv2.resize(bg.astype(np.uint8), (360, 640)), (cv2.resize(cv2.dilate(hd, np.ones((85, 85))), (360, 640)) > 20).astype(np.uint8), 7, cv2.INPAINT_TELEA), (1440, 2560)), (0, 0), 6) * .95
    bg = bg * (1 - k) + (dark * (1 - low) + np.float32([10, 9, 20]) * low) * k; cv2.imwrite(P + 'bg.png', np.clip(bg, 0, 255).astype(np.uint8))
    cv2.imwrite(P + 'rest.png', warm(g, 1)); cv2.imwrite(P + 'rest_a.png', (am * top).astype(np.uint8))
    b = cv2.imread(P + 'body.png'); cv2.imwrite(P + 'body2.png', warm(b, 1)); a = cv2.imread(P + 'arm.png'); cv2.imwrite(P + 'arm2.png', warm(a, 1)); l = cv2.imread(P + 'legs.png'); cv2.imwrite(P + 'legs2.png', warm(l, .8)); cv2.imwrite(P + 'palm2.png', np.clip(warm(cv2.imread(P + 'palm.png'), .9) * np.float32([1.06, .96, 1.03]), 0, 255).astype(np.uint8))
    [cv2.imwrite(P + n + '2_a.png', cv2.imread(P + n + '_a.png', 0)) for n in ('body', 'arm', 'legs', 'palm')]
    eyes = [(222, 1200, 17), (336, 1262, 11), (421, 1267, 15), (445, 1158, 14), (503, 1142, 18), (978, 1148, 17), (1024, 1161, 14), (1093, 1058, 14), (1095, 1285, 19), (1215, 1242, 17), (985, 1276, 12)]
    c = cv2.imread(P + 'bg.png'); m = np.zeros(c.shape[:2], np.uint8); [cv2.ellipse(m, (a, b), (r, int(r * .62)), 0, 0, 360, 255, -1) for a, b, r in eyes]; c = cv2.inpaint(c, m, 5, cv2.INPAINT_TELEA); [cv2.ellipse(c, (a, b + 1), (r - 1, int(r * .42)), 0, 15, 165, (14, 12, 26), 3, cv2.LINE_AA) for a, b, r in eyes]; cv2.imwrite(P + 'bgshut.png', c)  # the nine with their eyes closed
    R = lambda im: cv2.resize(im, (360, 640)); al = cv2.imread(P + 'rest_a.png', 0)[..., None] / 255.; ba = cv2.imread(P + 'body_a.png', 0)[..., None] / 255.; cv2.imwrite('/home/claude/w/b/o.jpg', np.hstack([R(np.clip(bg, 0, 255).astype(np.uint8)), R((warm(g, 1) * al + 90 * (1 - al)).astype(np.uint8)), R((warm(b, 1) * ba + 90 * (1 - ba)).astype(np.uint8)), R(warm(g, 1))]))
if __name__ == "__main__": main()
