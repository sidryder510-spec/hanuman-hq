// Puppet-stage style test (reference reel look): jointed paper-cut puppets on a lit stage.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig, AbsoluteFill} from 'remotion';

const FPS = 30, W = 1080, H = 1920, DUR = 10.6;
const f = (s) => Math.round(s * FPS);
const FONT = 'Poppins, sans-serif';
const STAGE_Y = 1440; // floor line
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

// beats from h1/voice/timeline.json
const BEATS = [
  {t: 0.0, e: 2.1, pill: 'वज्र क्यों?', cap: ['इंद्र ने ', {k: 'वज्र'}, ' क्यों चलाया?'], sky: 'night'},
  {t: 2.1, e: 4.6, pill: 'माता अंजना', cap: ['माता ', {k: 'अंजना'}, ' और वायु देव के पुत्र ने…'], sky: 'dawn'},
  {t: 4.6, e: 7.1, pill: 'उगता लाल सूरज', cap: ['…बचपन में उगता ', {k: 'लाल सूरज'}, ' देखा'], sky: 'dawn'},
  {t: 7.1, e: 10.6, pill: 'पका फल?', pill2: 'छलांग!', cap: ['उसे ', {k: 'पका फल'}, ' समझकर आकाश में छलांग लगा दी'], sky: 'gold'},
];

const SKIES = {night: ['#3a2a6b', '#8e74c9', '#c9a9e8'], dawn: ['#6d3f86', '#d98aa0', '#f4c98e'], gold: ['#e9a55a', '#f5cf87', '#fbe8b8']};
const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

// ---------- stage ----------
const Sky = ({t}) => {
  let i = BEATS.findIndex((b) => t < b.e); if (i < 0) i = BEATS.length - 1;
  const cur = SKIES[BEATS[i].sky], prev = SKIES[BEATS[Math.max(0, i - 1)].sky];
  const k = interpolate(t, [BEATS[i].t, BEATS[i].t + 0.8], [0, 1], clamp);
  const c = cur.map((x, j) => mix(prev[j], x, k));
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 55%, ${c[2]} 100%)`}} />;
};

const Hills = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <path d={`M0 1180 Q 220 1040 460 1130 T 1080 1090 V ${STAGE_Y} H0Z`} fill="#fff" opacity="0.13" transform={`translate(${Math.sin(t * 0.3) * 8} 0)`} />
    <path d={`M0 1260 Q 300 1150 600 1240 T 1080 1210 V ${STAGE_Y} H0Z`} fill="#2a1840" opacity="0.18" />
    <path d={`M0 1330 Q 260 1270 540 1320 T 1080 1300 V ${STAGE_Y} H0Z`} fill="#2a1840" opacity="0.22" />
  </svg>
);

const Sparkles = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    {Array.from({length: 28}, (_, i) => {
      const x = (i * 397) % W, y = 120 + ((i * 263) % 900);
      return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#fff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 1.3 + i))} />;
    })}
  </svg>
);

const Bunting = ({t}) => {
  const cols = ['#d9a441', '#c0504d', '#6e9e5a', '#d47a9c', '#e08a3c'];
  return (
    <svg width={W} height={160} style={{position: 'absolute', top: 0}}>
      <path d="M-10 40 Q 540 95 1090 40" stroke="#4a2a2a" strokeWidth="3" fill="none" />
      {Array.from({length: 16}, (_, i) => {
        const x = 20 + i * 68, y = 40 + 55 * (1 - Math.pow((x - 540) / 560, 2)) * 0.95;
        const sw = Math.sin(t * 2 + i) * 3;
        return <path key={i} d={`M${x - 22} ${y} L${x + 22} ${y} L${x + sw} ${y + 44}Z`} fill={cols[i % 5]} opacity="0.9" />;
      })}
    </svg>
  );
};

const Floor = ({t}) => (
  <svg width={W} height={H - STAGE_Y} style={{position: 'absolute', top: STAGE_Y}}>
    <rect width={W} height={H - STAGE_Y} fill="#1d1124" />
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

// ---------- text ----------
const Pill = ({text, y, start, t}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.max(0, (t - start) * fps), fps, config: {damping: 14}});
  return (
    <div style={{position: 'absolute', top: y, width: W, display: 'flex', justifyContent: 'center', opacity: s, transform: `scale(${0.8 + 0.2 * s})`}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 64, color: '#fff', background: '#241a2b', borderRadius: 60, padding: '14px 54px',
        border: '3px dotted #c9a24a', boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>{text}</div>
    </div>
  );
};

const Caption = ({parts, start, t}) => {
  const o = interpolate(t, [start, start + 0.2], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', top: STAGE_Y + 150, width: W, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{width: 900, fontFamily: FONT, fontWeight: 600, fontSize: 46, lineHeight: 1.35, color: '#fdf3e0', textAlign: 'center',
        background: '#2b0f12', border: '3px solid #d9a441', borderRadius: 14, padding: '22px 30px'}}>
        {parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <span key={i} style={{color: '#f5c542'}}>{p.k}</span>))}
      </div>
    </div>
  );
};

// ---------- puppets (paper-cut, jointed, stitched) ----------
const Stitch = (p) => <path {...p} fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="2 9" />;
const Limb = ({x, y, len, w = 26, rot, color, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={0} width={w} height={len} rx={w / 2} fill={color} />
    <Stitch d={`M0 ${w / 2} V ${len - w / 2}`} />
    <circle cx="0" cy="0" r={w * 0.32} fill="#e8c46a" />
    {children}
  </g>
);

// shadow-puppet look: a soft dark copy behind each puppet
const WithShadow = ({children, dx = -38, dy = -12}) => (
  <g>
    <g transform={`translate(${dx} ${dy})`} opacity="0.28" filter="url(#shadow)">{children}</g>
    {children}
  </g>
);

const Indra = ({t, x, y, s = 1}) => {
  const raise = interpolate(t, [0.3, 1.2], [0, -70], clamp);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* glow */}
      <circle cx="0" cy="-450" r={330 + 15 * Math.sin(t * 4)} fill="url(#aura)" />
      {/* legs + dhoti */}
      <Limb x={-28} y={-200} len={200} w={34} rot={0} color="#d8a24a" />
      <Limb x={28} y={-200} len={200} w={34} rot={0} color="#d8a24a" />
      <path d="M-80 -330 L80 -330 L95 -140 L-95 -140Z" fill="#c43c3c" />
      <Stitch d="M-70 -320 L-85 -150 M70 -320 L85 -150" />
      {/* torso */}
      <path d="M-70 -520 Q 0 -545 70 -520 L 80 -330 L -80 -330Z" fill="#e6b45a" />
      <path d="M-70 -470 L70 -400" stroke="#c43c3c" strokeWidth="18" />
      {/* left arm down */}
      <Limb x={-75} y={-505} len={95} rot={20} color="#e6b45a"><Limb x={0} y={95} len={90} rot={-25} color="#e6b45a" /></Limb>
      {/* right arm raising vajra */}
      <Limb x={75} y={-505} len={95} rot={-150 + raise * 0.4} color="#e6b45a">
        <Limb x={0} y={95} len={90} rot={20} color="#e6b45a">
          {/* vajra: double-ended thunderbolt */}
          <g transform="translate(0 100) rotate(90)">
            <rect x="-14" y="-10" width="28" height="20" fill="#f4d35e" />
            <path d="M14 0 L60 -26 L50 0 L60 26Z M-14 0 L-60 -26 L-50 0 L-60 26Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="3" />
            <circle cx="0" cy="0" r="8" fill="#c43c3c" />
          </g>
        </Limb>
      </Limb>
      {/* head + crown */}
      <circle cx="0" cy="-600" r="62" fill="#e6b45a" />
      <path d="M8 -610 q 18 4 24 -2" stroke="#2b1a10" strokeWidth="5" fill="none" />
      <circle cx="16" cy="-616" r="5" fill="#2b1a10" />
      <circle cx="-38" cy="-588" r="10" fill="#f4d35e" />
      <path d="M-58 -650 L-40 -730 L-20 -670 L0 -750 L20 -670 L40 -730 L58 -650Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <circle cx="0" cy="-690" r="9" fill="#c43c3c" />
    </g>
  );
};

const Anjana = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <Limb x={-22} y={-170} len={170} w={30} rot={0} color="#b06a4a" />
    <Limb x={22} y={-170} len={170} w={30} rot={0} color="#b06a4a" />
    <path d="M-85 -300 L85 -300 L105 -30 L-105 -30Z" fill="#2f7a6a" />
    <Stitch d="M-75 -290 L-95 -40 M75 -290 L95 -40" />
    <path d="M-62 -470 Q 0 -490 62 -470 L 85 -300 L -85 -300Z" fill="#d9a441" />
    <path d="M-62 -470 L85 -300" stroke="#2f7a6a" strokeWidth="22" />
    {/* arms cradle forward */}
    <Limb x={60} y={-455} len={85} rot={-70 + Math.sin(t * 2) * 4} color="#b06a4a"><Limb x={0} y={85} len={80} rot={-40} color="#b06a4a" /></Limb>
    <Limb x={-60} y={-455} len={85} rot={-100} color="#b06a4a"><Limb x={0} y={85} len={80} rot={-30} color="#b06a4a" /></Limb>
    <circle cx="0" cy="-540" r="56" fill="#b06a4a" />
    <path d="M-60 -560 Q -40 -620 10 -600 Q 60 -600 58 -548 Q 30 -585 -20 -575 Q -50 -560 -60 -500Z" fill="#1d1124" />
    <circle cx="20" cy="-548" r="5" fill="#1d1124" />
    <circle cx="-4" cy="-560" r="6" fill="#c43c3c" />
    <circle cx="-48" cy="-520" r="9" fill="#f4d35e" />
  </g>
);

// Bal Hanuman: a vanara child (monkey face, tail), red-orange
const BalHanuman = ({t, x, y, s = 1, reach = 0, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* tail */}
    <path d={`M-30 -60 Q -120 -60 -110 -150 Q -100 -${210 + Math.sin(t * 3) * 15} -40 -200`} stroke="#c0502d" strokeWidth="18" fill="none" strokeLinecap="round" />
    <Limb x={-18} y={-80} len={80} w={24} rot={8} color="#c0502d" />
    <Limb x={18} y={-80} len={80} w={24} rot={-8} color="#c0502d" />
    <path d="M-45 -110 L45 -110 L50 -60 L-50 -60Z" fill="#f4d35e" />
    <rect x="-45" y="-200" width="90" height="95" rx="30" fill="#d0613a" />
    <Stitch d="M-30 -190 V -115 M30 -190 V -115" />
    <Limb x={40} y={-185} len={60} w={22} rot={-90 - reach * 60} color="#c0502d"><Limb x={0} y={60} len={50} w={20} rot={-20} color="#c0502d" /></Limb>
    <Limb x={-40} y={-185} len={60} w={22} rot={40} color="#c0502d" />
    {/* head: fur, pale muzzle, small ears */}
    <circle cx="-48" cy="-255" r="16" fill="#c0502d" />
    <circle cx="48" cy="-255" r="16" fill="#c0502d" />
    <circle cx="0" cy="-260" r="52" fill="#c0502d" />
    <ellipse cx="6" cy="-245" rx="36" ry="30" fill="#f0c9a0" />
    <ellipse cx="10" cy="-228" rx="26" ry="16" fill="#e8b48a" />
    <circle cx="-8" cy="-262" r="5" fill="#2b1a10" />
    <circle cx="20" cy="-262" r="5" fill="#2b1a10" />
    <path d="M0 -224 q 10 6 20 0" stroke="#2b1a10" strokeWidth="3" fill="none" />
    <circle cx="0" cy="-305" r="7" fill="#f4d35e" />
  </g>
);

const Sun = ({t, cx, cy, r, fruit}) => (
  <g transform={`translate(${cx} ${cy})`}>
    <circle r={r * 1.9} fill="#ffcf7a" opacity={0.22 + 0.06 * Math.sin(t * 3)} />
    <g transform={`rotate(${t * 12})`}>
      {Array.from({length: 18}, (_, i) => <rect key={i} x={-6} y={-r - 40} width={12} height={30} rx={6} fill="#ff9d3a" opacity={0.8} transform={`rotate(${i * 20})`} />)}
    </g>
    <circle r={r} fill="#e8422e" />
    <circle r={r} fill="none" stroke="#ffd27a" strokeWidth="4" strokeDasharray="3 10" />
    {/* reads as a ripe fruit: leaf + highlight */}
    <g opacity={fruit}>
      <path d={`M0 ${-r} q 30 -45 70 -30 q -30 35 -70 30Z`} fill="#5f9e4a" />
      <ellipse cx={-r * 0.35} cy={-r * 0.35} rx={r * 0.18} ry={r * 0.28} fill="#fff" opacity="0.35" transform="rotate(30)" />
    </g>
  </g>
);

// ---------- scene ----------
const Scene = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {fps} = useVideoConfig();
  const beat = BEATS.findIndex((b) => t < b.e);
  const B = BEATS[beat < 0 ? BEATS.length - 1 : beat];

  const indraO = interpolate(t, [1.9, 2.3], [1, 0], clamp);
  const famO = interpolate(t, [2.0, 2.5], [0, 1], clamp);
  const sunRise = interpolate(t, [4.4, 6.6], [1750, 820], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const fruit = interpolate(t, [7.3, 8.0], [0, 1], clamp);
  // leap: crouch, then arc up-right toward the sun
  const lp = interpolate(t, [8.3, 10.2], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)});
  const crouch = interpolate(t, [7.6, 8.3], [0, 1], clamp) * (1 - lp);
  const hx = 445 + 265 * lp, hy = STAGE_Y - 330 - 420 * Math.sin(lp * Math.PI * 0.6) + 25 * crouch;
  const inArms = false;
  const camZ = 1 + 0.04 * Math.sin(t * 0.5) + (beat === 3 ? interpolate(t, [7.1, 10.6], [0, 0.08], clamp) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 60%'}}>
        <Sky t={t} />
        <Sparkles t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Sun t={t} cx={760} cy={sunRise} r={120} fruit={fruit} />
        </svg>
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.03  0 0 0 0 0.12  0 0 0 1 0" /><feGaussianBlur stdDeviation="10" /></filter>
            <radialGradient id="aura"><stop offset="0" stopColor="#fff6d0" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6d0" stopOpacity="0" /></radialGradient>
          </defs>
          <g opacity={indraO}><WithShadow><Indra t={t} x={540} y={STAGE_Y} s={1.15} /></WithShadow></g>
          <g opacity={famO}>
            <WithShadow><Anjana t={t} x={330} y={STAGE_Y} /></WithShadow>
            <WithShadow>
              <BalHanuman t={t} x={inArms ? 445 : hx} y={inArms ? STAGE_Y - 330 : hy} s={0.8 + 0.1 * lp}
                reach={interpolate(t, [5.5, 6.6], [0, 1], clamp)} rot={lp * 25} />
            </WithShadow>
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,8,28,0.55) 100%)'}} />
      <Floor t={t} />
      <Pill key={B.pill} text={B.pill} y={150} start={B.t} t={t} />
      {B.pill2 && t > 8.3 && <Pill text={B.pill2} y={265} start={8.3} t={t} />}
      <Caption key={B.t} parts={B.cap} start={B.t} t={t} />
      <Audio src={staticFile('h1/voice_final.wav')} endAt={f(DUR)} />
      <Audio src={staticFile('h1/music.wav')} volume={0.28} endAt={f(DUR)} />
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Puppet" component={Scene} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />);
