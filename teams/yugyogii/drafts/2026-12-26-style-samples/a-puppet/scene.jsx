// Sample A: YugYogii puppet style, big faces. Pure SVG: same paper-cut + stitches + brass rivets look as kit.jsx,
// drawn for close-ups. Scene({t}) is a full 1080x1920 frame, so it can be wrapped in a Remotion comp later.
import React from 'react';
import TX from './texts.json';
export const W = 1080, H = 1920;
let uid = 0;
export const resetIds = () => { uid = 0; };
const id = (p) => `${p}${uid++}`;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lin = (t, a, b, f = 0, g = 1) => f + (g - f) * cl((t - a) / (b - a));
const ss = (t, a, b, f = 0, g = 1) => { const x = cl((t - a) / (b - a)); return f + (g - f) * x * x * (3 - 2 * x); };
const out = (t, a, b, f = 0, g = 1) => { const x = cl((t - a) / (b - a)); return f + (g - f) * (1 - Math.pow(1 - x, 3)); };
const pop = (t, a, d = 0.35) => { const x = cl((t - a) / d); return x >= 1 ? 1 : 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const shake = (t, a, d = 0.45, amp = 26) => (t < a || t > a + d ? [0, 0] : [Math.sin((t - a) * 90) * amp * (1 - (t - a) / d), Math.cos((t - a) * 73) * amp * (1 - (t - a) / d)]);

const St = (p) => <path fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="3 13" strokeLinecap="round" {...p} />;
const Riv = ({x, y, r = 11}) => <g><circle cx={x} cy={y} r={r} fill="#e8c46a" stroke="#8a6420" strokeWidth="3" /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill="#fff3c4" /></g>;

const Soft = ({d, dx = -10, dy = 14, k = 1}) => <g transform={`translate(${dx} ${dy})`} fill="#0c0410" stroke="#0c0410" strokeLinejoin="round">{[58, 42, 27, 13].map((w) => <path key={w} d={d} strokeWidth={w * k} opacity="0.13" />)}</g>;
export const Defs = () => (
  <defs>
    <radialGradient id="glow"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ff9a3c" stopOpacity="0.5" /><stop offset="1" stopColor="#ff5a1e" stopOpacity="0" /></radialGradient>
    <radialGradient id="wglow"><stop offset="0" stopColor="#fffbe6" stopOpacity="1" /><stop offset="0.3" stopColor="#ffe08a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe48a" /><stop offset="0.5" stopColor="#f2b632" /><stop offset="1" stopColor="#b9781c" /></linearGradient>
    <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stopColor="#12040c" stopOpacity="0" /><stop offset="1" stopColor="#12040c" stopOpacity="0.8" /></radialGradient>
    <linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stopColor="#ff7a2a" stopOpacity="0" /><stop offset="1" stopColor="#ff7a2a" stopOpacity="0.5" /></linearGradient>
  </defs>
);

// ---------------- the big puppet face (local units: about 320 wide, 430 tall, centre at the nose) ----------------
const FACE = 'M-156 -110 C-170 10 -150 120 -78 196 Q0 256 78 196 C150 120 170 10 156 -110 Q150 -225 0 -230 Q-150 -225 -156 -110Z';
const EYE = 'M-60 4 Q-6 -46 58 -4 Q4 36 -60 4Z';
const Eye = ({x, flip, lid, look, skin, line, iris, male}) => {
  const c = id('e');
  return (
    <g transform={`translate(${x} -34) scale(${flip ? -1.12 : 1.12} 1.12)`}>
      <clipPath id={c}><path d={EYE} /></clipPath>
      <path d={EYE} fill="#fffaf0" />
      <g clipPath={`url(#${c})`}>
        <g transform={`translate(${(flip ? -1 : 1) * look[0] * 22} ${look[1] * 12})`}>
          <circle cx="0" cy="-6" r="25" fill={iris} /><circle cx="0" cy="-6" r="13" fill="#120a0a" /><circle cx={flip ? 8 : -8} cy="-14" r="6" fill="#fff" />
        </g>
        <path d="M-70 -60 H70 V-34 Q0 -14 -70 -26Z" fill="#000" opacity="0.22" />
        <rect x="-70" y="-64" width="140" height={26 + 78 * lid} fill={skin} />
        <path d={`M-70 ${-38 + 78 * lid} H70`} stroke={line} strokeWidth="9" />
      </g>
      <path d={'M-66 6 Q-6 -52 62 -6' + (male ? '' : ' L84 -16')} stroke={line} strokeWidth={male ? 9 : 11} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - 0.75 * lid} />
      <path d="M-60 6 Q4 40 60 -2" stroke={line} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-70 -44 Q0 -84 72 -40" stroke="#000" strokeOpacity="0.18" strokeWidth="7" fill="none" strokeLinecap="round" />
    </g>
  );
};
export const Head = ({skin, dark, hair = '#1b1018', lid = 0, look = [0, 0], brow = 0, mouth = 0, crown, must, beard, tilak = 'u', male, iris = '#5a2f16', simple, turn = 0, lip = '#b2473f', sad = 0, glow = 0, sil}) => {
  const c = id('f');
  return (
    <g>
      <Soft d={FACE + (simple ? '' : ' M-168 -120 C-250 40 -230 230 -178 300 L-110 150 M168 -120 C250 40 230 230 178 300 L110 150') + ' ' + (sil || '')} />
      {!simple && <path d="M-168 -120 C-250 40 -230 230 -178 300 L-110 150 M168 -120 C250 40 230 230 178 300 L110 150" fill={hair} />}
      <g><ellipse cx="-164" cy="-10" rx="30" ry="50" fill={dark} /><ellipse cx="164" cy="-10" rx="30" ry="50" fill={dark} />
        <ellipse cx="-164" cy="-8" rx="17" ry="32" fill={skin} opacity="0.7" /><ellipse cx="164" cy="-8" rx="17" ry="32" fill={skin} opacity="0.7" />
        {[-172, 172].map((x) => <g key={x}><circle cx={x} cy="62" r="22" fill="none" stroke="url(#gold)" strokeWidth="9" /><circle cx={x} cy="96" r="15" fill="url(#gold)" stroke="#8a6420" strokeWidth="3" /></g>)}
      </g>
      <path d={FACE} fill={skin} stroke={dark} strokeWidth="5" />
      <clipPath id={c}><path d={FACE} /></clipPath>
      <g clipPath={`url(#${c})`}>
        <path d="M-170 -240 H-60 C-150 -90 -140 90 -40 260 H-170Z" fill="#000" opacity="0.13" />
        <path d="M-160 -130 Q0 -250 160 -130 V-260 H-160Z" fill={hair} />
        {!male && <g><ellipse cx="-84" cy="70" rx="46" ry="30" fill="#ff6a3a" opacity="0.13" /><ellipse cx="84" cy="70" rx="46" ry="30" fill="#ff6a3a" opacity="0.13" /></g>}
        {male && <path d="M-150 60 Q-120 160 -60 196 Q0 240 60 196 Q120 160 150 60 Q110 150 50 172 Q0 190 -50 172 Q-110 150 -150 60Z" fill="#3a2a2a" opacity="0.16" />}
        {glow > 0 && <rect x="-180" y="-240" width="360" height="500" fill="url(#under)" opacity={glow} />}
      </g>
      <g transform={`translate(${turn * 26} 0)`}>
        <Eye x={-76} lid={lid} look={look} skin={dark} line="#170c10" iris={iris} male={male} flip />
        <Eye x={76} lid={lid} look={look} skin={dark} line="#170c10" iris={iris} male={male} />
        {[-1, 1].map((s) => <path key={s} transform={`translate(${s * 78} ${-112 + 8 * brow}) scale(${s} 1) rotate(${-20 * brow + 16 * sad})${male ? ' scale(1.05 1.25)' : ''}`} d="M-58 14 Q-10 -26 66 -4 Q0 -4 -54 26Z" fill={hair} stroke={hair} strokeWidth="6" strokeLinejoin="round" />)}
        {brow > 0.4 && <path d="M-14 -112 V-86 M12 -112 V-86" stroke={dark} strokeWidth="6" strokeLinecap="round" />}
        <path d="M-8 -60 Q-20 20 -36 44 Q-30 66 0 66 Q30 66 36 44" fill="none" stroke={dark} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-6 -50 Q-10 10 -4 46 Q8 52 14 40 Q4 0 6 -50Z" fill="#fff" opacity="0.14" />
        <g transform="translate(0 118)">
          {mouth > 0.05 && <path d={`M-46 ${20 * sad} Q0 ${-16} 46 ${20 * sad} Q0 ${20 + 60 * mouth} -46 ${20 * sad}Z`} fill="#3a0d12" />}
          {mouth > 0.25 && sad < 0.3 && <path d="M-32 -2 Q0 -12 32 -2 L28 9 Q0 4 -28 9Z" fill="#fffaf0" />}
          <path d={`M-52 ${22 * sad} Q-20 -20 0 -10 Q20 -20 52 ${22 * sad} Q0 ${-2 - 4 * mouth} -52 ${22 * sad}Z`} fill={lip} />
          <path d={`M-52 ${22 * sad} Q0 ${2 + 62 * mouth} 52 ${22 * sad} Q0 ${34 + 66 * mouth} -52 ${22 * sad}Z`} fill={lip} />
        </g>
        {beard && <path d="M-150 60 C-140 170 -90 230 -60 330 Q0 400 60 330 C90 230 140 170 150 60 C120 150 80 158 56 140 Q0 176 -56 140 C-80 158 -120 150 -150 60Z" fill={beard} stroke="#00000033" strokeWidth="4" />}
        {beard && [-60, -25, 10, 45].map((x) => <path key={x} d={`M${x} 210 Q${x + 8} 270 ${x * 0.5 + 6} 330`} stroke="#00000022" strokeWidth="6" fill="none" strokeLinecap="round" />)}
        {beard && <path d="M-6 92 Q-60 74 -104 122 Q-54 128 -6 106 M6 92 Q60 74 104 122 Q54 128 6 106" fill={beard} stroke="#00000033" strokeWidth="4" />}
        {must && [-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d="M2 88 C50 70 90 96 128 90 C158 84 168 54 150 40 C190 44 192 112 134 124 C84 134 40 122 2 104Z" fill={hair} stroke="#000" strokeOpacity="0.4" strokeWidth="4" />)}
        {tilak === 'u' && <g><path d="M-20 -178 Q-20 -112 0 -106 Q20 -112 20 -178" fill="none" stroke="#f7e6b0" strokeWidth="9" strokeLinecap="round" /><path d="M0 -180 V-122" stroke="#c43c3c" strokeWidth="11" strokeLinecap="round" /></g>}
        {tilak === 'tri' && <g>{[-168, -150, -132].map((y) => <path key={y} d={`M-58 ${y + 6} Q0 ${y - 8} 58 ${y + 6}`} stroke="#f2eee6" strokeWidth="8" fill="none" strokeLinecap="round" />)}<circle cx="0" cy="-150" r="12" fill="#c43c3c" /></g>}
      </g>
      <St d="M-138 -80 C-148 20 -128 116 -66 180 Q0 230 66 180 C128 116 148 20 138 -80" />
      {crown}
    </g>
  );
};
const Gem = ({x, y, r, c}) => <g><ellipse cx={x} cy={y} rx={r} ry={r * 1.3} fill={c} stroke="#8a5a14" strokeWidth="6" /><ellipse cx={x - r * 0.3} cy={y - r * 0.45} rx={r * 0.25} ry={r * 0.35} fill="#fff" opacity="0.75" /></g>;
const KingCrown = () => (
  <g transform="translate(0 -190)">
    <path d="M-176 30 L-206 -90 L-128 -40 L-112 -160 L-52 -84 L0 -260 L52 -84 L112 -160 L128 -40 L206 -90 L176 30 Q0 -40 -176 30Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="7" strokeLinejoin="round" />
    <path d="M-178 34 Q0 -40 178 34 L172 -6 Q0 -78 -172 -6Z" fill="#8e1c14" stroke="#8a5a14" strokeWidth="5" />
    {[-130, -78, 78, 130].map((x) => <circle key={x} cx={x} cy={-18 - 30 * (1 - Math.abs(x) / 150)} r="12" fill="#ffe48a" stroke="#8a5a14" strokeWidth="4" />)}
    <Gem x={0} y={-108} r={30} c="#c4241a" /><circle cx="0" cy="-262" r="20" fill="#c4241a" stroke="#8a5a14" strokeWidth="5" />
    <circle cx="-112" cy="-160" r="13" fill="#ffe48a" /><circle cx="112" cy="-160" r="13" fill="#ffe48a" />
    <St d="M-160 -56 L-134 -20 M-104 -120 L-60 -56 M104 -120 L60 -56 M160 -56 L134 -20 M-30 -160 L-44 -70 M30 -160 L44 -70" stroke="#7a4a10" />
  </g>
);
const PrinceCrown = ({gem = '#2a6fd6'}) => (
  <g transform="translate(0 -190)">
    <ellipse cx="0" cy="-70" rx="80" ry="86" fill="#1b1018" />
    <path d="M-172 34 L-150 -46 L-96 -18 L-60 -84 L0 -170 L60 -84 L96 -18 L150 -46 L172 34 Q0 -36 -172 34Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="7" strokeLinejoin="round" />
    <Gem x={0} y={-72} r={25} c={gem} />
    {[-108, -60, 60, 108].map((x) => <circle key={x} cx={x} cy={2 - 22 * (1 - Math.abs(x) / 130)} r="10" fill="#fff3c4" stroke="#8a5a14" strokeWidth="3" />)}
  </g>
);
const RamCrown = () => (
  <g transform="translate(0 -190)">
    <path d="M-150 14 Q-150 -150 -60 -214 Q-30 -250 0 -320 Q30 -250 60 -214 Q150 -150 150 14Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="7" />
    <path d="M-176 34 Q0 -40 176 34 L166 -22 Q0 -92 -166 -22Z" fill="#e0962a" stroke="#8a5a14" strokeWidth="6" />
    <Gem x={0} y={-104} r={30} c="#1f9a58" /><circle cx="0" cy="-322" r="18" fill="#fff3c4" stroke="#8a5a14" strokeWidth="5" />
    {[-112, 112].map((x) => <Gem key={x} x={x} y={-52} r={15} c="#c4241a" />)}
    <St d="M-110 -60 Q-110 -150 -40 -200 M110 -60 Q110 -150 40 -200 M-60 -170 Q0 -210 60 -170" stroke="#7a4a10" />
  </g>
);
const Jata = () => (
  <g transform="translate(0 -190)">
    <path d="M-160 10 Q-170 -110 -70 -140 Q-90 -250 0 -260 Q90 -250 70 -140 Q170 -110 160 10 Q0 -70 -160 10Z" fill="#d9d4c8" stroke="#a49c8c" strokeWidth="6" />
    <path d="M-84 -136 Q0 -110 84 -136" stroke="#a0602a" strokeWidth="20" fill="none" strokeLinecap="round" />
    <St d="M-120 -20 Q-110 -90 -40 -116 M120 -20 Q110 -90 40 -116 M-40 -190 Q0 -220 40 -190" stroke="#8a8272" />
  </g>
);

export const RavanHead = (p) => <Head skin="#8c76a6" dark="#5a4672" lip="#7d3550" iris="#8a2a14" must sil="M-176 -160 L-206 -280 L-128 -230 L-112 -350 L-52 -274 L0 -450 L52 -274 L112 -350 L128 -230 L206 -280 L176 -160Z" tilak="tri" crown={p.simple ? <g transform="scale(0.96)"><KingCrown /></g> : <KingCrown />} {...p} />;
export const LakHead = (p) => <Head sil="M-172 -156 L-150 -236 L-60 -274 L0 -360 L60 -274 L150 -236 L172 -156Z" male lip="#b9785a" skin="#eebf93" dark="#b9805a" crown={<PrinceCrown />} {...p} />;
export const RamHead = (p) => <Head sil="M-176 -156 L-166 -212 Q-140 -340 -60 -404 L0 -510 L60 -404 Q140 -340 166 -212 L176 -156Z" male skin="#6aa9d0" dark="#3a789e" iris="#2a1a16" lip="#8a6a86" crown={<RamCrown />} {...p} />;
export const ValHead = (p) => <Head sil="M-160 -180 Q-170 -300 -70 -330 Q-90 -440 0 -450 Q90 -440 70 -330 Q170 -300 160 -180Z" skin="#d9a77a" dark="#a07048" hair="#cfc9bc" beard="#efeadf" crown={<Jata />} {...p} />;

const Bust = ({robe, trim, skin, dark, bare, y = 250, sash, plain}) => (
  <g transform={`translate(0 ${y})`}>
    <Soft d="M-70 -20 C-190 20 -330 30 -400 150 L-440 700 H440 L400 150 C330 30 190 20 70 -20Z" />
    <path d="M-70 -90 H70 V60 H-70Z" fill={dark} />
    <path d="M-70 -20 C-190 20 -330 30 -400 150 L-440 700 H440 L400 150 C330 30 190 20 70 -20 Q0 60 -70 -20Z" fill={bare ? skin : robe} stroke="#00000044" strokeWidth="5" />
    {sash && <path d="M120 0 C240 30 330 40 396 140 L440 700 H-120 C-60 460 40 200 120 0Z" fill={sash} stroke="#00000033" strokeWidth="5" />}
    {sash && <St d="M136 40 C60 230 -40 470 -96 690" />}
    <path d="M-120 6 Q0 200 120 6" stroke="url(#gold)" strokeWidth="34" fill="none" strokeLinecap="round" />
    <path d="M-120 6 Q0 200 120 6" stroke="#8a5a14" strokeWidth="5" strokeDasharray="5 15" fill="none" />
    <Gem x={0} y={118} r={24} c={trim} />
    <St d="M-392 170 L-428 690 M392 170 L428 690" />
    {!plain && <g><Riv x={-352} y={128} r={16} /><Riv x={352} y={128} r={16} /></g>}
  </g>
);

// ---------------- places ----------------
const Embers = ({t, n = 34, o = 1, spd = 1}) => <g opacity={o}>{Array.from({length: n}, (_, i) => {
  const k = (rnd(i) + t * (0.16 + 0.2 * rnd(i + 50)) * spd) % 1;
  const x = rnd(i + 9) * W + Math.sin(t * 2 + i * 3) * 34, y = H * (1.05 - 1.1 * k), r = 3 + 7 * rnd(i + 20);
  return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? '#ffb347' : '#ff6a2a'} opacity={Math.sin(k * Math.PI)} />;
})}</g>;
const Flame = ({x, y, s = 1, t, k = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="-80" r="190" fill="url(#glow)" opacity={0.55 + 0.12 * Math.sin(t * 11 + k)} />
    {[[-46, 0.75, '#d8401c'], [44, 0.85, '#d8401c'], [0, 1.15, '#f07a24'], [4, 0.72, '#ffd25a']].map(([dx, h, c], i) => {
      const w = Math.sin(t * 9 + k + i * 1.7) * 16;
      return <path key={i} d={`M${dx - 46} 0 C${dx - 60} ${-70 * h} ${dx - 14 + w} ${-110 * h} ${dx + w * 1.6} ${-220 * h * (1 + 0.08 * Math.sin(t * 13 + i))} C${dx + 24 + w} ${-120 * h} ${dx + 62} ${-70 * h} ${dx + 46} 0Z`} fill={c} />;
    })}
  </g>
);
const Smoke = ({x, y, s = 1, t, k = 0, c = '#2a1520'}) => <g>{Array.from({length: 7}, (_, i) => {
  const u = (t * 0.12 + i / 7 + k) % 1;
  return <circle key={i} cx={x + Math.sin(u * 5 + i + k * 9) * 60 * s + 90 * u * s} cy={y - 760 * u * s} r={(46 + 130 * u) * s} fill={c} opacity={0.55 * Math.sin(u * Math.PI)} />;
})}</g>;
const Wheel = ({x, y, r, rot = 0, c = '#4a2a1a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M${-r} 0 A${r} ${r} 0 1 1 ${r * 0.7} ${r * 0.7}`} fill="none" stroke={c} strokeWidth={r * 0.2} />
    {[0, 45, 90, 135, 180, 225, 270].map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 0 H${r * 0.95}`} stroke={c} strokeWidth={r * 0.1} strokeLinecap="round" />)}
    <circle r={r * 0.2} fill="#8a5a2a" stroke="#2a160c" strokeWidth={r * 0.04} /><Riv x={0} y={0} r={r * 0.08} />
    <St d={`M${-r} 0 A${r} ${r} 0 1 1 ${r * 0.7} ${r * 0.7}`} />
  </g>
);
const Shaft = ({len, w = 16, glow = 0, tip = 1}) => ( // arrow along +x, tip at 0,0
  <g>
    {glow > 0 && <circle r={150} fill="url(#wglow)" opacity={glow} />}
    <rect x={-len} y={-w / 2} width={len} height={w} rx={w / 2} fill="url(#gold)" stroke="#8a5a14" strokeWidth="3" />
    {tip > 0 && <path d={`M10 0 L${-w * 4.2} ${-w * 1.9} L${-w * 2.8} 0 L${-w * 4.2} ${w * 1.9}Z`} fill="#fff3c4" stroke="#8a5a14" strokeWidth="4" strokeLinejoin="round" />}
    {[-1, 1].map((s) => <path key={s} d={`M${-len} 0 L${-len - w * 3.4} ${s * w * 2.8} L${-len + w * 5} ${s * w * 2.8} L${-len + w * 9} 0Z`} fill="#f4f1e8" stroke="#8a5a14" strokeWidth="4" strokeLinejoin="round" />)}
  </g>
);
// scorched ground seen from above, filling the frame
const Ground = ({t, tint = '#4a1f22'}) => (
  <g>
    <rect x={-900} y={-900} width={W + 1800} height={H + 1800} fill={tint} />
    {Array.from({length: 44}, (_, i) => { const x = rnd(i) * (W + 700) - 350, y = rnd(i + 77) * (H + 600) - 300, r = 120 + 200 * rnd(i + 5); return <path key={i} transform={`translate(${x} ${y}) rotate(${rnd(i + 3) * 360})`} d={`M${-r} 0 Q${-r * 0.4} ${-r * 0.7} ${r * 0.2} ${-r * 0.5} Q${r} ${-r * 0.2} ${r * 0.7} ${r * 0.4} Q0 ${r * 0.8} ${-r} 0Z`} fill={i % 2 ? '#5e2a26' : '#38161c'} opacity="0.55" />; })}
    {Array.from({length: 40}, (_, i) => { const x = rnd(i + 200) * (W + 700) - 350, y = rnd(i + 301) * (H + 600) - 300, a = rnd(i + 5) * 6.28; const p = [0, 1, 2, 3].map((k) => [x + Math.cos(a) * k * 90 + 40 * (rnd(i * 7 + k) - 0.5), y + Math.sin(a) * k * 90 + 60 * (rnd(i * 9 + k) - 0.5)]); return <g key={i}><path d={'M' + p.map((q) => q.join(' ')).join(' L')} stroke="#1a080c" strokeWidth={13 - (i % 5) * 1.6} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={'M' + p.map((q) => q.join(' ')).join(' L')} stroke="#ff7a2a" strokeWidth="3" opacity={0.25 + 0.3 * Math.abs(Math.sin(t * 1.6 + i))} fill="none" strokeLinejoin="round" /></g>; })}
  </g>
);
const Lanka = ({t}) => (
  <g>
    {[[150, 1010, 200, 330], [930, 1030, 210, 300], [540, 1010, 330, 520]].map(([x, y, w, h], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect x={-w / 2} y={-h * 0.5} width={w} height={h * 0.5 + 200} fill={i === 2 ? '#b9781c' : '#8a5216'} />
        <path d={`M${-w * 0.42} ${-h * 0.5} Q${-w * 0.42} ${-h * 0.95} 0 ${-h * 1.12} Q${w * 0.42} ${-h * 0.95} ${w * 0.42} ${-h * 0.5}Z`} fill={i === 2 ? '#f2b632' : '#c98a26'} stroke="#7a4a10" strokeWidth="6" />
        <path d={`M0 ${-h * 1.1} V${-h * 1.34}`} stroke="#ffe48a" strokeWidth="12" strokeLinecap="round" />
        <St d={`M${-w * 0.2} ${-h * 0.55} Q${-w * 0.2} ${-h * 0.9} 0 ${-h * 1.05} M${w * 0.2} ${-h * 0.55} Q${w * 0.2} ${-h * 0.9} 0 ${-h * 1.05}`} stroke="#7a4a10" />
        {[-0.28, 0, 0.28].map((k) => <path key={k} d={`M${w * k - 24} ${-h * 0.12} V${-h * 0.28} Q${w * k} ${-h * 0.42} ${w * k + 24} ${-h * 0.28} V${-h * 0.12}Z`} fill="#ff9a3c" stroke="#5a2a10" strokeWidth="5" opacity={0.75 + 0.25 * Math.sin(t * 9 + k * 9)} />)}
      </g>
    ))}
  </g>
);
const Hand = ({skin, dark, cuff = '#8e1c14', n = 3}) => ( // n fingers up
  <g>
    <Soft d="M-86 190 L-96 620 H96 L86 190Z M-104 20 Q-112 190 -84 214 H84 Q116 170 104 20 Q0 -24 -104 20Z" />
    <path d="M-86 190 L-96 620 H96 L86 190Z" fill={skin} stroke={dark} strokeWidth="6" />
    <path d="M-104 300 H104 V400 H-104Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="6" /><Gem x={0} y={350} r={20} c={cuff} />
    {[[-62, -14, 210], [-6, 0, 246], [52, 13, 214]].map(([x, r, l], i) => i < n && (
      <g key={i} transform={`translate(${x} 20) rotate(${r})`}><rect x="-29" y={-l} width="58" height={l + 40} rx="29" fill={skin} stroke={dark} strokeWidth="6" /><path d={`M-14 ${-l * 0.42} h28 M-14 ${-l * 0.68} h28`} stroke={dark} strokeWidth="4" /><rect x="-15" y={-l + 9} width="30" height="32" rx="13" fill="#f6dcd0" opacity="0.7" /></g>
    ))}
    <path d="M-104 20 Q-112 190 -84 214 H84 Q116 170 104 20 Q0 -24 -104 20Z" fill={skin} stroke={dark} strokeWidth="6" />
    <g transform="translate(92 120) rotate(-62)"><rect x="-28" y="-130" width="56" height="170" rx="28" fill={skin} stroke={dark} strokeWidth="6" /></g>
    <St d="M-82 60 Q-86 170 -66 196" /><Riv x={0} y={200} r={14} />
  </g>
);

const Txt = ({text, t, at, y = 1500, s = 104, c = '#fff', till = 99}) => {
  const k = pop(t, at, 0.28), o = Math.min(cl((t - at) / 0.1), 1 - cl((t - till) / 0.12));
  if (o <= 0) return null;
  const I = TX[text], q = (s / 160) * (0.7 + 0.3 * k);
  return <g transform={`translate(540 ${y}) scale(${q})`} opacity={o}><image href={I.u} x={-I.w / 2} y={-230} width={I.w} height={I.h} /></g>;
};
const Cam = ({z = 1, x = 0, y = 0, r = 0, cx = 540, cy = 900, children}) => <g transform={`translate(${cx + x} ${cy + y}) rotate(${r}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
const At = ({x, y, s = 1, r = 0, o = 1, sh, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>{children}</g>;

// ---------------- shots ----------------
const Side = ({x, y, s, g = 118, rot = 5, ks = [-4, 5, -3, 4, -2, 3, -1, 2, 1], ...p}) => <g>{ks.map((k) => <At key={k} x={x + Math.sign(k) * s * (62 + g * Math.abs(k))} y={y + 6 * k * k} s={s * 0.6} r={k * rot} sh><RavanHead simple {...p} /></At>)}</g>;

// 1: the fallen king's face fills the frame; the eyes snap open
const S1 = ({t}) => {
  const op = out(t, 0.28, 0.42), [sx, sy] = shake(t, 0.3, 0.5, 22);
  return (
    <g>
      <Cam z={1.0 + 0.16 * out(t, 0.28, 1.8)} x={sx} y={sy} r={-3 + 2 * t}>
        <Ground t={t} /><Flame x={90} y={420} s={1.0} t={t} /><Flame x={1010} y={1560} s={1.1} t={t} k={3} />
        <g transform="rotate(-9 540 830)"><Side x={540} y={760} s={2.45} g={95} ks={[-2, 2, -1, 1]} lid={1} sad={0.5} glow={0.5} /></g>
        <At x={540} y={900} s={2.45} r={-9} sh><Bust bare skin="#8c76a6" dark="#5a4672" trim="#c4241a" y={255} /></At>
        <At x={540} y={830} s={2.45} r={-9} sh><RavanHead lid={1 - op} look={[0.1, 0]} brow={0.7 * op} mouth={0.25 * op} sad={0.55} glow={0.7} /></At>
      </Cam>
      <Embers t={t} />
    </g>
  );
};
// 2: Lakshman's face, and Ravana's hand rises with three fingers
const S2 = ({t}) => {
  const u = t - 1.62;
  return (
    <g>
      <Cam z={1.04 + 0.05 * u} x={-20 * u}>
        <rect width={W} height={H} fill="#3a1836" /><circle cx="800" cy="700" r="900" fill="url(#glow)" opacity="0.55" />
        <Smoke x={160} y={1300} s={1.3} t={t} /><Smoke x={900} y={1200} s={1.2} t={t} k={0.4} />
        <Flame x={120} y={1330} s={1.4} t={t} /><Flame x={980} y={1300} s={1.2} t={t} k={2} />
        <At x={610} y={880} s={2.15} r={3} sh><Bust robe="#d8573a" trim="#2a6fd6" skin="#eebf93" dark="#b9805a" bare sash="#d8573a" /></At>
        <At x={610} y={790} s={2.15} r={3 + 3 * Math.sin(u * 1.6)} sh><LakHead lid={0.12 + 0.88 * (u > 0.5 && u < 0.62 ? 1 : 0)} look={[-0.7 * ss(t, 2.3, 2.6), 0.9]} brow={0.25} sad={0.4 * ss(t, 2.4, 2.8)} glow={0.55} /></At>
      </Cam>
      <At x={215} y={1960 - 760 * out(t, 2.45, 2.85)} s={1.3} r={-10 + 3 * Math.sin(u * 5)} sh><Hand skin="#8c76a6" dark="#5a4672" n={3} /></At>
      <Embers t={t} />
    </g>
  );
};
// 3: the king turns his face away, lips shut
const S3 = ({t}) => {
  const u = t - 3.75, k = ss(t, 4.3, 4.9);
  return (
    <g>
      <Cam z={1.08 + 0.05 * u} x={30 * k}>
        <Ground t={t} tint="#2f1a38" /><Flame x={1000} y={520} s={0.9} t={t} />
        <g transform="rotate(5 640 820)"><Side x={640} y={750} s={2.4} g={95} ks={[2, 1]} lid={0.4} look={[1, 0]} brow={0.9} glow={0.4} /></g>
        <At x={640} y={900} s={2.4} r={5} sh><Bust bare skin="#8c76a6" dark="#5a4672" trim="#c4241a" y={255} /></At>
        <At x={640} y={820} s={2.4} r={5 + 6 * k} sh><RavanHead lid={0.3 + 0.12 * k} look={[-0.9 + 1.9 * k, 0.2]} brow={0.95} turn={-0.5 + 2.3 * k} glow={0.5} /></At>
      </Cam>
      <At x={130 - 330 * (1 - out(t, 3.8, 4.2))} y={1130} s={1.25} r={12} sh><g><g transform="translate(0 0) scale(0.8 1)"><Bust robe="#d8573a" trim="#2a6fd6" skin="#eebf93" dark="#b9805a" bare sash="#d8573a" /></g><LakHead look={[1, 0.1]} lid={0.05} brow={-0.2} sad={0.5} turn={1.6} glow={0.5} /></g></At>
      <Embers t={t} o={0.7} />
    </g>
  );
};
// 4: palm-leaf book opens on the folk tale
const S4 = ({t}) => {
  const k = out(t, 5.52, 6.1);
  return (
    <g>
      <rect width={W} height={H} fill="#5a2418" /><circle cx="540" cy="900" r="1100" fill="url(#glow)" opacity={0.5 + 0.35 * k} />
      <Cam z={1.02 + 0.08 * (t - 5.7)} r={-2 + 1.2 * (t - 5.7)}>
        {Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(540 900) rotate(${i * 30 + t * 8})`} d="M-40 -260 L0 -1300 L40 -260Z" fill="#ffd98a" opacity={0.1 * k} />)}
        <g transform="translate(540 900)"><Soft d="M-460 -410 Q-220 -470 0 -400 Q220 -470 460 -410 V390 H-460Z" k={k} />
          {[-1, 1].map((s) => (
            <g key={s} transform={`scale(${s * (0.12 + 0.88 * k)} 1) skewY(${-7 * k})`}>
              <path d="M0 -400 Q220 -470 470 -400 V390 Q220 320 0 390Z" fill="#8a5a2a" transform="translate(14 22)" />
              <path d="M0 -400 Q220 -470 460 -410 V370 Q220 300 0 380Z" fill="#fbecc8" stroke="#8a5a2a" strokeWidth="8" />
              {Array.from({length: 7}, (_, i) => <path key={i} d={`M50 ${-60 + i * 56} Q220 ${-90 + i * 56} 410 ${-66 + i * 56}`} stroke="#b98a4a" strokeWidth="11" strokeDasharray={`${50 + 14 * (i % 3)} 16`} fill="none" strokeLinecap="round" />)}
            </g>
          ))}
          {k > 0.5 && <g opacity={cl((k - 0.5) * 3)}>
            <At x={-225} y={-190} s={0.62}><RavanHead lid={0.35} look={[0.6, 0]} /></At>
            <At x={225} y={-190} s={0.62}><LakHead look={[-0.6, 0.2]} /></At>
          </g>}
        </g>
      </Cam>
      <Embers t={t} o={0.6} />
    </g>
  );
};
// 5: Valmiki shakes his head: not in my Ramayana
const S5 = ({t}) => {
  const u = t - 7.35, n = Math.sin(u * 5.2) * (1 - 0.3 * cl(u / 2.3));
  return (
    <g>
      <rect width={W} height={H} fill="#23422f" /><circle cx="300" cy="560" r="900" fill="url(#glow)" opacity="0.6" />
      {[[-40, 300, 20], [1090, 260, -160], [40, 1500, -30], [1060, 1480, 200], [980, 60, 110], [120, 40, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 3 * Math.sin(t * 1.4 + i)}) scale(2.6)`}><path d="M0 90 Q-100 0 0 -130 Q100 0 0 90Z" fill={i % 2 ? '#3f7a3a' : '#2f6236'} stroke="#1c4022" strokeWidth="5" /><St d="M0 80 V-116" /></g>)}
      <Cam z={1.03 + 0.05 * u}>
        <At x={540} y={820} s={2.1} sh><Bust robe="#e0892f" trim="#8e1c14" skin="#d9a77a" dark="#a07048" bare sash="#e0892f" y={260} /></At>
        <At x={540 + 34 * n} y={740} s={2.1} r={4 * n} sh><ValHead lid={0.18 + (u > 1.2 && u < 1.32 ? 0.8 : 0)} look={[0.4 * n, 0]} brow={-0.1} turn={n * 1.1} glow={0.3} /></At>
      </Cam>
    </g>
  );
};
// 6: Lanka burns
const S6 = ({t}) => {
  const u = t - 9.65;
  return (
    <g>
      <defs><linearGradient id="sky6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e0a1e" /><stop offset="0.35" stopColor="#7a1f1a" /><stop offset="0.6" stopColor="#f07a24" /><stop offset="1" stopColor="#3a120e" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sky6)" />
      <Smoke x={200} y={900} s={1.7} t={t + 3} /><Smoke x={820} y={880} s={1.9} t={t + 3} k={0.5} /><Smoke x={500} y={700} s={1.4} t={t} k={0.2} />
      <Cam z={1.12 - 0.05 * u} y={20 * u}><Lanka t={t} />
        </Cam>
      <Smoke x={330} y={1150} s={1.5} t={t + 5} k={0.3} c="#4a3038" /><Smoke x={760} y={1150} s={1.7} t={t + 5} k={0.7} c="#4a3038" />
      <Cam z={1.0 + 0.09 * u}>
        <path d={`M0 1230 Q200 1150 460 1220 T1080 1180 V${H} H0Z`} fill="#3a1412" /><path d={`M0 1420 Q300 1330 640 1420 T1080 1390 V${H} H0Z`} fill="#240b0e" />
        {[[150, 1300, 12], [420, 1330, -14], [700, 1290, 8], [930, 1330, -10]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 60 V-300" stroke="#7a5230" strokeWidth="13" strokeLinecap="round" />{i % 2 ? <path d={`M0 -300 L${150 + 14 * Math.sin(t * 6 + i)} -262 L0 -200Z`} fill="#a3241a" stroke="#5a0e0a" strokeWidth="5" /> : <path d="M-20 -290 L0 -350 L20 -290Z" fill="#d6d6e0" stroke="#5a5a6a" strokeWidth="4" />}</g>)}
        <Flame x={640} y={1500} s={1.1} t={t} k={2} /><Flame x={70} y={1420} s={0.8} t={t} k={4} />
        <Wheel x={230} y={1560} r={330} rot={-20 + 5 * u} /><Wheel x={960} y={1640} r={230} rot={40 - 4 * u} c="#5a321c" />
      </Cam>
      <Embers t={t} n={46} spd={1.4} />
    </g>
  );
};
// 7: Shri Ram releases the arrow, straight at us
const S7 = ({t}) => {
  const u = t - 11.95, d = ss(t, 11.95, 12.6), r = out(t, 12.72, 12.84), [sx, sy] = shake(t, 12.74, 0.35, 16);
  return (
    <g>
      <rect width={W} height={H} fill="#4a1e3a" /><circle cx="640" cy="860" r="1150" fill="url(#glow)" opacity="0.85" />
      {Array.from({length: 14}, (_, i) => <path key={i} transform={`translate(560 860) rotate(${i * 25.7 + t * 14})`} d="M-26 -330 L0 -1500 L26 -330Z" fill="#ffe9b0" opacity="0.15" />)}
      <Cam z={1.03 + 0.09 * d} x={sx} y={sy}>
        <path d="M300 1180 C120 1170 -40 1180 -60 1300 L-40 1420 C80 1380 200 1330 330 1340Z" fill="#5b99c2" stroke="#3a789e" strokeWidth="7" />
        <At x={430} y={870} s={1.75} sh><Bust robe="#e8c24a" trim="#1f9a58" skin="#6aa9d0" dark="#3a789e" bare sash="#e8c24a" /></At>
        <path d="M560 1290 C700 1230 820 1200 930 1180 L960 1290 C840 1330 720 1390 600 1450Z" fill="#6aa9d0" stroke="#3a789e" strokeWidth="7" /><path d="M770 1212 L842 1186 L884 1312 L812 1338Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="6" />
        <At x={430} y={730} s={1.75} r={-4 + 3 * d} sh><RamHead look={[0.85, 0.1]} lid={0.14} brow={-0.25} turn={0.7} glow={0.35} /></At>
        <g>
          <path d={`M${840 - 24 * d} 330 C${1010 + 40 * r} 640 ${900 + 60 * r} 900 ${985 + 26 * r} 1220 C${920 + 60 * r} 1500 ${1010 + 40 * r} 1660 ${830 - 24 * d} 1900`} stroke="#0c0410" strokeWidth="60" opacity="0.25" fill="none" transform="translate(-12 16)" />
          <path d={`M${840 - 24 * d} 330 C${1010 + 40 * r} 640 ${900 + 60 * r} 900 ${985 + 26 * r} 1220 C${920 + 60 * r} 1500 ${1010 + 40 * r} 1660 ${830 - 24 * d} 1900`} stroke="url(#gold)" strokeWidth="44" fill="none" strokeLinecap="round" />
          <path d={`M${840 - 24 * d} 330 C${1010 + 40 * r} 640 ${900 + 60 * r} 900 ${985 + 26 * r} 1220 C${920 + 60 * r} 1500 ${1010 + 40 * r} 1660 ${830 - 24 * d} 1900`} stroke="#7a4a10" strokeWidth="6" strokeDasharray="6 20" fill="none" />
          <path d={`M${842 - 24 * d} 336 L${r > 0 ? 846 : 640 - 330 * d} 1236 L${832 - 24 * d} 1890`} stroke="#fff6df" strokeWidth="8" fill="none" />
        </g>
        {r < 0.05 && <g transform={`translate(${1240 - 330 * d} 1236)`}><Shaft len={600} w={20} glow={0.5 + 0.5 * d} /></g>}
        <g transform={`translate(${r > 0 ? 170 : 610 - 330 * d} 1240)`}><path d="M-60 -52 H-420 V70 H-60Z" fill="#6aa9d0" stroke="#3a789e" strokeWidth="7" /><path d="M-190 -60 H-120 V76 H-190Z" fill="url(#gold)" stroke="#8a5a14" strokeWidth="6" /><rect x="-76" y="-68" width="150" height="138" rx="54" fill="#6aa9d0" stroke="#3a789e" strokeWidth="7" />{[-34, 0, 34].map((y) => <path key={y} d={`M4 ${y} h66`} stroke="#3a789e" strokeWidth="6" strokeLinecap="round" />)}</g>
        <g transform="translate(985 1240)"><rect x="-62" y="-80" width="118" height="160" rx="50" fill="#6aa9d0" stroke="#3a789e" strokeWidth="7" />{[-42, -8, 26].map((y) => <path key={y} d={`M-56 ${y} h70`} stroke="#3a789e" strokeWidth="6" strokeLinecap="round" />)}</g>
      </Cam>
      {r > 0 && <g><circle cx={930 + 500 * r} cy={1236} r={420} fill="url(#wglow)" opacity={1 - 0.6 * lin(t, 12.8, 13.15)} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${520 + i * 24} ${1180 + i * 14} H1200`} stroke="#ffe08a" strokeWidth={9 - i * 0.8} strokeLinecap="round" opacity={0.5 * (1 - lin(t, 12.75, 13.12))} />)}</g>}
      <Embers t={t} />
    </g>
  );
};
// 8: the arrow strikes
const S8 = ({t}) => {
  const hit = 13.38, f = lin(t, 13.12, hit), h = t >= hit, [sx, sy] = shake(t, hit, 0.7, 40);
  return (
    <g>
      <rect width={W} height={H} fill="#5a1414" /><circle cx="540" cy="960" r="1100" fill="url(#glow)" opacity="0.7" />
      <Cam z={1.0 + (h ? 0.12 * out(t, hit, hit + 0.25) : 0)} x={sx} y={sy} r={h ? 4 * out(t, hit, hit + 0.3) : 0}>
        {[-3.1, -2.05, -1.05, 1.05, 2.05, 3.1].map((k) => <At key={k} x={540 + k * 205} y={600 + Math.abs(k) * 34 + (h ? 20 * Math.sin((t - hit) * 20 + k) * (1 - lin(t, hit, hit + 0.8)) : 0)} s={1.02} r={k * 5} sh><RavanHead simple lid={h ? 0 : 0.2} brow={h ? -0.4 : 0.9} mouth={h ? 0.7 : 0} look={[0, 0.2]} glow={0.5} /></At>)}
        <At x={540} y={840} s={2.0} sh><Bust bare skin="#8c76a6" dark="#5a4672" trim="#c4241a" y={255} /></At>
        <At x={540} y={760} s={2.0} r={h ? -6 : 0} sh><RavanHead lid={h ? -0.1 : 0.15} look={[0, h ? 0.5 : 0]} brow={h ? -0.5 : 0.9} sad={h ? 0.9 : 0} mouth={h ? 0.7 : 0.05} glow={0.7} /></At>
        <g transform={`translate(${-320 + 860 * f} ${1080 + 340 * f}) rotate(21)`}><Shaft len={560} w={24} glow={h ? 0.9 - 0.5 * lin(t, hit, hit + 0.8) : 0.9} tip={h ? 0 : 1} /></g>
      </Cam>
      {h && <rect width={W} height={H} fill="#fff6df" opacity={0.85 * (1 - out(t, hit, hit + 0.22))} />}
      <Embers t={t} n={h ? 50 : 24} spd={h ? 2.4 : 1} />
    </g>
  );
};
// 9: ten heads on the ground, last breaths
const S9 = ({t}) => {
  const u = t - 14.6, br = Math.sin(u * 2.5), lid = cl(0.45 + 0.2 * Math.sin(u * 1.3) + 0.35 * ss(t, 16.4, 17.8));
  const heads = [-4, 5, -3, 4, -2, 3, -1, 2, 1].map((k) => [Math.sign(k) * (120 + 132 * Math.abs(k)), -70 + 7 * k * k, k * 5]);  // four left, five right: ten with the main head
  return (
    <g>
      <Cam z={1.16 - 0.05 * u} y={-110} cy={960} r={-27 + 3 * u}>
        <Ground t={t} tint="#3a1a2c" />
        <Wheel x={60} y={1640} r={230} rot={30} />
        <Flame x={1010} y={1640} s={1.0} t={t} /><Flame x={60} y={300} s={0.8} t={t} k={3} />
        {heads.map(([x, y, r], i) => <At key={i} x={540 + x * 0.98} y={1000 + y} s={0.78} r={r} sh><RavanHead simple lid={i % 3 === 1 ? 0.75 + 0.1 * br : 1} look={[0, 0.3]} sad={0.5} glow={0.35} /></At>)}
        <At x={540} y={1050} s={1.42 + 0.02 * br} sh><Bust plain bare skin="#8c76a6" dark="#5a4672" trim="#c4241a" y={255} /></At>
        <At x={540} y={985} s={1.42} r={-3 + 1.2 * br} sh><RavanHead lid={lid} look={[0.1, 0.5]} sad={0.75} brow={-0.3} mouth={0.16 + 0.12 * br} glow={0.45} /></At>
        <g transform={`translate(560 ${1690 + 5 * br}) rotate(64)`}><g><circle r={130} fill="url(#wglow)" opacity={0.45 + 0.15 * br} /><Shaft len={330} w={20} tip={0} /><ellipse cx={2} cy={0} rx={13} ry={24} fill="#3a1430" /></g></g>
      </Cam>
      {[0, 1, 2].map((i) => { const k = (u * 0.4 + i / 3) % 1; return <circle key={i} cx={590 + 170 * k} cy={1190 - 50 * k} r={20 + 70 * k} fill="#e8d8d0" opacity={0.2 * (1 - k)} />; })}
      <Embers t={t} n={22} spd={0.6} />
      <rect width={W} height={H} fill="#0c0410" opacity={0.3 * ss(t, 16.6, 17.9)} />
    </g>
  );
};
const SHOTS = [[0, S1], [1.62, S2], [3.75, S3], [5.7, S4], [7.35, S5], [9.65, S6], [11.95, S7], [13.12, S8], [14.6, S9]];
export const DUR = 17.95;
export const Scene = ({t}) => {
  let i = 0; while (i < SHOTS.length - 1 && SHOTS[i + 1][0] <= t) i++;
  const S = SHOTS[i][1];
  return (
    <g>
      <S t={t} />
      <rect width={W} height={H} fill="url(#vig)" />
      <Txt text="मरते रावण की" t={t} at={-1} till={3.6} y={1476} s={92} /><Txt text="3 सीख" t={t} at={-1} till={3.6} y={1622} s={120} c="#ffd25a" />
      <Txt text="पहले चुप क्यों?" t={t} at={3.85} till={5.6} s={116} y={1540} />
      <Txt text="लोक कथा" t={t} at={5.95} till={7.3} s={128} y={1560} c="#ffd25a" />
      <Txt text="वाल्मीकि रामायण" t={t} at={7.5} till={9.55} y={1452} s={92} /><Txt text="में नहीं" t={t} at={8.2} till={9.55} y={1592} s={112} c="#ffd25a" />
      <Txt text="युद्ध खत्म" t={t} at={10.4} till={11.85} s={124} y={1540} />
      <Txt text="श्रीराम का बाण" t={t} at={12.1} till={14.5} s={112} y={1580} c="#ffd25a" />
      <Txt text="अंतिम साँसें..." t={t} at={16.1} s={108} y={1600} />
    </g>
  );
};
