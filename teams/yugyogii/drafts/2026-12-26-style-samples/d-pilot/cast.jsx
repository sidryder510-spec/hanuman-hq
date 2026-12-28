// Cast, limbs, props and places for the big-face pilot. Same paper-cut + stitches + rivets look as sample A.
import React from 'react';
import {W, H, id, cl, lin, ss, out, pop, rnd, St, Riv, Soft, Eye, Head, Gem, KingCrown, PrinceCrown, RamCrown, Jata, Bust, At, FACE, RavanHead, mixc} from './base.jsx';
import AMP from './amp.json';
import WIDE from './wide.json';
import {tube, cline} from './tube.js';
export const NOW = {t: 0};
export const A = (t) => AMP[Math.max(0, Math.floor(t * 30))] || 0; // voice loudness, drives the mouths
export const Wd = (t) => WIDE[Math.max(0, Math.floor(t * 30))] || 0; // wide (ee) or round (oo) mouth
export const bl = (t, k = 0) => { const p = 2.3 + 0.5 * rnd(k), x = (t + k * 0.77) % p; return x < 0.16 ? Math.sin((x / 0.16) * Math.PI) : 0; };
const FF = 'M-146 -110 C-160 0 -140 100 -58 188 Q0 240 58 188 C140 100 160 0 146 -110 Q140 -225 0 -230 Q-140 -225 -146 -110Z';
const FO = 'M-158 -110 C-178 30 -170 140 -96 202 Q0 250 96 202 C170 140 178 30 158 -110 Q150 -225 0 -230 Q-150 -225 -158 -110Z';
const FB = 'M-160 -90 C-206 40 -204 156 -104 196 Q0 218 104 196 C204 156 206 40 160 -90 Q140 -220 0 -224 Q-140 -220 -160 -90Z';

// ---------- limbs: one unbroken arm, shoulder to fingertips ----------
const poly = (p, q, w0, w1) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), n = [-Math.sin(a), Math.cos(a)]; return `M${p[0] + n[0] * w0} ${p[1] + n[1] * w0} L${q[0] + n[0] * w1} ${q[1] + n[1] * w1} L${q[0] - n[0] * w1} ${q[1] - n[1] * w1} L${p[0] - n[0] * w0} ${p[1] - n[1] * w0}Z`; };
export const Paw = ({pose = 'open', skin, dark, f = 1}) => ( // hand pointing along +x, thumb up (f=-1: thumb down)
  <g transform={`scale(1 ${f})`} fill={skin} stroke={dark} strokeWidth="5" strokeLinejoin="round">
    {pose === 'open' && <g>
      <g transform="translate(16 -34) rotate(-48)"><rect x="-10" y="-17" width="92" height="34" rx="17" /></g>
      {[[-33, -9, 88], [-11, -3, 102], [11, 3, 96], [32, 10, 76]].map(([y, r, l], i) => <g key={i} transform={`translate(62 ${y}) rotate(${r})`}><rect x="-20" y="-14" width={l + 20} height="28" rx="14" /><path d={`M${l * 0.5} -9 V9`} strokeWidth="3" /></g>)}
      <path d="M-24 -40 Q30 -58 74 -50 Q96 0 74 50 Q30 58 -24 40Z" /><path d="M10 -20 Q44 0 20 34" fill="none" strokeWidth="3.5" strokeLinecap="round" />
    </g>}
    {pose === 'cup' && <g>
      {[[-30, 72], [-9, 84], [12, 80], [31, 62]].map(([y, l], i) => <rect key={i} x="44" y={y - 13} width={l} height="27" rx="13" />)}
      <path d="M-24 -40 Q30 -56 70 -48 Q88 0 70 48 Q30 56 -24 40Z" /><g transform="translate(20 -36) rotate(-16)"><rect x="-10" y="-15" width="80" height="31" rx="15" /></g>
    </g>}
    {(pose === 'fist' || pose === 'point') && <g>
      {pose === 'point' && <g transform="translate(58 -30) rotate(-2)"><rect x="-10" y="-16" width="126" height="32" rx="16" /><path d="M48 -10 V10 M82 -10 V10" strokeWidth="3" /></g>}
      <path d="M-24 -40 Q20 -62 66 -56 Q104 -50 102 0 Q102 52 66 56 Q20 60 -24 40Z" />
      <path d="M58 -28 H98 M58 0 H102 M58 28 H98" fill="none" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(14 -36) rotate(38)"><rect x="-10" y="-17" width="84" height="35" rx="17" /></g>
    </g>}
  </g>
);
export const Namaste = ({skin, dark}) => <g fill={skin} stroke={dark} strokeWidth="5" strokeLinejoin="round">{[1, 0].map((i) => <g key={i} transform={`translate(${i ? 13 : -6} ${i ? -4 : 0})`}><path d="M-34 40 C-44 0 -38 -34 -30 -62 L-26 -132 Q-14 -150 -4 -132 L-3 -148 Q8 -166 18 -146 L20 -132 Q32 -142 36 -122 L34 -60 C44 -20 40 10 34 40Z" /><path d="M-4 -132 L-5 -64 M19 -132 L15 -62" fill="none" strokeWidth="3.5" strokeLinecap="round" />{!i && <path d="M-30 -20 C-14 -50 6 -62 18 -84 Q34 -86 30 -66 C20 -36 0 -8 -14 14" />}</g>)}</g>;
export const Arm = ({from, to, bend = 1, skin, dark, sleeve, pose, f = 1, rot, k = 1, bangle, held, L = 300, el}) => {
  const dx = to[0] - from[0], dy = to[1] - from[1], d = Math.max(60, Math.hypot(dx, dy)), l = Math.max(L * k, d / 1.96), a = Math.atan2(dy, dx), b = Math.acos(cl(d / (2 * l), -1, 1)) * bend;
  const e = el || [from[0] + Math.cos(a + b) * l, from[1] + Math.sin(a + b) * l], fa = Math.atan2(to[1] - e[1], to[0] - e[0]) * 57.296, u = (p, q, x) => [p[0] + (q[0] - p[0]) * x, p[1] + (q[1] - p[1]) * x];
  const p = cline(from, e, to), w = [[0, 60 * k], [0.3, 54 * k], [0.55, 46 * k], [0.8, 41 * k], [1, 34 * k]], g = w.map(([a, h]) => [a, h + 10 * k]), q = tube(p, w);
  return (
    <g>
      <path d={tube(p, w, 0, 1, 10)} transform="translate(-10 16)" fill="#0c0410" opacity="0.2" />
      <path d={q} fill={skin} stroke={dark} strokeWidth="6" strokeLinejoin="round" />
      <path d={tube(p, w.map(([a, h]) => [a, h * 0.3]), 0.02, 0.96)} transform={`translate(${-11 * k} ${11 * k})`} fill="#000" opacity="0.1" />
      {sleeve && <g><path d={tube(p, g, 0, 0.38, 0, 0)} fill={sleeve} stroke="#00000066" strokeWidth="6" strokeLinejoin="round" /><circle cx={from[0]} cy={from[1]} r={66 * k} fill={sleeve} /><path d={tube(p, g, 0.33, 0.39, 4, 0)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /></g>}
      {!sleeve && <path d={tube(p, w, 0.24, 0.31, 9, 0)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" />}
      <g transform={`translate(${to[0]} ${to[1]}) rotate(${rot === undefined ? fa : rot}) scale(${k})`}>{held && held.back}<Paw pose={pose} skin={skin} dark={dark} f={f} />{held && held.front}</g>
      {bangle ? [0.84, 0.885, 0.93].map((x, i) => <path key={x} d={tube(p, w, x, x + 0.032, 7 * k, 0)} fill={i === 1 ? '#c4241a' : 'url(#gold)'} stroke="#8a5a14" strokeWidth="3" />) : <path d={tube(p, w, 0.84, 0.95, 8 * k, 0)} fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" />}
    </g>
  );
};

// ---------- heads ----------
const Must = ({c, k = 1}) => [-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d={`M0 ${84} C34 ${68} 66 ${82 * k} ${102 * k} ${116 * k} C70 122 30 118 0 104Z`} fill={c} stroke="#00000066" strokeWidth="4" />);
const Crop = ({c, m = 0, low = 0, sad = 0}) => <path d={`M-154 30 C-156 130 -110 ${206 + low} -60 ${222 + low + 14 * m} Q0 ${262 + low + 24 * m} 60 ${222 + low + 14 * m} C110 ${206 + low} 156 130 154 30 C136 96 112 128 84 146 Q60 ${176 + 36 * m} 0 ${176 + 42 * m} Q-60 ${176 + 36 * m} -84 146 C-112 128 -136 96 -154 30Z`} fill={c} stroke="#00000044" strokeWidth="4" />;
const FHair = ({c = '#1d1014'}) => <path d="M-166 10 C-190 -190 -100 -276 0 -276 C100 -276 190 -190 166 10 C158 -96 96 -160 0 -204 C-96 -160 -158 -96 -166 10Z" fill={c} stroke="#00000055" strokeWidth="4" />;
export const Veil = ({c, wind = 0, t = 0, short}) => { const q = Math.sin(t * 5) * 14 * (0.3 + wind); return <g><path d={`M-176 -60 C-226 -270 -120 -338 0 -338 C120 -338 226 -270 176 -60 C${236 + wind * 200} 120 ${250 + wind * 330 + q} 300 ${300 + wind * 380 + q} ${(short ? 250 : 620) - wind * 200} H${-290 + wind * 90 + q} C-250 300 -236 120 -176 -60Z`} fill={c} stroke="#00000055" strokeWidth="6" /><path d={`M-190 -60 C-214 -254 -112 -320 0 -320 C112 -320 214 -254 190 -60`} fill="none" stroke="url(#gold)" strokeWidth="13" /></g>; };
export const KauHead = ({married, veil = '#c8374a', wind = 0, t = 0, mess, ...p}) => {
  return <Head fem face={FF} skin="#edb98b" dark="#a7653b" hair="#1d1014" lip="#c2303e" iris="#4a2412" big={1.16} cheek noear sil="M-190 -60 C-230 -260 -120 -330 0 -330 C120 -330 230 -260 190 -60Z" tilak=""
    back={veil && <Veil c={veil} wind={wind} t={t} short />}
    extra={<g><circle cx="0" cy="-136" r="12" fill="#c4241a" /><circle cx="37" cy="52" r="19" fill="none" stroke="#f2b632" strokeWidth="6" /><circle cx="50" cy="66" r="6" fill="#c4241a" /></g>}
    crown={<g><FHair /><path d="M0 -276 V-200" stroke={married ? '#d3201c' : '#6b4a3a'} strokeWidth={married ? 13 : 5} strokeLinecap="round" />
      {mess && <path d="M-130 -150 C-190 -60 -150 20 -176 90 M120 -170 C180 -90 150 -10 170 60 M-60 -200 C-120 -150 -96 -100 -126 -60" fill="none" stroke="#1d1014" strokeWidth="9" strokeLinecap="round" />}
      <path d="M-166 -120 Q-80 -236 0 -250 Q80 -236 166 -120" fill="none" stroke="url(#gold)" strokeWidth="10" /><path d="M-30 -262 L0 -330 L30 -262 Q0 -246 -30 -262Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" /><Gem x={0} y={-194} r={15} c="#1f9a58" /></g>} {...p} />;
};
export const SunCrown = () => <g><PrinceCrown gem="#c4241a" /><g transform="translate(0 -372)">{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-9 -34 L0 -66 L9 -34Z" fill="#ffe48a" stroke="#8a5a14" strokeWidth="3" />)}<circle r="37" fill="url(#gold)" stroke="#8a5a14" strokeWidth="6" /><circle r="17" fill="#c4241a" /></g></g>;
export const DasHead = ({wet, nocrown, ...p}) => <Head male bk={0.85} skin="#dca070" dark="#925a35" hair="#20130f" lip="#a5543f" iris="#3a2010" sil="M-172 -156 L-150 -236 L-60 -274 L0 -420 L60 -274 L150 -236 L172 -156Z"
  crop={<Crop c="#20130f" m={(p.mouth || 0) * (1 + (p.fear || 0)) + 0.45 * Math.max(0, -(p.sad || 0))} />} extra={<g><Must c="#20130f" />{wet && <g fill="#bfe8ff" stroke="#5aa0c8" strokeWidth="3">{[[-98, -20, 0], [104, 30, 0.4], [-40, -170, 0.7], [70, -150, 0.2], [-118, 90, 0.55]].map(([x, y, k], i) => { const q = ((wet + k) * 0.7) % 1; return <path key={i} transform={`translate(${x} ${y + 60 * q})`} opacity={1 - q * 0.8} d="M0 -17 C12 0 12 14 0 15 C-12 14 -12 0 0 -17Z" />; })}</g>}</g>}
  crown={nocrown ? <path d="M-160 -90 C-176 -230 -90 -282 0 -282 C90 -282 176 -230 160 -90 C120 -170 70 -150 30 -176 C10 -120 -30 -170 -60 -130 C-90 -170 -130 -130 -160 -90Z" fill="#20130f" stroke="#000" strokeOpacity="0.4" strokeWidth="4" /> : <SunCrown />} {...p} />;
const Turban = ({a, b, plume}) => <g transform="translate(0 -170)"><path d="M-186 40 C-216 -90 -120 -190 10 -186 C140 -182 214 -90 186 40 Q0 -36 -186 40Z" fill={a} stroke="#00000066" strokeWidth="6" />{[[-170, 10, -20, -150, 120, -168], [-186, -40, -60, -60, 176, -90], [-150, 30, 40, -40, 190, -10]].map((q, i) => <path key={i} d={`M${q[0]} ${q[1]} Q${q[2]} ${q[3]} ${q[4]} ${q[5]}`} fill="none" stroke={b} strokeWidth="13" strokeLinecap="round" opacity="0.75" />)}{plume && <g><path d="M0 -84 C-20 -190 20 -240 66 -268 C70 -200 50 -130 20 -80Z" fill={plume} stroke="#00000055" strokeWidth="4" /><St d="M10 -90 Q20 -190 56 -244" /></g>}<Gem x={0} y={-64} r={24} c="#1f9a58" /></g>;
export const SumHead = ({tur = '#3f5fa8', ...p}) => <Head male simple bk={0.9} face={FO} skin="#c98f62" dark="#7d5030" hair="#d8d4cc" lip="#9a5a46" sil="M-186 -130 C-216 -260 -120 -360 10 -356 C140 -352 214 -260 186 -130Z"
  extra={<g><path d="M-128 6 q-22 14 -34 34 M-122 20 q-20 16 -28 36 M128 6 q22 14 34 34 M122 20 q20 16 28 36" stroke="#7d5030" strokeWidth="5" fill="none" strokeLinecap="round" />{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M5 80 C34 64 78 76 106 102 C128 122 138 152 130 186 C114 156 92 138 62 132 C34 128 12 118 5 100Z" fill="#cfc9bd" stroke="#6a5a4a" strokeWidth="5" strokeLinejoin="round" /><path d="M20 88 Q70 92 112 140 M16 102 Q66 108 104 140" fill="none" stroke="#8f8676" strokeWidth="5" strokeLinecap="round" /></g>)}</g>} crown={<Turban a={tur} b="#f0c04a" />} {...p} />;
export const KingHead = (p) => <Head male bk={0.9} face={FO} skin="#d29a6c" dark="#8a5a38" hair="#8f8a86" lip="#9a5a46" sil="M-176 -160 L-206 -280 L0 -450 L206 -280 L176 -160Z" crop={<Crop c="#8f8a86" m={(p.mouth || 0) + 0.45 * Math.max(0, -(p.sad || 0))} low={60} />} extra={<g><Must c="#8f8a86" /></g>} crown={<g transform="translate(0 -20) scale(0.92)"><RamCrown /></g>} {...p} />;
export const GroomHead = (p) => <Head male simple bk={0.85} skin="#c98d5e" dark="#83532f" hair="#1b1210" lip="#a55846" tilak="u" sil="M-186 -130 C-216 -260 -120 -360 10 -356 C140 -352 214 -260 186 -130Z" crop={<Crop c="#241712" m={(p.mouth || 0) + 0.45 * Math.max(0, -(p.sad || 0))} low={-14} />} extra={<g><Must c="#241712" k={0.86} /></g>} crown={<Turban a="#c4303a" b="#f4cc5a" plume="#fff3d8" />} {...p} />;
const FR = 'M-150 -110 C-172 10 -168 128 -78 190 Q0 226 78 190 C168 128 172 10 150 -110 Q144 -225 0 -230 Q-144 -225 -150 -110Z';
export const BrideHead = ({t = 0, noback, ...p}) => <Head fem face={FR} skin="#c08050" dark="#7a4624" hair="#2a1712" lip="#a8274a" iris="#2f1a10" big={1.08} cheek tilak="" sil="M-190 -60 C-230 -260 -120 -330 0 -330 C120 -330 230 -260 190 -60Z" back={!noback && <Veil c="#d8357a" t={t} short />}
  extra={<g><circle cx="0" cy="-128" r="15" fill="#7a0f2a" /><circle cx="0" cy="-154" r="5" fill="#fff" /><circle cx="40" cy="50" r="7" fill="#ffe48a" stroke="#8a5a14" strokeWidth="3" /></g>}
  crown={<g><FHair c="#2a1712" /><path d="M0 -276 V-200" stroke="#d3201c" strokeWidth="13" strokeLinecap="round" />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <circle key={i} cx={i * 48} cy={-262 + i * i * 9} r="24" fill="#fffaf0" stroke="#b8b090" strokeWidth="4" />)}<circle cx="0" cy="-182" r="22" fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /><circle cx="0" cy="-182" r="9" fill="#c4241a" /></g>} {...p} />;
const BraCrown = ({s = 1}) => <g transform={`translate(0 -196) scale(${s})`}><path d="M-160 24 L-150 -90 L-86 -60 L-70 -150 L0 -240 L70 -150 L86 -60 L150 -90 L160 24 Q0 -44 -160 24Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="7" strokeLinejoin="round" /><path d="M-164 32 Q0 -40 164 32 L158 -8 Q0 -76 -158 -8Z" fill="#c8502a" stroke="#8a5a14" strokeWidth="5" /><g transform="translate(0 -110)">{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a})`} cx="0" cy="-24" rx="13" ry="24" fill="#f6b8c6" stroke="#b05a78" strokeWidth="3" />)}<circle r="13" fill="#ffe48a" stroke="#8a5a14" strokeWidth="3" /></g></g>;
const BH = (p) => <Head simple face={FO} skin="#e9a566" dark="#a86430" hair="#e9e5dc" beard="#f7f3ea" lip="#a84a34" iris="#6a3a1a" sil="M-160 -170 L-150 -290 L0 -440 L150 -290 L160 -170Z" tilak="u" crown={<BraCrown />} {...p} />;
export const BraHead = ({t = 0, ...p}) => ( // four faces: front, two turned to the sides, the fourth looks away behind
  <g>
    <g transform="translate(0 -70) scale(0.9)"><BraCrown s={1.08} /></g>
    <g transform="translate(-208 -4) rotate(-5) scale(0.8)"><BH lid={0.12 + bl(t, 3)} look={[-0.9, 0]} turn={-2.4} sad={-0.3} /></g>
    <g transform="translate(208 -4) rotate(5) scale(0.8)"><BH lid={0.12 + bl(t, 5)} look={[0.9, 0]} turn={2.4} sad={-0.3} /></g>
    <BH {...p} />
  </g>
);
export const BabyHead = (p) => <Head simple cheek fem baby drop={34} nose={0.42} face={FB} big={1.42} skin="#74b2d8" dark="#3f7fa6" hair="#1a1420" lip="#c0566a" iris="#2a1a16" tilak="u" sil=""
  crown={<g><path d="M-158 -90 C-170 -220 -90 -262 0 -262 C90 -262 170 -220 158 -90 C110 -170 60 -160 20 -186 C0 -150 -40 -176 -70 -150 C-100 -170 -130 -130 -158 -90Z" fill="#1a1420" /><path d="M-162 -120 Q0 -236 162 -120" fill="none" stroke="url(#gold)" strokeWidth="18" /><Gem x={0} y={-180} r={18} c="#1f9a58" /><ellipse cx="0" cy="-280" rx="44" ry="38" fill="#1a1420" /></g>} {...p} />;

// ---------- side view, facing +x, with the full painted eye of old miniatures ----------
const PU = 'M20 -226 C90 -222 128 -170 130 -112 Q132 -84 124 -66 Q160 -22 186 16 Q188 36 148 42 Q138 48 146 60 Q164 70 152 84 L96 92 L-70 110 C-130 40 -140 -120 -70 -196 Q-30 -228 20 -226Z';
const PJ = 'M-90 40 L96 84 L148 86 Q160 98 146 112 Q134 124 138 140 Q160 176 134 206 Q96 240 40 222 Q-50 196 -100 110Z';
export const Prof = ({skin, dark, hair, lid = 0.12, look = [0.3, 0], brow = 0, sad = 0, fear = 0, mouth = 0, lip, iris, must, beard, tilak, crown, fem, veil, short}) => {
  const q = id('pf'), jaw = `rotate(${13 * mouth} -70 50)`;
  return <g>
    <Soft d={PU + PJ} />
    <path d="M-20 -200 C-230 -190 -250 60 -220 330 L-60 250 L-30 60Z" fill={hair} stroke="#00000055" strokeWidth="5" />{veil}
    {beard && <g transform={jaw}><path d="M-90 60 C-70 200 -10 330 90 380 C150 330 170 230 150 140 L100 100Z" fill={beard} stroke="#00000033" strokeWidth="5" />{[-20, 30, 80].map((x) => <path key={x} d={`M${x} 200 Q${x + 26} 270 ${x * 0.5 + 60} 340`} stroke="#00000022" strokeWidth="6" fill="none" strokeLinecap="round" />)}</g>}
    {!beard && <path transform={jaw} d={PJ} fill={skin} stroke={dark} strokeWidth="5" />}{beard && <path transform={jaw} d="M60 78 L148 86 Q162 100 144 114 L70 120Z" fill={skin} />}
    {mouth > 0.08 && <path d={`M70 84 L150 82 L${146 - 20 * mouth} ${96 + 44 * mouth} L74 ${96 + 20 * mouth}Z`} fill="#3a0d12" />}{mouth > 0.2 && <path d="M96 82 L150 80 L148 92 L98 94Z" fill="#fffaf0" />}
    <path transform={jaw} d="M92 96 Q130 92 152 92 Q162 104 144 112 Q120 116 92 104Z" fill={lip} />
    <path d={PU} fill={skin} stroke={dark} strokeWidth="5" /><path transform={jaw} d="M-84 60 L60 84 L40 150 L-80 120Z" fill={beard || skin} />
    <path d="M90 82 Q126 66 152 72 Q160 82 146 88 Q118 90 90 88Z" fill={lip} />
    <clipPath id={q}><path d={PU} /></clipPath><g clipPath={`url(#${q})`}><path d="M-140 -240 H-40 C-90 -100 -80 40 -50 130 H-160Z" fill="#000" opacity="0.13" /><path d="M-150 -130 C-60 -190 60 -180 136 -130 V-260 H-150Z" fill={hair} /></g>
    <path d="M150 38 Q134 34 138 18" fill="none" stroke={dark} strokeWidth="7" strokeLinecap="round" />
    <Eye x={66} sc={0.98} nx={0.92} lid={lid} look={look} skin={dark} lidc={mixc(skin, dark, 0.42)} slant={-(cl(brow, -1, 1) * 0.9 - 0.7 * cl(Math.max(sad, fear)))} squint={0.5 * cl(-sad - 0.3)} line="#170c10" iris={iris} male={!fem} fear={fear} />
    <path transform={`translate(66 ${-106 + 8 * brow - 24 * fear}) rotate(${18 * brow - 16 * Math.max(sad, fear)}) scale(1 ${fem ? 0.6 : 1.15})`} d="M58 14 Q10 -26 -66 -4 Q0 -4 54 26Z" fill={hair === '#e9e5dc' ? '#f7f3ea' : hair} stroke={hair === '#e9e5dc' ? '#f7f3ea' : hair} strokeWidth="6" strokeLinejoin="round" />
    <g transform="translate(-46 -4)"><path d="M0 -46 C34 -52 40 -6 22 20 Q10 48 -6 40 C-26 20 -30 -40 0 -46Z" fill={skin} stroke={dark} strokeWidth="6" /><circle cy="64" cx="2" r="22" fill="none" stroke="url(#gold)" strokeWidth="9" /><circle cy="98" cx="2" r="15" fill="url(#gold)" stroke="#8a6420" strokeWidth="3" /></g>
    {must && <path d="M150 52 C110 46 70 62 40 60 C6 58 -10 34 6 16 C-34 24 -34 90 22 94 C80 98 130 84 152 68Z" fill={must} stroke="#000" strokeOpacity="0.4" strokeWidth="4" />}
    {tilak === 'tri' ? <g>{[-172, -154, -136].map((y) => <path key={y} d={`M70 ${y + 4} Q104 ${y - 6} 124 ${y + 14}`} stroke="#f2eee6" strokeWidth="8" fill="none" strokeLinecap="round" />)}</g> : <path d="M104 -168 Q112 -130 120 -112" stroke="#c43c3c" strokeWidth="11" fill="none" strokeLinecap="round" />}
    {short && <path transform={jaw} d="M-92 40 C-96 160 0 252 96 236 Q146 214 142 150 Q120 176 88 146 Q30 160 -30 70 Z" fill={short} stroke="#00000044" strokeWidth="4" />}<St d="M-70 100 C-10 190 60 216 118 186" /><g transform="translate(-12 0) scale(0.9 1) rotate(-3)">{crown}</g>
  </g>;
};
export const RavProf = (p) => <Prof skin="#8c76a6" dark="#5a4672" lip="#7d3550" iris="#8a2a14" hair="#1b1018" must="#1b1018" tilak="tri" crown={<KingCrown />} {...p} />;
export const DasProf = (p) => <Prof skin="#dca070" dark="#925a35" lip="#a5543f" iris="#3a2010" hair="#20130f" must="#20130f" short="#20130f" crown={<SunCrown />} {...p} />;

// four fingers wrapped round something from behind it
export const Grip = ({skin, dark, k = 1}) => <g transform={`scale(${k})`} fill={skin} stroke={dark} strokeWidth="5">{[[-44, 92], [-15, 104], [15, 100], [44, 84]].map(([y, l], i) => <g key={i}><rect x={-l} y={y - 15} width={l + 26} height="30" rx="15" /><path d={`M${-l * 0.5} ${y - 9} v18`} strokeWidth="3" /></g>)}</g>;

// ---------- a whole puppet: body, joined arms, head. Units are head units, 0,0 = nose ----------
const WHO = {
  rav: {H: RavanHead, skin: '#8c76a6', dark: '#5a4672', robe: '#7a1230', trim: '#c4241a', sleeve: '#7a1230', sash: '#d8942a'},
  kau: {H: KauHead, skin: '#edb98b', dark: '#a7653b', robe: '#17877e', trim: '#c4241a', sleeve: '#17877e', sash: '#e8b53a', k: 0.8, bangle: 1, bs: 0.84},
  das: {H: DasHead, skin: '#dca070', dark: '#925a35', robe: '#f3ead6', trim: '#c4241a', sleeve: '#f3ead6', sash: '#b9302a'},
  sum: {H: SumHead, skin: '#c98f62', dark: '#7d5030', robe: '#7f93b8', trim: '#1f9a58', sleeve: '#7f93b8', sash: '#e9e2d0', bs: 0.95},
  bra: {H: BraHead, skin: '#e9a566', dark: '#a86430', robe: '#d8562a', trim: '#c8502a', bare: 1, sash: '#f0c04a'},
  king: {H: KingHead, skin: '#d29a6c', dark: '#8a5a38', robe: '#5a3a8a', trim: '#1f9a58', sleeve: '#5a3a8a', sash: '#e8b53a'},
  bride: {H: BrideHead, skin: '#c08050', dark: '#7a4624', robe: '#b01f63', trim: '#1f9a58', sleeve: '#b01f63', sash: '#f08a2a', k: 0.8, bangle: 1, bs: 0.84},
  elder: {H: (p) => <SumHead tur="#8a3f8a" {...p} />, skin: '#c98f62', dark: '#7d5030', robe: '#d8cfa8', trim: '#c4241a', sleeve: '#d8cfa8', sash: '#8a3f8a', bs: 0.95},
  groom: {H: GroomHead, skin: '#c98d5e', dark: '#83532f', robe: '#2f6fb0', trim: '#c4241a', sleeve: '#2f6fb0', sash: '#e8b53a', bs: 0.95},
};
export const Fig = ({prof, feet, who, x, y, s = 1, r = 0, hr = 0, hd = [0, 0], L, R, side, heads, back, mid, o = 1, garl, flip, fly, bodyR = 0, ...hp}) => {
  const ph = who.charCodeAt(0) + who.charCodeAt(1) * 1.7, br = Math.sin(NOW.t * 2.3 + ph); hr += 1.5 * Math.sin(NOW.t * 1.9 + ph) + 0.6 * Math.sin(NOW.t * 4.7 + ph); hd = [hd[0] + 5 * Math.sin(NOW.t * 1.3 + ph), hd[1] + 6 * br];
  const c = WHO[who], b = c.bs || 1, S = [330 * b, 452], arm = (p, m) => p && <Arm from={[m * S[0], S[1]]} skin={c.skin} dark={c.dark} sleeve={m > 0 && c.sash && !c.bare ? c.sash : c.sleeve} k={c.k} bangle={c.bangle} bend={m} f={m} pose="open" {...p} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      {back}
      {(who === 'kau' || who === 'bride') && <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${hr})`}><Veil c={who === 'bride' ? '#d8357a' : hp.veil || '#c8374a'} wind={hp.wind} t={hp.t} /></g>}
      {heads && <g transform={`rotate(${hr * 0.25})`}>{heads}</g>}
      {L && L.behind && arm(L, -1)}{R && R.behind && arm(R, 1)}
      <g transform={`translate(0 28) rotate(${bodyR}) scale(${b * (1 + 0.012 * br)} ${1 - 0.006 * br})`}>{feet !== undefined && <clipPath id="kf"><path d="M-900 -400 H900 V150 L270 690 Q0 730 -270 690 L-900 150Z" /></clipPath>}{feet !== undefined && [-1, 1].map((q) => <g key={q} transform={`translate(${q * 95} 690) rotate(${feet * q * 16 + feet * 8})`}><path d="M-44 -60 H44 L36 90 Q44 150 60 176 Q30 204 -34 190 Q-50 120 -44 -60Z" fill={c.skin} stroke={c.dark} strokeWidth="6" /><path d="M-46 60 H42 V88 H-44Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="4" /><path d="M-22 186 v-14 M-4 190 v-15 M14 190 v-15 M32 186 v-14" stroke={c.dark} strokeWidth="4" /></g>)}<g clipPath={feet !== undefined ? 'url(#kf)' : undefined}><Bust robe={c.robe} trim={c.trim} skin={c.skin} dark={c.dark} sash={c.sash} bare={c.bare} /></g></g>
      {garl && <g transform="translate(0 190)"><Garland n={17} w={236 * b} d={300} c={garl} /></g>}
      {mid}
      <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${hr})`}>{prof ? <prof.H {...hp} /> : <c.H {...hp} {...(who === 'kau' ? {veil: null} : who === 'bride' ? {noback: 1} : {})} />}</g>
      {L && !L.behind && arm(L, -1)}{R && !R.behind && arm(R, 1)}
    </g>
  );
};
// Ravana's other nine heads, locked to the main one (four left, five right)
export const NineSide = ({t = 0, s = 0.56, g = 92, ...p}) => <g>{[-4, -3, -2, -1, 5, 4, 3, 2, 1].map((k) => <At key={k} x={Math.sign(k) * (62 + g * Math.abs(k))} y={3 * k * k + 5 * Math.sin(t * 9 + k)} s={s} r={k * 2}><RavProf lid={0.12 + bl(t, k + 9)} {...p} /></At>)}</g>;
export const Nine = ({t = 0, s = 0.6, g = 118, rot = 5, laugh = 0, vis = () => true, arc = g < 100 ? 1 : 4, ...p}) => <g>{[-4, 5, -3, 4, -2, 3, -1, 2, 1].filter((k) => vis(Math.sign(k) * (62 + g * Math.abs(k)))).map((k) => <At key={k} x={Math.sign(k) * (62 + g * Math.abs(k))} y={arc * k * k + (laugh ? laugh * 16 * Math.sin(t * 17 + k) : 3 * Math.sin(t * 2 + k))} s={s} r={k * (g < 100 ? rot * 0.35 : rot)} sh><RavanHead simple lid={0.15 + bl(t, k + 9)} {...p} /></At>)}</g>;

// ---------- props ----------
const Flower = ({x, y, r, c, k = 0}) => <g transform={`translate(${x} ${y}) rotate(${k * 40})`}><circle r={r} fill={c} stroke="#7a2a08" strokeWidth="4" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} transform={`rotate(${a})`} cx={r * 0.45} r={r * 0.4} fill="#fff" opacity="0.16" />)}<circle r={r * 0.3} fill="#00000030" /></g>;
export const Garland = ({n = 15, w = 240, d = 420, c = '#f08a1c', y0 = 0}) => <g>{Array.from({length: n}, (_, i) => { const u = ((i / (n - 1)) * 2 - 1) * 0.95; return <Flower key={i} x={u * w} y={y0 + d * Math.sqrt(1 - Math.pow(Math.abs(u), 2.4))} r={34} c={i % 3 === 1 ? '#c4241a' : c} k={i} />; })}</g>;
export const Petals = ({t, n = 26, o = 1, cs = ['#f08a1c', '#e8465a', '#ffd25a']}) => <g opacity={o}>{Array.from({length: n}, (_, i) => { const k = (rnd(i) + t * (0.16 + 0.14 * rnd(i + 40))) % 1; return <ellipse key={i} transform={`translate(${rnd(i + 7) * W + 60 * Math.sin(t * 1.6 + i)} ${-60 + k * (H + 120)}) rotate(${t * 90 + i * 50})`} rx="20" ry={6 + 9 * Math.abs(Math.sin(t * 3 + i))} fill={cs[i % cs.length]} />; })}</g>;
const LID = 'M-330 0 V-70 Q-330 -190 -210 -196 H210 Q330 -190 330 -70 V0Z';
export const Box = ({open = 0, glow = 0, kids, in: inn, shut = 1 - open, lock = 1}) => { const cb = id('bx'); return ( // 0,0 = rim centre; front 660 x 330
  <g>
    <Soft d="M-330 -30 H330 V330 H-330Z" k={1.3} />
    {open > 0.02 && <g><g transform={`translate(0 -40) scale(1 ${0.25 + 0.75 * open})`}><path d="M-330 0 L-300 -300 Q0 -350 300 -300 L330 0Z" fill="#6a3a1c" stroke="#2f170a" strokeWidth="8" /><path d="M-292 -10 L-268 -268 Q0 -312 268 -268 L292 -10Z" fill="#8a1c34" /><St d="M-272 -20 L-250 -250 Q0 -292 250 -250 L272 -20" /></g>
      <path d="M-330 0 L-290 -56 H290 L330 0Z" fill="#2a1008" />{glow > 0 && <ellipse cx="0" cy="-60" rx="430" ry="330" fill="url(#wglow)" opacity={glow} />}{kids && <g><clipPath id={cb}><path d="M-3000 -3000 H3000 V0 H330 L312 320 H-312 L-330 0 H-3000Z" /></clipPath><g clipPath={`url(#${cb})`}>{kids}</g></g>}</g>}
    <path d="M-330 -6 H330 L312 330 H-312Z" fill="#8a4f24" stroke="#2f170a" strokeWidth="9" strokeLinejoin="round" />
    {[80, 165, 250].map((y) => <path key={y} d={`M${-324 + y * 0.05} ${y} H${324 - y * 0.05}`} stroke="#5a2f12" strokeWidth="7" />)}
    {[[-262, 44], [44, 26], [120, 200], [-120, 120], [210, 110]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q40 -10 90 0`} stroke="#6a3a18" strokeWidth="5" fill="none" />)}
    {[-228, 170].map((x) => <g key={x}><path d={`M${x} -4 H${x + 58} V328 H${x}Z`} fill="url(#gold)" stroke="#8a5a14" strokeWidth="6" />{[40, 120, 205, 290].map((y) => <Riv key={y} x={x + 29} y={y} r={10} />)}</g>)}
    <path d="M-338 -14 H338 V34 H-338Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="6" />
    {open <= 0.02 && <g transform={`translate(0 ${-12})`}><path d={LID} fill="#9a5a2a" stroke="#2f170a" strokeWidth="9" /><path d="M-318 -96 H318" stroke="#5a2f12" strokeWidth="7" />{[-228, 170].map((x) => <g key={x}><path d={`M${x} 0 V-194 H${x + 58} V0Z`} fill="url(#gold)" stroke="#8a5a14" strokeWidth="6" /><Riv x={x + 29} y={-50} r={10} /><Riv x={x + 29} y={-140} r={10} /></g>)}<St d="M-312 -10 V-70 Q-310 -172 -206 -178 H206 Q310 -172 312 -70 V-10" /></g>}
    {lock && <g><rect x="-62" y="-34" width="124" height="142" rx="22" fill="url(#gold)" stroke="#8a5a14" strokeWidth="7" /><circle cy="30" r="19" fill="#3a1a08" /><path d="M-9 34 H9 L14 78 H-14Z" fill="#3a1a08" /></g>}
  </g>
); };
const FISH = 'M560 40 C470 -250 60 -350 -300 -230 C-420 -190 -520 -110 -600 -40 L-840 -240 C-800 -80 -800 60 -850 230 L-600 70 C-480 210 -200 300 100 290 C380 280 520 190 560 90Z';
export const Fish = ({t = 0, mouth = 0, lid = 0.1, look = [0.3, 0], brow = 0, c = '#2f86b4', d = '#174f74', belly = '#cfe6e4', evil}) => { // faces +x, about 1400 wide
  const k = id('fs'), w = Math.sin(t * 5) * 9;
  return (
    <g>
      <Soft d={FISH} k={1.6} />
      <path d={`M-60 -300 C-20 -470 140 -520 260 -500 C220 -420 240 -330 300 -270Z`} fill={d} stroke="#0c2a40" strokeWidth="8" />
      <g transform={`rotate(${w} -600 20)`}><path d="M-560 -40 L-850 -270 C-790 -100 -790 70 -860 260 L-560 80Z" fill={d} stroke="#0c2a40" strokeWidth="8" strokeLinejoin="round" /><St d="M-620 -40 L-790 -190 M-630 20 H-790 M-620 70 L-790 190" /></g>
      <clipPath id={k}><path d={`M560 ${-20 - 50 * mouth} C470 -270 60 -350 -300 -230 C-430 -186 -530 -100 -620 20 C-500 190 -200 300 100 290 C380 280 520 210 560 ${110 + 90 * mouth} L${300 - 60 * mouth} 70Z`} /></clipPath>
      <path d={`M556 ${-10 - 50 * mouth} L250 70 L556 ${110 + 90 * mouth}Z`} fill="#5a1420" />
      <g clipPath={`url(#${k})`}><rect x="-900" y="-400" width="1500" height="800" fill={c} /><path d="M-700 120 Q0 60 620 96 V400 H-700Z" fill={belly} />
        {Array.from({length: 26}, (_, i) => <path key={i} transform={`translate(${-430 + (i % 9) * 72 + (i / 9 | 0) * 34} ${-150 + (i / 9 | 0) * 74})`} d="M-26 -22 Q22 0 -26 26" fill="none" stroke={d} strokeWidth="8" strokeLinecap="round" opacity="0.7" />)}
        <path d="M160 -330 Q60 0 170 300" fill="none" stroke={d} strokeWidth="12" /></g>
      <path d={`M560 ${-20 - 50 * mouth} C470 -270 60 -350 -300 -230 C-430 -186 -530 -100 -620 20 C-500 190 -200 300 100 290 C380 280 520 210 560 ${110 + 90 * mouth} L${300 - 60 * mouth} 70Z`} fill="none" stroke="#0c2a40" strokeWidth="9" strokeLinejoin="round" />
      {(evil || mouth > 0.05) && [0, 1, 2, 3].map((i) => { const f = i / 4, a = [556 - 250 * f, -10 - 50 * mouth + (80 + 50 * mouth) * f], b = [556 - 250 * f, 110 + 90 * mouth - (40 + 90 * mouth) * f]; return <g key={i} fill="#fffaf0" stroke="#7a8a8a" strokeWidth="3"><path d={`M${a[0]} ${a[1]} l-46 14 l-8 ${44 - 24 * f}Z`} /><path d={`M${b[0]} ${b[1]} l-46 -8 l-10 ${-40 + 24 * f}Z`} /></g>; })}
      <g transform="translate(300 -96) scale(1.55)"><circle r="62" fill="#fff" opacity="0.18" /><Eye x={0} lid={lid} look={look} skin={d} line="#0a1c2a" iris={evil ? '#c4241a' : '#e0a02a'} male />{brow !== 0 && <path transform={`rotate(${brow * 22})`} d="M-70 -84 Q0 -118 76 -80" stroke="#0a1c2a" strokeWidth="20" fill="none" strokeLinecap="round" />}</g>
      <g transform={`translate(20 130) rotate(${20 + w * 2.4})`}><path d="M0 0 C-80 30 -190 120 -210 210 C-110 200 40 140 90 40Z" fill={d} stroke="#0c2a40" strokeWidth="8" /><St d="M-10 30 Q-110 100 -170 180 M40 40 Q-20 120 -90 170" /></g>
      <St d="M-560 40 C-420 180 -180 266 100 262 C330 256 440 210 500 150" />
    </g>
  );
};
export const Sword = ({l = 620}) => <g><path d={`M40 -26 C${l * 0.5} -44 ${l * 0.85} -80 ${l} -150 C${l * 0.95} -40 ${l * 0.6} 30 40 26Z`} fill="#dfe4ee" stroke="#5a6070" strokeWidth="6" strokeLinejoin="round" /><path d={`M60 4 C${l * 0.5} 0 ${l * 0.8} -30 ${l * 0.95} -110`} stroke="#fff" strokeWidth="8" fill="none" opacity="0.8" /><rect x="22" y="-66" width="30" height="132" rx="14" fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" /><rect x="-90" y="-20" width="116" height="40" rx="18" fill="#8e1c14" stroke="#3a0a08" strokeWidth="5" /><circle cx="-96" r="25" fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" /></g>;

// ---------- places ----------
export const Sky = ({a, b, c = b, moon, sun, t = 0, stars = 0}) => { const g = id('sk'); return <g><defs><linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs><rect x="-300" y="-300" width={W + 600} height={H + 600} fill={`url(#${g})`} />
  {stars > 0 && Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 60) * 1000} r={2 + 4 * rnd(i + 5)} fill="#fff" opacity={stars * (0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i)))} />)}
  {moon && <g><circle cx={moon[0]} cy={moon[1]} r="260" fill="url(#wglow)" opacity="0.45" /><circle cx={moon[0]} cy={moon[1]} r="104" fill="#fff6dc" /><circle cx={moon[0] - 30} cy={moon[1] + 20} r="18" fill="#e8dcb8" /><circle cx={moon[0] + 36} cy={moon[1] - 26} r="12" fill="#e8dcb8" /></g>}
  {sun && <g><circle cx={sun[0]} cy={sun[1]} r="620" fill="url(#glow)" /><circle cx={sun[0]} cy={sun[1]} r="140" fill="#ffe9a8" /></g>}</g>; };
export const Cloud = ({x, y, s = 1, c = '#4a3a5a', o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><g fill="#0c0410" opacity="0.2" transform="translate(-8 18)"><circle cx="-150" cy="10" r="90" /><circle cx="-40" cy="-40" r="130" /><circle cx="100" cy="-20" r="110" /><circle cx="200" cy="20" r="80" /></g><g fill={c}><circle cx="-150" cy="10" r="90" /><circle cx="-40" cy="-40" r="130" /><circle cx="100" cy="-20" r="110" /><circle cx="200" cy="20" r="80" /><rect x="-200" y="0" width="440" height="98" rx="49" /></g><St d="M-216 10 A72 72 0 0 1 -150 -62 M-130 -100 A110 110 0 0 1 40 -110 M80 -110 A90 90 0 0 1 188 -40" /></g>;
export const Bolt = ({x, y, s = 1, o}) => o > 0.02 ? <g opacity={o}><path transform={`translate(${x} ${y}) scale(${s})`} d="M40 0 L-60 330 L10 320 L-70 660 L120 250 L40 262 L120 0Z" fill="#fff6c8" stroke="#ffd25a" strokeWidth="8" strokeLinejoin="round" /><rect x="-300" y="-300" width="1700" height="2500" fill="#fff" opacity="0.22" /></g> : null;
const wave = (y, a, l, ph) => { let d = `M-200 ${H + 400} V${y}`; for (let x = -200; x <= W + 300; x += 60) d += ` L${x} ${(y + a * Math.sin(x / l + ph) + a * 0.4 * Math.sin(x / l * 2.3 + ph * 1.7)).toFixed(1)}`; return d + ` V${H + 400}Z`; };
export const Wave = ({y, a = 34, l = 120, t, v = 1.6, c = '#1f6f96', o = 1, foam = 1}) => { const d = wave(y, a, l, t * v); return <g opacity={o}><path d={wave(y - 14, a, l, t * v)} fill="#0c0410" opacity="0.18" /><path d={d} fill={c} /><path d={d.replace(/^M-200 \d+ V/, 'M-200 ').replace(/ V\d+Z$/, '')} fill="none" stroke="#fff" strokeOpacity={0.75 * foam} strokeWidth="9" strokeLinejoin="round" /><path transform="translate(0 34)" d={d.replace(/^M-200 \d+ V/, 'M-200 ').replace(/ V\d+Z$/, '')} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="5" strokeDasharray="4 20" strokeLinecap="round" /></g>; };
export const Under = ({t, a = '#0f4a6e', b = '#062238'}) => <g><Sky a={a} b="#0b3654" c={b} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 210 + 30 * Math.sin(t + i)} -40 L${-60 + i * 230 + 50 * Math.sin(t * 0.8 + i)} 2300 h170 L${230 + i * 210} -40Z`} fill="#9fe0ff" opacity="0.07" />)}{[[60, 1920, 1], [980, 1900, 1.2], [240, 1940, 0.7], [840, 1930, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-40, 0, 40].map((q) => <path key={q} d={`M${q} 0 C${q - 40} -120 ${q + 50 + 20 * Math.sin(t * 2 + q)} -220 ${q + 24 * Math.sin(t * 2 + q)} -380`} stroke={i % 2 ? '#2a7a5a' : '#1f5f50'} strokeWidth="26" fill="none" strokeLinecap="round" />)}</g>)}</g>;
export const Bubbles = ({t, n = 22, x0 = 0, w = W}) => <g>{Array.from({length: n}, (_, i) => { const k = (rnd(i) + t * (0.2 + 0.2 * rnd(i + 30))) % 1; return <circle key={i} cx={x0 + rnd(i + 11) * w + 24 * Math.sin(t * 3 + i)} cy={H - k * (H + 80)} r={7 + 22 * rnd(i + 20)} fill="#bfeaff" fillOpacity="0.16" stroke="#d8f4ff" strokeOpacity="0.7" strokeWidth="4" />; })}</g>;
export const Splash = ({x, y, k, s = 1}) => k > 0 && k < 1 ? <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k * k}>{Array.from({length: 22}, (_, i) => { const a = -Math.PI * (0.08 + 0.84 * rnd(i)), v = 260 + 520 * rnd(i + 9); return <circle key={i} cx={Math.cos(a) * v * k * 1.3} cy={Math.sin(a) * v * k * 1.7 + 700 * k * k} r={(12 + 30 * rnd(i + 4)) * (1 - 0.5 * k)} fill={i % 3 ? '#d8f2ff' : '#7cc4e4'} stroke="#3a88ae" strokeWidth="3" />; })}</g> : null;
export const Hall = ({t, wall = '#7a2f52', col = '#e0a04a', win = '#ffcf7a'}) => ( // palace arch with a curtain and hanging lamps
  <g>
    <rect x="-300" y="-300" width={W + 600} height={H + 600} fill={wall} />
    {Array.from({length: 40}, (_, i) => <g key={i} transform={`translate(${(i % 8) * 170 - 40 + ((i / 8 | 0) % 2) * 85} ${(i / 8 | 0) * 330 + 60})`} opacity="0.16"><path d="M0 -44 Q30 0 0 44 Q-30 0 0 -44Z M-44 0 Q0 30 44 0 Q0 -30 -44 0Z" fill="#fff" /></g>)}
    <path d="M200 2100 V760 Q200 560 330 520 Q350 380 540 300 Q730 380 750 520 Q880 560 880 760 V2100Z" fill={win} stroke={col} strokeWidth="34" /><circle cx="540" cy="820" r="620" fill="url(#wglow)" opacity="0.6" />
    {[60, 1020].map((x) => <g key={x}><rect x={x - 62} y="-60" width="124" height="2100" fill={col} stroke="#6a3a10" strokeWidth="7" /><rect x={x - 84} y="150" width="168" height="70" rx="16" fill="#f4cc5a" stroke="#6a3a10" strokeWidth="6" /><St d={`M${x - 30} 260 V1900 M${x + 30} 260 V1900`} stroke="#6a3a10" /></g>)}
    <path d="M-60 -60 H1140 V70 Q1080 150 1000 70 Q920 150 840 70 Q760 150 680 70 Q600 150 520 70 Q440 150 360 70 Q280 150 200 70 Q120 150 40 70 Q0 120 -60 70Z" fill="#c4303a" stroke="#6a1018" strokeWidth="7" />
    {[250, 830].map((x, i) => <g key={x} transform={`rotate(${3 * Math.sin(t * 1.6 + i)} ${x} 60)`}><path d={`M${x} 90 V330`} stroke="#8a5a14" strokeWidth="6" /><circle cx={x} cy="380" r="120" fill="url(#wglow)" opacity="0.8" /><path d={`M${x - 46} 350 H${x + 46} Q${x + 34} 410 ${x} 416 Q${x - 34} 410 ${x - 46} 350Z`} fill="url(#gold)" stroke="#8a5a14" strokeWidth="5" /><path d={`M${x} 350 Q${x - 20} 320 ${x + 4 * Math.sin(t * 12)} 284 Q${x + 20} 320 ${x} 350Z`} fill="#ff9a3c" /></g>)}
  </g>
);
export const Palm = ({x, y, s = 1, t, flip, k = 0}) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-34 0 C-30 -260 20 -480 120 -680 L170 -660 C90 -460 60 -260 50 0Z" fill="#8a5a30" stroke="#4a2c14" strokeWidth="7" />{[90, 190, 290, 390, 490, 590].map((q) => <path key={q} d={`M${-28 + q * q * 0.0003 + q * 0.03} ${-q} q36 18 72 -4`} stroke="#4a2c14" strokeWidth="6" fill="none" />)}<g transform={`translate(146 -670) rotate(${4 * Math.sin(t * 1.7 + k)})`}>{[-170, -130, -80, -30, 10, 50].map((a, i) => <path key={a} transform={`rotate(${a})`} d="M0 -14 C120 -90 260 -70 380 40 C260 0 130 10 0 18Z" fill={i % 2 ? '#2f7a44' : '#3f9452'} stroke="#1a4a2a" strokeWidth="6" />)}<circle cx="14" cy="26" r="28" fill="#6a3f1c" /><circle cx="-26" cy="18" r="26" fill="#7a4a22" /></g></g>;
export const Isle = ({t, y = 1250, dusk}) => <g><path d={`M-200 ${y + 80} Q200 ${y - 70} 620 ${y - 20} T1300 ${y + 40} V2400 H-200Z`} fill={dusk ? '#e0a860' : '#f0cf8a'} stroke="#a8783a" strokeWidth="8" /><path d={`M-200 ${y + 260} Q300 ${y + 170} 700 ${y + 230} T1300 ${y + 200} V2400 H-200Z`} fill={dusk ? '#c98c48' : '#e2b86c'} />{Array.from({length: 30}, (_, i) => <circle key={i} cx={rnd(i) * W} cy={y + 80 + rnd(i + 4) * 560} r={4 + 6 * rnd(i + 9)} fill="#8a5a2a" opacity="0.4" />)}</g>;
export const Plank = ({w = 900, bare}) => <g>{!bare && <Soft d={`M${-w / 2} -30 H${w / 2} V40 H${-w / 2}Z`} />}<path d={`M${-w / 2} -22 L${-w / 2 + 40} -36 H${w / 2 - 20} L${w / 2 + 30} -6 L${w / 2 - 6} 40 H${-w / 2 + 14} L${-w / 2 - 30} 12Z`} fill="#a86a34" stroke="#4a2a10" strokeWidth="8" strokeLinejoin="round" /><path d={`M${-w / 2 + 40} 2 H${w / 2 - 40}`} stroke="#6a3f1a" strokeWidth="6" /><Riv x={-w / 3} y={2} /><Riv x={w / 3} y={2} /></g>;
export const Hull = () => <g><path d="M-560 -40 Q-600 -190 -720 -230 Q-660 60 -430 210 H430 Q660 60 720 -230 Q600 -190 560 -40Z" fill="#a4592a" stroke="#4a2410" strokeWidth="10" strokeLinejoin="round" /><path d="M-600 20 Q0 70 600 20 M-520 120 Q0 170 520 120" stroke="#6a3416" strokeWidth="8" fill="none" /><path d="M-566 -50 H566 V4 H-566Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="7" />{[-420, -210, 0, 210, 420].map((x) => <Riv key={x} x={x} y={-23} r={14} />)}<St d="M-640 -130 Q-590 60 -410 184 H410 Q590 60 640 -130" /></g>;
export const Rays = ({t, x = 540, y = 860, c = '#ffe9b0', o = 0.16}) => <g>{Array.from({length: 16}, (_, i) => <path key={i} transform={`translate(${x} ${y}) rotate(${i * 22.5 + t * 10})`} d="M-40 -200 L0 -1700 L40 -200Z" fill={c} opacity={o} />)}</g>;
