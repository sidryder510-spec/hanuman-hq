from eng import *
im = load('out/ravana_ref_up.jpg'); h, w = im.shape[:2]
HR = [(.5, .5, .18, .2), (.5, .85, .4, .1), (.14, .42, .08, .08), (.86, .42, .08, .08), (.06, .38, .05, .1), (.94, .38, .05, .1), (.23, .3, .06, .08), (.77, .3, .06, .08)]
a = cut(im, (0, .1, 1, 1), HR)
cv = np.zeros((2560, 1440, 3), np.float32)
g = np.linspace(0, 1, 2560)[:, None, None]; cv[:] = (30, 10, 60) + g * np.array([40, 25, 70]); n = cv2.resize(NOI, (1440, 2560)); cv *= (.5 + 1.1 * n)[..., None]
def paste(src, al, x, y, s, flip=False):
    global cv
    if flip: src, al = src[:, ::-1], al[:, ::-1]
    S = cv2.resize(src, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); A = cv2.resize(al, (S.shape[1], S.shape[0]))[..., None]
    x0, y0 = int(x - S.shape[1] / 2), int(y - S.shape[0] / 2); X0, Y0 = max(0, x0), max(0, y0); X1, Y1 = min(1440, x0 + S.shape[1]), min(2560, y0 + S.shape[0])
    s_, a_ = S[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0], A[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0]; cv[Y0:Y1, X0:X1] = cv[Y0:Y1, X0:X1] * (1 - a_) + s_ * a_
def head(x0, y0, x1, y1, ex, ey, rx, ry):
    sl = np.s_[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]; al = a[sl].copy(); k, l = al.shape
    m = np.zeros_like(al); cv2.ellipse(m, (int(ex * l), int(ey * k)), (int(rx * l), int(ry * k)), 0, 0, 360, 1, -1); return im[sl].copy(), al * cv2.GaussianBlur(m, (0, 0), 7)
IL = head(.15, .185, .33, .46, .42, .5, .42, .52); OL = head(0, .265, .2, .53, .42, .5, .46, .52)
s = .64; Y = 1330
R = [(OL, 60, Y - 110, .66, 0), (OL, 190, Y - 160, .66, 0), (OL, 1392, Y - 60, .62, 1), (OL, 1290, Y - 110, .66, 1), (IL, 1195, Y - 230, .66, 1)]
for (src, al), x, y, sc, fl in R: paste(src, al, x, y, sc, fl)
E_ = a.copy(); xs = np.linspace(0, 1, w)[None]; ys = np.linspace(0, 1, h)[:, None]
E_ *= np.clip(xs / .06, 0, 1) ** .5 * np.clip((1 - xs) / .06, 0, 1) ** .5 * np.clip((1 - ys) / .1, 0, 1)
paste(im, E_, 720, Y + 60, s)
cv2.imwrite('ten.jpg', np.clip(cv, 0, 255).astype(np.uint8), [1, 92])
