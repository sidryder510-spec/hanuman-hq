"""Open right hand for the gesture: missing ring finger put in behind the others, colours matched to his arm in the court."""
import cv2, numpy as np
from rig import green
P = '/home/claude/w/r/p/'; im, a = green(cv2.imread('/home/claude/w/b/src/ho_a.jpg')); k = 1440 / 540; H, W = a.shape
f = np.zeros_like(a); cv2.fillPoly(f, [np.int32(np.array([(222, 340), (222, 90), (300, 90), (300, 340)]) * k)], 1.); f *= a; f *= np.clip((330 * k - np.mgrid[0:H, 0:W][0]) / 30, 0, 1)
M = cv2.getRotationMatrix2D((262 * k, 330 * k), 9.5, .93); M[0, 2] += -47 * k; M[1, 2] += 14 * k; fi, fa = cv2.warpAffine(im, M, (W, H)), cv2.warpAffine(f, M, (W, H))
sh = cv2.GaussianBlur(a, (0, 0), 16)[..., None]; fi = fi * (1 - .45 * sh); o = np.maximum(a, fa); A = a[..., None]; im = im * A + fi * (1 - A)
im = cv2.inpaint(np.clip(im, 0, 255).astype(np.uint8), (o < .5).astype(np.uint8) * 0 + ((o > .02) & (o < .55)).astype(np.uint8), 3, cv2.INPAINT_TELEA)
s = .25; q = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA).astype(np.float32); qa = cv2.resize(o.astype(np.float32), None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
g = cv2.imread('/home/claude/w/b/fx/gd0.jpg'); ref = g[1780:1920, 230:380].reshape(-1, 3).astype(np.float32); lab = lambda x: cv2.cvtColor(np.clip(x, 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32); l = lab(q); y, x = np.mgrid[0:q.shape[0], 0:q.shape[1]]; gold = ((y > 618 * k * s) & (y < 706 * k * s)); sel = (qa > .9) & ~gold; r = lab(ref[None])[0]
t = l.copy(); t[..., 0] = (l[..., 0] - l[sel][:, 0].mean()) * 1.05 + r[:, 0].mean() + 14; [t.__setitem__((Ellipsis, c), (l[..., c] - l[sel][:, c].mean()) * .9 + r[:, c].mean() + (3, 6)[c - 1]) for c in (1, 2)]
G = cv2.GaussianBlur(gold.astype(np.float32), (0, 0), 1.5)[..., None]; sk = cv2.cvtColor(np.clip(t, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32); q = sk * (1 - G) + q * .92 * G
e = qa - cv2.warpAffine(cv2.GaussianBlur(qa, (0, 0), 4), np.float32([[1, 0, 7], [0, 1, 2]]), (q.shape[1], q.shape[0])); rim = np.clip(cv2.GaussianBlur(np.clip(e, 0, 1), (0, 0), 2) * 1.6, 0, 1)[..., None]; q = q * (1 - .75 * rim) + np.float32([40, 140, 250]) * .75 * rim  # torch light from the left
w = (qa > .5)[-2].nonzero()[0]; print(q.shape, 'forearm end', w.min(), w.max()); cy = q.shape[0] - 84; w = (qa > .5)[cy].nonzero()[0]; m = (w.min() + w.max()) / 2; hw = (w.max() - w.min()) / 2; qa = qa * np.where(y > cy, np.clip((1 - np.sqrt(((x - m) / (hw * 1.075)) ** 2 + ((y - cy) / 80.) ** 2)) * 12, 0, 1), 1).astype(np.float32)
cv2.imwrite(P + 'palm.png', np.clip(q, 0, 255).astype(np.uint8)); cv2.imwrite(P + 'palm_a.png', (qa * 255).astype(np.uint8)); cv2.imwrite('/home/claude/w/b/o.jpg', np.hstack([(q * qa[..., None] + 40 * (1 - qa[..., None])).astype(np.uint8), g[1560:2200, 100:460]]))
