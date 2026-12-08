// Shared puppet-stage kit (YugYogi reference-reel look). h1p.jsx predates this file and keeps its own copy.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useVideoConfig} from 'remotion';

export const FPS = 30, W = 1080, H = 1920, FLOOR = 1440;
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

export const Hills = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <path d={`M0 1180 Q 220 1040 460 1130 T 1080 1090 V ${FLOOR} H0Z`} fill="#fff" opacity="0.13" transform={`translate(${Math.sin(t * 0.3) * 8} 0)`} />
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

export const Floor = ({t}) => (
  <svg width={W} height={H - FLOOR} style={{position: 'absolute', top: FLOOR}}>
    <rect width={W} height={H - FLOOR} fill="#1d1124" />
    <line x1="0" y1="18" x2={W} y2="18" stroke="#8a6a9a" strokeWidth="3" strokeDasharray="3 12" />
    {Array.from({length: 9}, (_, i) => {
      const x = 60 + i * 120, fl = 1 + 0.12 * Math.sin(t * 9 + i * 1.7);
      return (
        <g key={i} transform={`translate(${x} 70)`}>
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

export const Caption = ({parts, start, t}) => (
  <div style={{position: 'absolute', top: FLOOR + 150, width: W, display: 'flex', justifyContent: 'center', opacity: ramp(t, start, start + 0.2)}}>
    <div style={{width: 920, fontFamily: 'Georgia, "DejaVu Serif", serif', fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: '#fdf3e0', textAlign: 'center',
      background: '#2b0f12', border: '3px solid #d9a441', borderRadius: 14, padding: '22px 30px'}}>
      {parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <span key={i} style={{color: '#f5c542'}}>{p.k}</span>))}
    </div>
  </div>
);

// beats: [{t, e, pills: [[text, start]], cap: [...]}]
export const Texts = ({beats, t}) => {
  const B = beats.find((b) => t < b.e) || beats[beats.length - 1];
  return (
    <>
      {B.pills.map(([txt, st], i) => <Pill key={txt + i} text={txt} y={150 + i * 112} start={st} t={t} big={i === 0} />)}
      <Caption key={B.t} parts={B.cap} start={B.t} t={t} />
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
