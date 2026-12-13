// Hanuman · भाग 5 — "सूर्य को गुरु क्यों?" Puppet-stage format locked to the Shani Short (Sid, 10 Dec 2026).
// Source: Valmiki Ramayana, Uttara Kanda 35 (the leap at the sun, Indra's vajra) and 36 (13-14 Surya's boon and promise of shastra; 42 grammar facing the sun).
// Tease: Part 6 (how he studied facing the moving sun, Uttara 36.42). Script: teams/yugyogii/episodes/hanuman-05/lines.json. Beat times: h05p.timing.json.
// Characters copied from h3p.jsx (same puppets as parts 1-4). No injury: the vajra is a flash on the aura, the child drifts down gently.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Mala, Stitch, Leaf} from './kit.jsx';
import TIMING from './h05p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['फल समझा, फिर गुरु?', -0.5], ['हनुमान · भाग 5', 0.6]], cap: ['He leapt at the sun as a fruit. Why make it ', {k: 'his teacher'}, '?']},
  {t: L[1], e: nx(1), pills: [['उत्तर कांड 35', L[1]], ['इंद्र का वज्र', L[1] + 1.6]], cap: ['Valmiki Ramayana: leaping at the sun, little Hanuman was struck by ', {k: 'Indra’s vajra'}, '.']},
  {t: L[2], e: nx(2), pills: [['उत्तर कांड 36', L[2]], ['देवताओं के वरदान', L[2] + 0.7]], cap: ['Then the gods ', {k: 'gave him boons'}, '.']},
  {t: L[3], e: nx(3), pills: [['सूर्य देव', L[3]], ['तेज का सौवाँ भाग', L[3] + 1.2]], cap: [{k: 'Surya'}, ': “I give him a hundredth of my radiance.”']},
  {t: L[4], e: nx(4), pills: [['पढ़ने योग्य होगा तब', L[4]], ['शास्त्र दूँगा', L[4] + 1.4]], cap: ['“When he can study, ', {k: 'I will give him the shastras'}, ',”']},
  {t: L[5], e: nx(5), pills: [['श्रेष्ठ वक्ता', L[5]]], cap: ['“so that he becomes ', {k: 'a master speaker'}, '.”']},
  {t: L[6], e: nx(6), pills: [['व्याकरण सीखने', L[6]], ['सूर्य देव की शरण', L[6] + 1.5]], cap: ['Grown up, Hanuman went to ', {k: 'Surya'}, ' to learn grammar.']},
  {t: L[7], e: nx(7), pills: [['हमारी सीख', L[7]], ['वचन गुरु का, लगन अपनी', L[7] + 1.3]], cap: ['Our lesson: the promise was the teacher’s; ', {k: 'the drive to learn was his own'}, '.']},
  {t: L[8], e: nx(8), pills: [['सूर्य तो रुकते नहीं', L[8]], ['फिर पढ़ाई कैसे?', L[8] + 1.5], ['अगले भाग में', L[8] + 2.9]], cap: ['But the sun never stops. ', {k: 'So how did he study?'}, ' Next part.']},
  {t: L[9], e: nx(9), pills: [['कमेंट कीजिए', L[9]]], cap: ['Comment ', {k: 'Jai Bajrangbali'}, '.']},
  {t: L[10], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[10]], ['फ़ॉलो कीजिए · भाग 6', L[10] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#e3742f', '#f4b25e', '#fde2a0'], // dawn, the sun as a fruit
  [L[1], '#1a1f4a', '#3a4c8e', '#7a92c9'], // Indra's storm sky
  [L[2], '#3a2a6b', '#8e74c9', '#f2c9e0'], // the gods' boons
  [L[3], '#e3742f', '#f4b25e', '#fde2a0'], // Surya
  [L[5], '#d8873a', '#f2c070', '#fbe8c0'],
  [L[6], '#5a3a7a', '#d0805a', '#f8d08a'], // grown Hanuman at sunrise on the mountain
  [L[7], '#3b2348', '#7a3f5a', '#e0a06a'],
  [L[8], '#1e3a6b', '#4f7fc0', '#b8d6f2'], // open sky, the moving sun
  [L[9], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[10], '#241a52', '#5a4598', '#a88bd6'],
];

// ---------- characters (same puppets as parts 1-2) ----------
const Hanuman = ({t, folded = 0}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke="#c0502d" strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color="#c0502d" />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color="#c0502d" />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
    {folded > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={90} rot={-125} color="#c0502d"><Limb x={0} y={90} len={75} rot={-80} color="#c0502d" /></Limb>
        <Limb x={-70} y={-455} len={90} rot={-55} color="#c0502d"><Limb x={0} y={90} len={95} rot={80} color="#c0502d" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={70} y={-455} len={95} rot={-30} color="#c0502d">
          <Limb x={0} y={95} len={85} rot={-30} color="#c0502d">
            <g transform="translate(0 95)">
              <rect x="-9" y="-10" width="18" height="150" rx="8" fill="#b8860b" />
              <circle cx="0" cy="170" r="52" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />
              <circle cx="0" cy="170" r="18" fill="#c43c3c" />
            </g>
          </Limb>
        </Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color="#c0502d"><Limb x={0} y={95} len={80} rot={-25} color="#c0502d" /></Limb>
      </g>
    )}
    <g transform="translate(0 -545)">
      <circle cx="-62" cy="-6" r="20" fill="#c0502d" />
      <circle r="66" fill="#c0502d" />
      <ellipse cx="10" cy="16" rx="46" ry="38" fill="#f0c9a0" />
      <ellipse cx="18" cy="36" rx="32" ry="20" fill="#e8b48a" />
      <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="32" cy="-2" r="6" fill="#2b1a10" />
      <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
      <path d="M-50 -40 L-30 -96 L-10 -60 L10 -110 L30 -60 L50 -96 L62 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <path d="M16 -56 v 26" stroke="#c43c3c" strokeWidth="7" strokeLinecap="round" />
    </g>
  </g>
);

const BalHanuman = ({t, arm = 0, folded = 0, glow = 0}) => (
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
        <Limb x={40} y={-185} len={60} w={22} rot={-30 - arm * 120} color="#c0502d"><Limb x={0} y={60} len={50} w={20} rot={-20} color="#c0502d" /></Limb>
        <Limb x={-40} y={-185} len={60} w={22} rot={40 + arm * 40} color="#c0502d" />
      </g>
    )}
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

const Lotus = ({o = 1, t}) => (
  <g opacity={o}>
    <circle r={120 + 6 * Math.sin(t * 2)} fill="url(#aura)" />
    {Array.from({length: 8}, (_, i) => (
      <path key={i} transform={`rotate(${i * 45})`} d="M0 0 C -30 -40 -24 -90 0 -110 C 24 -90 30 -40 0 0Z" fill={i % 2 ? '#f2a7b8' : '#f7c6d2'} stroke="#c2577a" strokeWidth="3" />
    ))}
    <circle r="26" fill="#f4d35e" />
  </g>
);

// boon medallions: one symbol per god (no deity puppets, as in part 2)
const Boon = ({kind, s = 1, glow = 0}) => {
  const g = {stroke: '#f4d35e', strokeWidth: 8, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'};
  return (
    <g transform={`scale(${s})`}>
      {glow > 0 && <circle r={110} fill="url(#aura)" opacity={glow} />}
      <circle r="70" fill="#241a2b" stroke="#c9a24a" strokeWidth="4" strokeDasharray="3 8" />
      {kind === 'vajra' && <g><path d="M0 -48 L 10 -10 L 0 -2 L -10 -10Z M0 48 L 10 10 L 0 2 L -10 10Z" fill="#f4d35e" /><rect x="-16" y="-4" width="32" height="8" rx="4" fill="#f4d35e" /><path d="M-22 -34 Q -8 -20 0 -2 Q 8 -20 22 -34 M-22 34 Q -8 20 0 2 Q 8 20 22 34" {...g} strokeWidth="5" /></g>}
      {kind === 'sun' && <g><circle r="26" fill="#f5a623" />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -34 V -50" {...g} />)}</g>}
      {kind === 'noose' && <path d="M-30 30 Q -40 -40 10 -30 Q 50 -20 20 10 Q -10 30 -30 30 M20 10 L 40 40" {...g} />}
      {kind === 'staff' && <path d="M-30 40 L 30 -40 M 20 -48 L 40 -28" {...g} />}
      {kind === 'mace' && <g><path d="M-30 40 L 10 0" {...g} /><circle cx="20" cy="-10" r="22" fill="#f4d35e" /></g>}
      {kind === 'trident' && <path d="M0 45 V -40 M-26 -40 Q -26 -10 0 -10 Q 26 -10 26 -40 M0 -40 V -50" {...g} />}
      {kind === 'tools' && <path d="M-30 30 L 20 -20 M 10 -30 L 34 -6 M-20 -30 L 30 30" {...g} />}
      {kind === 'lotus' && <g transform="scale(0.42)">{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0 C -30 -40 -24 -90 0 -110 C 24 -90 30 -40 0 0Z" fill={i % 2 ? '#f2a7b8' : '#f7c6d2'} />)}<circle r="26" fill="#f4d35e" /></g>}
      {kind === 'q' && <text y="34" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="96" fill="#f5c542">?</text>}
    </g>
  );
};
const RING = ['vajra', 'sun', 'noose', 'staff', 'mace', 'trident', 'tools', 'lotus'];

const Bolt = ({k}) => (
  <path d="M40 -380 L -20 -230 L 30 -225 L -30 -60" stroke="#fff6c8" strokeWidth={14 * (1 - k) + 2} fill="none" strokeLinejoin="round" opacity={1 - k} />
);

const BigSun = ({t, rise}) => (
  <g transform={`translate(540 ${980 - 380 * rise})`}>
    <circle r={260} fill="url(#aura)" />
    <g transform={`rotate(${t * 10})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-16 -150 L0 -215 L16 -150Z" fill="#f7b733" />)}</g>
    <circle r="135" fill="#f5a623" stroke="#fde2a0" strokeWidth="8" />
    <circle r="100" fill="#f7c64a" />
  </g>
);

const Waves = ({t, y = FLOOR - 60, o = 1, c = '#2f8fb0'}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M -40 ${y + i * 40} ${Array.from({length: 12}, (_, j) => `Q ${j * 100 + 10} ${y + i * 40 - 34 + 8 * Math.sin(t * 2 + j + i)} ${j * 100 + 60} ${y + i * 40}`).join(' ')} V ${FLOOR + 20} H -40Z`}
        fill={c} opacity={0.55 + i * 0.15} />
    ))}
  </g>
);

const Cloud = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x + Math.sin(t * 0.6 + x) * 14} ${y}) scale(${s})`} opacity="0.85">
    <ellipse cx="0" cy="0" rx="110" ry="46" fill="#fff" /><circle cx="-40" cy="-30" r="46" fill="#fff" /><circle cx="36" cy="-38" r="56" fill="#fff" />
  </g>
);


// the shastra: an open palm-leaf book
const Book = ({glow = 0}) => (
  <g>
    {glow > 0 && <circle r={150} fill="url(#aura)" opacity={glow} />}
    <rect x="-110" y="-70" width="220" height="140" rx="12" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="7" />
    <path d="M0 -70 V 70" stroke="#8a5a2a" strokeWidth="6" />
    {[-40, -15, 10, 35].map((y) => <g key={y}><path d={`M-90 ${y} H -18`} stroke="#b89a6a" strokeWidth="5" /><path d={`M18 ${y} H 90`} stroke="#b89a6a" strokeWidth="5" /></g>)}
  </g>
);
// eloquence: soft sound arcs
const Waves2 = ({t, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const k = (t * 0.8 + i / 3) % 1;
      return <path key={i} d={`M 0 ${-60 - 90 * k} Q ${70 + 90 * k} 0 0 ${60 + 90 * k}`} stroke="#fff6c8" strokeWidth="10" fill="none" strokeLinecap="round" opacity={1 - k} />;
    })}
  </g>
);
const Peak = ({x, y, s = 1, c = '#5a3a5a'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-320 0 L -120 -300 L -40 -220 L 60 -380 L 320 0Z" fill={c} />
);

// ---------- the Short ----------
const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  // 0 hook: child leaps at the rising sun (full at frame 0)
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2);
  const leap0 = ramp(t, 0, nx(0), 0, 1, ease);
  // 1 the leap and the vajra (flash on the aura, gentle fall)
  const vjA = vis(t, L[1], L[2] + 0.2);
  const boltK = ramp(t, L[1] + 2.2, L[1] + 3.4);
  const fall = ramp(t, L[1] + 3.0, nx(1), 0, 1, ease);
  // 2 the gods' boons: medallions gather round the child
  const bnA = vis(t, L[2], L[3] + 0.2);
  const ringIn = ramp(t, L[2], L[2] + 1.2, 0, 1, ease);
  // 3 Surya's beam
  const suA = vis(t, L[3], L[6] + 0.2);
  const beam = ramp(t, L[3] + 1.0, L[3] + 2.0);
  const bookK = ramp(t, L[4] + 0.6, L[4] + 1.6, 0, 1, ease);
  const talk = vis(t, L[5], L[6] + 0.2);
  // 6-7 grown Hanuman before the sun on the mountain, the book in front
  const grA = vis(t, L[6], L[8] + 0.2);
  const sunUp = ramp(t, L[6], L[6] + 1.5, 0, 1, ease);
  const study = t >= L[7] ? 1 : 0;
  // 8 the sun never stops: it races across the sky
  const mvA = vis(t, L[8], L[9] + 0.2);
  const arc = ramp(t, L[8], nx(8), 0, 1);
  // 9 comment, 10 mantra
  const bub = vis(t, L[9], L[10], 0.3);
  const finA = ramp(t, L[9] - 0.3, L[9] + 0.3);
  const malaA = ramp(t, L[10] - 0.2, L[10] + 0.3);
  const count = Math.floor(ramp(t, L[10], DUR - 0.4, 0, 36));
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + (t > L[10] ? ramp(t, L[10], DUR, 0, 0.07) : 0);
  const ringPos = (i, r = 330, cy = 820) => {
    const a = -Math.PI / 2 + (i / RING.length) * Math.PI * 2;
    return [540 + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8];
  };
  const sunArc = (k) => [140 + 800 * k, 1000 - 440 * Math.sin(k * Math.PI)];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0 hook */}
          <g opacity={hookA}>
            <g transform="translate(0 -60)"><BigSun t={t} rise={0.55} /></g>
            <g transform={`translate(${300 + 120 * leap0} ${FLOOR - 260 * leap0}) rotate(${-12 * leap0})`}><Shadow><BalHanuman t={t} arm={1} glow={0.3} /></Shadow></g>
            <g transform="translate(780 520)" opacity={0.6 + 0.4 * Math.sin(t * 4)}><Boon kind="q" s={1.1} /></g>
          </g>
          {/* 1 the leap and Indra's vajra */}
          <g opacity={vjA}>
            <Cloud x={220} y={420} s={1.1} t={t} /><Cloud x={860} y={360} s={0.9} t={t} />
            <g transform="translate(0 -80)"><BigSun t={t} rise={0.6} /></g>
            <g transform="translate(860 300) scale(0.9)" opacity={ramp(t, L[1] + 1.4, L[1] + 2.0)}><Boon kind="vajra" glow={0.6} /></g>
            <g transform={`translate(${420 + 60 * fall} ${1000 + 440 * fall}) rotate(${-14 + 14 * fall})`}>
              <Aura cx={0} cy={-170} r={240} o={0.4 + 0.5 * boltK} />
              {boltK > 0 && boltK < 1 && <Bolt k={boltK} />}
              <Shadow><BalHanuman t={t} arm={1 - fall} folded={fall > 0.9 ? 1 : 0} glow={0.3 + 0.4 * boltK} /></Shadow>
            </g>
          </g>
          {/* 2 the gods' boons */}
          <g opacity={bnA}>
            {RING.map((k, i) => {
              const [x, y] = ringPos(i, 360 * ringIn);
              return <g key={k} transform={`translate(${x} ${y}) scale(0.8)`} opacity={ramp(t, L[2] + 0.15 * i, L[2] + 0.4 + 0.15 * i)}><Boon kind={k} glow={k === 'sun' ? 0.8 : 0.3} /></g>;
            })}
            <g transform={`translate(540 ${FLOOR})`}><Shadow><BalHanuman t={t} folded={1} glow={0.6} /></Shadow></g>
          </g>
          {/* 3-5 Surya: beam, the promised book, eloquence */}
          <g opacity={suA}>
            <BigSun t={t} rise={ramp(t, L[3], L[3] + 1.2, 0.2, 1, ease)} />
            <path d={`M540 640 L 470 ${FLOOR - 280} L 610 ${FLOOR - 280}Z`} fill="#fde2a0" opacity={0.45 * beam} />
            <g transform={`translate(830 ${FLOOR - 430}) scale(${0.6 + 0.4 * bookK})`} opacity={bookK}><Book glow={0.6} /></g>
            <g transform={`translate(540 ${FLOOR})`}>
              <Shadow><BalHanuman t={t} arm={t < L[4] ? 1 : 0.2} folded={t >= L[5] ? 0 : 0} glow={0.4 + 0.5 * beam} /></Shadow>
              <g transform="translate(70 -235)"><Waves2 t={t} o={talk} /></g>
            </g>
          </g>
          {/* 6-7 grown Hanuman before Surya on the mountain */}
          <g opacity={grA}>
            <Peak x={260} y={FLOOR} s={1.1} c="#6a3a5a" /><Peak x={900} y={FLOOR} s={0.9} c="#5a3050" />
            <g transform={`translate(0 ${120 - 220 * sunUp})`}><g transform="translate(260 0)"><BigSun t={t} rise={0.9} /></g></g>
            <g transform={`translate(560 ${FLOOR - 170})`} opacity={ramp(t, L[6] + 0.8, L[6] + 1.6)}><Book glow={study * 0.6} /></g>
            <Shadow><g transform={`translate(720 ${FLOOR}) scale(-0.9 0.9)`}><Hanuman t={t} folded={1} /></g></Shadow>
          </g>
          {/* 8 the sun never stops */}
          <g opacity={mvA}>
            <Cloud x={200} y={1080} s={1.1} t={t} /><Cloud x={860} y={1160} s={0.9} t={t} />
            {[0.12, 0.08, 0.04].map((d, i) => { const [x, y] = sunArc(Math.max(0, arc - d)); return <circle key={i} cx={x} cy={y} r={90 - i * 15} fill="#f7c64a" opacity={0.18 + 0.1 * i} />; })}
            {(() => { const [x, y] = sunArc(arc); return <g transform={`translate(${x} ${y}) scale(0.7) translate(-540 -600)`}><BigSun t={t} rise={1} /></g>; })()}
            <path d={`M140 1000 Q 540 120 940 1000`} stroke="#fff6c8" strokeWidth="6" strokeDasharray="4 18" fill="none" opacity="0.6" />
            <g transform="translate(540 820)" opacity={ramp(t, L[8] + 1.5, L[8] + 2.0)}><Boon kind="q" s={1.2} /></g>
            <Shadow><g transform={`translate(540 ${FLOOR}) scale(0.8)`}><Hanuman t={t} folded={0} /></g></Shadow>
          </g>
          {/* 10 finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 600) scale(0.85)" opacity={malaA}><Mala count={count} /></g>
          </g>
        </svg>
        {bub > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bub, transform: `scale(${0.85 + 0.15 * bub})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 56px'}}>
              जय बजरंगबली
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('h05p/voice.wav')} />
      <Audio src={staticFile('h05p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// thumbnail: question title + red "हनुमान · भाग N" pill; big sun with the child reaching up and the promised book; all inside the centre 1:1 (y 420-1500) for YT, IG grid and FB (Sid, 11 Dec)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#e3742f', '#f4b25e', '#fde2a0']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform="translate(0 0)"><BigSun t={0} rise={0.05} /></g>
      <g transform="translate(830 1150) scale(0.8)"><Book glow={0.7} /></g>
      <g transform={`translate(430 ${FLOOR - 10}) scale(1.25)`}>
        <Aura cx={0} cy={-170} r={240} o={0.8} />
        <Shadow><BalHanuman t={0.3} arm={1} glow={0.6} /></Shadow>
      </g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>सूर्य को गुरु क्यों?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान · भाग 5</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H05P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H05PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
