// "पहली मुलाकात में, श्रीराम ने हनुमान जी की कौन सी बात पकड़ ली?" — Hanuman series Part 7, long arm of length test E3. Puppet-stage format. No part number up front.
// Source: Valmiki Ramayana, Kishkindha Kanda 2.1-28 (Sugriva's fear, Hanuman sent), 3.2 (mendicant's form), 3.22 (names himself), 3.28-33 (Ram to Lakshman on his speech; Gorakhpur text), 4.34 (carries both to Sugriva). Cliffhanger: Kishkindha 5 (fire as witness).
// Script: teams/yugyogii/episodes/hanuman-07/lines.json. Royal (Ram, Lakshman) and Hanuman from hmak.jsx; BigSun, Book, Peak, Cloud, Waves2 from h06p.jsx. Bhikshu, Sugriva, Vali's shadow, bow, sword and Agni are new.
// Hook rule (14 Dec): frame 0 moves (Ram's "?" pulses, the monk's tail twitches under the robe); the second question (why the disguise) lands by ~4 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Stitch, Mala} from './kit.jsx';
import TIMING from './h07p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['पहली मुलाकात', -0.5], ['राम ने क्या पकड़ा?', 0.8]], cap: ['At their very first meeting, ', {k: 'what did Shri Ram notice'}, ' about Hanuman?']},
  {t: L[1], e: nx(1), pills: [['भेस बदलकर?', L[1] + 0.8]], cap: ['And why did Hanuman ', {k: 'go in disguise'}, '?']},
  {t: L[2], e: nx(2), pills: [['वाल्मीकि रामायण', L[2]], ['किष्किंधा कांड', L[2] + 1.6]], cap: ['Valmiki Ramayana: Sugriva sees ', {k: 'two armed warriors'}, ' and is afraid.']},
  {t: L[3], e: nx(3), pills: [['बाली के भेजे?', L[3]]], cap: ['He fears ', {k: 'Vali has sent them'}, '.']},
  {t: L[4], e: nx(4), pills: [['मंत्री हनुमान', L[4]], ['पता लगाओ', L[4] + 1.8]], cap: ['He sends his minister Hanuman: ', {k: 'find out who they are'}, '.']},
  {t: L[5], e: nx(5), pills: [['भिक्षु का रूप', L[5] + 1.2]], cap: ['Hanuman leaves his vanara form and ', {k: 'becomes a mendicant'}, '.']},
  {t: L[6], e: nx(6), pills: [['आप कौन हैं?', L[6] + 2.0]], cap: ['He praises the brothers and asks: ', {k: 'who are you'}, '?']},
  {t: L[7], e: nx(7), pills: [['पवनपुत्र हनुमान', L[7] + 0.6], ['सुग्रीव का मंत्री', L[7] + 2.4]], cap: ['I am Hanuman, son of the wind, ', {k: "Sugriva's minister"}, '.']},
  {t: L[8], e: nx(8), pills: [['तीनों वेद', L[8] + 2.0]], cap: ['Ram to Lakshman: no one could speak like this ', {k: 'without the three Vedas'}, '.']},
  {t: L[9], e: nx(9), pills: [['पूरा व्याकरण', L[9] + 0.8], ['एक भी गलती नहीं', L[9] + 2.6]], cap: ['He has learned all of grammar: ', {k: 'not one wrong word'}, '.']},
  {t: L[10], e: nx(10), pills: [['कोई दोष नहीं', L[10] + 2.0]], cap: ['Face, eyes, brows: ', {k: 'no fault anywhere'}, '.']},
  {t: L[11], e: nx(11), pills: [['शत्रु भी बदल जाए', L[11] + 1.4]], cap: ['Hearing him, even an enemy ', {k: 'with a raised sword'}, ' would soften.']},
  {t: L[12], e: nx(12), pills: [['सूर्य से सीखा', L[12]], ['पहली परीक्षा', L[12] + 1.8]], cap: ['Remember the grammar he learned from the Sun? ', {k: 'This was its first test'}, '.']},
  {t: L[13], e: nx(13), pills: [['असली रूप', L[13]], ['सुग्रीव के पास', L[13] + 2.6]], cap: ['He drops the disguise and ', {k: 'carries both brothers'}, ' to Sugriva.']},
  {t: L[14], e: nx(14), pills: [['हमारी सीख', L[14]], ['वाणी ही परिचय', L[14] + 1.6]], cap: ['Our lesson: at a first meeting, ', {k: 'your words are your introduction'}, '.']},
  {t: L[15], e: nx(15), pills: [['मित्रता की साक्षी?', L[15] + 0.8]], cap: ['But what did Ram and Sugriva ', {k: 'take as witness'}, ' to their friendship?']},
  {t: L[16], e: nx(16), pills: [['कमेंट कीजिए', L[16]]], cap: ['Comment ', {k: 'Jai Shri Ram'}, '.']},
  {t: L[17], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[17]], ['फ़ॉलो कीजिए', L[17] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#3a5a3a', '#7aa070', '#e0e0a0'], // forest light, Pampa
  [L[2], '#2f5a7a', '#6a9ac0', '#d8e8c8'], // Rishyamuka day
  [L[3], '#241a3a', '#4a3a5a', '#8a6a7a'], // fear of Vali
  [L[4], '#2f5a7a', '#6a9ac0', '#d8e8c8'],
  [L[5], '#5a3a7a', '#a07ac0', '#f2d8f0'], // the change
  [L[6], '#3a5a3a', '#7aa070', '#e8e0a8'],
  [L[8], '#3b2348', '#7a3f5a', '#e0a06a'], // Ram speaks: warm
  [L[12], '#e3742f', '#f4b25e', '#fde2a0'], // the Sun
  [L[13], '#2f5a7a', '#6a9ac0', '#d8e8c8'],
  [L[14], '#5a3a7a', '#d0805a', '#f8d08a'],
  [L[15], '#2a1030', '#7a2a2a', '#e07a3a'], // fire
  [L[16], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[17], '#241a52', '#5a4598', '#a88bd6'],
];

const Royal = ({skin, robe, dhoti, trim = '#f4d35e', crown, beard, braid, folded = 0, arm = 0, t = 0}) => (
  <g>
    {braid && <path d="M-40 -600 Q -120 -520 -90 -330" stroke="#1c1218" strokeWidth="26" fill="none" strokeLinecap="round" />}
    <Limb x={-24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <Limb x={24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <path d="M-82 -320 L82 -320 L98 -150 L-98 -150Z" fill={dhoti} />
    <path d="M-98 -170 L98 -170 L98 -150 L-98 -150Z" fill={trim} />
    <Stitch d="M-72 -310 L-88 -170 M72 -310 L88 -170" />
    <path d="M-66 -510 Q 0 -535 66 -510 L 82 -320 L -82 -320Z" fill={robe} />
    <path d="M-66 -470 L82 -380" stroke={trim} strokeWidth="10" strokeDasharray="2 14" strokeLinecap="round" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-495} len={85} rot={-125} color={robe}><Limb x={0} y={85} len={70} rot={-80} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={85} rot={-55} color={robe}><Limb x={0} y={85} len={90} rot={80} color={robe} /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-495} len={90} rot={-20 - 70 * arm} color={robe}><Limb x={0} y={90} len={85} rot={-30 * (1 - arm)} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={90} rot={25} color={robe}><Limb x={0} y={90} len={80} rot={-20} color={robe} /></Limb>
      </g>
    )}
    <g transform="translate(0 -585)">
      <Face r={58} skin={skin} tilak="#c43c3c" />
      {beard && <path d="M-34 24 Q 0 110 52 40 Q 20 70 -34 24Z" fill="#f2eee6" stroke="#cfc8bb" strokeWidth="3" />}
      {crown === 'king' && <g><path d="M-46 -40 L-46 -78 L-26 -96 L0 -120 L26 -96 L46 -78 L46 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-80" r="10" fill="#c43c3c" /></g>}
      {crown === 'prince' && <g><path d="M-44 -38 L-40 -84 L-18 -70 L0 -110 L18 -70 L40 -84 L44 -38Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-70" r="9" fill="#3a8fd6" /></g>}
      {crown === 'queen' && <g><path d="M-52 -30 Q -50 -96 0 -100 Q 50 -96 52 -30Z" fill="#1c1218" /><path d="M-26 -62 L0 -92 L26 -62Z" fill="#f4d35e" /><circle cx="0" cy="-66" r="6" fill="#c43c3c" /></g>}
    </g>
  </g>
);

const Hanuman = ({t, swing = 0, folded = 0, c = '#c0502d'}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke={c} strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color={c} />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color={c} />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
    {folded > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={90} rot={-125} color={c}><Limb x={0} y={90} len={75} rot={-80} color={c} /></Limb>
        <Limb x={-70} y={-455} len={90} rot={-55} color={c}><Limb x={0} y={90} len={95} rot={80} color={c} /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={70} y={-455} len={95} rot={-30 - 110 * swing} color={c}>
          <Limb x={0} y={95} len={85} rot={-30} color={c}>
            <g transform="translate(0 95)">
              <rect x="-9" y="-10" width="18" height="150" rx="8" fill="#b8860b" />
              <circle cx="0" cy="170" r="52" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />
              <circle cx="0" cy="170" r="18" fill="#c43c3c" />
            </g>
          </Limb>
        </Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color={c}><Limb x={0} y={95} len={80} rot={-25} color={c} /></Limb>
      </g>
    )}
    <g transform="translate(0 -545)">
      <circle cx="-62" cy="-6" r="20" fill={c} />
      <circle r="66" fill={c} />
      <ellipse cx="10" cy="16" rx="46" ry="38" fill="#f0c9a0" />
      <ellipse cx="18" cy="36" rx="32" ry="20" fill="#e8b48a" />
      <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="32" cy="-2" r="6" fill="#2b1a10" />
      <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
      <path d="M-50 -40 L-30 -96 L-10 -60 L10 -110 L30 -60 L50 -96 L62 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <path d="M16 -56 v 26" stroke="#c43c3c" strokeWidth="7" strokeLinecap="round" />
    </g>
  </g>
);

const Q = ({t, s = 1}) => <text x="0" y="0" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={200 * s} fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={0.7 + 0.3 * Math.sin(t * 4)}>?</text>;
const Peak = ({x, y, s = 1, c = '#5a3a5a'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-320 0 L -120 -300 L -40 -220 L 60 -380 L 320 0Z" fill={c} />
);
const BigSun = ({t, rise}) => (
  <g transform={`translate(540 ${980 - 380 * rise})`}>
    <circle r={260} fill="url(#aura)" />
    <g transform={`rotate(${t * 10})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-16 -150 L0 -215 L16 -150Z" fill="#f7b733" />)}</g>
    <circle r="135" fill="#f5a623" stroke="#fde2a0" strokeWidth="8" />
    <circle r="100" fill="#f7c64a" />
  </g>
);

const Book = ({glow = 0}) => (
  <g>
    {glow > 0 && <circle r={150} fill="url(#aura)" opacity={glow} />}
    <rect x="-110" y="-70" width="220" height="140" rx="12" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="7" />
    <path d="M0 -70 V 70" stroke="#8a5a2a" strokeWidth="6" />
    {[-40, -15, 10, 35].map((y) => <g key={y}><path d={`M-90 ${y} H -18`} stroke="#b89a6a" strokeWidth="5" /><path d={`M18 ${y} H 90`} stroke="#b89a6a" strokeWidth="5" /></g>)}
  </g>
);

const Waves2 = ({t, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const k = (t * 0.8 + i / 3) % 1;
      return <path key={i} d={`M 0 ${-60 - 90 * k} Q ${70 + 90 * k} 0 0 ${60 + 90 * k}`} stroke="#fff6c8" strokeWidth="10" fill="none" strokeLinecap="round" opacity={1 - k} />;
    })}
  </g>
);

const Cloud = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x + Math.sin(t * 0.6 + x) * 14} ${y}) scale(${s})`} opacity="0.85">
    <ellipse cx="0" cy="0" rx="110" ry="46" fill="#fff" /><circle cx="-40" cy="-30" r="46" fill="#fff" /><circle cx="36" cy="-38" r="56" fill="#fff" />
  </g>
);

const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Lakshman = (p) => <Royal skin="#e6b98f" robe="#d8573a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Enemy = (p) => <Royal skin="#5a4a6a" robe="#3a1a2a" dhoti="#2a1a2a" trim="#8a6a4a" crown="king" {...p} />;
const Sugriva = ({t, point = 0}) => (
  <g>
    <g transform="translate(0 0)"><Hanuman t={t} c="#9a6a3a" swing={point} /></g>
  </g>
);
// a bow slung on the shoulder (drawn in front of a Royal, at its side)
const Bow = ({x = 95, y = -560, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -150 Q 70 0 0 150" stroke="#8a5a2a" strokeWidth="12" fill="none" strokeLinecap="round" />
    <path d="M0 -150 L 0 150" stroke="#f4f1e8" strokeWidth="3" />
  </g>
);
// the mendicant: ochre robe to the ankles, shaved head, staff; a vanara tail peeks out under the hem
const Bhikshu = ({t, folded = 1, tail = 1}) => (
  <g>
    <path d={`M30 -10 Q 120 ${-20 + 14 * Math.sin(t * 4)} 140 -90`} stroke="#c0502d" strokeWidth="18" fill="none" strokeLinecap="round" opacity={tail} />
    <rect x="-150" y="-760" width="14" height="760" rx="7" fill="#8a5a2a" />
    <circle cx="-143" cy="-770" r="16" fill="#b8860b" />
    <path d="M-70 -500 Q 0 -525 70 -500 L 104 -20 L -104 -20Z" fill="#e0892f" />
    <path d="M-60 -480 L 96 -60" stroke="#c0602d" strokeWidth="16" />
    <Stitch d="M-80 -420 L -96 -40 M80 -420 L 96 -40" />
    <rect x="-60" y="-24" width="40" height="24" rx="10" fill="#c0502d" /><rect x="20" y="-24" width="40" height="24" rx="10" fill="#c0502d" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-480} len={85} rot={-125} color="#e0892f"><Limb x={0} y={85} len={70} rot={-80} color="#e0892f" /></Limb>
        <Limb x={-66} y={-480} len={85} rot={-55} color="#e0892f"><Limb x={0} y={85} len={90} rot={80} color="#e0892f" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-480} len={90} rot={-60} color="#e0892f"><Limb x={0} y={90} len={80} rot={-40} color="#e0892f" /></Limb>
        <Limb x={-66} y={-480} len={90} rot={60} color="#e0892f"><Limb x={0} y={90} len={80} rot={-30} color="#e0892f" /></Limb>
      </g>
    )}
    <g transform="translate(0 -565)">
      <Face r={58} skin="#d9a77a" tilak="#f4f1e8" ear={false} />
      <path d="M-58 -10 Q -50 -64 0 -66 Q 40 -62 52 -30" stroke="#b5845a" strokeWidth="4" fill="none" />
      <circle cx="-30" cy="-58" r="7" fill="#3a2a1a" />
    </g>
  </g>
);
// Vali's shadow over the hills
const ValiShadow = ({t, o}) => (
  <g opacity={o} transform={`translate(540 ${1300 + 6 * Math.sin(t * 2)}) scale(1.6)`}><Hanuman t={t} c="#1a1024" /></g>
);
// an upraised sword that tips down and drops
const Sword = ({k}) => (
  <g transform={`rotate(${-20 + 130 * k})`}>
    <rect x="-10" y="-300" width="20" height="260" rx="6" fill="#d8d8e0" stroke="#8a8a9a" strokeWidth="3" />
    <path d="M-10 -300 L 0 -340 L 10 -300Z" fill="#d8d8e0" />
    <rect x="-44" y="-44" width="88" height="16" rx="6" fill="#b8860b" />
    <rect x="-10" y="-28" width="20" height="70" rx="6" fill="#5a2a1a" />
  </g>
);
const Agni = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle cy="-120" r="240" fill="url(#aura)" />
    <path d="M-150 0 L 150 0 L 120 50 L -120 50Z" fill="#6a3a1e" />
    {[[-70, 0.9], [70, 0.9], [0, 1.25]].map(([x, h], i) => (
      <path key={i} transform={`translate(${x} 0) scale(1 ${h + 0.08 * Math.sin(t * 9 + i)})`} d={`M-60 0 Q -70 -120 ${-6 + 8 * Math.sin(t * 7 + i)} -230 Q 70 -120 60 0Z`} fill={i === 2 ? '#f7b733' : '#e8582a'} />
    ))}
    <path transform={`scale(1 ${1 + 0.1 * Math.sin(t * 11)})`} d="M-30 0 Q -34 -70 0 -130 Q 34 -70 30 0Z" fill="#fff1a8" />
  </g>
);
const Tick = ({o = 1}) => <g opacity={o}><circle r="34" fill="#2f6a2a" /><path d="M-16 0 l 11 12 l 22 -24" stroke="#fff" strokeWidth="7" fill="none" /></g>;
const Swirl = ({t, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => <path key={i} transform={`rotate(${t * 60 + i * 120})`} d="M0 -160 Q 120 -120 140 0" stroke="#e8f4ff" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.7" />)}
  </g>
);

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const step = Math.sin(t * 6) * 8;
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[2] + 0.2);          // 0-1 the meeting, "?"
  const rkA = vis(t, L[2], L[5] + 0.2);                                  // 2-4 Rishyamuka
  const archX = ramp(t, L[2], L[4], -40, 260);
  const vali = vis(t, L[3], L[4] + 0.3);
  const sendK = ramp(t, L[4] + 0.6, L[4] + 1.6);
  const chA = vis(t, L[5], L[6] + 0.2);                                  // 5 the change
  const chK = ramp(t, L[5] + 0.6, L[5] + 2.0, 0, 1, ease);
  const mtA = vis(t, L[6], L[8] + 0.2);                                  // 6-7 the meeting
  const reveal = ramp(t, L[7], L[7] + 0.8);
  const rsA = vis(t, L[8], L[12] + 0.2);                                 // 8-11 Ram speaks
  const veda = (i) => ramp(t, L[8] + 1.2 + i * 0.6, L[8] + 1.6 + i * 0.6, 0, 1, ease);
  const gram = vis(t, L[9], L[10] + 0.1, 0.3);
  const fault = vis(t, L[10], L[11] + 0.1, 0.3);
  const enem = vis(t, L[11], L[12] + 0.1, 0.3);
  const swordK = ramp(t, L[11] + 1.4, L[11] + 3.0, 0, 1, ease);
  const snA = vis(t, L[12], L[13] + 0.2);                                // 12 the Sun callback
  const cyA = vis(t, L[13], L[14] + 0.2);                                // 13 carried to Sugriva
  const cyX = ramp(t, L[13] + 0.8, nx(13), 260, 640);
  const lsA = vis(t, L[14], L[15] + 0.2);                                // 14 lesson
  const agA = vis(t, L[15], L[16] + 0.2);                                // 15 fire as witness?
  const bub = vis(t, L[16], L[17], 0.3);
  const finA = ramp(t, L[16] - 0.3, L[16] + 0.3);
  const malaA = ramp(t, L[17] - 0.2, L[17] + 0.3);
  const count = Math.floor(ramp(t, L[17], DUR - 0.4, 0, 36));
  // camera: push in on whoever speaks (Ram at 8-11, the monk at 6-7)
  const push = t < L[6] ? 0 : t < L[8] ? ramp(t, L[6], L[6] + 1.5, 0, 0.08) : t < L[12] ? ramp(t, L[8], L[8] + 1.5, 0, 0.1) : 0;
  const ox = t >= L[8] && t < L[12] ? '35%' : t >= L[6] && t < L[8] ? '68%' : '50%';
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + push + (t > L[17] ? ramp(t, L[17], DUR, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: `${ox} 58%`}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0-1 hook: Ram studies the monk, whose tail twitches under the robe */}
          <g opacity={hookA}>
            <g transform={`translate(300 ${FLOOR}) scale(0.95)`}><Shadow><Ram t={t} /></Shadow><Bow /></g>
            <g transform={`translate(780 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Bhikshu t={t} tail={t < L[1] ? 0.35 : 1} /></Shadow></g>
            <g transform="translate(300 600)"><Q t={t} s={1.1} /></g>
            <g transform="translate(900 1350)" opacity={vis(t, L[1], L[2] + 0.2)}><circle r="80" fill="none" stroke="#f5c542" strokeWidth="8" /></g>
          </g>
          {/* 2-4 Rishyamuka: Sugriva on the peak, two archers below, Vali's shadow */}
          <g opacity={rkA}>
            <ValiShadow t={t} o={vali * 0.55} />
            <Peak x={880} y={FLOOR} s={1.1} c="#5a4a3a" />
            <g transform={`translate(${830 - 90 * sendK} ${FLOOR - 400}) scale(-0.5 0.5)`}><Shadow><Sugriva t={t} point={sendK} /></Shadow></g>
            <g transform={`translate(${940} ${FLOOR - 380}) scale(-0.48 0.48)`} opacity={ramp(t, L[4], L[4] + 0.6)}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(${archX} ${FLOOR + step * 0.2}) scale(0.6)`}><Shadow><Ram t={t} /></Shadow><Bow /></g>
            <g transform={`translate(${archX - 170} ${FLOOR + step * 0.2}) scale(0.58)`}><Shadow><Lakshman t={t} /></Shadow><Bow /></g>
            <g transform="translate(540 700)" opacity={vali}><Q t={t} s={0.8} /></g>
          </g>
          {/* 5 Hanuman becomes a mendicant */}
          <g opacity={chA}>
            <Aura cx={540} cy={FLOOR - 340} r={420} o={0.6 + 0.4 * Math.sin(chK * Math.PI)} />
            <g transform={`translate(540 ${FLOOR}) scale(1.05)`} opacity={1 - chK}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(540 ${FLOOR}) scale(1.05)`} opacity={chK}><Shadow><Bhikshu t={t} /></Shadow></g>
            <g transform={`translate(540 ${FLOOR - 340})`} opacity={Math.sin(chK * Math.PI)}><Swirl t={t} /></g>
          </g>
          {/* 6-7 the monk greets the brothers, then names himself */}
          <g opacity={mtA}>
            <g transform={`translate(230 ${FLOOR}) scale(0.82)`}><Shadow><Lakshman t={t} /></Shadow><Bow /></g>
            <g transform={`translate(430 ${FLOOR}) scale(0.88)`}><Shadow><Ram t={t} /></Shadow><Bow /></g>
            <Aura cx={800} cy={FLOOR - 330} r={330} o={reveal} />
            <g transform={`translate(800 ${FLOOR - 330})`}><Swirl t={t} o={reveal} /></g>
            <g transform={`translate(800 ${FLOOR}) scale(-0.92 0.92)`}><Shadow><Bhikshu t={t} folded={1} /></Shadow></g>
            <g transform="translate(800 620)" opacity={vis(t, L[6] + 1.6, L[7])}><Q t={t} s={0.7} /></g>
          </g>
          {/* 8-11 Ram to Lakshman, the monk's words as sound arcs */}
          <g opacity={rsA}>
            <g transform={`translate(300 ${FLOOR}) scale(1)`}><Shadow><Ram t={t} arm={0.6} /></Shadow></g>
            <g transform={`translate(560 ${FLOOR}) scale(-0.8 0.8)`}><Shadow><Lakshman t={t} /></Shadow></g>
            <g transform={`translate(900 ${FLOOR}) scale(-0.6 0.6)`}><Shadow><Bhikshu t={t} /></Shadow></g>
            <g transform={`translate(840 ${FLOOR - 360}) scale(-1 1)`}><Waves2 t={t} o={0.8} /></g>
            <g opacity={vis(t, L[8], L[9] + 0.1, 0.3)}>
              {['ऋग्', 'यजुः', 'साम'].map((w, i) => (
                <g key={w} transform={`translate(${300 + i * 240} ${720}) scale(${0.55 * veda(i)})`}>
                  <Book glow={0.6} />
                  <text y="-100" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="64" fill="#fff6c8" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">{w}</text>
                </g>
              ))}
            </g>
            <g opacity={gram}>
              <g transform="translate(540 720) scale(0.8)"><Book glow={0.8} /></g>
              <g transform="translate(680 640)"><Tick o={ramp(t, L[9] + 2.4, L[9] + 2.8)} /></g>
              <text x="540" y="900" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="70" fill="#fff6c8" stroke="#1d1124" strokeWidth="8" paintOrder="stroke" opacity={ramp(t, L[9] + 2.6, L[9] + 3.0)}>0 गलती</text>
            </g>
            <g opacity={fault}>
              <circle cx="840" cy="1000" r="120" fill="none" stroke="#f5c542" strokeWidth="10" />
              <path d="M925 1085 L 990 1150" stroke="#f5c542" strokeWidth="18" strokeLinecap="round" />
              {[0, 1, 2].map((i) => <g key={i} transform={`translate(${620 + i * 110} 720)`}><Tick o={ramp(t, L[10] + 0.8 + i * 0.7, L[10] + 1.1 + i * 0.7)} /></g>)}
            </g>
            <g opacity={enem}>
              <g transform="translate(660 1000)"><Sword k={swordK} /></g>
            </g>
          </g>
          {/* 12 callback: the grammar he learned from the Sun */}
          <g opacity={snA}>
            <g transform="translate(330 760) scale(0.62) translate(-540 -600)"><BigSun t={t} rise={1} /></g>
            <g transform={`translate(720 ${FLOOR}) scale(-1 1)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(700 ${FLOOR - 330}) scale(0.7)`}><Book glow={0.8} /></g>
          </g>
          {/* 13 Hanuman carries both brothers to Sugriva */}
          <g opacity={cyA}>
            <Peak x={980} y={FLOOR} s={0.9} c="#5a4a3a" />
            <g transform={`translate(960 ${FLOOR - 330}) scale(-0.45 0.45)`}><Shadow><Sugriva t={t} /></Shadow></g>
            <g transform={`translate(${cyX} ${FLOOR + step * 0.3})`}>
              <Shadow><Hanuman t={t} folded={1} /></Shadow>
              <g transform="translate(-50 -470) scale(0.42)"><Lakshman t={t} /></g>
              <g transform="translate(50 -480) scale(0.44)"><Ram t={t} /></g>
            </g>
          </g>
          {/* 14 lesson: words as an introduction */}
          <g opacity={lsA}>
            <Aura cx={540} cy={FLOOR - 320} r={380} o={0.9} />
            <g transform={`translate(440 ${FLOOR}) scale(1)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(560 ${FLOOR - 560})`}><Waves2 t={t} /></g>
          </g>
          {/* 15 cliffhanger: Ram and Sugriva either side of a fire, "?" */}
          <g opacity={agA}>
            <g transform={`translate(540 ${FLOOR - 40})`}><Agni t={t} s={1.1} /></g>
            <g transform={`translate(230 ${FLOOR}) scale(0.8)`}><Shadow><Ram t={t} folded={1} /></Shadow></g>
            <g transform={`translate(850 ${FLOOR}) scale(-0.75 0.75)`}><Shadow><Sugriva t={t} /></Shadow></g>
            <g transform="translate(545 700)"><Q t={t} s={0.9} /></g>
          </g>
          {/* 16-17 finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 600) scale(0.85)" opacity={malaA}><Mala count={count} /></g>
          </g>
        </svg>
        {bub > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bub, transform: `scale(${0.85 + 0.15 * bub})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 56px'}}>
              जय श्रीराम
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('h07p/voice.wav')} />
      <Audio src={staticFile('h07p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question title + series pill; Ram looking at the monk whose tail shows; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#3a5a3a', '#7aa070', '#e0e0a0']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(320 ${FLOOR - 10}) scale(1)`}><Shadow><Ram t={0.3} /></Shadow><Bow /></g>
      <g transform={`translate(770 ${FLOOR - 10}) scale(-1 1)`}><Shadow><Bhikshu t={0.3} /></Shadow></g>
      <g transform="translate(900 1340)"><circle r="85" fill="none" stroke="#f5c542" strokeWidth="9" /></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 96, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>राम ने क्या पकड़ लिया?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H07P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H07PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
