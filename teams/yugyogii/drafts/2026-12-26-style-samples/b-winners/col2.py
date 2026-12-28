from col import *
from fix import lift
K = 3.0  # notes read on a 480 wide view
def lines(shape, segs, b=6):
    m = np.zeros(shape, np.uint8)
    for x0, y0, x1, y1, w in segs: cv2.line(m, (int(x0 * K), int(y0 * K)), (int(x1 * K), int(y1 * K)), 255, int(w * K))
    return cv2.GaussianBlur(m, (0, 0), b)[..., None].astype(np.float32) / 255
# power: ten-head close-up in front of the fan of arms
g = load('out/gloryt_a.jpg').astype(np.float32); g = cam(np.clip(g, 0, 255).astype(np.uint8), 1.22, .5, .43); g = cv2.resize(g, (1440, 2560), interpolation=cv2.INTER_CUBIC).astype(np.float32)
t = load('ten.jpg'); hv = cv2.cvtColor(cv2.GaussianBlur(t, (0, 0), 2), cv2.COLOR_BGR2HSV); hh = hv[..., 0].astype(int)
key = ((hh > 150) & (hh < 174) & (hv[..., 1] > 110)).astype(np.uint8); key = cv2.morphologyEx(key, cv2.MORPH_OPEN, np.ones((7, 7))); a = 1 - key
yy_, xx_ = np.mgrid[0:2560, 0:1440]; u, v = xx_ / 1440, yy_ / 2560
body = (((u - .5) / .20) ** 2 + ((v - .56) / .20) ** 2 < 1) | (((u - .5) / .33) ** 2 + ((v - .78) / .11) ** 2 < 1); heads = v < .575
a = a * (body | heads) * (v > .33); n, lab, st, _ = cv2.connectedComponentsWithStats(a.astype(np.uint8)); a = np.isin(lab, [k for k in range(1, n) if st[k, 4] > 9000]).astype(np.float32); a = cv2.GaussianBlur(cv2.erode(a, np.ones((5, 5))), (0, 0), 3) * np.clip((.83 - v) / .06, 0, 1).astype(np.float32)
om = np.zeros((640, 360), np.uint8); cv2.ellipse(om, (171, 204), (66, 34), 0, 0, 360, 1, -1); gs = cv2.inpaint(cv2.resize(np.clip(g, 0, 255).astype(np.uint8), (360, 640), interpolation=cv2.INTER_AREA), om, 5, cv2.INPAINT_TELEA)
om = cv2.GaussianBlur(cv2.resize(om.astype(np.float32), (1440, 2560)), (0, 0), 8)[..., None]; g = g * (1 - om) + cv2.resize(gs, (1440, 2560), interpolation=cv2.INTER_CUBIC) * om
C = g.copy(); paste(C, t.astype(np.float32), a, 720, 1040, .60)
cv2.imwrite('col_glory.jpg', np.clip(C, 0, 255), [1, 92])
# lying: the exact ten-head picture gets the extra arms of the other try
A_, B_ = [cv2.resize(cv2.imread(f'src/{n}.jpg'), (1440, 2560)).astype(np.float32) for n in ('wideh_a', 'wideh_b')]
m = lines((2560, 1440), [(100, 215, 170, 290, 34), (30, 275, 125, 345, 34), (12, 325, 95, 378, 34), (385, 215, 325, 290, 34), (447, 270, 365, 350, 34)])
D = B_ * (1 - m) + A_ * m
D2 = np.array(B_); M = cut(B_.astype(np.uint8), (.1, .22, .9, 1), [(.5, .42, .08, .08), (.5, .55, .14, .1), (.5, .75, .12, .12), (.2, .47, .03, .03), (.25, .42, .03, .03), (.3, .38, .03, .03), (.39, .34, .03, .03), (.63, .32, .03, .03), (.7, .4, .03, .03), (.74, .43, .03, .03), (.77, .47, .03, .03)])[..., None]
D = D * (1 - M) + D2 * M; cv2.imwrite('wide2_raw.png', np.clip(D, 0, 255).astype(np.uint8)); cv2.imwrite('col_wide2.jpg', lift(np.clip(D, 0, 255).astype(np.uint8), .62), [1, 92])
cv2.imwrite('t.jpg', np.hstack([cv2.resize(cv2.imread(f), (600, 1067)) for f in ('col_glory.jpg', 'col_wide2.jpg')]))
