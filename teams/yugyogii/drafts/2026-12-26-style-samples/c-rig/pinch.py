"""pinch.py NAME: swaps the drawn pinch hand in for the open palm (same forearm, same place)."""
import sys, cv2, numpy as np
from rig import green
from parts2 import warm
P = '/home/claude/w/r/p/'; im, a = green(cv2.resize(cv2.imread(f'/home/claude/w/b/src/{sys.argv[1]}.jpg'), (720, 1280), interpolation=cv2.INTER_AREA)); im, a = cv2.resize(im, (360, 640), interpolation=cv2.INTER_AREA), cv2.resize(a.astype(np.float32), (360, 640), interpolation=cv2.INTER_AREA)
o, oa = cv2.imread(P + 'palm2.png').astype(np.float32), cv2.imread(P + 'palm_a.png', 0).astype(np.float32) / 255; w = lambda A, y: np.where(A[y] > .5)[0]
y0 = 440; e0, e1 = w(oa, 500), w(a, 500); print('forearm old', e0.min(), e0.max(), 'new', e1.min(), e1.max()); s = (e0.max() - e0.min()) / (e1.max() - e1.min()); M = np.float32([[s, 0, e0.mean() - s * e1.mean()], [0, s, 500 - s * 500]]); im = cv2.warpAffine(im, M, (360, 640), borderMode=cv2.BORDER_REPLICATE); a = cv2.warpAffine(a, M, (360, 640))
L = lambda x: cv2.cvtColor(np.clip(x, 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32); n = L(im); r = L(o); m1 = (a > .9) & (np.mgrid[0:640, 0:360][0] < 400); m0 = (oa > .9) & (np.mgrid[0:640, 0:360][0] < 400); n = (n - n[m1].mean(0)) * np.minimum(1.15, r[m0].std(0) / n[m1].std(0)) + r[m0].mean(0); n = cv2.cvtColor(np.clip(n, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
k = np.clip((np.mgrid[0:640, 0:360][0] - 425) / 14, 0, 1).astype(np.float32); q = n * (1 - k[..., None]) + o * k[..., None]; qa = a * (1 - k) + oa * k; cv2.imwrite(P + 'pinch.png', np.clip(q, 0, 255).astype(np.uint8)); cv2.imwrite(P + 'pinch_a.png', (np.clip(qa, 0, 1) * 255).astype(np.uint8)); cv2.imwrite('/tmp/o.jpg', (q * qa[..., None] + 50 * (1 - qa[..., None])).astype(np.uint8))
