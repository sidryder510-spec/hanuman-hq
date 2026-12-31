// Shared stage helpers for the January leather reels: timing curves, walls, streets, labels, and the film engine.
import * as L from './lib.mjs'; import * as M from './lib2.mjs'; import * as S0 from './scene.mjs';
const {g, at, P, C, D, key, noise, rnd, holes, INK, HOLE, RED, VER, OCH, GOLD, GRN, RAW} = L, l = L.L, {sin, cos, abs, max, min, exp, PI} = Math;
export const {cam, Clouds, lampH, arch, fl, words, talk} = S0;
export const bl = (t, s = 0) => { const p = 2.7 + 0.6 * rnd(s), u = (t + s * 0.83) % p; return u < 0.16 ? sin(u / 0.16 * PI) : 0; };
export const imp = (t, a, k = 6, w = 16) => t < a ? 0 : exp(-(t - a) * k) * cos((t - a) * w), wind = (t, a, d = 0.32) => key(t, [[a - 0.16, 0], [a, -0.22], [a + d * 0.55, 1.12, 'out'], [a + d, 1]]);
export const out = (t, a, b) => key(t, [[a, 0], [b, 1, 'out']]), ss = (t, a, b) => key(t, [[a, 0], [b, 1]]), pop = (t, a, d = 0.35) => max(0.001, key(t, [[a, 0], [a + d, 1, 'back']]));
export const shk = (t, a, d, k) => t < a ? [0, 0] : [k * noise(t * 24, 3) * exp(-(t - a) * 3 / d), k * noise(t * 24, 8) * exp(-(t - a) * 3 / d)];
export const panel = (c, pat = 'pflo', w = 0) => P('M-300 -300 H1380 V2200 H-300Z', c, {pat, w});
export const floor = (c, y = 1660, pat = 'pdot') => P(`M-300 ${y} H1380 V2300 H-300Z`, c, {pat, w: 8}) + P(`M-300 ${y - 20} H1380 V${y + 28} H-300Z`, GOLD, {w: 6});
export const wall = (c, pat = 'pdia', c2 = OCH, y = 1660) => panel(c, pat) + floor(c2, y);
export const rays = (x, y, t, c = '#ffd98a', n = 14) => g(at(x, y, t * 6), Array.from({length: n}, (_, i) => `<path transform="rotate(${i * 360 / n})" d="M0 0 L-90 -1900 H90Z" fill="${c}"/>`).join(''));
export const disc = (x, y, r, c = '#ffd98a') => C(x, y, r, c) + holes(`M${x} ${y - r + 20} A${r - 20} ${r - 20} 0 1 1 ${x - 0.1} ${y - r + 20}`, 15, 40);
export const tag = (s, t, a, b, w, x = 40, y = 250) => { const k = pop(t, a, 0.3) * (1 - ss(t, b - 0.15, b)); return k < 0.02 ? '' : g(at(x + w, y, -2 + 1.2 * noise(t, 5), k), M.plaque(w, 50, '#5a1a0c'), words(s, 0, 20, 58)); };
export const tag2 = (s1, s2, t, a, b, w, right = [], y = 262, x = right.some(([p, q]) => t >= p && t < q) ? 1080 - 34 - 2 * w * 0.86 : 34) => { const k = pop(t, a, 0.3) * (1 - ss(t, b - 0.15, b)); return k < 0.02 ? '' : g(at(x + w * 0.86, y, -2 + 1.2 * noise(t, 5), k * 0.86), M.plaque(w, 74, '#5a1a0c'), words(s1, 0, -8, 50), words(s2, 0, 48, 50)); };
export const clip = (id, d, inside) => `<clipPath id="${id}"><path d="${d}"/></clipPath>` + g(`scale(1)" clip-path="url(#${id})`, inside);
export const num = (n, x, y, h) => words(n, x, y + h * 0.36, h);
const hut = (i) => { const c = ['#e8a860', '#d98a4a', '#efc07a', '#c9744a'][i % 4], r = [VER, '#8a4a1c', '#a8480f', '#7a5a2a'][i % 4]; return P('M-190 0 V-250 H190 V0Z', c, {pat: 'pdot', po: 0.7, w: 8}) + P('M-56 0 V-150 C-56 -200 56 -200 56 -150 V0Z', '#5a2410', {w: 6}) + P('M-250 -230 C-150 -300 -80 -400 0 -440 C80 -400 150 -300 250 -230Z', r, {pat: 'plin', w: 8}) + P('M104 -180 H160 V-116 H104Z', '#ffe6b0', {w: 5}); };
// a village street sliding past a runner at v px/s
export const street = (t, v, y = 1280, sky = '#8fd8d0', land = '#d9a24e') => { const W = 520, n = 6, row = (k, w, f) => Array.from({length: n}, (_, i) => f(((i * w - t * v * k) % (n * w) + n * w) % (n * w) - w, i)).join('');
  return P('M-300 -300 H1380 V2200 H-300Z', sky, {pat: 'pcre', po: 0.35, w: 0}) + Clouds(t, v * 0.08 + 20, [[100, 330, 0.8, 1, '#f6e6c8'], [900, 480, 0.7, 1.2, '#f6e6c8']]) + row(0.22, 420, (x, i) => P(`M${x - 260} ${y} C${x - 140} ${y - 260 - 60 * (i % 2)} ${x + 140} ${y - 260 - 60 * (i % 2)} ${x + 260} ${y}Z`, i % 2 ? '#5aa04a' : '#74b456', {pat: 'plin', po: 0.6, w: 7})) + row(0.5, W, (x, i) => g(at(x, y + 16, 0, 1.0), hut(i))) + P(`M-300 ${y} H1380 V2300 H-300Z`, land, {pat: 'pdot', po: 0.6, w: 8}) + row(1, 300, (x, i) => l(`M${x} ${y + 90 + 130 * (i % 3)} h${90 + 60 * (i % 2)}`, '#8a5418', 11)) + row(1.25, 430, (x, i) => g(at(x, y + 530 + 40 * (i % 2), 0, 0.9), P('M-90 40 C-120 -50 -60 -120 -30 -60 C-16 -150 46 -140 38 -60 C80 -110 120 -30 90 40Z', GRN, {pat: 'plin', w: 7}))); };
export const streak = (t, n = 9, c = HOLE) => Array.from({length: n}, (_, i) => { const u = (rnd(i) + t * (2.2 + rnd(i + 5))) % 1, y = 260 + 1300 * rnd(i + 30); return l(`M${1300 - 1700 * u} ${y} h${160 + 180 * rnd(i + 9)}`, c, 9, 'stroke-opacity="0.75"'); }).join('');
export const follow = (t, a) => g(at(495, 1446, 0, pop(t, a, 0.35)), M.plaque(400, 132, t > a + 0.75 ? GRN : RED), words('YugYogii को', 0, -40, 76), words('फ़ॉलो कीजिए', 0, 88, 100));
const W = [1, 1, 1];
export const film = (SHOTS, tags = () => '', extra = () => 0) => { const idx = (t) => { let i = 0; while (i < SHOTS.length - 1 && SHOTS[i + 1][0] <= t + 1e-6) i++; return i; };
  return {body: (t) => { const i = idx(t), a = SHOTS[i][0], z = i === 0 || SHOTS[i][3]?.nocut ? 1 : 1 + 0.05 * (1 - out(t, a, a + 0.3)); return (z === 1 ? SHOTS[i][1](t) : g(`translate(540 900) scale(${z.toFixed(4)}) translate(-540 -900)`, SHOTS[i][1](t))) + tags(t); },
    lamps: (t) => { const i = idx(t), [x, y, p = 1.2, w = 800, c = W] = SHOTS[i][2] || [540, 860]; return [[x, y, (p + extra(t)) * fl(t, 6), w, 0.3], ...(w > 700 ? [] : [[540, 1350, 0.25 * fl(t, 8), 440, 0.2]]), {c}]; }}; };
