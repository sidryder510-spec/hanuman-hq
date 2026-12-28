"""Mouth shapes for the recorded line, frame by frame at 30 fps from the start of the line (read off the sound: loudness, vowel colour, stops)."""
M, AA, EE, OO, A = 'm', 'aa', 'ee', 'oo', 'a'   # closed, wide open, teeth, round, half open
V = [(0, M), (2, A), (5, M), (7, EE), (8, A), (9.5, AA), (11, M), (12, M), (13.5, AA), (16, A), (18, EE), (19, A), (22, EE), (25, A), (27, M), (29, A), (31, M), (33, A), (35, EE), (37, OO), (39, EE), (42, A), (43.5, M), (45, A), (46.5, AA), (48, OO), (50, OO), (52, AA), (54.5, AA), (56, EE), (57.5, A), (59, EE), (60.5, M), (62, OO), (64, OO), (66, EE), (68, EE), (70, M), (72, A), (74, AA), (76, EE), (78, EE), (80, OO), (82, OO), (84, AA), (86, EE), (88, A), (90, M), (92, M), (93.5, EE), (95, AA), (97, A), (99, M)]
def shape(f):  # -> (from, to, 0..1)
    if f <= V[0][0]: return M, M, 0.
    for (a, x), (b, y) in zip(V, V[1:]):
        if f < b: return x, y, (f - a) / (b - a)
    return M, M, 0.
OPEN = dict(m=0., ee=.35, a=.5, oo=.45, aa=1.)
def jaw(f): x, y, k = shape(f); k = k * k * (3 - 2 * k); return OPEN[x] * (1 - k) + OPEN[y] * k
if __name__ == '__main__': assert shape(-5) == (M, M, 0.) and shape(200) == (M, M, 0.) and abs(jaw(13.5) - 1) < 1e-6; print('ok')
