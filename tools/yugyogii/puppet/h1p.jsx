// Hanuman ep 1 — puppet-stage look (reference reel recipe, YUGYOGI-INSTRUCTIONS section 9).
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig, AbsoluteFill} from 'remotion';

const FPS = 30, W = 1080, H = 1920, DUR = 58.4;
const f = (s) => Math.round(s * FPS);
const FONT = 'Poppins, sans-serif';
const FLOOR = 1440;
const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ease = (x) => 1 - Math.pow(1 - x, 3);
const ramp = (t, a, b, from = 0, to = 1, e) => interpolate(t, [a, b], [from, to], e ? {...C, easing: e} : C);
// visible 0..1 between a and b with fades
const vis = (t, a, b, fd = 0.35) => Math.min(ramp(t, a, a + fd), 1 - ramp(t, b - fd, b));

// ---------- script beats (times from h1/full/timeline.json) ----------
// pill: Hindi key words (top). cap: English subtitle, {k} = highlighted word.
const BEATS = [
  {t: 0.0, e: 2.15, pills: [['वज्र क्यों?', 0]], cap: ['Why did Indra hurl his ', {k: 'vajra'}, '?']},
  {t: 2.15, e: 4.6, pills: [['अंजना + वायु देव', 2.15]], cap: ['As a child, the son of Mother ', {k: 'Anjana'}, ' and ', {k: 'Vayu Dev'}, '…']},
  {t: 4.6, e: 7.1, pills: [['उगता लाल सूरज', 4.6]], cap: ['…saw the ', {k: 'red rising Sun'}, '…']},
  {t: 7.1, e: 10.45, pills: [['पका फल?', 7.1], ['छलांग!', 8.4]], cap: ['…took it for a ', {k: 'ripe fruit'}, ' and leapt into the sky.']},
  {t: 10.45, e: 13.4, pills: [['राहु', 10.45]], cap: ['That very day, ', {k: 'Rahu'}, ' came to swallow the Sun.']},
  {t: 13.4, e: 16.1, pills: [['राहु', 10.45], ['डरकर भागा', 13.4]], cap: ['Scared of the child, he ran to ', {k: 'Indra'}, '.']},
  {t: 16.1, e: 19.6, pills: [['ऐरावत भी फल?', 16.1]], cap: ['Indra came, and the child took ', {k: 'Airavata'}, ' for a fruit too!']},
  {t: 19.6, e: 22.7, pills: [['वज्र!', 19.6]], cap: ['Then Indra hurled the ', {k: 'vajra'}, '.']},
  {t: 22.7, e: 25.2, pills: [['वज्र!', 19.6], ['हनु टूटी', 22.7]], cap: ['The child fell on a mountain, and his left ', {k: 'jaw'}, ' broke.']},
  {t: 25.2, e: 28.9, pills: [['वायु रुकी', 25.2]], cap: ['Seeing this, ', {k: 'Vayu Dev'}, ' stopped the air in all three worlds.']},
  {t: 28.9, e: 31.3, pills: [['देवता आए', 28.9]], cap: ['The gods came to calm him.']},
  {t: 31.3, e: 34.25, pills: [['ब्रह्मा का वर', 31.3]], cap: [{k: 'Brahma'}, "'s boon: no weapon could ever kill him."]},
  {t: 34.25, e: 37.7, pills: [['हनु = जबड़ा', 34.25]], cap: ['In Sanskrit, the jaw is called ', {k: '"hanu"'}, '.']},
  {t: 37.7, e: 40.5, pills: [['हनु = जबड़ा', 34.25]], cap: ['From that hanu came his name: ', {k: 'Hanuman'}, '.']},
  {t: 40.5, e: 43.6, pills: [['भाग 2', 40.5], ['शक्ति कैसे भूले?', 41.0]], cap: ['How did Hanuman ', {k: 'forget his own power'}, '? In episode 2.']},
  {t: 43.6, e: 47.0, pills: [['कमेंट कीजिए', 43.6]], cap: ['Comment: ', {k: 'Jai Bajrangbali'}, '!']},
  {t: 47.0, e: 51.1, pills: [['आँखें बंद कीजिए', 47.0]], cap: ['Now close your eyes and listen to this ', {k: 'mantra'}, '.']},
  {t: 51.1, e: DUR, pills: [['ॐ हं हनुमते नमः', 51.1], ['108 बार जपिए', 53.0]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

// sky keyframes [time, top, mid, bottom]
const SKY = [
  [0, '#2e2160', '#7a5fb8', '#c3a3e6'],
  [2.4, '#5c3478', '#cf7f9c', '#f2c38e'],
  [7.4, '#e39a55', '#f4c77e', '#fbe6b4'],
  [10.6, '#d9733e', '#f0a95f', '#f9d79a'],
  [19.4, '#d9733e', '#f0a95f', '#f9d79a'],
  [20.2, '#1f1840', '#4a3a78', '#7d6a9e'],
  [25.4, '#3b3550', '#6b6680', '#9a96a6'],
  [29.4, '#4a3a78', '#c98aa6', '#f4cf98'],
  [34.4, '#e8a35a', '#f6ca82', '#fbe8b8'],
  [46.8, '#e8a35a', '#f6ca82', '#fbe8b8'],
  [47.8, '#2a1d55', '#6b4fa8', '#b08fd8'],
];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerpC = (a, b, k) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k)).join(',')})`;
const skyAt = (t) => {
  let i = 0;
  while (i < SKY.length - 1 && SKY[i + 1][0] <= t) i++;
  const A = SKY[i], B = SKY[Math.min(i + 1, SKY.length - 1)];
  const k = B === A ? 0 : ramp(t, B[0] - 0.8, B[0]);
  return [1, 2, 3].map((j) => lerpC(A[j], B[j], k));
};

// air stopped by Vayu: everything that sways freezes
const stillAt = (t) => vis(t, 25.6, 33.2, 0.5);

// ---------- stage ----------
const Stage = ({t, still}) => {
  const [a, b, c] = skyAt(t);
  const tw = t * (1 - still);
  return (
    <>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${a} 0%, ${b} 55%, ${c} 100%)`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 30}, (_, i) => (
          <circle key={i} cx={(i * 397) % W} cy={120 + ((i * 263) % 950)} r={2 + (i % 3)} fill="#fff"
            opacity={(0.2 + 0.35 * Math.abs(Math.sin(tw * 1.3 + i))) * (1 - 0.6 * still)} />
        ))}
      </svg>
    </>
  );
};

const Hills = ({t, still}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <path d={`M0 1180 Q 220 1040 460 1130 T 1080 1090 V ${FLOOR} H0Z`} fill="#fff" opacity="0.13" transform={`translate(${Math.sin(t * 0.3 * (1 - still)) * 8} 0)`} />
    <path d={`M0 1260 Q 300 1150 600 1240 T 1080 1210 V ${FLOOR} H0Z`} fill="#2a1840" opacity="0.18" />
    <path d={`M0 1330 Q 260 1270 540 1320 T 1080 1300 V ${FLOOR} H0Z`} fill="#2a1840" opacity="0.22" />
  </svg>
);

const Bunting = ({t, still}) => {
  const cols = ['#d9a441', '#c0504d', '#6e9e5a', '#d47a9c', '#e08a3c'];
  return (
    <svg width={W} height={160} style={{position: 'absolute', top: 0}}>
      <path d="M-10 40 Q 540 95 1090 40" stroke="#4a2a2a" strokeWidth="3" fill="none" />
      {Array.from({length: 16}, (_, i) => {
        const x = 20 + i * 68, y = 40 + 52 * (1 - Math.pow((x - 540) / 560, 2));
        const sw = Math.sin(t * 2 + i) * 4 * (1 - still);
        return <path key={i} d={`M${x - 22} ${y} L${x + 22} ${y} L${x + sw} ${y + 44}Z`} fill={cols[i % 5]} opacity="0.9" />;
      })}
    </svg>
  );
};

const Floor = ({t, still}) => (
  <svg width={W} height={H - FLOOR} style={{position: 'absolute', top: FLOOR}}>
    <rect width={W} height={H - FLOOR} fill="#1d1124" />
    <line x1="0" y1="18" x2={W} y2="18" stroke="#8a6a9a" strokeWidth="3" strokeDasharray="3 12" />
    {Array.from({length: 9}, (_, i) => {
      const x = 60 + i * 120, fl = (1 + 0.12 * Math.sin(t * 9 + i * 1.7)) * (1 - 0.45 * still);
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
const Pill = ({text, y, start, t, big}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.max(0, (t - start) * fps), fps, config: {damping: 14}});
  return (
    <div style={{position: 'absolute', top: y, width: W, display: 'flex', justifyContent: 'center', opacity: s, transform: `scale(${0.8 + 0.2 * s})`}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: big ? 64 : 54, color: '#fff', background: '#241a2b', borderRadius: 60,
        padding: big ? '14px 54px' : '10px 42px', border: '3px dotted #c9a24a', boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>{text}</div>
    </div>
  );
};

const Caption = ({parts, start, t}) => (
  <div style={{position: 'absolute', top: FLOOR + 150, width: W, display: 'flex', justifyContent: 'center', opacity: ramp(t, start, start + 0.2)}}>
    <div style={{width: 920, fontFamily: 'Georgia, "DejaVu Serif", serif', fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: '#fdf3e0', textAlign: 'center',
      background: '#2b0f12', border: '3px solid #d9a441', borderRadius: 14, padding: '22px 30px'}}>
      {parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <span key={i} style={{color: '#f5c542'}}>{p.k}</span>))}
    </div>
  </div>
);

// ---------- puppet kit ----------
const Stitch = (p) => <path {...p} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="2 9" />;
const Limb = ({x, y, len, w = 26, rot, color, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={0} width={w} height={len} rx={w / 2} fill={color} />
    <Stitch d={`M0 ${w / 2} V ${len - w / 2}`} />
    <circle cx="0" cy="0" r={w * 0.32} fill="#e8c46a" />
    {children}
  </g>
);
// profile face looking right
const Face = ({r, skin, eye = '#2b1a10', smile = true, tilak = '#c43c3c', ear = true, mustache}) => (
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
const Shadow = ({children, dx = -40, dy = -14, o = 0.28}) => (
  <g>
    <g transform={`translate(${dx} ${dy})`} opacity={o} filter="url(#shadow)">{children}</g>
    {children}
  </g>
);
const Aura = ({cx, cy, r, o = 1}) => <circle cx={cx} cy={cy} r={r} fill="url(#aura)" opacity={o} />;
const Halo = ({r, t, o = 1}) => (
  <g opacity={o} transform={`rotate(${t * 8})`}>
    {Array.from({length: 20}, (_, i) => <path key={i} d={`M0 ${-r} l 12 -26 l 12 26Z`} fill="#f2b632" transform={`rotate(${i * 18})`} />)}
    <circle r={r} fill="none" stroke="#f2b632" strokeWidth="6" />
  </g>
);

const Vajra = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x="-14" y="-10" width="28" height="20" fill="#f4d35e" />
    <path d="M14 0 L60 -26 L50 0 L60 26Z M-14 0 L-60 -26 L-50 0 L-60 26Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="3" />
    <path d="M14 0 L70 0 M-14 0 L-70 0" stroke="#b8860b" strokeWidth="4" />
    <circle r="8" fill="#c43c3c" />
  </g>
);

const Indra = ({t, raise = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    <Limb x={-28} y={-200} len={200} w={34} rot={0} color="#d8a24a" />
    <Limb x={28} y={-200} len={200} w={34} rot={0} color="#d8a24a" />
    <path d="M-80 -330 L80 -330 L95 -140 L-95 -140Z" fill="#c43c3c" />
    <path d="M-80 -330 L80 -330 L84 -300 L-84 -300Z" fill="#f4d35e" />
    <Stitch d="M-70 -300 L-85 -150 M70 -300 L85 -150" />
    <path d="M-70 -520 Q 0 -545 70 -520 L 80 -330 L -80 -330Z" fill="#e6b45a" />
    <path d="M-70 -470 L70 -400" stroke="#c43c3c" strokeWidth="18" />
    <path d="M-50 -520 Q 0 -470 50 -520" fill="none" stroke="#f4d35e" strokeWidth="10" />
    <Limb x={-75} y={-505} len={95} rot={20} color="#e6b45a"><Limb x={0} y={95} len={90} rot={-25} color="#e6b45a" /></Limb>
    <Limb x={75} y={-505} len={95} rot={-60 - 90 * raise} color="#e6b45a">
      <Limb x={0} y={95} len={90} rot={20 - 30 * raise} color="#e6b45a">
        <g transform="translate(0 100) rotate(90)"><Vajra /></g>
      </Limb>
    </Limb>
    <g transform="translate(0 -600)">
      <Face r={62} skin="#e6b45a" mustache />
      <path d="M-58 -50 L-40 -130 L-20 -70 L0 -150 L20 -70 L40 -130 L58 -50Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <circle cx="0" cy="-90" r="9" fill="#c43c3c" />
    </g>
  </g>
);

const Anjana = ({t, armsOpen = 0}) => (
  <g>
    <Limb x={-22} y={-170} len={170} w={30} rot={0} color="#b06a4a" />
    <Limb x={22} y={-170} len={170} w={30} rot={0} color="#b06a4a" />
    <path d="M-85 -300 L85 -300 L105 -30 L-105 -30Z" fill="#2f7a6a" />
    <path d="M-105 -60 L105 -60 L105 -30 L-105 -30Z" fill="#d9a441" />
    <Stitch d="M-75 -290 L-95 -70 M75 -290 L95 -70" />
    <path d="M-62 -470 Q 0 -490 62 -470 L 85 -300 L -85 -300Z" fill="#d9a441" />
    <path d="M-62 -470 L85 -300" stroke="#2f7a6a" strokeWidth="22" />
    <Limb x={60} y={-455} len={85} rot={-70 - 25 * armsOpen + Math.sin(t * 2) * 3} color="#b06a4a"><Limb x={0} y={85} len={80} rot={-40 + 30 * armsOpen} color="#b06a4a" /></Limb>
    <Limb x={-60} y={-455} len={85} rot={-100} color="#b06a4a"><Limb x={0} y={85} len={80} rot={-30} color="#b06a4a" /></Limb>
    <g transform="translate(0 -540)">
      <path d="M-58 -10 Q -70 70 -40 120 L -20 40Z" fill="#1d1124" />
      <Face r={56} skin="#b06a4a" />
      <path d="M-60 -20 Q -40 -80 10 -62 Q 55 -60 58 -10 Q 30 -45 -20 -36 Q -50 -20 -58 40Z" fill="#1d1124" />
      <circle cx="-62" cy="-30" r="18" fill="#1d1124" />
    </g>
  </g>
);

// Vayu Dev: sky-blue skin, white flowing scarf, wind curls
const Vayu = ({t, still = 0, kneel = 0, armsOut = 0}) => {
  const fl = Math.sin(t * 3) * 10 * (1 - still);
  return (
    <g transform={`translate(0 ${kneel * 90})`}>
      <Limb x={-24} y={-190} len={190 - kneel * 90} w={32} rot={kneel * 20} color="#6f9fc8" />
      <Limb x={24} y={-190} len={190 - kneel * 90} w={32} rot={-kneel * 60} color="#6f9fc8" />
      <path d="M-80 -310 L80 -310 L95 -140 L-95 -140Z" fill="#eaeaf2" />
      <Stitch d="M-70 -300 L-85 -150 M70 -300 L85 -150" />
      <path d="M-66 -500 Q 0 -525 66 -500 L 80 -310 L -80 -310Z" fill="#6f9fc8" />
      {/* scarf streaming behind */}
      <path d={`M-60 -500 C -160 ${-520 + fl} -220 ${-440 - fl} -300 ${-470 + fl} C -230 ${-410 + fl} -170 -430 -70 -440Z`} fill="#fff" opacity="0.9" />
      <Limb x={70} y={-490} len={90} rot={-60 - 30 * armsOut} color="#6f9fc8"><Limb x={0} y={90} len={85} rot={-30 + 20 * armsOut} color="#6f9fc8" /></Limb>
      <Limb x={-70} y={-490} len={90} rot={40 - 80 * armsOut} color="#6f9fc8" />
      <g transform="translate(0 -580)">
        <Face r={58} skin="#6f9fc8" mustache />
        <path d="M-50 -40 Q 0 -100 50 -40Z" fill="#e8eef8" />
        <circle cx="0" cy="-70" r="10" fill="#f4d35e" />
      </g>
      {/* wind curls */}
      <g opacity={1 - still} stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round">
        {[0, 1, 2].map((i) => {
          const ph = (t * 0.6 + i / 3) % 1;
          return <path key={i} d={`M${140 + ph * 160} ${-420 + i * 90} q 40 -30 70 0 q 20 25 -10 35`} opacity={Math.sin(ph * Math.PI)} />;
        })}
      </g>
    </g>
  );
};

// Bal Hanuman: vanara child (fur, pale muzzle, tail)
const BalHanuman = ({t, reach = 0, folded = 0, hurt = 0, glow = 0}) => (
  <g>
    {glow > 0 && <Aura cx={0} cy={-170} r={230} o={glow} />}
    <path d={`M-30 -60 Q -120 -60 -110 -150 Q -100 -${210 + Math.sin(t * 3) * 15} -40 -200`} stroke="#c0502d" strokeWidth="18" fill="none" strokeLinecap="round" />
    <Limb x={-18} y={-80} len={80} w={24} rot={8} color="#c0502d" />
    <Limb x={18} y={-80} len={80} w={24} rot={-8} color="#c0502d" />
    <path d="M-45 -110 L45 -110 L50 -60 L-50 -60Z" fill="#f4d35e" />
    <rect x="-45" y="-200" width="90" height="95" rx="30" fill="#d0613a" />
    <Stitch d="M-30 -190 V -115 M30 -190 V -115" />
    {folded > 0.5 ? (
      <g>
        <Limb x={38} y={-185} len={55} w={22} rot={-150} color="#c0502d" />
        <Limb x={-38} y={-185} len={55} w={22} rot={150} color="#c0502d" />
        <path d="M0 -255 L-10 -215 L10 -215Z" fill="#c0502d" />
      </g>
    ) : (
      <g>
        <Limb x={40} y={-185} len={60} w={22} rot={-30 - reach * 120} color="#c0502d"><Limb x={0} y={60} len={50} w={20} rot={-20} color="#c0502d" /></Limb>
        <Limb x={-40} y={-185} len={60} w={22} rot={40} color="#c0502d" />
      </g>
    )}
    <circle cx="-48" cy="-255" r="16" fill="#c0502d" />
    <circle cx="48" cy="-255" r="16" fill="#c0502d" />
    <circle cx="0" cy="-260" r="52" fill="#c0502d" />
    <ellipse cx="6" cy="-245" rx="36" ry="30" fill="#f0c9a0" />
    <ellipse cx="10" cy="-228" rx="26" ry="16" fill="#e8b48a" />
    <circle cx="-8" cy="-262" r="5" fill="#2b1a10" />
    <circle cx="20" cy="-262" r="5" fill="#2b1a10" />
    {hurt > 0 ? <path d="M0 -222 q 10 -4 20 0" stroke="#2b1a10" strokeWidth="3" fill="none" /> : <path d="M0 -224 q 10 6 20 0" stroke="#2b1a10" strokeWidth="3" fill="none" />}
    {hurt > 0 && <circle cx="-12" cy="-222" r={22} fill="none" stroke="#f5c542" strokeWidth="5" strokeDasharray="4 7" opacity={hurt} />}
    <circle cx="0" cy="-305" r="7" fill="#f4d35e" />
  </g>
);

const Sun = ({t, r, fruit}) => (
  <g>
    <circle r={r * 1.9} fill="#ffcf7a" opacity={0.22 + 0.06 * Math.sin(t * 3)} />
    <g transform={`rotate(${t * 12})`}>
      {Array.from({length: 18}, (_, i) => <rect key={i} x={-6} y={-r - 40} width={12} height={30} rx={6} fill="#ff9d3a" opacity={0.8} transform={`rotate(${i * 20})`} />)}
    </g>
    <circle r={r} fill="#e8422e" />
    <circle r={r} fill="none" stroke="#ffd27a" strokeWidth="4" strokeDasharray="3 10" />
    <g opacity={fruit}>
      <path d={`M0 ${-r} q 30 -45 70 -30 q -30 35 -70 30Z`} fill="#5f9e4a" />
      <ellipse cx={-r * 0.35} cy={-r * 0.35} rx={r * 0.18} ry={r * 0.28} fill="#fff" opacity="0.35" transform="rotate(30)" />
    </g>
  </g>
);

// Rahu: a head only, dark, with a trail of smoke (no body)
const Rahu = ({t, scared = 0}) => (
  <g transform={`rotate(${scared * -15})`}>
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-90 - i * 60} cy={20 + Math.sin(t * 4 + i) * 10} r={50 - i * 10} fill="#3a2c4a" opacity={0.5 - i * 0.1} />)}
    <circle r="90" fill="#4b3a63" />
    <path d="M-70 -60 L-40 -130 L-10 -70 L20 -140 L45 -70 L80 -110 L75 -40Z" fill="#7a2e3a" />
    <circle cx="30" cy="-20" r={16 + scared * 6} fill="#fff" />
    <circle cx={34 + scared * 4} cy="-20" r={7} fill="#c43c3c" />
    <path d={`M${40} ${25} q 40 ${10 + 30 * (1 - scared)} 45 -10`} fill="#2a1d36" stroke="#2a1d36" strokeWidth="4" />
    <path d="M55 30 l 6 12 l 6 -12Z M72 28 l 5 11 l 5 -11Z" fill="#fff" opacity={1 - scared} />
    <path d="M5 -45 q 25 -15 45 0" stroke="#2a1d36" strokeWidth="8" fill="none" strokeLinecap="round" />
    <circle cx="-30" cy="20" r="14" fill="#f4d35e" />
  </g>
);

// Airavata: white elephant, six tusks (three on the near side shown), carrying Indra
const Airavata = ({t}) => (
  <g>
    <Limb x={-110} y={-170} len={170} w={60} rot={Math.sin(t * 4) * 4} color="#f1efe8" />
    <Limb x={-40} y={-170} len={170} w={60} rot={-Math.sin(t * 4) * 4} color="#e3e0d6" />
    <Limb x={70} y={-170} len={170} w={60} rot={-Math.sin(t * 4) * 4} color="#e3e0d6" />
    <Limb x={140} y={-170} len={170} w={60} rot={Math.sin(t * 4) * 4} color="#f1efe8" />
    <ellipse cx="10" cy="-260" rx="200" ry="130" fill="#f6f4ee" />
    <path d="M-120 -330 L140 -330 L160 -200 L-140 -200Z" fill="#c43c3c" />
    <path d="M-140 -210 L160 -210" stroke="#f4d35e" strokeWidth="14" strokeDasharray="2 18" strokeLinecap="round" />
    <Stitch d="M-110 -320 L-130 -210 M130 -320 L150 -210" />
    {/* head */}
    <g transform="translate(220 -300)">
      <ellipse cx="0" cy="0" rx="95" ry="105" fill="#f6f4ee" />
      <ellipse cx="-55" cy="-5" rx="70" ry="85" fill="#e8e4d8" />
      <path d={`M60 40 Q 110 140 80 ${230 + Math.sin(t * 2) * 15} Q 70 250 55 230 Q 75 150 30 60Z`} fill="#f6f4ee" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${40 - i * 12} ${55 + i * 14} q ${70 + i * 8} ${10 + i * 6} ${110 + i * 6} ${-30 + i * 10}`} stroke="#fffbea" strokeWidth={14 - i * 2} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${40 - i * 12} ${55 + i * 14} q ${70 + i * 8} ${10 + i * 6} ${110 + i * 6} ${-30 + i * 10}`} stroke="#c9c2a8" strokeWidth="2" fill="none" />)}
      <circle cx="35" cy="-20" r="9" fill="#2b1a10" />
      <path d="M-20 -105 L50 -105 L40 -60 L-10 -60Z" fill="#f4d35e" />
      <circle cx="15" cy="-85" r="9" fill="#c43c3c" />
    </g>
  </g>
);

const Mountain = () => (
  <g>
    <path d="M-260 0 L-40 -420 L40 -330 L120 -470 L330 0Z" fill="#6b5a7a" />
    <path d="M-40 -420 L0 -350 L40 -330 L120 -470 L150 -400 L90 -360 L40 -300 L-10 -340Z" fill="#8c7a9a" />
    <Stitch d="M-200 -20 L-40 -400 M300 -20 L130 -440" />
  </g>
);

// Brahma: four faces (three visible from the front), red-gold, white beard
const Brahma = ({t, bless = 0}) => (
  <g>
    <Aura cx={0} cy={-420} r={330} o={0.9} />
    <path d="M-90 -330 L90 -330 L110 0 L-110 0Z" fill="#f2e2b0" />
    <Stitch d="M-80 -320 L-100 -20 M80 -320 L100 -20" />
    <path d="M-80 -560 Q 0 -585 80 -560 L 90 -330 L -90 -330Z" fill="#d8543a" />
    <path d="M-80 -520 L90 -400" stroke="#f4d35e" strokeWidth="16" />
    <Limb x={-80} y={-545} len={100} rot={30} color="#d8543a"><Limb x={0} y={100} len={90} rot={-30} color="#d8543a"><circle cx="0" cy="100" r="22" fill="#d9a441" /></Limb></Limb>
    <Limb x={80} y={-545} len={100} rot={-60 - 70 * bless} color="#d8543a"><Limb x={0} y={100} len={90} rot={-10} color="#d8543a"><circle cx="0" cy="95" r="16" fill="#d8543a" /></Limb></Limb>
    {[-78, 0, 78].map((dx, i) => (
      <g key={i} transform={`translate(${dx} ${i === 1 ? -650 : -630}) scale(${i === 1 ? 1 : 0.85})`}>
        <circle r="50" fill="#d8543a" />
        <path d="M-38 20 Q 0 110 38 20Z" fill="#fff" />
        <circle cx="-15" cy="-8" r="5" fill="#2b1a10" /><circle cx="15" cy="-8" r="5" fill="#2b1a10" />
        <path d="M-35 -40 L-25 -85 L0 -60 L25 -85 L35 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="3" />
      </g>
    ))}
  </g>
);

const Deva = ({c}) => (
  <g>
    <rect x="-34" y="-230" width="68" height="230" rx="30" fill={c} />
    <circle cy="-270" r="40" fill={c} />
    <path d="M-28 -300 L-14 -335 L0 -310 L14 -335 L28 -300Z" fill="#f4d35e" />
  </g>
);

const Bolt = ({x1, y1, x2, y2, o}) => {
  const pts = Array.from({length: 9}, (_, i) => {
    const k = i / 8, j = i % 2 ? 35 : -35;
    return `${x1 + (x2 - x1) * k + (i > 0 && i < 8 ? j : 0)},${y1 + (y2 - y1) * k}`;
  }).join(' ');
  return (
    <g opacity={o}>
      <polyline points={pts} fill="none" stroke="#fff6b0" strokeWidth="26" strokeLinejoin="round" opacity="0.5" />
      <polyline points={pts} fill="none" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
    </g>
  );
};

const Mala = ({t, count}) => (
  <g>
    {Array.from({length: 36}, (_, i) => {
      const a = (i / 36) * Math.PI * 2 - Math.PI / 2;
      const lit = i < count;
      return <circle key={i} cx={Math.cos(a) * 190} cy={Math.sin(a) * 190} r="17" fill={lit ? '#f4c542' : '#7a3b22'} stroke="#3a1a10" strokeWidth="2" />;
    })}
    <path d="M-14 200 L14 200 L22 260 L-22 260Z" fill="#c43c3c" />
  </g>
);

// ---------- the episode ----------
const Episode = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const still = stillAt(t);
  const B = BEATS.find((b) => t < b.e) || BEATS[BEATS.length - 1];

  // Indra (opening)
  const indraA = vis(t, 0, 2.3);
  const raise0 = ramp(t, 0.2, 1.1, 0, 1, ease);
  // family + Vayu
  const famA = vis(t, 2.15, 10.6);
  const vayuA = vis(t, 2.2, 4.7);
  const sunY = t < 10.4 ? ramp(t, 4.5, 6.7, 1750, 820, ease) : ramp(t, 10.4, 11.2, 820, 620, ease);
  const sunX = t < 10.4 ? 760 : ramp(t, 10.4, 11.2, 760, 400, ease);
  const sunA = t < 25 ? 1 : 1 - ramp(t, 25.2, 25.8);
  const fruit = ramp(t, 7.3, 8.0);
  // child path
  const lp = ramp(t, 8.3, 10.2, 0, 1, (x) => 1 - (1 - x) * (1 - x));
  let hx = 445 + 265 * lp, hy = FLOOR - 330 - 420 * Math.sin(lp * Math.PI * 0.6), hs = 0.8 + 0.1 * lp, hrot = lp * 25;
  if (t >= 10.4) { // floating beside the sun in the sky
    const k = ramp(t, 10.4, 11.2, 0, 1, ease);
    const y0 = FLOOR - 330 - 420 * Math.sin(Math.PI * 0.6); hx = 710 + (560 - 710) * k; hy = y0 + (980 - y0) * k;
    hrot = 25 * (1 - k) + Math.sin(t * 2) * 4; hs = 0.9;
    if (t > 16.2) { hx = 560 + ramp(t, 16.2, 18.5, 0, 30); }
  }
  // fall to the mountain after the strike
  const fall = ramp(t, 21.1, 22.6, 0, 1, (x) => x * x);
  if (t >= 21.1 && t < 25.2) { hx = 590 - 370 * fall; hy = 980 - 120 * Math.sin(fall * Math.PI) + (FLOOR - 480 - 980) * fall; hrot = 25 + 160 * fall * (1 - fall) - 70 * fall; }
  const childA = t < 2.15 ? 0 : t < 25.2 ? 1 : 0;
  const reach = t < 10.4 ? ramp(t, 5.5, 6.6) : t < 16.1 ? ramp(t, 12.0, 12.6) * (1 - ramp(t, 13.4, 13.8)) : t < 21 ? ramp(t, 17.8, 18.6) : 0;
  // Rahu
  const rahuIn = ramp(t, 10.5, 12.0, 0, 1, ease);
  const scared = ramp(t, 12.6, 13.2);
  const flee = ramp(t, 13.4, 15.6, 0, 1, (x) => x * x);
  const rahuX = -200 + 400 * rahuIn - 500 * flee, rahuY = 640 - 120 * flee;
  // Airavata + Indra
  const airIn = ramp(t, 16.2, 17.6, 0, 1, ease);
  const airA = vis(t, 16.1, 25.3);
  const airX = 1500 - 650 * airIn;
  const raise1 = ramp(t, 19.7, 20.7, 0, 1, ease);
  const bolt = vis(t, 20.85, 21.4, 0.08);
  const flash = vis(t, 20.85, 21.25, 0.05);
  const shake = t > 20.85 && t < 21.8 ? Math.sin(t * 90) * 14 * (1 - ramp(t, 20.85, 21.8)) : 0;
  const mtnA = vis(t, 19.6, 33.3);
  const mtnY = ramp(t, 19.6, 20.6, 500, 0, ease);
  const hurt = ramp(t, 22.9, 23.4);
  // Vayu returns, holds the child; then devas, Brahma
  const vayu2A = vis(t, 25.2, 34.3);
  const devaA = vis(t, 29.0, 34.3);
  const brahmaA = vis(t, 30.4, 34.3);
  const bless = ramp(t, 31.3, 32.0);
  const shield = vis(t, 31.6, 34.3);
  // name card
  const nameA = vis(t, 34.25, 40.6);
  const morph = ramp(t, 37.7, 38.4, 0, 1, ease);
  // finale: Hanuman with folded hands, bubble, mala
  const finA = t >= 40.5 ? 1 : 0;
  const bubble = vis(t, 43.7, 47.0, 0.3);
  const malaA = ramp(t, 47.2, 47.9);
  const count = Math.floor(ramp(t, 51.1, 57.6, 0, 36));

  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + (t > 34.25 && t < 40.5 ? ramp(t, 34.25, 40.5, 0, 0.06) : 0) + (t > 47 ? ramp(t, 47, 58, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.6}px) scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Stage t={t} still={still} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.03  0 0 0 0 0.12  0 0 0 1 0" /><feGaussianBlur stdDeviation="10" /></filter>
            <radialGradient id="aura"><stop offset="0" stopColor="#fff6d0" stopOpacity="0.6" /><stop offset="1" stopColor="#fff6d0" stopOpacity="0" /></radialGradient>
          </defs>
          <g opacity={sunA} transform={`translate(${sunX} ${sunY})`}><Sun t={t} r={120} fruit={fruit} /></g>
        </svg>
        <Hills t={t} still={still} />
        <Bunting t={t} still={still} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {/* opening: Indra with vajra */}
          <g opacity={indraA}>
            <Aura cx={540} cy={FLOOR - 520} r={360} />
            <Shadow><g transform={`translate(540 ${FLOOR})`}><Indra t={t} raise={raise0} s={1.15} /></g></Shadow>
            <Bolt x1={700} y1={FLOOR - 930} x2={820} y2={300} o={vis(t, 1.0, 1.45, 0.08)} />
          </g>
          {/* mountain */}
          <g opacity={mtnA} transform={`translate(230 ${FLOOR + mtnY})`}><Mountain /></g>
          {/* Anjana + Vayu */}
          <g opacity={famA}><Shadow><g transform={`translate(300 ${FLOOR})`}><Anjana t={t} armsOpen={ramp(t, 7.6, 8.4)} /></g></Shadow></g>
          <g opacity={vayuA}><Shadow><g transform={`translate(${800 + 200 * ramp(t, 4.2, 4.7)} ${FLOOR - 40 + Math.sin(t * 2) * 8})`}><Vayu t={t} /></g></Shadow></g>
          {/* Rahu */}
          {t > 10.4 && t < 16 && <g transform={`translate(${rahuX} ${rahuY})`}><Shadow><Rahu t={t} scared={scared} /></Shadow></g>}
          {/* Airavata with Indra */}
          <g opacity={airA}>
            <Shadow>
              <g transform={`translate(${airX} ${FLOOR + 30}) scale(-0.95 0.95)`}>
                <Airavata t={t} />
                <g transform="translate(-10 -330) scale(0.62)"><Indra t={t} raise={raise1} /></g>
              </g>
            </Shadow>
          </g>
          <Bolt x1={airX - 60} y1={790} x2={hx + 20} y2={hy - 220} o={bolt} />
          {/* the child */}
          <g opacity={childA}>
            <Shadow><g transform={`translate(${hx} ${hy}) rotate(${hrot}) scale(${hs})`}><BalHanuman t={t} reach={reach} hurt={hurt} /></g></Shadow>
          </g>
          {/* Vayu holds the child, air stops */}
          <g opacity={vayu2A}>
            <Shadow>
              <g transform={`translate(420 ${FLOOR})`}><Vayu t={t} still={still} kneel={ramp(t, 25.3, 26.0)} armsOut={1} /></g>
              <g transform={`translate(560 ${FLOOR - 150}) rotate(-80) scale(0.75)`}><BalHanuman t={t * (1 - still)} hurt={1 - ramp(t, 32, 33)} glow={shield} /></g>
            </Shadow>
          </g>
          {/* devas and Brahma */}
          <g opacity={devaA}>
            {[[790, '#c9844a'], [880, '#8a6abf'], [960, '#5f9e7a']].map(([x, c], i) => (
              <g key={i} transform={`translate(${x + 40 * (1 - ramp(t, 29 + i * 0.2, 29.8 + i * 0.2, 0, 1, ease))} ${FLOOR}) scale(0.8)`} opacity="0.85"><Deva c={c} /></g>
            ))}
          </g>
          <g opacity={brahmaA}><Shadow><g transform={`translate(840 ${FLOOR}) scale(0.9)`}><Brahma t={t} bless={bless} /></g></Shadow></g>
          {shield > 0 && <circle cx={545} cy={FLOOR - 220} r={170 + 10 * Math.sin(t * 5)} fill="none" stroke="#f5c542" strokeWidth="8" strokeDasharray="10 14" opacity={shield} />}
          {/* name card */}
          <g opacity={nameA}>
            <Aura cx={540} cy={820} r={420} />
            <g transform={`translate(540 ${FLOOR}) scale(1.2)`}><Shadow><BalHanuman t={t} glow={0.6} /></Shadow></g>
          </g>
          {/* finale */}
          <g opacity={finA}>
            <Aura cx={540} cy={FLOOR - 300} r={380} o={0.9} />
            <g transform={`translate(540 ${FLOOR})`}><Halo r={95} t={t} o={ramp(t, 47.2, 48)} /></g>
            <Shadow><g transform={`translate(540 ${FLOOR}) scale(1.35)`}><BalHanuman t={t} folded={t > 47 ? 1 : 0} glow={0} /></g></Shadow>
            <g opacity={malaA} transform={`translate(540 720)`}><Mala t={t} count={count} /></g>
          </g>
        </svg>
        {/* name card text */}
        {nameA > 0 && (
          <div style={{position: 'absolute', top: 560, width: W, textAlign: 'center', opacity: nameA, fontFamily: FONT, fontWeight: 800}}>
            <div style={{fontSize: 210, color: '#7a1d12', textShadow: '0 6px 0 #f5c542, 0 12px 30px rgba(0,0,0,0.3)', transform: `scale(${1 + 0.15 * (1 - morph)})`}}>
              {morph < 0.5 ? 'हनु' : 'हनुमान'}
            </div>
            <div style={{fontSize: 52, color: '#3a1a10', marginTop: 10, opacity: 1 - morph}}>hanu = jaw</div>
          </div>
        )}
        {bubble > 0 && (
          <div style={{position: 'absolute', top: 470, width: W, display: 'flex', justifyContent: 'center', opacity: bubble, transform: `scale(${0.85 + 0.15 * bubble})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 78, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 50px'}}>
              जय बजरंगबली
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
        
        {/* storm flash */}
        <AbsoluteFill style={{background: '#fffbe6', opacity: flash * 0.85}} />
        <AbsoluteFill style={{background: '#fffbe6', opacity: vis(t, 1.0, 1.3, 0.06) * 0.35}} />
      </AbsoluteFill>
      {/* the frozen world: a cool desaturating veil */}
      <AbsoluteFill style={{background: '#6a7088', mixBlendMode: 'color', opacity: still * 0.55}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,8,28,0.55) 100%)'}} />
      <Floor t={t} still={still} />
      {B.pills.map(([txt, st], i) => <Pill key={txt + i} text={txt} y={150 + i * 112} start={st} t={t} big={i === 0} />)}
      <Caption key={B.t} parts={B.cap} start={B.t} t={t} />
      <Audio src={staticFile('h1p/voice.wav')} />
      <Audio src={staticFile('h1p/music.wav')} volume={0.28} />
      <Audio src={staticFile('h1p/sfx.wav')} volume={0.55} />
    </AbsoluteFill>
  );
};

// thumbnail: leaping vanara child toward the fruit-sun, Indra's vajra above
const Thumb = () => {
  const t = 9.2;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2e2160 0%, #c96a6a 55%, #f4c98e 100%)'}} />
      <Hills t={0} still={0} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.03  0 0 0 0 0.12  0 0 0 1 0" /><feGaussianBlur stdDeviation="10" /></filter>
          <radialGradient id="aura"><stop offset="0" stopColor="#fff6d0" stopOpacity="0.6" /><stop offset="1" stopColor="#fff6d0" stopOpacity="0" /></radialGradient>
        </defs>
        <g transform="translate(720 760)"><Sun t={t} r={170} fruit={1} /></g>
        <Bolt x1={1000} y1={300} x2={560} y2={1000} o={0.9} />
        <g transform="translate(900 330) rotate(-35) scale(1.6)"><Vajra /></g>
        <Shadow><g transform="translate(470 1460) rotate(22) scale(2.1)"><BalHanuman t={t} reach={1} /></g></Shadow>
      </svg>
      <Bunting t={0} still={0} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0.75) 0%, rgba(20,8,28,0) 30%)'}} />
      <div style={{position: 'absolute', top: 150, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 150, color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>वज्र क्यों?</div>
      <div style={{position: 'absolute', top: 370, width: W, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 58, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान · भाग 1</div>
      </div>
      <Floor t={0} still={0} />
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <>
    <Composition id="H1P" component={Episode} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H1PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
