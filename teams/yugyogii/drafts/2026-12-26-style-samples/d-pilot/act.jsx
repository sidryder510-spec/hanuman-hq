// The three acting scenes, drawn with rig.jsx: the kidnap, the wedding, the sword charge and the stop.
import React from 'react';
import {W, H, cl, lin, ss, out, shake, rnd, St, Soft, Embers, Lanka, Cam, At, Riv} from './base.jsx';
import {NOW, A, bl, Paw, Sky, Cloud, Bolt, Wave, Palm, Isle, Rays, Petals, Garland, Sword, Grip, RavProf, DasProf, Veil, Namaste} from './cast.jsx';
import {key, E, wob, ring, put, spine, bend, tube, ik, Limb, Ribbon, C, Body, OnNeck, shoulder} from './rig.jsx';
import {RavanHead} from './base.jsx';
const D = Math.PI / 180;
export const Heads = ({b, hr, t, s = 0.6, g = 104, ks = [-4, 5, -3, 4, -2, 3, -1, 2, 1], up = 196, arc = 5, prof, size = 1, ...p}) => <g>{ks.map((k) => { const l = t - Math.abs(k) * 0.03; return <OnNeck key={k} b={b(l)} who="rav" hr={hr(l) * 0.8} s={size} up={up}><At x={Math.sign(k) * (66 + g * Math.abs(k))} y={arc * k * k + 5 * Math.sin(t * 3 + k)} s={s} r={k * 4}><RavanHead simple lid={0.12 + bl(t, k + 9)} {...p} /></At></OnNeck>; })}</g>;
const Rain = ({t, sl = 60}) => <g>{Array.from({length: 26}, (_, i) => { const k = (rnd(i) + t * 1.7) % 1; return <path key={i} d={`M${rnd(i + 3) * (W + 300) - sl * 6 * k + 100} ${k * (H + 200) - 100} l${-sl * 0.6} 90`} stroke="#cfeaff" strokeWidth="5" strokeLinecap="round" opacity="0.35" />; })}</g>;
const Storm = ({t, v = 900}) => <g><Sky a="#160c2c" b="#7a2a4a" c="#2a1030" />{[[120, 260, 1.2, 0.4, '#3a2650'], [800, 520, 1.5, 0.5, '#4a2c5c'], [400, 980, 1.7, 0.7, '#3a2650'], [1000, 1300, 1.8, 0.8, '#52346a']].map(([x, y, s, q, c], i) => <Cloud key={i} x={((x - t * v * q) % 1900 + 1900) % 1900 - 400} y={y} s={s} c={c} />)}</g>;

// ---------- 1. he carries her off ----------
const pull = (t) => [[0.35, 0.7, 0.16], [1.2, 1.05, 0.17], [2.45, 1.25, 0.24], [3.4, 0.9, 0.16]].reduce((m, [c, a, w]) => m + a * Math.exp(-Math.pow((t - c) / w, 2)), 0); // she wrenches back, he drags her on
const kr = (t) => ({x: 735 + wob(t, 0.7, 14) + 22 * pull(t - 0.09), y: 1010 + wob(t, 0.9, 22), lean: 20 + wob(t, 0.8, 3) + 5 * pull(t - 0.09), curve: 8 - 10 * pull(t - 0.05), tail: -46 + wob(t, 1.3, 9, 1), T: 560});
const kh = (t) => -38 - 7 * pull(t - 0.12) + wob(t, 1.6, 2);
const kk = (t) => ({x: 360 - 14 * pull(t) + wob(t, 0.9, 8, 2), y: 1520 + wob(t, 0.8, 16, 1), lean: 2 - 10 * pull(t), curve: 12 - 18 * pull(t - 0.04), tail: -34 + wob(t, 2.1, 17, 2) - 16 * pull(t - 0.16), T: 560});
const kkh = (t) => -13 - 9 * Math.min(1, pull(t - 0.07)) + wob(t, 1.7, 3);
const Kidnap = ({t, close}) => {
  const b = kr(t), k = kk(t), pl = pull(t), S1 = shoulder(b, 'rav', -1), S2 = shoulder(b, 'rav', 1), h = [605 + 26 * pull(t - 0.05) - 26 * pl, 1010 + 10 * pl], KS = shoulder(k, 'kau', 1), KL = shoulder(k, 'kau', -1), W1 = [h[0] + 14, h[1] + 14], fr = [90 - 30 * pl + wob(t, 1.4, 12), 1330 - 90 * pl + wob(t, 1.1, 24, 1)];
  return <g>
    <Ribbon root={(q) => put({...kr(q), H: 400}, 120, -330)} t={t} n={11} seg={74} wind={[-1, 0.42]} w0={60} w1={150} wave={90} f={1.2} c="#a3541a" edge="url(#gold)" />
    <Limb S={S2} W={[965 + wob(t, 0.9, 12), 640 + wob(t, 0.8, 20)]} dir={1} c={C.rav} sleeve={C.rav.cloth} pose="open" rot={-10} f={-1} />
    <Heads b={kr} hr={kh} t={t} brow={1} sad={0.5} look={[-0.7, 0.3]} size={0.92} mouth={0.1 + 0.2 * pl} />
    <Body b={b} who="rav" feet={[20 + wob(t, 1.3, 14), 26 + wob(t, 1.3, 14, 1)]} />
    <OnNeck b={b} who="rav" hr={kh(t)} s={0.98} sq={0.03 * pl} brow={1} sad={0.7} look={[-0.75, 0.35]} turn={-0.8} lid={0.12 + 0.2 * pl + bl(t, 1)} mouth={0.3 + 0.35 * pl} />
    <Ribbon root={(q) => put({...kk(q), H: 350}, 30, -560)} t={t} n={12} seg={62} wind={[-1, -0.12]} w0={70} w1={130} wave={80} f={1.4} c="#c8374a" edge="url(#gold)" k={1} />
    {!close && <Limb S={KL} W={fr} dir={-1} l1={185} l2={185} c={C.kau} sleeve={C.kau.robe} pose="cup" rot={wob(t, 1.4, 10)} bangle hs={0.72} f={-1} />}
    <Body b={k} who="kau" face={-1} feet={[14 + wob(t, 3.1, 40), 20 + wob(t, 3.1, 40, 2.6)]} />
    <Limb S={KS} W={W1} dir={1} l1={185} l2={185} c={C.kau} sleeve={C.kau.cloth} pose="fist" bangle hs={0.66} rot={0} />
    <Limb S={S1} W={h} dir={1} c={C.rav} sleeve={C.rav.robe} pose="cup" rot={0} hs={0.8} />
    <g transform={`translate(${h[0] + 24} ${h[1] + 34}) rotate(${-38 - 6 * pl})`}><Grip skin={C.rav.skin} dark={C.rav.dark} k={0.8} /></g>
    <OnNeck b={k} who="kau" hr={kkh(t)} s={0.88} sq={0.05 * pl} up={186} fear={1} sad={1} brow={-0.9} lid={-0.05} look={[-0.2 + 0.6 * pl, 0.1]} mouth={0.7 + 0.3 * pl} turn={-0.4} mess veil={null} />
  </g>;
};
const Roofs = ({t}) => <g>{[[170, 1.0], [640, 1.25], [1010, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x - 70 * t} ${1960 + 60 * t}) scale(${s})`}><path d="M-170 200 V-40 H170 V200Z" fill="#5a3148" stroke="#2a1226" strokeWidth="8" /><path d="M-190 -40 C-190 -170 -60 -190 0 -300 C60 -190 190 -170 190 -40Z" fill="#8a4a4a" stroke="#2a1226" strokeWidth="8" /><path d="M0 -300 V-360" stroke="#f2b632" strokeWidth="12" strokeLinecap="round" /><path d="M-60 60 V0 Q0 -60 60 0 V60Z" fill="#ffc45a" /><St d="M-150 -50 C-140 -140 -40 -170 0 -250 C40 -170 140 -140 150 -50" /></g>)}</g>;
export const k1 = ({t}) => <g><Storm t={t} /><Bolt x={120} y={-60} o={t < 0.12 ? 1 : 1 - lin(t, 0.12, 0.4)} /><Roofs t={t} />
  <Cam z={0.93 + 0.03 * t} x={26 + wob(t, 0.8, 8)} y={26 + wob(t, 0.65, 14)} r={wob(t, 0.5, 1.4)} cy={960}><Kidnap t={t} /></Cam><Rain t={t} /></g>;
export const k1b = ({t}) => { const pl = pull(t), r = ss(t, 1.95, 2.35), [sx, sy] = shake(t, 2.6, 0.3, 16); return <g><Storm t={t} v={1300} /><Bolt x={90} y={-40} s={1.1} o={t > 2.6 && t < 2.72 ? 1 : t >= 2.72 ? 1 - lin(t, 2.72, 3.05) : 0} />
  <g transform={`translate(${540 + sx} ${800 + sy}) scale(${0.96 + 0.03 * (t - 1.95)}) rotate(-2) translate(-496 -858)`}><Kidnap t={t} /></g>
  <Rain t={t} /></g>; };

// ---------- 2. the garland ----------
const Bloom = ({x, y, r, c, k}) => <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${k * 40})`}><circle r={r} fill={c} stroke="#7a2a08" strokeWidth="4" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} transform={`rotate(${a})`} cx={r * 0.45} r={r * 0.4} fill="#fff" opacity="0.17" />)}<circle r={r * 0.3} fill="#000" opacity="0.2" /></g>;
const Chain = ({p, cs, r = 27}) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = L[L.length - 1], n = Math.max(3, Math.round(T / (r * 1.45))), o = []; let j = 1; for (let i = 0; i <= n; i++) { const s = T * i / n; while (j < L.length - 1 && L[j] < s) j++; const k = (s - L[j - 1]) / Math.max(1e-6, L[j] - L[j - 1]); o.push([p[j - 1][0] + (p[j][0] - p[j - 1][0]) * k, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * k]); } return <g>{o.map((q, i) => <Bloom key={i} x={q[0]} y={q[1]} r={r} c={cs[i % cs.length]} k={i} />)}</g>; };
const hang = (a, b, d, sw = 0, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, q = Math.pow(Math.sin(u * Math.PI), 0.62); return [a[0] + (b[0] - a[0]) * u + sw * q, a[1] + (b[1] - a[1]) * u + d * q]; });
export const Worn = ({b, who, d = 250, sw = 0, cs}) => { const c = C[who], B = {...b, H: c.H}, a = put(B, -c.w * 0.5, -c.H + 26), e = put(B, c.w * 0.5, -c.H + 26); return <Chain p={hang(a, e, d, sw)} cs={cs} />; };
const OR = ['#f08a1c', '#f08a1c', '#c4241a'], WH = ['#fff3d8', '#fff3d8', '#e8465a'];
const wd = (t) => ({x: 240 + key(t, [[0, 0], [0.3, -20], [0.8, 8], [1.25, 0], [1.75, 8]]), y: 1330, lean: key(t, [[0, 2], [0.3, -5], [0.8, 3], [1.25, 1], [1.75, 1]]), curve: key(t, [[0, 2], [0.3, -4], [0.8, 2], [1.25, 1], [1.75, 2]]), tail: wob(t, 0.5, 3)});
const wk = (t) => ({x: 866 + wob(t, 0.5, 4), y: 1345, lean: key(t, [[0, -1], [0.75, -3], [1.2, -4, 'out'], [1.8, -3]]), curve: key(t, [[0, -4], [0.75, -4], [1.2, -8, 'out'], [1.8, -4]]), tail: wob(t, 0.6, 4, 1)});
export const k2 = ({t: T}) => { const t = T - 64.85, b = wd(t), k = wk(t), kh = key(t, [[0, -3], [0.7, -5], [1.05, -9, 'out'], [1.65, 4], [2.1, 2]]), dh = key(t, [[0, 6], [0.3, 0], [0.85, 2], [1.3, 1], [1.8, 5]]) + wob(t, 0.6, 1.5);
  const N = spine({...k, H: 350}, -372), hd = [N[0] + Math.sin(N[2] + kh * D) * 190, N[1] - Math.cos(N[2] + kh * D) * 190]; // her head's centre
  // the near hand travels between the two heads, the far hand behind hers; the loop is wide enough to clear her face
  const NL = put({...k, H: 350}, -66, -322), NR = put({...k, H: 350}, 66, -322), rel = key(t, [[1.06, 0], [1.3, 1, 'out']]);
  const hL = key(t, [[0, [500, 1075]], [0.2, [488, 1105]], [0.6, [N[0] - 236, N[1] - 330], 'out'], [0.84, [N[0] - 296, N[1] - 120], 'in'], [1.06, [N[0] - 196, N[1] + 70], 'out']]), hR = key(t, [[0, [690, 1060]], [0.2, [680, 1090]], [0.6, [N[0] + 215, N[1] - 330], 'out'], [1.06, [N[0] + 190, N[1] + 60]]]);
  const gL = [hL[0] + (NL[0] - hL[0]) * rel, hL[1] + (NL[1] - hL[1]) * rel], gR = [hR[0] + (NR[0] - hR[0]) * rel, hR[1] + (NR[1] - hR[1]) * rel];
  const up = key(t, [[0, 0], [0.62, 1]]), dn = key(t, [[0.64, 0], [1.2, 1]]), off = key(t, [[1.08, 0], [1.5, 1, 'out']]), dp = 210 + 270 * up - 215 * dn;
  const sw = -60 * (Math.max(0, key(t - 0.05, [[0, 0], [0.4, 1], [0.7, 0]]))) + 46 * ring(t, 1.06, 1.5, 2.6);
  const S1 = shoulder(b, 'das', -1), S2 = shoulder(b, 'das', 1), W1 = [hL[0] + (392 - hL[0]) * off, hL[1] + (1120 - hL[1]) * off], W2 = [hR[0] + (436 - hR[0]) * off, hR[1] + (1100 - hR[1]) * off], smile = ss(t, 1.2, 1.7);
  const K1 = shoulder(k, 'kau', -1), K2 = shoulder(k, 'kau', 1), nm = [k.x - 20, 1230 - 14 * smile + wob(t, 0.8, 3)], EN = [S1[0] + 120 + 90 * up * (1 - off), 1165 - 60 * up * (1 - off)];
  const sky = <g><Sky a="#3a2a6a" b="#f08a4a" c="#7a3a5a" sun={[560, 640]} /><Palm x={40} y={1420} s={1.2} t={T} /><Palm x={1050} y={1400} s={1.2} t={T} flip k={2} /><Wave t={T} y={1290} a={14} l={150} c="#b8605a" /><Isle t={T} y={1370} dusk /></g>;
  return <g>{sky}<Petals t={T} n={34} /><Cam z={1.05 + 0.05 * t} cy={760} y={60} x={18}>
    <Ribbon root={(q) => put({...wk(q), H: 350}, 60, -520)} t={t} n={9} seg={66} wind={[0.42, 1]} w0={95} w1={135} wave={26} f={0.7} c="#c8374a" edge="url(#gold)" />
    {rel < 0.6 && <Chain p={hang(gR, gL, -30 - 50 * up + 70 * dn)} cs={WH} r={25} />}
    <Limb S={S2} W={W2} dir={1} l1={250} l2={240} c={C.das} sleeve={C.das.cloth} pose="fist" rot={-20} f={-1} />
        <Body b={k} who="kau" face={-1} />
    {t < 0.6 && <Chain p={hang(gL, gR, dp, sw)} cs={WH} r={27} />}
    <OnNeck b={k} who="kau" hr={kh} s={0.96} up={186} sq={-0.05 * Math.max(0, ring(t, 1.12, 2, 5))} married={t > 1.05} turn={-0.9} lid={key(t, [[0, 0.3], [0.6, 0.45], [1.0, 0.98], [1.3, 0.96], [1.6, 0.12]]) + bl(T, 4) * (t > 1.7 ? 0 : 0.3)} look={[-0.7, 0.35 - 0.5 * smile]} sad={-0.55 - 0.45 * smile} brow={-0.4} mouth={0.12 * smile} veil={null} />
    <Limb S={K2} el={[k.x + 132, 1290]} W={[nm[0] + 22, nm[1] + 14]} c={C.kau} sleeve={C.kau.robe} nohand bangle />
    <Limb S={K1} el={[k.x - 150, 1286]} W={[nm[0] - 14, nm[1] + 14]} c={C.kau} sleeve={C.kau.cloth} nohand bangle />
    {t >= 0.6 && <Chain p={hang(gL, gR, dp, sw)} cs={WH} r={27} />}
    <g transform={`translate(${nm[0]} ${nm[1] - 14}) rotate(-6)`}><Namaste skin={C.kau.skin} dark={C.kau.dark} /></g>
    <Body b={b} who="das" face={1} />
    <Worn b={b} who="das" d={262} sw={30 * wob(t - 0.12, 0.9, 1)} cs={OR} />
    <OnNeck b={b} who="das" hr={dh} s={0.96} turn={0.9} lid={0.14 + bl(T, 1)} look={[0.7, 0.05 - 0.35 * Math.max(0, up - dn)]} sad={-0.75 - 0.25 * smile} brow={-0.35} browR={0.25} mouth={0.12 + 0.2 * smile} />
    <Limb S={S1} el={EN} W={W1} c={C.das} sleeve={C.das.robe} pose={off > 0.3 ? 'cup' : 'fist'} rot={-10} />
  </Cam></g>; };

// ---------- 3. the sword charge ----------
const LG = [[0, 92], [0.4, 80], [0.8, 58], [0.93, 48], [1, 42]];
const Leg = ({b, x, foot, fa, c, far}) => { const S = put(b, x, 40), e = ik(S, foot, 290, 280, -1), k = Math.atan2(foot[1] - e[1], foot[0] - e[0]) / D; const g = [e, S].length && [S, e, foot], m = (a, z, q) => [a[0] + (z[0] - a[0]) * q, a[1] + (z[1] - a[1]) * q], a1 = m(e, S, 0.4), b1 = m(e, foot, 0.4), p = []; for (let i = 0; i <= 5; i++) p.push(m(S, a1, i / 5)); for (let i = 1; i <= 8; i++) p.push(m(m(a1, e, i / 8), m(e, b1, i / 8), i / 8)); for (let i = 1; i <= 5; i++) p.push(m(b1, foot, i / 5));
  return <g><g transform={`translate(${foot[0]} ${foot[1]}) rotate(${fa})`}><path d="M-34 -40 L34 -40 C36 0 60 20 112 34 C132 44 128 66 104 68 L-34 68 C-50 50 -42 0 -34 -40Z" fill={C.rav.skin} stroke={C.rav.dark} strokeWidth="7" strokeLinejoin="round" /><path d="M-38 -34 H38 V-8 H-38Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /></g>
    <path d={tube(p, LG)} fill={c} stroke="#00000077" strokeWidth="7" strokeLinejoin="round" />{far && <path d={tube(p, LG)} fill="#000" opacity="0.28" />}<path d={tube(p, [[0, 26], [1, 12]], 0.08, 0.9)} transform="translate(-22 0)" fill="#000" opacity="0.12" /><path d={tube(p, LG, 0.92, 0.99, 4, 0)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /></g>; };
const stride = (p) => { p = ((p % 1) + 1) % 1; if (p < 0.42) { const q = p / 0.42; return [250 - 520 * q, 0, -6 + 40 * Math.max(0, q - 0.55) / 0.45]; } const q = (p - 0.42) / 0.58; return [-270 + 520 * E.io(q), -250 * Math.sin(q * Math.PI) * (1 - 0.25 * q), 62 * Math.cos(q * 1.9)]; }; // foot x, y, angle
const F = 2.35, GY = 640; // steps cycle a second, ground below the hip
const cb = (t) => { const g = ss(t, 0.42, 0.62), ph = (t - 0.5) * F * 2; return {x: key(t, [[0, 430], [0.42, 395], [0.85, 330, 'io'], [2.2, 420]]), y: 1010 + 46 * key(t, [[0, 0], [0.36, 1], [0.6, 0]]) - g * 34 * Math.abs(Math.sin(ph * Math.PI)), lean: key(t, [[0, -4], [0.4, -17], [0.62, 25, 'back'], [2.2, 21]]) + g * 2.5 * Math.sin(ph * 6.28), curve: key(t, [[0, 0], [0.4, -12], [0.66, 14, 'back'], [2.2, 10]]), tail: 0}; };
const ch = (t) => key(t, [[0, 4], [0.4, 20], [0.66, -26, 'back'], [2.2, -22]]) + ss(t, 0.5, 0.7) * 4 * Math.sin((t - 0.55) * F * 12.566);
const SideHeads = ({b, hr, t, up = 190, s = 0.55, g = 78, ks = [-4, -3, -2, -1, 5, 4, 3, 2, 1], lag = 0.028, size = 1, ...p}) => <g>{ks.map((k) => { const l = t - Math.abs(k) * lag; return <OnNeck key={k} b={b(t)} who="rav" hr={hr(l) * 0.35 - spine({...b(t), H: 400}, -400)[2] / D * 0.62} s={size} up={up}><At x={Math.sign(k) * (54 + g * Math.abs(k))} y={3 * k * k} s={s} r={k * 2.4}><RavProf lid={0.05 + bl(t, k + 9)} {...p} /></At></OnNeck>; })}</g>;
const Runner = ({t, b, hr, L, R, legs, face, heads, dust}) => { const B = b(t), S1 = shoulder(B, 'rav', -1), S2 = shoulder(B, 'rav', 1); return <g>
  <Ribbon root={(q) => put({...b(q), H: 400}, -90, -330)} t={t} n={11} seg={76} wind={legs.wind} w0={70} w1={165} wave={95} f={1.7} c="#a3541a" edge={legs.plain ? null : 'url(#gold)'} />
  <Leg b={B} x={46} {...legs.far} c={C.rav.low} far />
  <SideHeads b={b} hr={hr} t={t} {...heads} />
  <Leg b={B} x={-40} {...legs.near} c={C.rav.low} />
  <Limb S={[S1[0] + 30, S1[1]]} {...L} l1={270} l2={265} c={C.rav} sleeve={C.rav.robe} />
  <Body b={B} who="rav" legs />
  <Limb S={[S2[0] - 12, S2[1] + 8]} {...R} c={C.rav} sleeve={C.rav.cloth} />
  <Ribbon root={(q) => put({...b(q), H: 400}, 30, 0)} t={t} n={6} seg={52} wind={[legs.wind[0] * 0.45, 1]} w0={34} w1={56} wave={40} f={2.3} c={C.rav.cloth} edge="url(#gold)" />
  <OnNeck b={B} who="rav" hr={hr(t)} up={190} xo={34}><RavProf {...face} /></OnNeck>
</g>; };
const Hallway = ({x, far = 1}) => <g>{[0, 1, 2, 3, 4].map((i) => { const X = ((i * 420 - x * 0.55) % 2100 + 2100) % 2100 - 420; return <g key={'f' + i} opacity="0.8"><rect x={X - 60} y="-100" width="120" height="1700" fill="#8a3524" stroke="#4a140c" strokeWidth="6" /><path d={`M${X + 60} 420 Q${X + 210} 160 ${X + 360} 420 V-100 H${X + 60}Z`} fill="#6a2018" stroke="#4a140c" strokeWidth="6" /></g>; })}
  <path d="M-300 1580 H1400 V2300 H-300Z" fill="#6a2418" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const X = ((i * 260 - x) % 2080 + 2080) % 2080 - 400; return <path key={'t' + i} d={`M${X} 1590 L${X - 190} 2100`} stroke="#3a0f0a" strokeWidth="9" />; })}<path d="M-300 1580 H1400" stroke="#f2b632" strokeWidth="16" /></g>;
const Streaks = ({t, o}) => <g opacity={o}>{Array.from({length: 11}, (_, i) => <path key={i} d={`M${((rnd(i) * 1700 - t * (2800 + 900 * rnd(i + 3))) % 1900 + 1900) % 1900 - 400} ${100 + i * 140} h${220 + 240 * rnd(i + 7)}`} stroke="#ffc070" strokeWidth={5 + 7 * rnd(i + 2)} strokeLinecap="round" opacity="0.5" />)}</g>;
const Puff = ({x, y, k}) => k > 0 && k < 1 ? <g>{[0, 1, 2].map((i) => <circle key={i} cx={x - 60 * i * k - 160 * k} cy={y - 40 * i * k} r={(26 + 16 * i) * (0.5 + k)} fill="#e8b48a" opacity={0.55 * (1 - k)} />)}</g> : null;
export const k3 = ({t: T}) => { const t = T - 96.35, b = cb(t), g = ss(t, 0.42, 0.6), run = Math.max(0, t - 0.5), ph = run * F, dist = 1500 * Math.max(0, run - 0.08), gy = 1010 + GY;
  const st = (p, x0) => { const [x, y, a] = stride(p), i = [b.x + x0, gy - 30, 0]; return {foot: [i[0] + (b.x + x + 10 - i[0]) * g, i[1] + y * g], fa: a * g}; };
  const sh = key(t, [[0, [-300, 560]], [0.4, [-300, 235]], [0.68, [95, 170], 'back'], [2.2, [120, 160]]]), bob = g * 26 * Math.sin((t - 0.55) * F * 12.566), W1 = [b.x + sh[0] + 20, sh[1] + bob * 0.6 + (b.y - 1010)], pump = Math.sin(ph * 6.283);
  return <g><Sky a="#4a1210" b="#b8402a" c="#4a140c" /><Hallway x={dist} /><Streaks t={T} o={g} />
    <Cam z={key(t, [[0, 0.88], [0.42, 0.85], [2.2, 0.88]])} cy={960} x={0} y={118 + g * 9 * Math.sin(ph * 25.13)} r={-1.5 * g}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const at = 0.5 + i / (F * 2); return <Puff key={i} x={b.x - 120} y={gy + 20} k={(t - at) / 0.34} />; })}
      <Runner t={t} b={cb} hr={ch} legs={{wind: [-1, 0.5 - 0.42 * g], near: st(ph, -110), far: st(ph + 0.5, 130)}}
        L={{W: W1, dir: 1, pose: 'fist', ra: key(t, [[0, -84], [0.4, -112], [0.68, -140, 'back'], [2.2, -146]]) + wob(t, F * 2, 9, -1) * g, held: {back: <g transform="translate(40 0) rotate(-14) scale(0.98)"><Sword /></g>}}}
        R={{W: [b.x + 330 + 70 * g + 140 * pump * g, 910 + 60 * g - 120 * pump * g], dir: 1, pose: 'fist', f: -1}}
        heads={{brow: 1, mouth: 0.35 + 0.45 * g, look: [0.6, 0], g: 66}} face={{brow: 1, lid: 0.02, look: [0.7, 0.05], mouth: 0.25 + 0.7 * g + 0.12 * pump * g}} />
    </Cam><Embers t={T * 1.4} n={26} /></g>; };

// ---------- 4. the stop ----------
const hit = 0.36;
const sb = (t) => ({x: key(t, [[0, -470], [hit, 20, 'lin'], [0.7, 260, 'out'], [0.95, 285], [1.25, 245], [1.7, 250]]) + 5 * ring(t, hit, 9, 3), y: 1010 + key(t, [[0, 0], [hit, 0], [0.55, 58, 'out'], [0.95, 26], [1.1, 4], [1.25, 40], [1.7, 34]]), lean: key(t, [[0, 24], [hit - 0.08, 22], [0.56, -19, 'back'], [0.95, -11], [1.2, -16], [1.7, -11]]), curve: key(t, [[0, 12], [hit - 0.08, 10], [0.55, -11, 'back'], [1.7, -5]]), tail: 0});
const sh2 = (t) => key(t, [[0, -26], [hit, -28], [0.5, 22, 'out'], [0.8, 8], [1.7, 12]]) + 4 * ring(t, hit, 6, 3);
export const k3b = ({t: T}) => { const t = T - 98.55, b = sb(t), run = 1 - ss(t, hit - 0.06, hit + 0.08), ph = t * F + 0.3, gy = 1010 + GY, sk = key(t, [[hit, 0], [0.95, 1, 'out']]), thr = key(t, [[0.12, 0], [hit, 1, 'back']]);
  const st = (p, x0) => { const [x, y, a] = stride(p), i = [b.x + x0 + 60 * sk, gy - 30, -16 * (1 - sk)]; return {foot: [i[0] + (b.x + x + 10 - i[0]) * run, i[1] + y * run], fa: i[2] + (a - i[2]) * run}; };
  const B = {x: 1096, y: 1110 + wob(t, 0.5, 4), lean: key(t, [[0, 6], [0.14, 9], [hit, -7, 'back'], [1.7, -5]]), curve: key(t, [[0, 2], [hit, -6, 'back']]), tail: key(t, [[0, 0], [hit, 0], [0.6, 10, 'out'], [1.4, 2]])}, S = shoulder(B, 'bra', -1), S2 = shoulder(B, 'bra', 1), q = 7 * ring(t, hit, 11, 2.4), [sx, sy] = shake(T, 98.55 + hit, 0.35, 22);
  return <g><Sky a="#4a1210" b="#d8803a" c="#5a1a10" /><Hallway x={500 * Math.min(t, hit) + 300} /><circle cx="960" cy="880" r={620 + 60 * thr} fill="url(#wglow)" opacity="0.75" /><Rays t={T} x={960} y={880} o={0.12} />
    <Cam z={0.655 + 0.02 * t} cy={1100} x={-8 + sx} y={134 + sy}>
      <Runner t={t} b={sb} hr={sh2} legs={{plain: 1, wind: [key(t, [[0, -1], [hit, -1], [0.75, -0.12, 'out'], [1.2, -0.22]]), key(t, [[0, 0.1], [hit, 0.1], [0.75, 1], [1.2, 1]])], near: st(ph, 20), far: st(ph + 0.5, 230)}}
        L={{W: [b.x + key(t, [[0, 120], [hit, 90], [0.5, -325, 'out'], [0.7, -320], [1.0, -215], [1.7, -205]]), key(t, [[0, 165], [hit, 175], [0.5, 330, 'out'], [0.7, 560], [1.0, 960], [1.7, 985]]) + 0.6 * q], dir: 1, pose: 'fist', ra: key(t, [[0, -146], [hit, -140], [0.5, -128, 'out'], [0.7, -170], [1.0, -252], [1.2, -240], [1.7, -246]]) + 2 * q, held: {back: <g transform="translate(40 0) rotate(-14) scale(0.98)"><Sword /></g>}}}
        R={{W: [b.x + key(t, [[0, 330], [hit, 380], [0.6, 205, 'back'], [1.7, 190]]), key(t, [[0, 850], [hit, 830], [0.6, 1040, 'back'], [1.7, 1070]]) + q], dir: 1, pose: 'open', f: -1, ra: key(t, [[0, 0], [hit, 0], [0.6, -40, 'back']])}}
        heads={{brow: 1 - 1.3 * sk, fear: 0.8 * sk, mouth: 0.8 - 0.4 * sk, look: [0.6, 0], lag: 0.012, g: 50}} face={{brow: 1 - 1.2 * sk, fear: sk, lid: 0.02 - 0.08 * sk, look: [0.7, 0.05], mouth: 0.95 - 0.4 * sk}} />
      {[0, 1, 2, 3, 4].map((i) => <Puff key={i} x={b.x + 330} y={gy + 30} k={(t - hit - i * 0.07) / 0.4} />)}
      <Limb S={S2} W={[1120, 1010 - 20 * thr]} dir={1} c={C.bra} pose="cup" rot={0} />
      <Body b={B} who="bra" face={-1} />
      <OnNeck b={B} who="bra" hr={key(t, [[0, 2], [hit, -5, 'back'], [1.7, -3]])} s={0.94} up={200} t={T} turn={-0.9} look={[-0.85, 0]} lid={0.1 + bl(T, 2)} brow={0.35 + 0.65 * thr} sad={0.15 * thr} mouth={0.1 + 0.9 * A(T) * ss(t, 0.6, 0.8)} />
      <Limb S={S} W={[key(t, [[0.12, 900], [hit, 492, 'back'], [1.7, 508]]), key(t, [[0.12, 1010], [hit, 850, 'back'], [1.7, 862]])]} dir={-1} c={C.bra} pose="open" ra={-98} hs={1.12} f={-1} />
    </Cam>{t > hit && t < hit + 0.16 && <circle cx="470" cy="850" r={200 + 2400 * (t - hit)} fill="none" stroke="#fff3c4" strokeWidth={40 * (1 - (t - hit) / 0.16)} />}</g>; };
