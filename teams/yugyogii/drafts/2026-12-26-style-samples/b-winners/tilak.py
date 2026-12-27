"""Give every shot the same forehead marks: three ash stripes for Ravana, a U around Lakshman's red mark (fact-check fix)."""
import cv2, numpy as np
def L(n):
    im = cv2.imread(f'src/{n}.jpg'); return cv2.resize(im, (1440, round(im.shape[0] * 1440 / im.shape[1])), interpolation=cv2.INTER_LANCZOS4)
def paint(im, lines, w, col):
    m = np.zeros(im.shape[:2], np.float32)
    for p in lines: cv2.polylines(m, [np.int32(np.array(p) * 8)], False, 1, w, cv2.LINE_AA, 3)
    m = cv2.GaussianBlur(m, (0, 0), max(1, w / 9)); lum = cv2.GaussianBlur(im.max(2).astype(np.float32), (0, 0), 14) / 200
    c = np.array(col, np.float32) * np.clip(.35 + .7 * lum, .35, 1)[..., None]; a = (.93 * m)[..., None]
    return (im * (1 - a) + c * a).astype(np.uint8)
def curve(x0, y0, x1, y1, sag, n=20): t = np.linspace(0, 1, n); return np.stack([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - sag * 4 * t * (1 - t)], 1)
R = {'arrow': (727, 838, 78, 25, None), 'arrow_open': (727, 838, 78, 25, None), 'ravana_ref_up': (775, 1052, 98, 33, (775, 1062, 46, 104)), 'ten_b': (747, 1232, 62, 20, (747, 1250, 32, 66)), 'ten_a': (749, 1234, 60, 20, (749, 1250, 32, 68)), 'wide': (733, 711, 26, 9, (733, 716, 13, 32))}
if __name__ != "__main__": R = {}
for n, (x, y, hw, sp, bad) in R.items():
    im = L(n)
    if bad: m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, bad[:2], bad[2:], 0, 0, 360, 255, -1); im = cv2.inpaint(im, m, 7, cv2.INPAINT_TELEA)
    im = paint(im, [curve(x - hw, y + k * sp + hw * .1, x + hw, y + k * sp + hw * .1, hw * .12) for k in (-1, 0, 1)], max(3, int(sp * .42)), (214, 224, 232))
    cv2.circle(im, (x, int(y)), max(3, int(sp * .42)), (30, 30, 175), -1, cv2.LINE_AA); cv2.imwrite(f'out/{n}.jpg', im, [1, 95])
im = L('two'); m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, (1147, 1391), (62, 26), -10, 0, 360, 255, -1); im = cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA)
im = paint(im, [curve(1112 + 27 * k, 1378 - 4 * k, 1120 + 27 * k, 1414 - 1 * k, 0) for k in range(3)], 9, (214, 224, 232)); cv2.imwrite('out/two.jpg', im, [1, 95])
im = L('lakshman_ref_up'); im = paint(im, [np.array([(852, 800), (854, 880), (862, 940), (882, 968), (904, 940), (914, 880), (916, 800)])], 10, (205, 235, 248)); cv2.imwrite('out/lakshman_ref_up.jpg', im, [1, 95])
