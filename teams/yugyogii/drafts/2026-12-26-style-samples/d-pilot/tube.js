// Easing, key frames and tapered tubes shared by the cast and the rig.
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const mix = (a, b, x) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * x) : a + (b - a) * x;
export const E = {
  io: (x) => x * x * (3 - 2 * x), out: (x) => 1 - Math.pow(1 - x, 3), in: (x) => x * x * x, lin: (x) => x, hold: () => 0,
  back: (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2), // lands, goes past, settles
  snap: (x) => 1 - Math.pow(1 - x, 5),
};
// key(t, [[time, value, ease into it], ...]); values are numbers or arrays
export const key = (t, ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const [a, v] = ks[i - 1], [b, w, e] = ks[i]; return mix(v, w, E[e || 'io']((t - a) / (b - a))); } return ks[ks.length - 1][1]; };
// ---------- tubes ----------
const quad = (a, c, b, x) => mix(mix(a, c, x), mix(c, b, x), x);
export const cline = (S, El, Wr, r = 0.42) => { // shoulder, elbow, wrist to a soft-cornered centre line
  const a = mix(El, S, r), b = mix(El, Wr, r), o = []; for (let i = 0; i <= 5; i++) o.push(mix(S, a, i / 5)); for (let i = 1; i <= 8; i++) o.push(quad(a, El, b, i / 8)); for (let i = 1; i <= 5; i++) o.push(mix(b, Wr, i / 5)); return o; };
export const tube = (p, w, u0 = 0, u1 = 1, grow = 0, cap = 1) => { // w = [[u, half width], ...]
  const len = [0]; for (let i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const tot = len[len.length - 1];
  const at = (u) => { const s = cl(u) * tot; let i = 1; while (i < len.length - 1 && len[i] < s) i++; return mix(p[i - 1], p[i], (s - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])); };
  const n = 14, L = [], R = []; let first, last;
  for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n, c = at(u), a = at(u - 0.03), b = at(u + 0.03), g = Math.atan2(b[1] - a[1], b[0] - a[0]), h = key(u, w.map((q) => [q[0], q[1], 'lin'])) + grow; L.push([c[0] - Math.sin(g) * h, c[1] + Math.cos(g) * h]); R.push([c[0] + Math.sin(g) * h, c[1] - Math.cos(g) * h]); if (!i) first = h; last = h; }
  const f = (q) => q.map((v) => v.toFixed(1)).join(' '), arc = (h, q) => cap ? `A${h.toFixed(1)} ${h.toFixed(1)} 0 0 0 ${f(q)}` : `L${f(q)}`;
  return `M${f(L[0])} L${L.slice(1).map(f).join(' L')} ${arc(last, R[n])} L${R.slice(0, n).reverse().map(f).join(' L')} ${arc(first, L[0])}Z`;
};
