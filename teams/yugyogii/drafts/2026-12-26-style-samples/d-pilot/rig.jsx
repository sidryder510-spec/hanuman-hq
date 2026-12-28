// Acting rig: whole bodies drawn as bending shapes. A body is one curve from neck to hem, every garment path is bent
// along it, limbs are tapered tubes with rounded elbows, and cloth, hair and side heads trail behind the motion.
// Everything is a pure function of t, so frames can be rendered in any order.
import React from 'react';
import {id, cl, St, Riv, Gem, At, RavanHead} from './base.jsx';
import {Paw, KauHead, DasHead, SumHead, BraHead, Sword, Veil, Garland} from './cast.jsx';
import {tube, cline as line, key, E, mix} from './tube.js';
export {tube, key, E};
const D = Math.PI / 180;
export const wob = (t, f, a, p = 0) => a * Math.sin(t * f * 6.283 + p);
export const ring = (t, at, f = 3.2, d = 5) => t < at ? 0 : Math.sin((t - at) * f * 6.283) * Math.exp(-(t - at) * d); // a hit that rings out

// ---------- the bend ----------
// b = {x, y: hip; lean: degrees at the hip; curve: extra by the neck; tail: extra by the hem; H: hip to neck; T: hip to hem}
export const spine = (b, y) => { // y < 0 is up the back, y > 0 down the skirt; returns [x, y, angle in radians]
  const H = b.H || 400, T = b.T || 640, n = 10; let x = b.x, z = b.y, a = b.lean * D; const L = y < 0 ? H : T, k = (y < 0 ? b.curve || 0 : -(b.tail || 0)) * D, q = y / n;
  for (let i = 0; i < n; i++) { const s = Math.abs(y) * (i + 0.5) / n / L; a = b.lean * D + k * (y < 0 ? s : Math.pow(s, 1.3)); x -= Math.sin(a) * q; z += Math.cos(a) * q; }
  a = b.lean * D + k * Math.abs(y) / L; return [x, z, a];
};
export const put = (b, x, y) => { const [sx, sy, a] = spine(b, y); return [sx + Math.cos(a) * x, sy + Math.sin(a) * x]; };
export const bend = (b, d) => { let i = 0, px; return d.replace(/-?\d+(\.\d+)?/g, (m) => { if (i++ % 2 === 0) { px = +m; return ''; } const [x, y] = put(b, px, +m); return `${x.toFixed(1)} ${y.toFixed(1)}`; }); }; // absolute M L Q C only

// two bones: never pops when over-reached, the arm stretches a little instead
export const ik = (S, W, l1, l2, dir) => { const dx = W[0] - S[0], dy = W[1] - S[1], d = Math.max(20, Math.hypot(dx, dy)), k = Math.max(1, d / (l1 + l2) / 0.985), a = l1 * k, b = l2 * k, g = Math.atan2(dy, dx) + dir * Math.acos(cl((a * a + d * d - b * b) / (2 * a * d), -1, 1)); return [S[0] + Math.cos(g) * a, S[1] + Math.sin(g) * a]; };
const LW = [[0, 46], [0.3, 43], [0.55, 37], [0.8, 32], [1, 26]];
export const Limb = ({nohand, S, W, dir = 1, l1 = 235, l2 = 225, c, sleeve, sl = 0.4, trim = 1, pose = 'open', f = 1, rot = 0, hs = 0.8, held, bangle, w = LW, el, ra}) => { // rot is relative to the forearm
  const e = el || ik(S, W, l1, l2, dir), p = line(S, e, W), fa = Math.atan2(W[1] - e[1], W[0] - e[0]) / D, arm = tube(p, w), g = w.map(([u, h]) => [u, h]);
  return <g>
    <path d={tube(p, w, 0, 1, 9)} transform="translate(-8 13)" fill="#0c0410" opacity="0.2" />
    <g transform={`translate(${W[0]} ${W[1]}) rotate(${ra !== undefined ? ra : fa + rot}) scale(${hs})`}>{held && held.back}{!nohand && <Paw pose={pose} skin={c.skin} dark={c.dark} f={f} />}{held && held.front}</g>
    <path d={arm} fill={c.skin} stroke={c.dark} strokeWidth="6" strokeLinejoin="round" />
    <path d={tube(p, g.map(([u, h]) => [u, h * 0.3]), 0.02, 0.96)} transform="translate(-9 9)" fill="#000" opacity="0.1" />
    {sleeve && <g><path d={tube(p, [[0, 52], [sl, 54]], 0, sl, 0, 0)} fill={sleeve} stroke="#00000066" strokeWidth="6" strokeLinejoin="round" /><circle cx={S[0]} cy={S[1]} r="50" fill={sleeve} /><path d={tube(p, [[0, 52], [sl, 54]], sl - 0.05, sl + 0.01, 4, 0)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /></g>}
    {!sleeve && trim && <path d={tube(p, w, 0.3, 0.37, 8, 0)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" />}
    {bangle ? [0.84, 0.885, 0.93].map((u, i) => <path key={u} d={tube(p, w, u, u + 0.032, 6, 0)} fill={i === 1 ? '#c4241a' : 'url(#gold)'} stroke="#8a5a14" strokeWidth="3" />) : <path d={tube(p, w, 0.84, 0.95, 7, 0)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" />}
  </g>;
};
// cloth or hair: each link hangs where its root was a moment ago, pushed by wind and gravity
export const Ribbon = ({root, t, n = 9, seg = 60, wind = [0, 1], lag = 0.035, w0 = 40, w1 = 60, wave = 18, f = 1.6, c, edge, k = 0}) => {
  const a = Math.hypot(...wind), d = [wind[0] / a, wind[1] / a], p = Array.from({length: n}, (_, i) => { const r = root(t - i * lag), s = wave * (i / n) * Math.sin(t * f * 6.283 - i * 0.75 + k); return [r[0] + d[0] * seg * i - d[1] * s, r[1] + d[1] * seg * i + d[0] * s]; }), w = [[0, w0], [1, w1]];
  return <g><path d={tube(p, w, 0, 1, 0, 0)} fill={c} stroke="#00000055" strokeWidth="6" strokeLinejoin="round" />{edge && <path d={tube(p, w, 0.93, 1, 3, 0)} fill={edge} stroke="#8a5a14" strokeWidth="4" />}<path d={'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join(' L')} fill="none" stroke="#000" strokeOpacity="0.13" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>;
};

// ---------- who wears what ----------
export const C = {
  rav: {skin: '#8c76a6', dark: '#5a4672', robe: '#7a1230', cloth: '#d8942a', low: '#c9761f', sleeve: '#7a1230', w: 205, H: 400},
  kau: {skin: '#edb98b', dark: '#a7653b', robe: '#17877e', cloth: '#e8b53a', low: '#17877e', sleeve: '#17877e', w: 128, H: 350, fem: 1},
  das: {skin: '#dca070', dark: '#925a35', robe: '#f3ead6', cloth: '#b9302a', low: '#f3ead6', sleeve: '#f3ead6', w: 180, H: 390},
  sum: {skin: '#c98f62', dark: '#7d5030', robe: '#7f93b8', cloth: '#e9e2d0', low: '#e9e2d0', sleeve: '#7f93b8', w: 175, H: 380},
  bra: {skin: '#e9a566', dark: '#a86430', robe: '#e9a566', cloth: '#f0c04a', low: '#e0662a', w: 190, H: 390, bare: 1},
};
const HEAD = {rav: RavanHead, kau: KauHead, das: DasHead, sum: SumHead, bra: BraHead};
// shirt + sash + skirt, all bent along b. legs: draws a tunic only to the thigh, the legs come separately
const FOOT = 'M-40 -60 L40 -60 C44 10 40 60 70 96 C84 124 40 140 -10 132 C-44 126 -46 80 -40 -60Z';
export const Body = ({b, who, legs, face = 1, hem = 1, feet}) => {
  const c = C[who], w = c.w, H = c.H, T = b.T || 640, B = {...b, H, T}, q = id('bd'), h = c.fem ? 112 : w * 0.72, wa = c.fem ? 78 : w * 0.66, lo = legs ? 170 : T, hw = legs ? h * 1.22 : (c.fem ? 215 : 250) * hem;
  const top = `M-46 ${-H - 30} C-60 ${-H + 14} ${-w * 0.7} ${-H + 16} ${-w} ${-H + 62} C${-w - 14} ${-H + 150} ${-wa - 12} ${-H * 0.42} ${-wa} ${-H * 0.26} C${-wa} ${-H * 0.1} ${-h} -20 ${-h} 30 L${h} 30 C${h} -20 ${wa} ${-H * 0.1} ${wa} ${-H * 0.26} C${wa + 12} ${-H * 0.42} ${w + 14} ${-H + 150} ${w} ${-H + 62} C${w * 0.7} ${-H + 16} 60 ${-H + 14} 46 ${-H - 30}Z`;
  const low = `M${-wa} ${-H * 0.2} C${-h - 10} -10 ${-h - 16} ${lo * 0.3} ${-hw} ${lo} C${-hw * 0.4} ${lo + 26} ${hw * 0.4} ${lo + 26} ${hw} ${lo} C${h + 16} ${lo * 0.3} ${h + 10} -10 ${wa} ${-H * 0.2}Z`;
  const D1 = (d) => bend(B, d);
  return <g>
    {feet && !legs && [-1, 1].map((s, i) => { const [x, y, a] = spine(B, T - 26), q = put(B, s * 78, T - 14); return <g key={s} transform={`translate(${q[0]} ${q[1]}) rotate(${a / D + feet[i]}) scale(${s * 0.9} 0.9)`}><path d={FOOT} fill={c.skin} stroke={c.dark} strokeWidth="6" strokeLinejoin="round" /><path d="M-42 -4 L44 -4 L44 22 L-42 22Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /><path d="M28 122 l-6 -16 M46 116 l-7 -15 M10 126 l-4 -16" stroke={c.dark} strokeWidth="4" fill="none" /></g>; })}
    <path d={D1(top) + D1(low)} transform="translate(-20 18)" fill="#0c0410" opacity="0.2" />
    <path d={D1(low)} fill={c.low} stroke="#00000066" strokeWidth="6" strokeLinejoin="round" />
    <clipPath id={q}><path d={D1(low)} /></clipPath>
    <g clipPath={`url(#${q})`}><path d={D1(`M${-h - 60} -90 C${-h * 0.5} ${lo * 0.3} ${-hw * 0.7} ${lo * 0.7} ${-hw * 0.55} ${lo + 60} L${-hw - 120} ${lo + 60} Z`)} fill="#000" opacity="0.13" />
      {[-0.55, -0.2, 0.15, 0.5].map((x) => <path key={x} d={D1(`M${h * x * 0.7} -10 C${h * x} ${lo * 0.35} ${hw * x} ${lo * 0.6} ${hw * x * 1.1} ${lo}`)} stroke="#000" strokeOpacity="0.16" strokeWidth="8" fill="none" strokeLinecap="round" />)}
      <path d={D1(`M${-hw - 20} ${lo - 44} C${-hw * 0.4} ${lo - 18} ${hw * 0.4} ${lo - 18} ${hw + 20} ${lo - 44} L${hw + 20} ${lo - 6} C${hw * 0.4} ${lo + 20} ${-hw * 0.4} ${lo + 20} ${-hw - 20} ${lo - 6}Z`)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /></g>
    <path d={D1(top)} fill={c.robe} stroke={c.bare ? c.dark : '#00000066'} strokeWidth="6" strokeLinejoin="round" />
    <path d={D1(`M${-w} ${-H + 70} C${-w} ${-H * 0.5} ${-wa} ${-H * 0.4} ${-wa} ${-H * 0.2} L${-wa * 0.45} ${-H * 0.2} C${-wa * 0.5} ${-H * 0.5} ${-w * 0.6} ${-H * 0.6} ${-w * 0.62} ${-H + 40}Z`)} fill="#000" opacity="0.12" />
    <path d={D1(face > 0 ? `M${w * 0.3} ${-H + 8} C${w * 0.6} ${-H + 16} ${w * 0.85} ${-H + 30} ${w} ${-H + 62} C${w + 8} ${-H * 0.6} ${wa * 1.1} ${-H * 0.4} ${wa} ${-H * 0.16} L${-wa} ${-H * 0.02} C${-wa * 0.5} ${-H * 0.4} ${-w * 0.1} ${-H * 0.8} ${w * 0.3} ${-H + 8}Z` : `M${-w * 0.3} ${-H + 8} C${-w * 0.6} ${-H + 16} ${-w * 0.85} ${-H + 30} ${-w} ${-H + 62} C${-w - 8} ${-H * 0.6} ${-wa * 1.1} ${-H * 0.4} ${-wa} ${-H * 0.16} L${wa} ${-H * 0.02} C${wa * 0.5} ${-H * 0.4} ${w * 0.1} ${-H * 0.8} ${-w * 0.3} ${-H + 8}Z`)} fill={c.cloth} stroke="#00000055" strokeWidth="5" strokeLinejoin="round" />
    <path d={D1(face > 0 ? `M${w * 0.32} ${-H + 34} C${w * 0.05} ${-H * 0.7} ${-wa * 0.35} ${-H * 0.4} ${-wa * 0.78} ${-H * 0.08}` : `M${-w * 0.32} ${-H + 34} C${-w * 0.05} ${-H * 0.7} ${wa * 0.35} ${-H * 0.4} ${wa * 0.78} ${-H * 0.08}`)} stroke="#fff" strokeOpacity="0.55" strokeWidth="4" strokeDasharray="3 13" strokeLinecap="round" fill="none" />
    <path d={D1(`M${-wa - 10} ${-H * 0.25} C${-wa * 0.3} ${-H * 0.19} ${wa * 0.3} ${-H * 0.19} ${wa + 10} ${-H * 0.25} L${wa + 14} ${-H * 0.11} C${wa * 0.3} ${-H * 0.05} ${-wa * 0.3} ${-H * 0.05} ${-wa - 14} ${-H * 0.11}Z`)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" />
    <path d={D1(`M-52 ${-H - 60} L52 ${-H - 60} L56 ${-H + 20} C20 ${-H + 62} -20 ${-H + 62} -56 ${-H + 20}Z`)} fill={c.dark} />
    <path d={D1(`M${-w * 0.5} ${-H + 22} C${-w * 0.3} ${-H + 128} ${w * 0.3} ${-H + 128} ${w * 0.5} ${-H + 22}`)} stroke="#7a4a10" strokeWidth="32" fill="none" strokeLinecap="round" />
    <path d={D1(`M${-w * 0.5} ${-H + 22} C${-w * 0.3} ${-H + 128} ${w * 0.3} ${-H + 128} ${w * 0.5} ${-H + 22}`)} stroke="url(#gold)" strokeWidth="24" fill="none" strokeLinecap="round" />
    <path d={D1(`M${-w * 0.5} ${-H + 22} C${-w * 0.3} ${-H + 128} ${w * 0.3} ${-H + 128} ${w * 0.5} ${-H + 22}`)} stroke="#8a5a14" strokeWidth="4" strokeDasharray="4 12" fill="none" />
    {(() => { const [x, y] = put(B, 0, -H + 104); return <Gem x={x} y={y} r={17} c={c.fem ? '#c4241a' : '#1f9a58'} />; })()}
  </g>;
};
// head on a neck joint; sq > 0 stretches it, < 0 squashes it
export const OnNeck = ({b, who, hr = 0, sq = 0, up = 196, xo = 0, s = 1, children, ...p}) => { const c = C[who], [x, y, a] = spine({...b, H: c.H}, -c.H - 22), Hd = HEAD[who]; return <g transform={`translate(${x} ${y}) rotate(${a / D + hr}) scale(${s * (1 - sq * 0.5)} ${s * (1 + sq)}) translate(${xo} ${-up})`}>{children || <Hd {...p} />}</g>; };
export const shoulder = (b, who, side) => { const c = C[who]; return put({...b, H: c.H}, side * (c.w - 48), -c.H + 86); };
