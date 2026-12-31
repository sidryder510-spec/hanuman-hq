// Shared puppet-stage kit (YugYogi reference-reel look). h1p.jsx predates this file and keeps its own copy.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const FPS = 30, W = 1080, H = 1920, FLOOR = 1440;
// capHigh (6-15 Jan 2027 videos): the English line sits at 68 to 80% of the height, clear of the app's own text at the bottom.
// The dark strip starts at STAGE and the pictures move up by LIFT; capHigh = {line: lift or [lift, scale]} where a picture needs its own.
const STAGE = 1290, LIFT = 120;
const highAt = (v = LIFT) => { const [up, s] = [v, 1].flat(); return `translate(${540 * (1 - s)} ${-up}) scale(${s})`; };
export const FONT = 'Poppins, sans-serif';
const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
export const ease = (x) => 1 - Math.pow(1 - x, 3);
export const ramp = (t, a, b, from = 0, to = 1, e) => interpolate(t, [a, b], [from, to], e ? {...C, easing: e} : C);
export const vis = (t, a, b, fd = 0.35) => Math.min(ramp(t, a, a + fd), 1 - ramp(t, b - fd, b));

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerpC = (a, b, k) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k)).join(',')})`;
// keys: [[time, top, mid, bottom], ...]
export const skyAt = (keys, t) => {
  let i = 0;
  while (i < keys.length - 1 && keys[i + 1][0] <= t) i++;
  const A = keys[i], B = keys[Math.min(i + 1, keys.length - 1)];
  const k = B === A ? 0 : ramp(t, B[0] - 0.8, B[0]);
  return [1, 2, 3].map((j) => lerpC(A[j], B[j], k));
};

export const Defs = () => (
  <defs>
    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.03  0 0 0 0 0.12  0 0 0 1 0" /><feGaussianBlur stdDeviation="10" /></filter>
    <radialGradient id="aura"><stop offset="0" stopColor="#fff6d0" stopOpacity="0.6" /><stop offset="1" stopColor="#fff6d0" stopOpacity="0" /></radialGradient>
  </defs>
);

export const Sky = ({cols, t}) => (
  <>
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${cols[0]} 0%, ${cols[1]} 55%, ${cols[2]} 100%)`}} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 30}, (_, i) => (
        <circle key={i} cx={(i * 397) % W} cy={120 + ((i * 263) % 950)} r={2 + (i % 3)} fill="#fff" opacity={0.2 + 0.35 * Math.abs(Math.sin(t * 1.3 + i))} />
      ))}
    </svg>
  </>
);

export const Hills = ({t, up = 0}) => (
  <svg width={W} height={H} style={{position: 'absolute', top: -up}}>
    <path d={`M0 1180 Q 220 1040 460 1130 T 1080 1090 V ${FLOOR} H0Z`} fill="#fff" opacity="0.13" transform={`translate(${Math.sin(t * 0.3) * 8 - 10.8} 0) scale(1.02 1)`} />
    <path d={`M0 1260 Q 300 1150 600 1240 T 1080 1210 V ${FLOOR} H0Z`} fill="#2a1840" opacity="0.18" />
    <path d={`M0 1330 Q 260 1270 540 1320 T 1080 1300 V ${FLOOR} H0Z`} fill="#2a1840" opacity="0.22" />
  </svg>
);

export const Bunting = ({t}) => {
  const cols = ['#d9a441', '#c0504d', '#6e9e5a', '#d47a9c', '#e08a3c'];
  return (
    <svg width={W} height={160} style={{position: 'absolute', top: 0}}>
      <path d="M-10 40 Q 540 95 1090 40" stroke="#4a2a2a" strokeWidth="3" fill="none" />
      {Array.from({length: 16}, (_, i) => {
        const x = 20 + i * 68, y = 40 + 52 * (1 - Math.pow((x - 540) / 560, 2));
        return <path key={i} d={`M${x - 22} ${y} L${x + 22} ${y} L${x + Math.sin(t * 2 + i) * 4} ${y + 44}Z`} fill={cols[i % 5]} opacity="0.9" />;
      })}
    </svg>
  );
};

export const Floor = ({t, high}) => (
  <svg width={W} height={H - (high ? STAGE : FLOOR)} style={{position: 'absolute', top: high ? STAGE : FLOOR}}>
    <rect width={W} height={H} fill="#1d1124" />
    <line x1="0" y1="18" x2={W} y2="18" stroke="#8a6a9a" strokeWidth="3" strokeDasharray="3 12" />
    {Array.from({length: 9}, (_, i) => {
      const x = 60 + i * 120, fl = 1 + 0.12 * Math.sin(t * 9 + i * 1.7);
      return (
        <g key={i} transform={`translate(${x} ${high ? 340 : 70})`}>
          <ellipse cx="0" cy="-14" rx={22 * fl} ry={30 * fl} fill="#ffb347" opacity="0.18" />
          <path d={`M0 ${-26 * fl} Q 8 -8 0 0 Q -8 -8 0 ${-26 * fl}Z`} fill="#ffcf5a" />
          <path d="M-16 2 Q 0 16 16 2Z" fill="#b5652a" />
        </g>
      );
    })}
  </svg>
);

export const Vignette = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,8,28,0.55) 100%)'}} />;

export const Pill = ({text, y, start, t, big}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.max(0, (t - start) * fps), fps, config: {damping: 14}});
  return (
    <div style={{position: 'absolute', top: y, width: W, display: 'flex', justifyContent: 'center', opacity: s, transform: `scale(${0.8 + 0.2 * s})`}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: big ? 64 : 54, color: '#fff', background: '#241a2b', borderRadius: 60,
        padding: big ? '14px 54px' : '10px 42px', border: '3px dotted #c9a24a', boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>{text}</div>
    </div>
  );
};

export const Caption = ({parts, start, t, high}) => (
  <div style={{position: 'absolute', top: high ? STAGE + 24 : FLOOR + 150, width: W, display: 'flex', justifyContent: 'center', opacity: ramp(t, start, start + 0.2)}}>
    <div style={{width: 920, fontFamily: 'Georgia, "DejaVu Serif", serif', fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: '#fdf3e0', textAlign: 'center',
      background: '#2b0f12', border: '3px solid #d9a441', borderRadius: 14, padding: '22px 30px'}}>
      {parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <span key={i} style={{color: '#f5c542'}}>{p.k}</span>))}
    </div>
  </div>
);

// beats: [{t, e, pills: [[text, start]], cap: [...]}]
export const Texts = ({beats, t, high}) => {
  const B = beats.find((b) => t < b.e) || beats[beats.length - 1];
  return (
    <>
      {B.pills.map(([txt, st], i) => <Pill key={txt + i} text={txt} y={150 + i * 112} start={st} t={t} big={i === 0} />)}
      <Caption key={B.t} parts={B.cap} start={B.t} t={t} high={high} />
    </>
  );
};

export const Stitch = (p) => <path {...p} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="2 9" />;
export const Limb = ({x, y, len, w = 26, rot, color, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={0} width={w} height={len} rx={w / 2} fill={color} />
    <Stitch d={`M0 ${w / 2} V ${len - w / 2}`} />
    <circle cx="0" cy="0" r={w * 0.32} fill="#e8c46a" />
    {children}
  </g>
);
export const Face = ({r, skin, eye = '#2b1a10', smile = true, tilak = '#c43c3c', ear = true, mustache}) => (
  <g>
    <circle r={r} fill={skin} />
    <path d={`M${r * 0.86} ${-r * 0.25} q ${r * 0.28} ${r * 0.18} ${r * 0.02} ${r * 0.34}`} fill={skin} stroke="#00000022" strokeWidth="2" />
    <path d={`M${r * 0.3} ${-r * 0.18} q ${r * 0.14} ${-r * 0.12} ${r * 0.3} 0 q ${-r * 0.14} ${r * 0.1} ${-r * 0.3} 0Z`} fill="#fff" />
    <circle cx={r * 0.5} cy={-r * 0.17} r={r * 0.07} fill={eye} />
    <path d={`M${r * 0.26} ${-r * 0.36} q ${r * 0.2} ${-r * 0.1} ${r * 0.4} 0`} stroke={eye} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
    {mustache && <path d={`M${r * 0.48} ${r * 0.3} q ${r * 0.25} ${-r * 0.1} ${r * 0.42} ${r * 0.06}`} stroke="#2b1a10" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />}
    {smile && <path d={`M${r * 0.52} ${r * 0.42} q ${r * 0.18} ${r * 0.1} ${r * 0.3} -${r * 0.04}`} stroke="#5a2a1a" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />}
    {tilak && <path d={`M${r * 0.58} ${-r * 0.7} v ${r * 0.22}`} stroke={tilak} strokeWidth={r * 0.07} strokeLinecap="round" />}
    {ear && <circle cx={-r * 0.12} cy={r * 0.18} r={r * 0.12} fill="#f4d35e" />}
  </g>
);
export const Shadow = ({children, dx = -40, dy = -14, o = 0.28}) => (
  <g>
    <g transform={`translate(${dx} ${dy})`} opacity={o} filter="url(#shadow)">{children}</g>
    {children}
  </g>
);
export const Aura = ({cx, cy, r, o = 1}) => <circle cx={cx} cy={cy} r={r} fill="url(#aura)" opacity={o} />;
export const Halo = ({r, t, o = 1}) => (
  <g opacity={o} transform={`rotate(${t * 8})`}>
    {Array.from({length: 20}, (_, i) => <path key={i} d={`M0 ${-r} l 12 -26 l 12 26Z`} fill="#f2b632" transform={`rotate(${i * 18})`} />)}
    <circle r={r} fill="none" stroke="#f2b632" strokeWidth="6" />
  </g>
);
export const Mala = ({count, n = 36}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return <circle key={i} cx={Math.cos(a) * 190} cy={Math.sin(a) * 190} r="17" fill={i < count ? '#f4c542' : '#7a3b22'} stroke="#3a1a10" strokeWidth="2" />;
    })}
    <path d="M-14 200 L14 200 L22 260 L-22 260Z" fill="#c43c3c" />
  </g>
);
// peepal leaf badge with a number
export const Leaf = ({n, s = 1, tick = 0}) => (
  <g transform={`scale(${s})`}>
    <path d="M0 110 C -20 70 -110 40 -100 -20 C -90 -80 -30 -90 0 -60 C 30 -90 90 -80 100 -20 C 110 40 20 70 0 110Z" fill="#4f9a45" stroke="#2f6a2a" strokeWidth="5" />
    <path d="M0 105 V -55" stroke="#2f6a2a" strokeWidth="4" />
    <circle cx="0" cy="0" r="42" fill="#8e1c14" stroke="#f4d35e" strokeWidth="4" />
    <text x="0" y="16" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="48" fill="#fff">{n}</text>
    {tick > 0 && <g opacity={tick}><circle cx="70" cy="-60" r="26" fill="#2f6a2a" /><path d="M58 -60 l 9 10 l 18 -20" stroke="#fff" strokeWidth="6" fill="none" /></g>}
  </g>
);
// wall calendar page
export const Cal = ({top, num, color = '#9e2a20'}) => (
  <g>
    <rect x="-110" y="-120" width="220" height="240" rx="14" fill="#fbf2df" stroke="#00000022" strokeWidth="3" />
    <path d="M-110 -106 Q -110 -120 -96 -120 H96 Q 110 -120 110 -106 V -50 H -110Z" fill={color} />
    <rect x="-62" y="-138" width="14" height="34" rx="6" fill="#f4c542" /><rect x="48" y="-138" width="14" height="34" rx="6" fill="#f4c542" />
    <text x="0" y="-70" textAnchor="middle" fontFamily="Poppins" fontWeight="700" fontSize="38" fill="#fff">{top}</text>
    <text x="0" y="70" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="110" fill="#2b1a10">{num}</text>
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// Cast and props for the evening remake reels (16 Dec 2026). Redrawn from gsurya.jsx so new comps can share them;
// older comps keep their own copies.
export const Royal = ({skin, robe, dhoti, trim = '#f4d35e', crown, beard, braid, jata, folded = 0, pray = 0, arm = 0, lift = 0}) => (
  <g>
    {braid && <path d="M-40 -600 Q -120 -520 -90 -330" stroke="#1c1218" strokeWidth="26" fill="none" strokeLinecap="round" />}
    <Limb x={-24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <Limb x={24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <path d="M-82 -320 L82 -320 L98 -150 L-98 -150Z" fill={dhoti} />
    <path d="M-98 -170 L98 -170 L98 -150 L-98 -150Z" fill={trim} />
    <Stitch d="M-72 -310 L-88 -170 M72 -310 L88 -170" />
    <path d="M-66 -510 Q 0 -535 66 -510 L 82 -320 L -82 -320Z" fill={robe} />
    <path d="M-66 -470 L82 -380" stroke={trim} strokeWidth="10" strokeDasharray="2 14" strokeLinecap="round" />
    {pray > 0.5 ? (  // hands joined at the chest
      <g>
        <Limb x={66} y={-495} len={88} rot={-18} color={robe}><Limb x={0} y={88} len={86} rot={126} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={88} rot={18} color={robe}><Limb x={0} y={88} len={86} rot={-126} color={robe} /></Limb>
        <ellipse cx="0" cy="-456" rx="15" ry="34" fill={skin} stroke="#00000033" strokeWidth="2" />
      </g>
    ) : folded > 0.5 ? (
      <g>
        <Limb x={66} y={-495} len={85} rot={-125} color={robe}><Limb x={0} y={85} len={70} rot={-80} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={85} rot={-55} color={robe}><Limb x={0} y={85} len={90} rot={80} color={robe} /></Limb>
      </g>
    ) : (
      <g>
        {lift > 0.5 ? <Limb x={66} y={-495} len={100} rot={-165} color={robe}><Limb x={0} y={100} len={110} rot={0} color={skin}><Limb x={0} y={110} len={34} w={14} rot={0} color={skin} /></Limb></Limb>
          : <Limb x={66} y={-495} len={90} rot={-20 - 70 * arm} color={robe}><Limb x={0} y={90} len={85} rot={-30 * (1 - arm)} color={robe} /></Limb>}
        <Limb x={-66} y={-495} len={90} rot={25} color={robe}><Limb x={0} y={90} len={80} rot={-20} color={robe} /></Limb>
      </g>
    )}
    <g transform="translate(0 -585)">
      {jata && <path d="M-50 -30 Q -60 -120 0 -130 Q 60 -120 50 -30Z" fill="#3a2a1a" />}
      {jata && <circle cx="0" cy="-128" r="30" fill="#3a2a1a" />}
      <Face r={58} skin={skin} tilak="#c43c3c" />
      {beard && <path d="M-34 24 Q 0 110 52 40 Q 20 70 -34 24Z" fill={beard === 'dark' ? '#3a2a1a' : '#f2eee6'} stroke="#cfc8bb" strokeWidth="3" />}
      {crown === 'king' && <g><path d="M-46 -40 L-46 -78 L-26 -96 L0 -120 L26 -96 L46 -78 L46 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-80" r="10" fill="#c43c3c" /></g>}
      {crown === 'prince' && <g><path d="M-44 -38 L-40 -84 L-18 -70 L0 -110 L18 -70 L40 -84 L44 -38Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-70" r="9" fill="#3a8fd6" /></g>}
      {crown === 'queen' && <g><path d="M-52 -30 Q -50 -96 0 -100 Q 50 -96 52 -30Z" fill="#1c1218" /><path d="M-26 -62 L0 -92 L26 -62Z" fill="#f4d35e" /><circle cx="0" cy="-66" r="6" fill="#c43c3c" /></g>}
      {crown === 'veil' && <path d="M-64 30 Q -70 -100 0 -104 Q 70 -100 64 30 Q 40 -60 0 -62 Q -40 -60 -64 30Z" fill="#c43c3c" opacity="0.92" />}
    </g>
  </g>
);
const Feather = () => (
  <g transform="rotate(22)">
    <ellipse cx="0" cy="-40" rx="16" ry="46" fill="#2f8a5a" />
    <ellipse cx="0" cy="-58" rx="9" ry="14" fill="#2a5aa8" /><circle cx="0" cy="-58" r="5" fill="#f4d35e" />
    <path d="M0 0 V -80" stroke="#1a5a3a" strokeWidth="3" />
  </g>
);
export const Krishna = (p) => (
  <g>
    <Royal skin="#3a5fa8" robe="#f4c542" dhoti="#f4d35e" trim="#2f8a5a" crown="prince" {...p} />
    <g transform="translate(24 -690)"><Feather /></g>
  </g>
);
export const Arjuna = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#c43c3c" trim="#c43c3c" crown="king" {...p} />;
export const Yudhi = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#2a5aa8" trim="#f4d35e" crown="king" beard="dark" {...p} />;
export const Indra = (p) => <Royal skin="#e6b98f" robe="#f4c542" dhoti="#3a8fd6" trim="#c43c3c" crown="king" {...p} />;
export const Manu = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#e8892f" beard {...p} />;
export const Rishi = (p) => <Royal skin="#d9a77a" robe="#e0892f" dhoti="#e0892f" trim="#c0602d" beard jata {...p} />;
export const Lady = (p) => <Royal skin="#e6b98f" robe="#c43c3c" dhoti="#c43c3c" trim="#f4d35e" crown="veil" braid {...p} />;
export const Groom = (p) => <Royal skin="#d9a77a" robe="#f4d35e" dhoti="#f4f1e8" trim="#c43c3c" crown="prince" {...p} />;
export const Devotee = (p) => <Royal skin="#b07a52" robe="#1c1a22" dhoti="#1c1a22" trim="#c9a24a" beard="dark" {...p} />;
export const Common = ({c = '#6a9e5a', ...p}) => <Royal skin="#d9a77a" robe={c} dhoti="#f4f1e8" trim="#f4d35e" {...p} />;
export const Bow = ({x = 95, y = -560, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -150 Q 70 0 0 150" stroke="#8a5a2a" strokeWidth="12" fill="none" strokeLinecap="round" />
    <path d="M0 -150 L 0 150" stroke="#f4f1e8" strokeWidth="3" />
  </g>
);
export const Q = ({t, s = 1}) => <text x="0" y="0" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={200 * s} fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={0.7 + 0.3 * Math.sin(t * 4)}>?</text>;
export const Book = ({glow = 0}) => (
  <g>
    {glow > 0 && <circle r={150} fill="url(#aura)" opacity={glow} />}
    <rect x="-110" y="-70" width="220" height="140" rx="12" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="7" />
    <path d="M0 -70 V 70" stroke="#8a5a2a" strokeWidth="6" />
    {[-40, -15, 10, 35].map((y) => <g key={y}><path d={`M-90 ${y} H -18`} stroke="#b89a6a" strokeWidth="5" /><path d={`M18 ${y} H 90`} stroke="#b89a6a" strokeWidth="5" /></g>)}
  </g>
);
export const Waves2 = ({t, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const k = (t * 0.8 + i / 3) % 1;
      return <path key={i} d={`M 0 ${-60 - 90 * k} Q ${70 + 90 * k} 0 0 ${60 + 90 * k}`} stroke="#fff6c8" strokeWidth="10" fill="none" strokeLinecap="round" opacity={1 - k} />;
    })}
  </g>
);
export const SunGod = ({t, r = 135, glow = 1}) => (
  <g>
    <circle r={r * 2} fill="url(#aura)" opacity={glow} />
    <g transform={`rotate(${t * 10})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={`M-${r * 0.12} -${r * 1.1} L0 -${r * 1.6} L${r * 0.12} -${r * 1.1}Z`} fill="#f7b733" />)}</g>
    <circle r={r} fill="#f5a623" stroke="#fde2a0" strokeWidth={r * 0.06} />
    <circle r={r * 0.75} fill="#f7c64a" />
    <path d={`M-${r * 0.35} -${r * 0.1} q ${r * 0.1} -${r * 0.08} ${r * 0.2} 0 M${r * 0.15} -${r * 0.1} q ${r * 0.1} -${r * 0.08} ${r * 0.2} 0`} stroke="#8a4a1a" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />
    <path d={`M-${r * 0.2} ${r * 0.25} q ${r * 0.2} ${r * 0.14} ${r * 0.4} 0`} stroke="#8a4a1a" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />
    <circle cx="0" cy={-r * 0.35} r={r * 0.06} fill="#c43c3c" />
  </g>
);
export const Medal = ({id, x, y, r = 150, ring = '#f5c542', children}) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    <circle r={r} fill="#2a1a3a" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke={ring} strokeWidth="10" />
  </g>
);
export const Arrow = ({x1, y1, x2, y2, o = 1}) => {
  const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return (
    <g opacity={o}>
      <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#fff6c8" strokeWidth="10" strokeDasharray="18 14" strokeLinecap="round" />
      <path transform={`translate(${x2} ${y2}) rotate(${a})`} d="M0 0 L-34 -20 L-34 20Z" fill="#fff6c8" />
    </g>
  );
};
export const Cloud = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x + Math.sin(t * 0.6 + x) * 14} ${y}) scale(${s})`} opacity="0.85">
    <ellipse cx="0" cy="0" rx="110" ry="46" fill="#fff" /><circle cx="-40" cy="-30" r="46" fill="#fff" /><circle cx="36" cy="-38" r="56" fill="#fff" />
  </g>
);
export const Peak = ({x, y, s = 1, c = '#5a3a5a'}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-320 0 L -120 -300 L -40 -220 L 60 -380 L 320 0Z" fill={c} />;
export const Tick = ({o = 1}) => <g opacity={o}><circle r="34" fill="#2f6a2a" /><path d="M-16 0 l 11 12 l 22 -24" stroke="#fff" strokeWidth="7" fill="none" /></g>;
export const Cross = ({o = 1}) => <g opacity={o}><circle r="34" fill="#a3241a" /><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#fff" strokeWidth="7" /></g>;
export const Agni = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle cy="-120" r="240" fill="url(#aura)" />
    <path d="M-150 0 L 150 0 L 120 50 L -120 50Z" fill="#6a3a1e" />
    {[[-70, 0.9], [70, 0.9], [0, 1.25]].map(([x, h], i) => (
      <path key={i} transform={`translate(${x} 0) scale(1 ${h + 0.08 * Math.sin(t * 9 + i)})`} d={`M-60 0 Q -70 -120 ${-6 + 8 * Math.sin(t * 7 + i)} -230 Q 70 -120 60 0Z`} fill={i === 2 ? '#f7b733' : '#e8582a'} />
    ))}
    <path transform={`scale(1 ${1 + 0.1 * Math.sin(t * 11)})`} d="M-30 0 Q -34 -70 0 -130 Q 34 -70 30 0Z" fill="#fff1a8" />
  </g>
);
// a paper-cut dog, side view, tail wagging
export const Dog = ({t, s = 1, c = '#c89a5a', glow = 0}) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <circle cy="-110" r="200" fill="url(#aura)" opacity={glow} />}
    <path d={`M-110 -120 Q -170 ${-170 - 20 * Math.sin(t * 8)} -150 ${-220 - 10 * Math.sin(t * 8)}`} stroke={c} strokeWidth="20" fill="none" strokeLinecap="round" />
    <Limb x={-80} y={-80} len={80} w={26} rot={4} color={c} />
    <Limb x={60} y={-80} len={80} w={26} rot={-4} color={c} />
    <ellipse cx="-10" cy="-120" rx="120" ry="58" fill={c} />
    <Stitch d="M-100 -120 L 80 -120" />
    <g transform="translate(110 -175)">
      <ellipse cx="0" cy="0" rx="56" ry="48" fill={c} />
      <ellipse cx="48" cy="14" rx="34" ry="22" fill="#e8c69a" />
      <circle cx="78" cy="8" r="9" fill="#2b1a10" />
      <circle cx="14" cy="-10" r="7" fill="#2b1a10" />
      <path d="M-30 -30 Q -60 10 -36 40 Q -20 0 -30 -30Z" fill="#7a5a3a" />
    </g>
  </g>
);
// Indra's chariot of light (side view)
export const Chariot = ({t}) => (
  <g>
    <circle cx="0" cy="-160" r="260" fill="url(#aura)" opacity="0.8" />
    <path d="M-200 -110 L 180 -110 L 220 -260 L -160 -260Z" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />
    <path d="M-160 -260 Q 10 -420 220 -260" fill="#c43c3c" />
    <g transform={`translate(-80 -60) rotate(${t * 90})`}><circle r="64" fill="none" stroke="#b8860b" strokeWidth="12" />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -60 V 60" stroke="#b8860b" strokeWidth="8" />)}</g>
    <g transform={`translate(110 -60) rotate(${t * 90})`}><circle r="64" fill="none" stroke="#b8860b" strokeWidth="12" />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -60 V 60" stroke="#b8860b" strokeWidth="8" />)}</g>
  </g>
);
// sea: a band of waves whose top sits at y (absolute), rising over time when y animates
export const Sea = ({t, y, o = 1}) => (
  <g opacity={o}>
    <rect x="-100" y={y} width="101" height={H - y} fill="#1e4f7a" />
    <path d={`M0 ${y} ${Array.from({length: 13}, (_, i) => `Q ${i * 90 + 45} ${y - 26 + 10 * Math.sin(t * 2 + i)} ${i * 90 + 90} ${y}`).join(' ')} V ${H} H 0Z`} fill="#2a6a9a" opacity="0.92" />
    <path d={`M0 ${y + 50} ${Array.from({length: 13}, (_, i) => `Q ${i * 90 + 45} ${y + 30 + 10 * Math.sin(t * 2.4 + i)} ${i * 90 + 90} ${y + 50}`).join(' ')} V ${H} H 0Z`} fill="#1e4f7a" />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${(i * 151 + t * 40) % W} ${y + 90 + (i % 3) * 60} q 30 -16 60 0`} stroke="#bfe0f4" strokeWidth="5" fill="none" opacity="0.6" />)}
  </g>
);
// a house or palace front; palace has a dome and flag
export const House = ({w = 160, h = 180, c = '#d9b07a', roof = '#a0302a', palace, t = 0}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke="#00000033" strokeWidth="3" />
    {palace ? (
      <g>
        <path d={`M${-w * 0.38} ${-h} Q 0 ${-h - w * 0.75} ${w * 0.38} ${-h}Z`} fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
        <path d={`M0 ${-h - w * 0.45} V ${-h - w * 0.8}`} stroke="#5a2a1a" strokeWidth="5" />
        <path d={`M0 ${-h - w * 0.8} L ${40 + 6 * Math.sin(t * 5)} ${-h - w * 0.72} L 0 ${-h - w * 0.64}Z`} fill="#e8892f" />
      </g>
    ) : <path d={`M${-w / 2 - 14} ${-h} L 0 ${-h - w * 0.45} L ${w / 2 + 14} ${-h}Z`} fill={roof} />}
    <path d={`M-22 0 V -70 Q 0 -96 22 -70 V 0Z`} fill="#5a2a1a" />
    <rect x={-w / 2 + 16} y={-h + 30} width="30" height="36" rx="6" fill="#fde7a8" />
    <rect x={w / 2 - 46} y={-h + 30} width="30" height="36" rx="6" fill="#fde7a8" />
  </g>
);
// a temple shikhara with a flag
export const Temple = ({s = 1, t = 0, c = '#e8c48a'}) => (
  <g transform={`scale(${s})`}>
    <rect x="-150" y="-180" width="300" height="180" fill={c} stroke="#8a5a2a" strokeWidth="4" />
    <path d="M-110 -180 Q -100 -420 0 -470 Q 100 -420 110 -180Z" fill={c} stroke="#8a5a2a" strokeWidth="4" />
    {[-1, 0, 1].map((i) => <path key={i} d={`M${i * 45} -190 Q ${i * 40} -380 0 -455`} stroke="#8a5a2a" strokeWidth="3" fill="none" />)}
    <circle cx="0" cy="-475" r="16" fill="#f4d35e" />
    <path d="M0 -490 V -580" stroke="#5a2a1a" strokeWidth="5" />
    <path d={`M0 -580 L ${70 + 8 * Math.sin(t * 5)} -560 L 0 -540Z`} fill="#e8582a" />
    <path d="M-36 0 V -90 Q 0 -130 36 -90 V 0Z" fill="#5a2a1a" />
  </g>
);
// n gold steps rising to the right; lit = how many glow
export const Steps = ({n = 18, lit = 0, w = 640}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <rect key={i} x={-w / 2 + (i * w) / (n * 2.2)} y={-(i + 1) * 30} width={w - (i * w) / (n * 1.1)} height="30" fill={i < lit ? '#f4c542' : '#b8862f'} stroke="#6a4a1a" strokeWidth="2" />
    ))}
  </g>
);
// irumudi: a two-part cloth bundle carried on the head
export const Irumudi = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="-60" cy="0" rx="70" ry="46" fill="#1c1a22" stroke="#c9a24a" strokeWidth="4" />
    <ellipse cx="60" cy="0" rx="70" ry="46" fill="#1c1a22" stroke="#c9a24a" strokeWidth="4" />
    <path d="M0 -40 V 40" stroke="#c9a24a" strokeWidth="10" />
    <circle cx="-60" cy="-6" r="18" fill="#8a5a2a" />
  </g>
);
export const Coconut = ({s = 1, ghee = 0}) => (
  <g transform={`scale(${s})`}>
    <circle r="70" fill="#7a4a22" stroke="#4a2a12" strokeWidth="5" />
    <path d="M-50 -30 Q 0 -60 50 -30" stroke="#4a2a12" strokeWidth="4" fill="none" />
    <circle cx="0" cy="-48" r="10" fill="#2b1a10" />
    {ghee > 0 && <g opacity={ghee}><path d="M-8 -150 Q 0 -110 8 -150 L 4 -60 L -4 -60Z" fill="#f4d35e" /><circle cy="-60" r="16" fill="#f4d35e" /></g>}
  </g>
);
// a gate: an arch with doors that open (k 0..1) on a glow
export const Gate = ({k = 0, c = '#3a1a2a', glow = '#e8582a', label}) => (
  <g>
    <circle cy="-160" r="170" fill={glow} opacity={0.35 * k} />
    <path d="M-130 0 V -220 Q 0 -340 130 -220 V 0Z" fill={glow} opacity={0.6 + 0.4 * k} />
    <path d={`M-120 0 V -220 Q -60 -300 0 -310 V 0Z`} fill={c} transform={`translate(-120 0) scale(${1 - 0.75 * k} 1) translate(120 0)`} />
    <path d={`M120 0 V -220 Q 60 -300 0 -310 V 0Z`} fill={c} transform={`translate(120 0) scale(${1 - 0.75 * k} 1) translate(-120 0)`} />
    <path d="M-140 0 V -224 Q 0 -350 140 -224 V 0" stroke="#8a6a4a" strokeWidth="14" fill="none" />
    {label && <text y="70" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="58" fill="#fff" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">{label}</text>}
  </g>
);
// a lotus seat
export const Lotus = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {[-2, -1, 0, 1, 2].map((i) => <path key={i} transform={`rotate(${i * 22})`} d="M0 0 Q -40 -80 0 -140 Q 40 -80 0 0Z" fill={i % 2 ? '#f29ab0' : '#e86a8c'} stroke="#b84a6a" strokeWidth="3" />)}
    <ellipse cx="0" cy="0" rx="120" ry="24" fill="#6e9e5a" />
  </g>
);
// four-faced Brahma, seated on a lotus (three faces show)
export const Brahma = ({t}) => (
  <g>
    <Royal skin="#e8b46a" robe="#e8582a" dhoti="#f4d35e" trim="#f4f1e8" beard folded={1} />
    <g transform="translate(-92 -585) scale(0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(92 -585) scale(-0.72 0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(0 -690)"><path d="M-40 0 L-30 -50 L0 -70 L30 -50 L40 0Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /></g>
    <g transform="translate(0 10)"><Lotus s={1.4} /></g>
  </g>
);
// a family tree of five medallion slots connected by lines (used for Manu's children)
export const Branch = ({x1, y1, x2, y2, o = 1}) => <path opacity={o} d={`M${x1} ${y1} C ${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke="#f5c542" strokeWidth="8" fill="none" strokeLinecap="round" />;

// ---------------------------------------------------------------------------------------------------------------
// Remake: one reel from a list of per-line scenes. scenes[i] = ({t, k}) => svg, shown while line i is spoken.
// k(a, b) = 0..1 ease from L[i]+a to L[i]+b (b default: end of line). options = numbered answers shown with the last line.
export const makeRemake = ({TIMING, BEATS, SKY, scenes, options, optionsLine, bubble, voice, hold, capHigh}) => {
  const L = TIMING.lines.map((l) => l.start);
  const END = TIMING.lines[TIMING.lines.length - 1].end;
  const DUR = Math.round((END + 1.6) * 10) / 10;
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);
  const Short = () => {
    const {fps} = useVideoConfig();
    const t = useCurrentFrameT(fps);
    const sky = skyAt(SKY(L), t);
    // hold: the closing line is said over the last story picture, which stays without a blink (leave its scene out)
    const to = (i) => (hold && i === L.length - 2 ? DUR + 2 : nx(i) + (i + 1 < L.length ? 0.2 : 2));
    const A = (i) => (i === 0 ? (t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2)) : vis(t, L[i], to(i)));
    const last = L.length - 1;
    const oL = optionsLine == null ? last : optionsLine;  // options can come in with the comment question and stay to the end
    const optA = ramp(t, L[oL] + 0.6, L[oL] + 1.0);
    // never below 1: a smaller picture shows black edges round the scene
    const camZ = 1.0175 + 0.0175 * Math.sin(t * 0.45) + (t > L[last] ? ramp(t, L[last], DUR, 0, 0.05) : 0);
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
          <Sky cols={sky} t={t} />
          <Hills t={t} up={capHigh ? FLOOR - STAGE : 0} />
          <Bunting t={t} />
          <svg width={W} height={H} style={{position: 'absolute'}}>
            <Defs />
            {scenes.map((S, i) => {
              const o = A(i);
              if (o <= 0.001) return null;
              const k = (a = 0.4, b) => ramp(t, L[i] + a, b === undefined ? nx(i) - 0.2 : L[i] + b, 0, 1, ease);
              return <g key={i} opacity={o} transform={capHigh ? highAt(capHigh[i]) : undefined}><S t={t} k={k} L={L} /></g>;
            })}
          </svg>
          {bubble && (() => {
            const b = vis(t, L[bubble.line] + 0.3, nx(bubble.to ?? bubble.line), 0.3);
            return b > 0 ? (
              <div style={{position: 'absolute', top: bubble.y || 640, width: W, display: 'flex', justifyContent: 'center', opacity: b, transform: `scale(${0.85 + 0.15 * b})`}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 76, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '22px 46px'}}>{bubble.text}</div>
              </div>
            ) : null;
          })()}
          {options && optA > 0 && (
            <div style={{position: 'absolute', top: 560, width: W, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, opacity: optA}}>
              {options.map((o, i) => {
                const s = ramp(t, L[oL] + 0.6 + i * 0.35, L[oL] + 1.0 + i * 0.35);
                return (
                  <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, width: 760, fontFamily: FONT, fontWeight: 800, fontSize: 58, color: '#2b1a10',
                    background: '#fff7e6', border: '5px solid #c9a24a', borderRadius: 26, padding: '14px 30px', opacity: s, transform: `translateX(${(1 - s) * 80}px)`}}>
                    <span style={{background: '#a3241a', color: '#fff', borderRadius: 40, width: 74, height: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</span>
                    <span>{o}</span>
                  </div>
                );
              })}
            </div>
          )}
        </AbsoluteFill>
        <Vignette />
        <Floor t={t} high={capHigh} />
        <Texts beats={BEATS(L, DUR)} t={t} high={capHigh} />
        <Audio src={staticFile(`${voice}/voice.wav`)} />
        <Audio src={staticFile(`${voice}/music.wav`)} volume={0.35} />
      </AbsoluteFill>
    );
  };
  return {Short, DUR};
};
const useCurrentFrameT = (fps) => useCurrentFrame() / fps;

// cover: hook question (2-4 words) + one answer-tease pill, inside the centre 1:1 (y 420-1500); art is drawn by the comp
export const Cover = ({sky, title, pill, pillColor = '#c0602d', children}) => (
  <AbsoluteFill>
    <Sky cols={sky} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}><Defs />{children}</svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 450, width: W, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
      <div style={{maxWidth: 960, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 88, lineHeight: 1.18, color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>{title}</div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: pillColor, borderRadius: 60, padding: '10px 46px'}}>{pill}</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);
