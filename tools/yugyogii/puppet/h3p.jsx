// Hanuman · भाग 3 — "सबसे बड़ा वरदान किसका?" Puppet-stage format locked to the Shani Short (Sid, 10 Dec 2026).
// Source: Valmiki Ramayana, Uttara Kanda 36 (the gods' boons; checked against the Shastri translation on wisdomlib, 11 Dec 2026).
// Tease: Sundara Kanda 1 (Surasa). Script: teams/yugyogii/episodes/hanuman-03/lines.json. Beat times: h3p.timing.json.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Mala, Stitch, Leaf} from './kit.jsx';
import TIMING from './h3p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);
const mid = (i) => (L[i] + nx(i)) / 2;

const BEATS = [
  {t: L[0] - 1, e: nx(0), pills: [['सबसे बड़ा वरदान?', L[0] - 1], ['हनुमान · भाग 3', L[0] + 1.0]], cap: ['Whose boon to little Hanuman was ', {k: 'the greatest'}, '?']},
  {t: L[1], e: nx(1), pills: [['उत्तर कांड 36', L[1]], ['ब्रह्मा जी: वर दो', L[1] + 1.2]], cap: ['Valmiki Ramayana: Brahma told the gods, ', {k: 'grant this child boons'}, '.']},
  {t: L[2], e: nx(2), pills: [['इंद्र', L[2]], ['वज्र से अभय', L[2] + 1.0]], cap: [{k: 'Indra'}, ': my thunderbolt will never harm him.']},
  {t: L[3], e: nx(3), pills: [['सूर्य', L[3]], ['तेज का सौवाँ भाग', L[3] + 1.0], ['विद्या का वचन', L[3] + 3.0]], cap: [{k: 'Surya'}, ' gave a hundredth of his radiance, and promised learning.']},
  {t: L[4], e: nx(4), pills: [['वरुण · पाश, जल', L[4]], ['यम · निरोग', mid(4)]], cap: [{k: 'Varuna'}, ': safe from his noose and waters. ', {k: 'Yama'}, ': free from disease.']},
  {t: L[5], e: nx(5), pills: [['कुबेर · शिव · विश्वकर्मा', L[5]], ['अस्त्र नहीं मारेंगे', L[5] + 2.0]], cap: [{k: 'Kubera, Shiva, Vishvakarma'}, ': our weapons will not slay him.']},
  {t: L[6], e: nx(6), pills: [['अंत में ब्रह्मा जी', L[6]], ['कोई अस्त्र हानि नहीं', L[6] + 1.6]], cap: ['Last, ', {k: 'Brahma'}, ': none of my weapons will harm him.']},
  {t: L[7], e: nx(7), pills: [['शत्रुओं का भय', L[7]], ['इच्छा से रूप', L[7] + 1.3], ['जहाँ चाहें', L[7] + 2.4]], cap: ['Terror of his foes; he will ', {k: 'change form at will'}, ' and go where he pleases.']},
  {t: L[8], e: nx(8), pills: [['हमारी राय', L[8]], ['ब्रह्मा जी का वर', L[8] + 1.2]], cap: [{k: 'Our opinion'}, ': Brahma’s, safety and these powers in one.']},
  {t: L[9], e: nx(9), pills: [['आपकी राय?', L[9]], ['कमेंट: 1 · 2 · 3', L[9] + 1.4]], cap: ['Your pick? Comment ', {k: '1 Brahma, 2 Indra, 3 Surya'}, '.']},
  {t: L[10], e: nx(10), pills: [['सुंदर कांड 1', L[10]], ['सुरसा की परीक्षा', L[10] + 1.6], ['भाग 4 में', L[10] + 3.4]], cap: ['Years later, over the ocean, ', {k: 'Surasa tested him'}, '. In part 4.']},
  {t: L[11], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[11]]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#0e0b24', '#1f1a48', '#3a3070'], // night of boons
  [L[1], '#3a2a6b', '#8e74c9', '#f2c9e0'], // Brahma's lotus dawn
  [L[2], '#1a1f4a', '#3a4c8e', '#7a92c9'], // Indra's storm sky
  [L[3], '#e3742f', '#f4b25e', '#fde2a0'], // sunrise
  [L[4], '#0d3a5a', '#1f6e8e', '#7ac0c9'], // Varuna's waters
  [L[5], '#2a1840', '#5a3070', '#a06aa0'],
  [L[6], '#3a2a6b', '#8e74c9', '#f2c9e0'],
  [L[7], '#1e3a6b', '#4f7fc0', '#b8d6f2'], // open sky, flight
  [L[8], '#3b2348', '#7a3f5a', '#e0a06a'],
  [L[9], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[10], '#0b2a40', '#1a5070', '#3f8aa0'], // the ocean
  [L[11], '#241a52', '#5a4598', '#a88bd6'],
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

// Surasa: a vast serpent-mother rising from the sea (silhouette, mouth opening)
const Surasa = ({t, k}) => (
  <g transform={`translate(760 ${FLOOR + 40 - 700 * k})`}>
    <path d={`M-40 700 Q -140 ${450 + 20 * Math.sin(t * 2)} -30 260 Q 60 120 -10 0`} stroke="#1f5a3a" strokeWidth="110" fill="none" strokeLinecap="round" />
    <path d={`M-40 700 Q -140 ${450 + 20 * Math.sin(t * 2)} -30 260 Q 60 120 -10 0`} stroke="#3f8a5a" strokeWidth="26" fill="none" strokeDasharray="8 26" strokeLinecap="round" />
    <g transform="translate(-10 -20)">
      <path d="M-120 0 Q -110 -120 0 -130 Q 110 -120 120 0Z" fill="#1f5a3a" />
      <path d={`M-110 10 Q 0 ${60 + 50 * k} 110 10`} fill="#5a0f14" stroke="#1f5a3a" strokeWidth="18" />
      <circle cx="-50" cy="-60" r="16" fill="#f4d35e" /><circle cx="50" cy="-60" r="16" fill="#f4d35e" />
      <circle cx="-50" cy="-60" r="6" fill="#111" /><circle cx="50" cy="-60" r="6" fill="#111" />
    </g>
  </g>
);

// a little crown for the opinion beat
const Crown = () => <path d="M-60 0 L-70 -60 L-35 -30 L0 -80 L35 -30 L70 -60 L60 0Z" fill="#f4c542" stroke="#b8860b" strokeWidth="5" />;

// ---------- the Short ----------
const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  // 0 hook: the child in the dark, eight dim medallions, a question
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2); // full at frame 0 (hook on screen from the first frame)
  const ringIn = ramp(t, L[0] - 1.2, L[0], 0, 1, ease);
  // 1 Brahma calls the gods: lotus above, the child wakes
  const brA = vis(t, L[1], L[2] + 0.2);
  const lotusY = ramp(t, L[1], L[1] + 1.0, -200, 520, ease);
  // 2 Indra: bolt falls and breaks on the aura
  const inA = vis(t, L[2], L[3] + 0.2);
  const boltK = ramp(t, L[2] + 0.6, L[2] + 2.0);
  // 3 Surya rises and sends a beam
  const suA = vis(t, L[3], L[4] + 0.2);
  const rise = ramp(t, L[3], L[3] + 1.4, 0, 1, ease);
  const beam = ramp(t, L[3] + 1.2, L[3] + 2.2);
  // 4 Varuna (water, noose) then Yama (staff)
  const vyA = vis(t, L[4], L[5] + 0.2);
  const yamaK = ramp(t, mid(4) - 0.3, mid(4) + 0.4, 0, 1, ease);
  // 5 Kubera, Shiva, Vishvakarma: three medallions in a row
  const trioA = vis(t, L[5], L[6] + 0.2);
  const pop = (i) => ramp(t, L[5] + 0.3 + i * 0.6, L[5] + 0.8 + i * 0.6, 0, 1, ease);
  // 6 Brahma last: big lotus, halo, all eight medallions fly into the child
  const br2A = vis(t, L[6], L[7] + 0.2);
  const gather = ramp(t, L[6] + 1.2, nx(6) - 0.2, 0, 1, ease);
  // 7 powers: adult Hanuman grows huge in the clouds
  const powA = vis(t, L[7], L[8] + 0.2);
  const grow = ramp(t, L[7], L[7] + 1.2, 0.55, 1.15, ease);
  const fly = ramp(t, L[7] + 2.3, nx(7), 0, 1, ease);
  // 8 opinion: the eight medallions as a podium; Brahma's lifts and is crowned
  const opA = vis(t, L[8], L[9] + 0.2);
  const lift = ramp(t, L[8] + 0.8, L[8] + 1.8, 0, 1, ease);
  // 9 comment: three numbered leaves
  const cmA = vis(t, L[9], L[10] + 0.2);
  const leaf = (i) => ramp(t, L[9] + 1.4 + i * 0.45, L[9] + 1.9 + i * 0.45, 0, 1, ease);
  // 10 tease: the ocean, the leap, Surasa rising
  const seaA = vis(t, L[10], L[11] + 0.2);
  const leapX = ramp(t, L[10], nx(10), 120, 520);
  const sur = ramp(t, L[10] + 1.6, L[10] + 3.4, 0, 1, ease);
  const partA = ramp(t, L[10] + 3.4, L[10] + 3.9);
  // 11 mantra
  const finA = ramp(t, L[11] - 0.3, L[11] + 0.3);
  const count = Math.floor(ramp(t, L[11], DUR - 0.4, 0, 36));
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + (t > L[11] ? ramp(t, L[11], DUR, 0, 0.07) : 0);

  const ringPos = (i, r = 330, cy = 820) => {
    const a = -Math.PI / 2 + (i / RING.length) * Math.PI * 2;
    return [540 + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8];
  };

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
            {RING.map((k, i) => {
              const [x, y] = ringPos(i, 360 * ringIn);
              return <g key={k} transform={`translate(${x} ${y})`} opacity={0.35 + 0.25 * Math.sin(t * 3 + i)}><Boon kind="q" s={0.8} /></g>;
            })}
            <g transform={`translate(540 ${FLOOR})`}><Shadow><BalHanuman t={t} folded={1} glow={0.25} /></Shadow></g>
          </g>
          {/* 1 Brahma asks the gods */}
          <g opacity={brA}>
            <g transform={`translate(540 ${lotusY})`}><Lotus t={t} /></g>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${140 + i * 200} ${760 + (i % 2) * 70})`} opacity={ramp(t, L[1] + 1.2 + i * 0.25, L[1] + 1.6 + i * 0.25)}>
                <circle r="46" fill="#fff6d0" opacity="0.35" /><circle r="22" fill="#fff6d0" opacity="0.8" />
              </g>
            ))}
            <g transform={`translate(540 ${FLOOR})`}><Shadow><BalHanuman t={t} arm={0.3} glow={ramp(t, L[1] + 0.8, L[1] + 2.0, 0, 0.7)} /></Shadow></g>
          </g>
          {/* 2 Indra */}
          <g opacity={inA}>
            <g transform="translate(540 520)"><Boon kind="vajra" s={1.6} glow={0.6} /></g>
            <g transform={`translate(540 ${FLOOR})`}><Bolt k={boltK} /></g>
            <g transform={`translate(540 ${FLOOR})`}>
              <Aura cx={0} cy={-170} r={250} o={0.4 + 0.5 * boltK} />
              <Shadow><BalHanuman t={t} arm={0.6} glow={0.3 + 0.4 * boltK} /></Shadow>
              {boltK > 0.5 && Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos(i) * 240 * boltK} cy={-300 + Math.sin(i * 2) * 90 * boltK} r="8" fill="#fff6c8" opacity={1 - boltK} />)}
            </g>
          </g>
          {/* 3 Surya */}
          <g opacity={suA}>
            <BigSun t={t} rise={rise} />
            <path d={`M540 640 L ${470} ${FLOOR - 280} L ${610} ${FLOOR - 280}Z`} fill="#fde2a0" opacity={0.45 * beam} />
            <g transform={`translate(540 ${FLOOR})`}><Shadow><BalHanuman t={t} arm={1} glow={0.4 + 0.5 * beam} /></Shadow></g>
            <g transform={`translate(830 ${FLOOR - 470})`} opacity={ramp(t, L[3] + 2.8, L[3] + 3.4)}>
              <rect x="-80" y="-60" width="160" height="110" rx="10" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="6" />
              <path d="M0 -60 V 50" stroke="#8a5a2a" strokeWidth="5" />
              {[-30, -10, 10, 30].map((y) => <g key={y}><path d={`M-62 ${y} H -14`} stroke="#b89a6a" strokeWidth="4" /><path d={`M14 ${y} H 62`} stroke="#b89a6a" strokeWidth="4" /></g>)}
            </g>
          </g>
          {/* 4 Varuna, then Yama */}
          <g opacity={vyA}>
            <Waves t={t} o={1 - 0.6 * yamaK} />
            <g transform={`translate(${540 - 220 * yamaK} 560) scale(${1.5 - 0.4 * yamaK})`}><Boon kind="noose" glow={0.5} /></g>
            <g transform={`translate(${760} 560) scale(${1.1 * yamaK})`} opacity={yamaK}><Boon kind="staff" glow={0.5} /></g>
            <g transform={`translate(540 ${FLOOR - 40})`}><Shadow><BalHanuman t={t} folded={yamaK > 0.5 ? 1 : 0} arm={0.4} glow={0.55} /></Shadow></g>
          </g>
          {/* 5 Kubera, Shiva, Vishvakarma */}
          <g opacity={trioA}>
            {['mace', 'trident', 'tools'].map((k, i) => (
              <g key={k} transform={`translate(${240 + i * 300} 600) scale(${1.3 * pop(i)})`} opacity={pop(i)}><Boon kind={k} glow={0.5} /></g>
            ))}
            {['mace', 'trident', 'tools'].map((k, i) => (
              <path key={k} d={`M${240 + i * 300} 700 Q ${(240 + i * 300 + 540) / 2} 900 540 ${FLOOR - 300}`} stroke="#fff6c8" strokeWidth="5" strokeDasharray="4 14" fill="none" opacity={0.7 * pop(i)} />
            ))}
            <g transform={`translate(540 ${FLOOR})`}><Shadow><BalHanuman t={t} folded={1} glow={0.6 + 0.1 * Math.sin(t * 4)} /></Shadow></g>
          </g>
          {/* 6 Brahma last: everything gathers into the child */}
          <g opacity={br2A}>
            <g transform="translate(540 470) scale(1.35)"><Halo r={150} t={t} o={0.8} /><Lotus t={t} /></g>
            {RING.map((k, i) => {
              const [x, y] = ringPos(i, 340, 900);
              const X = x + (540 - x) * gather, Y = y + (FLOOR - 180 - y) * gather;
              return <g key={k} transform={`translate(${X} ${Y}) scale(${0.75 * (1 - 0.7 * gather)})`} opacity={1 - 0.6 * gather}><Boon kind={k} /></g>;
            })}
            <g transform={`translate(540 ${FLOOR})`}><Aura cx={0} cy={-170} r={200 + 140 * gather} o={0.5 + 0.5 * gather} /><Shadow><BalHanuman t={t} folded={1} glow={0.8} /></Shadow></g>
          </g>
          {/* 7 powers */}
          <g opacity={powA}>
            <Cloud x={200} y={560} s={1.1} t={t} /><Cloud x={880} y={420} s={0.9} t={t} /><Cloud x={760} y={1100} s={1.2} t={t} />
            <g transform={`translate(${540 + 420 * fly} ${FLOOR - 700 * fly}) scale(${grow * (1 - 0.6 * fly)})`}>
              <Aura cx={0} cy={-300} r={360} o={0.6} />
              <Shadow><Hanuman t={t} /></Shadow>
            </g>
            {fly > 0.05 && <path d={`M540 ${FLOOR - 200} Q ${700} ${FLOOR - 500} ${540 + 420 * fly} ${FLOOR - 400 - 700 * fly}`} stroke="#fff6c8" strokeWidth="10" strokeDasharray="2 18" fill="none" opacity={0.7} />}
          </g>
          {/* 8 our opinion */}
          <g opacity={opA}>
            {RING.map((k, i) => {
              const isB = k === 'lotus';
              const x = 120 + i * 120, y = isB ? 1000 - 380 * lift : 1000;
              return <g key={k} transform={`translate(${isB ? 540 : x + (x >= 540 ? 120 : 0) - (x >= 540 ? 0 : 0)} ${y}) scale(${isB ? 0.8 + 0.6 * lift : 0.62})`} opacity={isB ? 1 : 1 - 0.5 * lift}><Boon kind={k} glow={isB ? lift : 0} /></g>;
            })}
            <g transform={`translate(540 ${1000 - 380 * lift - 118})`} opacity={lift}><Crown /></g>
          </g>
          {/* 9 comment: three numbered leaves */}
          <g opacity={cmA}>
            {[['ब्रह्मा', 'lotus'], ['इंद्र', 'vajra'], ['सूर्य', 'sun']].map(([n, k], i) => (
              <g key={n} transform={`translate(${220 + i * 320} 980)`} opacity={leaf(i)}>
                <g transform={`scale(${leaf(i)})`}><Leaf n={i + 1} s={1.25} /></g>
                <g transform="translate(0 -230)"><Boon kind={k} s={0.8} /></g>
                <text y="210" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="60" fill="#2b1a10">{n}</text>
              </g>
            ))}
          </g>
          {/* 10 tease: the leap and Surasa */}
          <g opacity={seaA}>
            <Waves t={t} y={FLOOR - 200} c="#1f6e8e" />
            <Surasa t={t} k={sur} />
            <g transform={`translate(${leapX} ${760 - 140 * Math.sin(ramp(t, L[10], nx(10)) * Math.PI)}) rotate(28) scale(0.7)`}>
              <Shadow><Hanuman t={t} /></Shadow>
            </g>
            <g opacity={partA} transform="translate(540 1180)">
              <rect x="-170" y="-50" width="340" height="100" rx="50" fill="#c0392b" />
              <text y="20" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="56" fill="#fff">भाग 4 →</text>
            </g>
          </g>
          {/* 11 finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 450) scale(0.85)"><Mala count={count} /></g>
          </g>
        </svg>
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('h3p/voice.wav')} />
      <Audio src={staticFile('h3p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// thumbnail: question title + red "हनुमान · भाग N" pill, child in a ring of boon medallions
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#0e0b24', '#3a3070', '#8e74c9']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      {RING.map((k, i) => {
        const a = Math.PI + (i / (RING.length - 1)) * Math.PI; // arc over the child, none hidden behind him; whole cover kept inside the centre 1:1 (y 420-1500) so YT, IG grid and FB crops show it all (Sid, 11 Dec)
        return <g key={k} transform={`translate(${540 + Math.cos(a) * 380} ${1190 + Math.sin(a) * 380}) scale(0.9)`}><Boon kind={k} glow={0.4} /></g>;
      })}
      <g transform={`translate(540 ${FLOOR}) scale(1.5)`}>
        <Aura cx={0} cy={-170} r={240} o={0.8} />
        <Shadow><BalHanuman t={0.3} folded={1} glow={0.6} /></Shadow>
      </g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 445, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 118, lineHeight: 1.15, color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>सबसे बड़ा वरदान?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान · भाग 3</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H3P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H3PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
