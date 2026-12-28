"""Rough ten-head layouts for the picture model: python3 col.py -> col_lie.jpg col_two.jpg col_wide.jpg"""
from eng import *
def paste(cv, src, al, x, y, s, flip=False, rot=0):
    if flip: src, al = src[:, ::-1], al[:, ::-1]
    S = cv2.resize(src, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); A = cv2.resize(al.astype(np.float32), (S.shape[1], S.shape[0]))
    if rot:
        h, w = A.shape; M = cv2.getRotationMatrix2D((w / 2, h / 2), rot, 1); S = cv2.warpAffine(S, M, (w, h)); A = cv2.warpAffine(A, M, (w, h))
    A = A[..., None]; CH, CW = cv.shape[:2]
    x0, y0 = int(x - S.shape[1] / 2), int(y - S.shape[0] / 2); X0, Y0 = max(0, x0), max(0, y0); X1, Y1 = min(CW, x0 + S.shape[1]), min(CH, y0 + S.shape[0])
    s_, a_ = S[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0], A[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0]; cv[Y0:Y1, X0:X1] = cv[Y0:Y1, X0:X1] * (1 - a_) + s_ * a_
def ell(shape, *es, b=9):
    m = np.zeros(shape, np.float32); h, w = shape
    for x, y, rx, ry, r in es: cv2.ellipse(m, (int(x * w), int(y * h)), (int(rx * w), int(ry * h)), r, 0, 360, 1, -1)
    return cv2.GaussianBlur(m, (0, 0), b)
ar = load('out/arrow.jpg'); h, w = ar.shape[:2]
def crop(im, x0, y0, x1, y1): h, w = im.shape[:2]; return im[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)].copy()
def head(im, box, *es): c = crop(im, *box); return c, ell(c.shape[:2], *es)
OL = head(ar, (.10, .205, .30, .43), (.42, .3, .34, .3, 0), (.42, .62, .33, .36, 0))   # outer left head, profile
IL = head(ar, (.23, .17, .37, .37), (.45, .3, .42, .3, 0), (.5, .62, .4, .37, 0))
OR = head(ar, (.76, .21, .93, .44), (.6, .3, .38, .3, 0), (.5, .62, .4, .37, 0))
gr = load('out/wide.jpg'); gr = cv2.resize(crop(gr, 0, .62, .28, .90), (1440, 2560), interpolation=cv2.INTER_CUBIC); gr = cv2.GaussianBlur(gr, (0, 0), 3) * .8
def lie(sc=.84, cy=1500):
    cv = gr.astype(np.float32).copy()
    e = np.minimum.reduce([np.clip(xx_ / .05, 0, 1), np.clip((1 - xx_) / .05, 0, 1), np.clip(yy_ / .05, 0, 1)])
    paste(cv, ar.astype(np.float32), e, 720, cy, sc)
    X = lambda u: 720 + (u - .5) * w * sc; Y = lambda v: cy + (v - .5) * h * sc; q = sc * 1.05
    for (s, a), u, v, f, r in [(OL, .06, .415, 0, 14), (OL, -.01, .53, 0, 24), (OR, .955, .43, 0, -14), (OR, 1.02, .545, 0, -24), (IL, .725, .16, 1, -10)]: paste(cv, s.astype(np.float32), a, X(u), Y(v), q, f, r)
    return cv
yy_, xx_ = np.mgrid[0:h, 0:w].astype(np.float32); yy_ /= h; xx_ /= w
L = lie(); cv2.imwrite('col_lie.jpg', np.clip(L, 0, 255), [1, 92])
# Lakshman stands at the king's head and looks down
tw = load('out/two.jpg').astype(np.float32); T = np.clip(tw, 0, 255); T = cv2.warpAffine(T, np.float32([[1.0, 0, -60], [0, 1.0, -60]]), (1440, 2560), borderMode=cv2.BORDER_REFLECT)
L2 = lie(.78, 1960); m = np.clip((np.mgrid[0:2560, 0:1440][0] - 1130) / 160, 0, 1)[..., None].astype(np.float32); C = T * (1 - m) + L2 * m
# crowns and heads stay in front of him
cv2.imwrite('col_two.jpg', np.clip(C, 0, 255), [1, 92])
wd = load('out/wide.jpg').astype(np.float32); W2 = wd.copy(); hw, ww = wd.shape[:2]
for (s, a), u, v, f, r in [(OL, .345, .30, 0, 20), (OL, .31, .335, 0, 40), (OR, .66, .30, 0, -20), (OR, .695, .335, 0, -40), (IL, .585, .22, 1, -10)]: paste(W2, s.astype(np.float32), a, u * ww, v * hw, .36, f, r)
W2 = cam(W2.astype(np.uint8), 1.45, .5, .36); cv2.imwrite('col_wide.jpg', W2)
cv2.imwrite('o.jpg', np.hstack([cv2.resize(cv2.imread(f), (540, 960)) for f in ('col_lie.jpg', 'col_two.jpg', 'col_wide.jpg')]))
