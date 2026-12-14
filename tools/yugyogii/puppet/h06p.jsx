// Hanuman · भाग 6 — "सूर्य रुकते नहीं, फिर पढ़ाई कैसे हुई?" Puppet-stage format (Sid, 10 Dec 2026). No part number up front (traction plan, 14 Dec).
// Source: Valmiki Ramayana, Uttara Kanda 36.42 (grammar: facing the sun, moving backward, from the rising to the setting mountain, holding a great book) and 36.41 (Agastya: who surpasses him in valour, wisdom, steadiness).
// Script: teams/yugyogii/episodes/hanuman-06/lines.json. Beat times: h06p.timing.json. Puppets and props copied from h05p.jsx.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Mala, Stitch, Leaf} from './kit.jsx';
import TIMING from './h06p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['सूर्य रुकते नहीं', -0.5], ['तो पढ़ाई कैसे?', 0.8]], cap: ['The sun never stops. So how did Hanuman ', {k: 'study with him'}, '?']},
  {t: L[1], e: nx(1), pills: [['वाल्मीकि रामायण', L[1]], ['उत्तर कांड 36', L[1] + 1.4]], cap: ['Valmiki Ramayana: sage ', {k: 'Agastya'}, ' tells Shri Ram this story.']},
  {t: L[2], e: nx(2), pills: [['व्याकरण सीखने', L[2]], ['मुख सूर्य की ओर', L[2] + 1.6]], cap: ['To learn grammar, he set out ', {k: 'facing the sun'}, '.']},
  {t: L[3], e: nx(3), pills: [['पीठ आगे', L[3]], ['उदयाचल से अस्ताचल', L[3] + 1.8]], cap: ['Walking backward, ', {k: 'from the rising to the setting mountain'}, '.']},
  {t: L[4], e: nx(4), pills: [['महान ग्रंथ', L[4]]], cap: ['Holding ', {k: 'a great book'}, ' in his hands.']},
  {t: L[5], e: nx(5), pills: [['पराक्रम', L[5] + 1.6], ['बुद्धि', L[5] + 2.4], ['धैर्य', L[5] + 3.2]], cap: ['Agastya asks: who is greater than Hanuman in ', {k: 'valour, wisdom and steadiness'}, '?']},
  {t: L[6], e: nx(6), pills: [['हमारी सीख', L[6]], ['गुरु के साथ चलो', L[6] + 1.6]], cap: ['Our lesson: the teacher does not stop, ', {k: 'so the student walks with him'}, '.']},
  {t: L[7], e: nx(7), pills: [['कमेंट कीजिए', L[7]]], cap: ['Comment ', {k: 'Jai Bajrangbali'}, '.']},
  {t: L[8], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[8]], ['फ़ॉलो कीजिए', L[8] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#1e3a6b', '#4f7fc0', '#b8d6f2'], // open sky, the moving sun
  [L[1], '#3b2348', '#7a3f5a', '#e0a06a'], // lamp-lit telling
  [L[2], '#e3742f', '#f4b25e', '#fde2a0'], // sunrise
  [L[3], '#2f6fb0', '#79b0e0', '#d6ecfa'], // full day as he walks
  [L[5], '#3a2a6b', '#8e74c9', '#f2c9e0'],
  [L[6], '#5a3a7a', '#d0805a', '#f8d08a'], // sunset at the setting mountain
  [L[7], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[8], '#241a52', '#5a4598', '#a88bd6'],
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

// a small oil lamp for the telling scene
const Lamp = ({t}) => (
  <g>
    <ellipse cx="0" cy="0" rx="70" ry="22" fill="#b8860b" />
    <path d="M-60 -6 Q 0 40 60 -6Z" fill="#d4a020" />
    <path d={`M0 -20 Q ${-18 + 4 * Math.sin(t * 9)} -60 0 -96 Q ${18 + 4 * Math.sin(t * 7)} -60 0 -20Z`} fill="#ffcf4a" />
    <circle cx="0" cy="-50" r="90" fill="url(#aura)" opacity="0.7" />
  </g>
);

// ---------- the Short ----------
const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const sunArc = (k) => [160 + 760 * k, 1000 - 460 * Math.sin(k * Math.PI)];
  // 0 hook: the sun races across the sky (moving at frame 0), a question mark
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2);
  const arc0 = ramp(t, 0, nx(0), 0.15, 0.85);
  // 1 the telling: the book by a lamp
  const tlA = vis(t, L[1], L[2] + 0.2);
  // 2-6 the walk: one sun arc from the rising to the setting mountain
  const wkA = vis(t, L[2], L[7] + 0.2);
  const k = ramp(t, L[2] + 0.4, L[7] - 0.2, 0.02, 0.98);
  const [sx, sy] = sunArc(k);
  const hx = Math.min(sx + 230, 900); // Hanuman stays ahead of the sun, facing back at it
  const bookA = ramp(t, L[4], L[4] + 0.8, 0, 1, ease);
  const qA = vis(t, L[5], L[6] + 0.2);
  const step = Math.sin(t * 6) * 8;
  // 7 comment, 8 mantra
  const bub = vis(t, L[7], L[8], 0.3);
  const finA = ramp(t, L[7] - 0.3, L[7] + 0.3);
  const malaA = ramp(t, L[8] - 0.2, L[8] + 0.3);
  const count = Math.floor(ramp(t, L[8], DUR - 0.4, 0, 36));
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + (t > L[8] ? ramp(t, L[8], DUR, 0, 0.07) : 0);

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
            <Cloud x={220} y={1120} s={1.1} t={t} /><Cloud x={860} y={1180} s={0.9} t={t} />
            <path d="M160 1000 Q 540 80 920 1000" stroke="#fff6c8" strokeWidth="6" strokeDasharray="4 18" fill="none" opacity="0.6" />
            {[0.12, 0.08, 0.04].map((d, i) => { const [x, y] = sunArc(Math.max(0, arc0 - d)); return <circle key={i} cx={x} cy={y} r={90 - i * 15} fill="#f7c64a" opacity={0.18 + 0.1 * i} />; })}
            {(() => { const [x, y] = sunArc(arc0); return <g transform={`translate(${x} ${y}) scale(0.7) translate(-540 -600)`}><BigSun t={t} rise={1} /></g>; })()}
            <g transform="translate(540 790)" opacity={0.6 + 0.4 * Math.sin(t * 4)}><Boon kind="q" s={1.2} /></g>
            <Shadow><g transform={`translate(540 ${FLOOR}) scale(0.8)`}><Hanuman t={t} folded={0} /></g></Shadow>
          </g>
          {/* 1 Agastya tells Shri Ram: the book by a lamp */}
          <g opacity={tlA}>
            <g transform="translate(540 1000) scale(1.5)"><Book glow={0.7} /></g>
            <g transform={`translate(540 ${FLOOR - 40})`}><Lamp t={t} /></g>
            <g transform="translate(250 760) scale(0.7)"><Boon kind="lotus" glow={0.4} /></g>
            <g transform="translate(830 760) scale(0.7)"><Boon kind="sun" glow={0.4} /></g>
          </g>
          {/* 2-6 the walk from the rising to the setting mountain */}
          <g opacity={wkA}>
            <Peak x={120} y={FLOOR} s={0.8} c="#6a3a5a" /><Peak x={980} y={FLOOR} s={0.8} c="#5a3050" />
            <path d="M160 1000 Q 540 80 920 1000" stroke="#fff6c8" strokeWidth="5" strokeDasharray="4 18" fill="none" opacity="0.45" />
            <g transform={`translate(${sx} ${sy}) scale(0.62) translate(-540 -600)`}><BigSun t={t} rise={1} /></g>
            <path d={`M${sx} ${sy} L ${hx - 40} ${FLOOR - 470} L ${hx + 20} ${FLOOR - 440}Z`} fill="#fde2a0" opacity={0.25 + 0.2 * bookA} />
            <g transform={`translate(${hx} ${FLOOR + step * 0.2}) scale(-0.85 0.85)`}>
              <Shadow><Hanuman t={t} folded={bookA > 0.5 ? 1 : 0} /></Shadow>
            </g>
            <g transform={`translate(${hx - 20} ${FLOOR - 300}) scale(${0.55 + 0.15 * bookA})`} opacity={bookA}><Book glow={0.5 + 0.3 * qA} /></g>
            <g opacity={qA}>
              <g transform="translate(220 620) scale(0.75)" opacity={ramp(t, L[5] + 1.6, L[5] + 2.0)}><Boon kind="mace" glow={0.5} /></g>
              <g transform="translate(540 520) scale(0.75)" opacity={ramp(t, L[5] + 2.4, L[5] + 2.8)}><Boon kind="lotus" glow={0.5} /></g>
              <g transform="translate(860 620) scale(0.75)" opacity={ramp(t, L[5] + 3.2, L[5] + 3.6)}><Boon kind="q" glow={0.5} /></g>
            </g>
          </g>
          {/* 7-8 finale */}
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
      <Audio src={staticFile('h06p/voice.wav')} />
      <Audio src={staticFile('h06p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// thumbnail: question title + red series pill (no part number); the sun on its arc, Hanuman ahead of it facing back with the book; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#2f6fb0', '#79b0e0', '#d6ecfa']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <path d="M160 1000 Q 540 80 920 1000" stroke="#fff6c8" strokeWidth="6" strokeDasharray="4 18" fill="none" opacity="0.6" />
      <g transform="translate(330 860) scale(0.7) translate(-540 -600)"><BigSun t={0} rise={1} /></g>
      <g transform={`translate(720 ${FLOOR - 10}) scale(-1.1 1.1)`}><Shadow><Hanuman t={0.3} folded={1} /></Shadow></g>
      <g transform={`translate(700 ${FLOOR - 340}) scale(0.75)`}><Book glow={0.8} /></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 100, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>चलते सूर्य से पढ़ाई?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H06P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H06PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
