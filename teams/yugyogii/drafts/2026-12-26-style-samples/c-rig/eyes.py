"""His eyes, drawn over the head picture: iris moves, lids close. gaze (-1..1, -1..1), lid 0 open .. 1 shut (below 0 = wide)."""
import cv2, numpy as np
E = [([(634, 1323), (637, 1310), (643, 1302), (652, 1295.5), (660, 1293), (670, 1294), (680, 1297.5), (690, 1308), (697, 1318.5)], [(685, 1319), (665, 1322), (645, 1323.5)], (663, 1308), (24, 34, 118)),
     ([(770, 1318), (776, 1305), (784, 1299), (795, 1297.5), (805, 1300.5), (815, 1308.5), (824, 1318)], [(812, 1321.5), (800, 1324.5), (788, 1323), (778, 1320.5)], (793, 1310), (66, 86, 196))]
Q = 4
def draw(im, gaze=(0, 0), lid=0.):
    o = im.copy()
    for up, lo, c, skin in E:
        x0, y0, x1, y1 = c[0] - 48, c[1] - 34, c[0] + 48, c[1] + 34; P = lambda L: np.int32((np.array(L, np.float32) - (x0, y0)) * Q * 16); w, h = (x1 - x0) * Q, (y1 - y0) * Q
        big = cv2.resize(im[y0:y1, x0:x1], (w, h), interpolation=cv2.INTER_CUBIC).astype(np.float32); hole = np.zeros((h, w), np.uint8); cv2.fillPoly(hole, [P(up + lo)], 255, cv2.LINE_AA, 4); hole = cv2.GaussianBlur(cv2.erode(hole, np.ones((3, 3))), (0, 0), 1.6)[..., None] / 255.
        u = np.linspace(-1, 1, w)[None, :, None]; v = np.linspace(-1, 1, h)[:, None, None]; ball = np.array([226, 240, 250.]) * np.clip(1.02 - .34 * np.clip(-u - .15, 0, 1) - .10 * np.clip(u - .4, 0, 1) - .42 * np.clip(-v - .12, 0, 1), .3, 1)
        ix, iy = (c[0] - x0 + gaze[0] * 12) * Q, (c[1] - y0 + gaze[1] * 5) * Q; I = np.zeros((h, w), np.float32); cv2.circle(I, (int(ix), int(iy)), int(13 * Q), 1, -1, cv2.LINE_AA); ball = np.broadcast_to(ball, (h, w, 3)) * (1 - I[..., None]) + np.array([14, 14, 20.]) * I[..., None]
        R = np.zeros((h, w), np.float32); cv2.circle(R, (int(ix), int(iy)), int(9.5 * Q), 1, int(3 * Q), cv2.LINE_AA); ball = ball + np.array([14, 30, 58.]) * R[..., None]; G = np.zeros((h, w), np.float32); cv2.ellipse(G, (int(ix + 3.5 * Q), int(iy - 5 * Q)), (int(2.6 * Q), int(3.2 * Q)), 0, 0, 360, 1, -1, cv2.LINE_AA); ball = ball * (1 - G[..., None]) + 255 * G[..., None]
        big = big * (1 - hole) + ball * hole
        if lid > .02:  # upper lid comes down over the eye, lash line on its edge
            a = np.array(up, np.float32); xs = np.linspace(a[0, 0], a[-1, 0], 40); t = np.interp(xs, a[:, 0], a[:, 1]); b = np.array([up[0]] + lo[::-1] + [up[-1]], np.float32); d = np.interp(xs, b[:, 0], b[:, 1]) + 1; e = t + (d - t) * min(lid, 1); m = np.zeros((h, w), np.uint8)
            cv2.fillPoly(m, [P(np.r_[np.c_[xs, t - 3], np.c_[xs, e][::-1]])], 255, cv2.LINE_AA, 4); m = cv2.GaussianBlur(m, (0, 0), 1.5)[..., None] / 255.; sh = np.clip(.82 + .3 * (v + .3), .7, 1.05); big = big * (1 - m) + np.array(skin, np.float32) * sh * m; cv2.polylines(big, [P(np.c_[xs, e])], False, (8, 6, 22), int(2.6 * Q), cv2.LINE_AA, 4)
        o[y0:y1, x0:x1] = np.clip(cv2.resize(big, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA), 0, 255)
    return o
if __name__ == '__main__':
    im = cv2.resize(cv2.imread('/home/claude/w/b/fx/gd0.jpg'), (1440, 2560)); cv2.imwrite('/home/claude/w/b/o.jpg', np.hstack([cv2.resize(draw(im, g, l)[1220:1360, 600:870], None, fx=1.45, fy=1.45) for g, l in (((0, 0), 0), ((.9, 0), 0), ((-.9, .2), .3), ((0, .4), .6), ((0, 0), 1))]))
