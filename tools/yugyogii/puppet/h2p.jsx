// Hanuman · भाग 2 — "शक्ति कैसे भूले?" Puppet-stage format locked to the Shani Short (Sid, 10 Dec 2026).
// Source: Valmiki Ramayana, Uttara Kanda 36 (sages of the Bhrigu and Angiras lines; the gods' boons). Script: teams/yugyogii/episodes/hanuman-02/lines.json
// Beat times come from h2p.timing.json (copied from the episode's audio/timing.json after the voice workflow runs).
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Mala, Stitch} from './kit.jsx';
import TIMING from './h2p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10; // hold the mantra card a moment
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

// Hindi pills on top, English caption box at the bottom (Shani format).
const BEATS = [
  {t: L[0], e: nx(0), pills: [['सबसे बलशाली', L[0]], ['शक्ति भूल गए?', L[0] + 1.4]], cap: ['The mightiest vanara ', {k: 'forgot his own strength'}, '. How?']},
  {t: L[1], e: nx(1), pills: [['उत्तर कांड', L[1]], ['चंचल बाल हनुमान', L[1] + 1.6]], cap: ['Valmiki Ramayana, ', {k: 'Uttara Kanda'}, ': little Hanuman was very playful.']},
  {t: L[2], e: nx(2), pills: [['आश्रम में शरारत', L[2]]], cap: ['In the forest hermitages he broke the sages’ ', {k: 'sacrificial vessels'}, ' and tore their bark robes.']},
  {t: L[3], e: nx(3), pills: [['भृगु · अंगिरा वंश', L[3]], ['ब्रह्मा जी का वरदान', L[3] + 2.4]], cap: ['The sages of the ', {k: 'Bhrigu and Angiras'}, ' lines were angry, but knew Brahma had blessed the child.']},
  {t: L[4], e: nx(5), pills: [['शाप', L[4]], ['बल भूल जाओगे', L[5]], ['याद दिलाने पर जागेगा', L[5] + 2.6]], cap: ['Their curse: ', {k: 'you will forget your strength'}, ' until someone reminds you.']},
  {t: L[6], e: nx(6), pills: [['शांत हो गए', L[6]]], cap: ['From that day Hanuman grew ', {k: 'calm'}, ', unaware of his own strength.']},
  {t: L[7], e: nx(8), pills: [['पर वरदान नहीं मिटे', L[7]], ['और भी देवता', L[8]]], cap: ['But the boons remained. ', {k: 'More gods'}, ' had blessed him too.']},
  {t: L[9], e: nx(9), pills: [['सबसे बड़ा वरदान?', L[9]], ['भाग 3 में', L[9] + 1.8]], cap: ['Whose boon was ', {k: 'the greatest'}, '? In part 3.']},
  {t: L[10], e: nx(10), pills: [['कमेंट कीजिए', L[10]]], cap: ['Comment ', {k: 'Jai Bajrangbali'}, '.']},
  {t: L[11], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[11]]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#241a52', '#5a4598', '#a88bd6'],
  [L[1], '#2f5a4a', '#6f9e6a', '#e8d9a0'], // hermitage morning
  [L[3], '#3a2a6b', '#8e74c9', '#c9a9e8'],
  [L[4], '#141030', '#2a2250', '#4a3c78'], // curse
  [L[6], '#3b2348', '#7a3f5a', '#c0766a'],
  [L[7], '#0e0b24', '#1f1a48', '#3a3070'], // night of boons
  [L[10], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[11], '#241a52', '#5a4598', '#a88bd6'],
];

// ---------- characters & props ----------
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

// same Bal Hanuman as part 1; `hop` lifts him, `arm` swings the right arm, `sit` folds him calm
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

// a sage: saffron robe, white beard, jata knot, rudraksha; `raise` lifts the right hand to pronounce the curse
const Rishi = ({t, raise = 0, robe = '#d9822b'}) => (
  <g>
    <path d="M-70 -330 L70 -330 L105 0 L-105 0Z" fill={robe} />
    <path d="M-70 -330 L40 -330 L-60 -60Z" fill="#00000018" />
    <Stitch d="M-60 -320 L-92 -20 M60 -320 L92 -20" />
    <Limb x={-62} y={-315} len={110} w={30} rot={18} color="#c98d5e"><Limb x={0} y={110} len={80} w={26} rot={-40} color="#c98d5e" /></Limb>
    <Limb x={62} y={-315} len={110} w={30} rot={-20 - 130 * raise} color="#c98d5e">
      <Limb x={0} y={110} len={80} w={26} rot={-15 * raise} color="#c98d5e">
        {raise > 0.3 && <circle cx="0" cy="92" r={26 + 8 * Math.sin(t * 6)} fill="#fff6c8" opacity={0.55 * raise} />}
      </Limb>
    </Limb>
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={-40 + i * 10} cy={-300 + Math.abs(i - 4) * -6 + 30} r="6" fill="#6b2f1a" />)}
    <g transform="translate(0 -400)">
      <Face r={56} skin="#c98d5e" tilak="#f4d35e" />
      <path d="M-46 14 Q -40 96 0 112 Q 40 96 46 14 Q 20 34 0 30 Q -20 34 -46 14Z" fill="#f4f1e8" />
      <path d="M-30 -42 Q 0 -60 30 -42" stroke="#f4f1e8" strokeWidth="10" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="-74" rx="30" ry="24" fill="#3a2a20" />
      <path d="M-14 -96 h 28" stroke="#3a2a20" strokeWidth="10" strokeLinecap="round" />
    </g>
  </g>
);

const Hut = () => (
  <g>
    <path d="M-170 0 V -210 H 170 V 0Z" fill="#a06a3a" />
    <path d="M-210 -200 L0 -380 L210 -200Z" fill="#c9a24a" stroke="#8a6a2a" strokeWidth="6" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-180 + i * 60} -205 L ${-30 + i * 10} -360`} stroke="#8a6a2a" strokeWidth="3" opacity="0.6" />)}
    <path d="M-50 0 V -130 Q 0 -170 50 -130 V 0Z" fill="#3a2418" />
  </g>
);

const Tree = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-22 0 L-16 -260 Q 0 -280 16 -260 L22 0Z" fill="#6a4426" />
    {[[-80, -300, 120], [70, -320, 130], [0, -400, 150]].map(([x, y, r], i) => (
      <circle key={i} cx={x + Math.sin(t * 0.8 + i) * 4} cy={y} r={r} fill={i === 2 ? '#4f9a45' : '#3f7f3a'} />
    ))}
  </g>
);

// clay yajna vessel (kalash) that tips and cracks
const Vessel = ({tip = 0, crack = 0}) => (
  <g transform={`rotate(${tip * 80})`}>
    <path d="M-50 0 Q -70 -60 -40 -100 H 40 Q 70 -60 50 0Z" fill="#b5652a" stroke="#7a3e1a" strokeWidth="5" />
    <rect x="-46" y="-118" width="92" height="20" rx="8" fill="#9e5222" />
    <path d="M-40 -100 H 40" stroke="#f4d35e" strokeWidth="6" />
    {crack > 0 && <path d="M-10 -95 L 6 -60 L -8 -30 L 10 -5" stroke="#2b1a10" strokeWidth="5" fill="none" opacity={crack} />}
  </g>
);

// bark robe strip on a line, fluttering; `torn` splits it
const BarkRobe = ({t, torn = 0}) => (
  <g>
    <path d="M-160 -10 H 160" stroke="#5a3a22" strokeWidth="5" />
    <path d={`M-90 -10 Q -95 ${70 + Math.sin(t * 4) * 8} -80 140 L ${-20 - torn * 30} ${140 + torn * 30} Q -10 70 ${-5 - torn * 20} -10Z`} fill="#8a6a3e" stroke="#5a4226" strokeWidth="3" />
    <path d={`M${5 + torn * 30} -10 Q 10 70 ${20 + torn * 40} ${140 + torn * 20} L 90 140 Q 95 ${70 + Math.sin(t * 4 + 1) * 8} 90 -10Z`} fill="#8a6a3e" stroke="#5a4226" strokeWidth="3" />
    {[-60, 50].map((x, i) => <path key={i} d={`M${x} 20 v 90`} stroke="#5a4226" strokeWidth="3" strokeDasharray="6 8" />)}
  </g>
);

// Brahma's lotus, shown as the reason the sages held back
const Lotus = ({o = 1, t}) => (
  <g opacity={o}>
    <circle r={120 + 6 * Math.sin(t * 2)} fill="url(#aura)" />
    {Array.from({length: 8}, (_, i) => (
      <path key={i} transform={`rotate(${i * 45})`} d="M0 0 C -30 -40 -24 -90 0 -110 C 24 -90 30 -40 0 0Z" fill={i % 2 ? '#f2a7b8' : '#f7c6d2'} stroke="#c2577a" strokeWidth="3" />
    ))}
    <circle r="26" fill="#f4d35e" />
  </g>
);

// curse: rings of light closing around the child
const CurseRings = ({k, t}) => (
  <g opacity={k}>
    {[0, 1, 2].map((i) => (
      <ellipse key={i} rx={260 - 70 * k - i * 40} ry={70 - i * 10} cy={-150 - i * 60} fill="none" stroke="#fff6c8" strokeWidth={6} strokeDasharray="10 14"
        transform={`rotate(${(t * 40 + i * 30) % 360} 0 ${-150 - i * 60})`} opacity={0.8 - i * 0.2} />
    ))}
  </g>
);

// the boons, as symbols only (no new deity puppets): Surya, Varuna's noose, Yama's staff, Kubera's mace, Shiva's trident, Vishwakarma's tools
const Boon = ({kind}) => {
  const g = {stroke: '#f4d35e', strokeWidth: 8, fill: 'none', strokeLinecap: 'round'};
  return (
    <g>
      <circle r="70" fill="#241a2b" stroke="#c9a24a" strokeWidth="4" strokeDasharray="3 8" />
      {kind === 'sun' && <g><circle r="26" fill="#f5a623" />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -34 V -50" {...g} />)}</g>}
      {kind === 'noose' && <path d="M-30 30 Q -40 -40 10 -30 Q 50 -20 20 10 Q -10 30 -30 30 M20 10 L 40 40" {...g} />}
      {kind === 'staff' && <path d="M-30 40 L 30 -40 M 20 -48 L 40 -28" {...g} />}
      {kind === 'mace' && <g><path d="M-30 40 L 10 0" {...g} /><circle cx="20" cy="-10" r="22" fill="#f4d35e" /></g>}
      {kind === 'trident' && <path d="M0 45 V -40 M-26 -40 Q -26 -10 0 -10 Q 26 -10 26 -40 M0 -40 V -50" {...g} />}
      {kind === 'tools' && <path d="M-30 30 L 20 -20 M 10 -30 L 34 -6 M-20 -30 L 30 30" {...g} />}
    </g>
  );
};
const BOONS = ['sun', 'noose', 'staff', 'mace', 'trident', 'tools'];

// ---------- the Short ----------
const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  // opening: adult Hanuman, folded, his aura flickering out on "भूल गया"
  const openA = vis(t, L[0], L[1] + 0.2);
  const auraOpen = 1 - 0.85 * ramp(t, L[0] + 2.0, L[0] + 3.0);
  const qA = ramp(t, L[0] + 2.6, L[0] + 3.2, 0, 1, ease);
  // hermitage
  const hermA = vis(t, L[1], L[4] + 0.2);
  const hop = Math.abs(Math.sin(t * 5)) * (t < L[4] ? 1 : 0);
  const balX = t < L[2] ? 540 : 540 + 150 * Math.sin((t - L[2]) * 1.6);
  const tip = ramp(t, L[2] + 0.8, L[2] + 1.4, 0, 1, ease);
  const crack = ramp(t, L[2] + 1.3, L[2] + 1.6);
  const torn = ramp(t, L[2] + 3.2, L[2] + 3.8, 0, 1, ease);
  const sagesA = vis(t, L[3], nx(5) + 0.2);
  const sagesIn = ramp(t, L[3], L[3] + 1.0, 0, 1, ease);
  const lotusA = vis(t, L[3] + 2.2, L[4] + 0.2);
  // curse
  const raise = ramp(t, L[4] + 0.2, L[4] + 0.9, 0, 1, ease);
  const rings = vis(t, L[5], nx(5) + 0.1) * ramp(t, L[5], L[5] + 2.5);
  const balGlow = 1 - ramp(t, L[5] + 1.0, nx(5));
  // calm
  const calmA = vis(t, L[6], nx(6) + 0.2);
  // boons night
  const boonA = vis(t, L[7], nx(9) + 0.1);
  const boonPop = (i) => ramp(t, L[8] + i * 0.35, L[8] + 0.4 + i * 0.35, 0, 1, ease);
  const bigQ = ramp(t, L[9], L[9] + 0.6, 0, 1, ease);
  const partA = vis(t, L[9] + 1.8, nx(9) + 0.1);
  // comment and mantra
  const bubA = vis(t, L[10], nx(10), 0.3);
  const finA = ramp(t, L[11] - 0.3, L[11] + 0.3);
  const count = Math.floor(ramp(t, L[11], DUR - 0.4, 0, 36));
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + (t > L[11] ? ramp(t, L[11], DUR, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* opening */}
          <g opacity={openA}>
            <Aura cx={540} cy={FLOOR - 420} r={340} o={auraOpen} />
            <g transform={`translate(540 ${FLOOR - 620})`}><Halo r={120} t={t} o={0.9 * auraOpen} /></g>
            <Shadow><g transform={`translate(540 ${FLOOR}) scale(1.05)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g opacity={qA} transform={`translate(820 640) scale(${0.6 + 0.4 * qA})`}>
              <circle r="90" fill="#241a2b" stroke="#c9a24a" strokeWidth="5" strokeDasharray="3 9" />
              <text y="44" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="130" fill="#f5c542">?</text>
            </g>
          </g>
          {/* hermitage */}
          <g opacity={hermA}>
            <g transform={`translate(830 ${FLOOR})`}><Shadow><Hut /></Shadow></g>
            <g transform={`translate(160 ${FLOOR})`}><Shadow><Tree t={t} s={1.05} /></Shadow></g>
            <g transform={`translate(300 ${FLOOR - 560})`} opacity={vis(t, L[2], L[4])}><BarkRobe t={t} torn={torn} /></g>
            <g transform={`translate(${330 + tip * 40} ${FLOOR - 10}) scale(1.7)`} opacity={vis(t, L[2], L[4])}><Vessel tip={tip} crack={crack} /></g>
            <g transform={`translate(${balX} ${FLOOR - 70 * hop * (t < L[3] ? 1 : 0.2)})`}>
              <Shadow><BalHanuman t={t} arm={t > L[2] && t < L[3] ? 0.5 + 0.5 * Math.sin(t * 6) : 0.2} glow={t < L[3] ? 0.5 : 0} /></Shadow>
            </g>
          </g>
          {/* sages enter; Brahma's lotus is why they hold back */}
          <g opacity={sagesA}>
            <g transform={`translate(${-200 + 390 * sagesIn} ${FLOOR})`}><Shadow><Rishi t={t} raise={raise} /></Shadow></g>
            <g transform={`translate(${1280 - 390 * sagesIn} ${FLOOR}) scale(-1 1)`}><Shadow><Rishi t={t} raise={raise * 0.8} robe="#c96a2b" /></Shadow></g>
            <g transform="translate(540 600)"><Lotus o={lotusA} t={t} /></g>
            {t >= L[4] && (
              <g transform={`translate(540 ${FLOOR})`}>
                <Aura cx={0} cy={-170} r={240} o={0.6 * balGlow} />
                <Shadow><BalHanuman t={t} glow={0} /></Shadow>
                <CurseRings k={rings} t={t} />
              </g>
            )}
          </g>
          {/* calm and humble */}
          <g opacity={calmA}>
            <g transform={`translate(780 ${FLOOR})`}><Shadow><Hut /></Shadow></g>
            <g transform={`translate(430 ${FLOOR})`}><Shadow><BalHanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(430 ${FLOOR - 160})`}><circle r="150" fill="url(#aura)" opacity={0.25 + 0.1 * Math.sin(t * 2)} /></g>
          </g>
          {/* the boons remain */}
          <g opacity={boonA}>
            <g transform={`translate(540 ${FLOOR})`}><Shadow><BalHanuman t={t} folded={1} glow={0.4 + 0.3 * ramp(t, L[8], L[9])} /></Shadow></g>
            {BOONS.map((k, i) => {
              const a = -Math.PI / 2 + ((i - 2.5) / 6) * Math.PI * 1.25;
              const r = 360 - 60 * bigQ;
              return <g key={k} opacity={boonPop(i) * (1 - 0.5 * bigQ)} transform={`translate(${540 + Math.cos(a) * r} ${900 + Math.sin(a) * r * 0.75}) scale(${boonPop(i)})`}><Boon kind={k} /></g>;
            })}
            <g opacity={bigQ} transform={`translate(540 760) scale(${0.6 + 0.4 * bigQ})`}>
              <circle r="110" fill="#8e1c14" stroke="#f4d35e" strokeWidth="8" strokeDasharray="4 10" />
              <text y="56" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="160" fill="#fff">?</text>
            </g>
            <g opacity={partA} transform="translate(540 1040)">
              <rect x="-170" y="-50" width="340" height="100" rx="50" fill="#c0392b" />
              <text y="20" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="56" fill="#fff">भाग 3 →</text>
            </g>
          </g>
          {/* finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 450) scale(0.85)"><Mala count={count} /></g>
          </g>
        </svg>
        {bubA > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bubA, transform: `scale(${0.85 + 0.15 * bubA})`}}>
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
      <Audio src={staticFile('h2p/voice.wav')} />
      <Audio src={staticFile('h2p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// thumbnail: same template as part 1 (question title + red "हनुमान · भाग N" pill + diya strip)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#241a52', '#5a4598', '#a88bd6']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(250 ${FLOOR})`}><Shadow><Rishi t={0.2} raise={1} /></Shadow></g>
      <g transform={`translate(700 ${FLOOR}) scale(1.6)`}>
        <Aura cx={0} cy={-170} r={240} o={0.5} />
        <Shadow><BalHanuman t={0.3} folded={1} /></Shadow>
        <CurseRings k={0.8} t={0.4} />
      </g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0.75) 0%, rgba(20,8,28,0) 30%)'}} />
    <div style={{position: 'absolute', top: 140, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 140, color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>शक्ति कैसे भूले?</div>
    <div style={{position: 'absolute', top: 360, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 62, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान · भाग 2</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H2P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H2PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
