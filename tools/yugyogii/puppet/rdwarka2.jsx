// Re-cut of rdwarka.jsx for episode remake-dwarka-v2 (made by recut_comp.py from recut.json).
// "समुद्र ने द्वारका का कौन-सा घर नहीं डुबोया?" — evening remake, Thu 24 Dec 2026 19:30 IST. Puppet-stage format.
// Sources: Mahabharata, Mausala Parva (the Yadavas destroy each other 36 years after the war; Arjuna leads the survivors out;
// the sea floods Dwarka as they leave); Vishnu Purana 5.38 (the sea floods Dwarka but spares Krishna's own house, where
// Keshava abides); 1983-1990 offshore finds near Dwarka, not proof (said as such in the script).
// Script: teams/yugyogii/episodes/remake-dwarka/lines.json. Cast and props from kit.jsx (makeRemake).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Krishna, Arjuna, Common, Lady, Book, House, Sea, Q, Cross, Tick} from './kit.jsx';
import TIMING from './rdwarka2.timing.json';

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const b = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap});
  return [
    b(0, [['द्वारका का एक घर बचा', 0], ['जवाब: विष्णु पुराण', 1.6]], ['The sea drowned all of Dwarka, but ', {k: 'spared one house'}, '. Whose?']),
    b(1, [['विष्णु पुराण', 0.4], ['पहले: डूबी क्यों?', 2.4]], ['It is in the Vishnu Purana. But first, ', {k: 'why did Dwarka sink'}, '?']),
    b(2, [['युद्ध के 36 साल बाद', 0.6]], ['Thirty-six years after the war, ', {k: 'the Yadavas fought among themselves'}, ' and were destroyed.']),
    b(3, [['लीला समेटी', 1.0]], ['Then Shri Krishna too ', {k: 'brought his leela to a close'}, '.']),
    b(4, [['अर्जुन आए', 0.4]], ['Arjuna came to Dwarka and ', {k: 'led the survivors out'}, '.']),
    b(5, [['मौसल पर्व', 0.2], ['समुद्र ने डुबोया', 2.4]], ['The Mausala Parva says: as they left, ', {k: 'the sea swallowed Dwarka'}, '.']),
    b(6, [['विष्णु पुराण 5.38', 0.4]], ['Now the Vishnu Purana, ', {k: 'book five, chapter thirty-eight'}, ':']),
    b(7, [['बस एक भवन बचा', 2.0], ['श्रीकृष्ण का', 3.6]], ['The sea drowned all of Dwarka, sparing only ', {k: "Shri Krishna's own house"}, '.']),
    b(8, [['कृष्ण भक्त को भेजिए', 0.2]], ['Send this to a Krishna devotee who ', {k: 'wants to visit Dwarka'}, '.']),
    b(9, [['केशव सदा विराजते', 1.0]], ['And the Purana says ', {k: 'Keshava abides there forever'}, '.']),
    b(10, [['जहाँ भगवान, वो नहीं डूबता', 0.2]], ['Palaces and cities can sink, but ', {k: 'where God dwells does not'}, '.']),
    b(11, [['ये उसे भेजिए', 0.2]], ['Send this to someone with ', {k: 'full faith in God'}, '.']),
    b(12, [['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['Have you been to Dwarka? Comment ', {k: '1 or 2'}, '.']),
  ];
};

const SEA = ['#123a5a', '#2a6a9a', '#8ac0d8'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const STORM = ['#1a2030', '#3a4a5a', '#6a7a8a'];
const SKY = (L) => [[0, ...STORM], [L[1], ...GOLD], [L[2], ...DUSK], [L[4], ...GOLD], [L[5], ...STORM], [L[6], ...GOLD], [L[7], ...SEA], [L[10], ...GOLD], [L[12], '#241a52', '#5a4598', '#a88bd6']];

// the city: a row of houses with Krishna's palace in the middle
const City = ({t, y = FLOOR, s = 1, glow = 0, only = 0}) => (
  <g transform={`translate(540 ${y}) scale(${s})`}>
    {[-420, -280, -140, 140, 280, 420].map((x, i) => <g key={x} transform={`translate(${x} 0)`} opacity={1 - only}><House w={120} h={130 + (i % 2) * 40} c={['#d9b07a', '#e8c48a', '#c9a06a'][i % 3]} /></g>)}
    {glow > 0 && <circle cy="-200" r="260" fill="url(#aura)" opacity={glow} />}
    <House w={180} h={220} c="#f4e2b8" palace t={t} />
  </g>
);
const Stones = ({o = 1}) => <g opacity={o}>{[[250, 1290], [420, 1330], [620, 1280], [800, 1320]].map(([x, y], i) => <rect key={i} x={x} y={y} width={110 - i * 10} height={50} rx="6" fill="#8a8a7a" opacity="0.8" transform={`rotate(${i * 7 - 10} ${x} ${y})`} />)}</g>;

const scenes = [
  // 0 hook: the sea rises over the city; one palace stands
  ({t, k}) => (
    <g>
      <City t={t} y={1360} glow={0.6} only={k(0.6, 3.4)} />
      <Sea t={t} y={1360 - 130 * k(0, 3.4)} o={0.85} />
      <g transform="translate(820 720)"><Q t={t} s={0.8} /></g>
    </g>
  ),
  // 1 Vishnu Purana; first, why
  ({t, k}) => (
    <g>
      <g transform="translate(540 820) scale(1.25)"><Book glow={1} /></g>
      <g opacity={k(2.2, 3)}><City t={t} y={FLOOR} s={0.7} /></g>
    </g>
  ),
  // 2 the Yadavas destroy each other
  ({t, k}) => (
    <g>
      <City t={t} y={1180} s={0.6} />
      {[[200, '#c43c3c', 1], [400, '#2a5aa8', -1], [680, '#e0892f', 1], [880, '#6a9e5a', -1]].map(([x, c, f], i) => (
        <g key={x} transform={`translate(${x} ${FLOOR}) rotate(${-70 * k(1 + i * 0.5, 1.6 + i * 0.5) * f}) scale(${0.6 * f} 0.6)`} opacity={1 - 0.5 * k(1 + i * 0.5, 1.6 + i * 0.5)}><Shadow><Common t={t} c={c} arm={0.9} /></Shadow></g>
      ))}
      <g transform="translate(540 820)"><Cross o={k(2.6, 3.2)} /></g>
    </g>
  ),
  // 3 Krishna brings his leela to a close
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 400} r={420} o={1} />
      <g transform={`translate(540 ${FLOOR - 120 * k(0.4)}) scale(0.9)`} opacity={1 - 0.75 * k(0.4)}><Krishna t={t} folded={1} /></g>
    </g>
  ),
  // 4 Arjuna leads the survivors out
  ({t, k}) => (
    <g>
      <City t={t} y={1180} s={0.55} />
      {[[(p) => <Arjuna {...p} arm={0.6} />, 0.72], [(p) => <Lady {...p} />, 0.58], [(p) => <Common {...p} c="#e0892f" />, 0.56], [(p) => <Common {...p} c="#2a5aa8" />, 0.5]].map(([P, s], i) => (
        <g key={i} transform={`translate(${700 - i * 150 + 120 * k(0)} ${FLOOR}) scale(${s})`}><Shadow><P t={t} /></Shadow></g>
      ))}
    </g>
  ),
  // 5 as they leave, the sea swallows the city
  ({t, k}) => (
    <g>
      <City t={t} y={1300} s={0.85} />
      <Sea t={t} y={1700 - 560 * k(0.6)} />
    </g>
  ),
  // 6 Vishnu Purana 5.38
  ({t}) => (
    <g>
      <g transform="translate(540 860) scale(1.3)"><Book glow={1} /></g>
      <text x="540" y="1100" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="70" fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke">5.38</text>
    </g>
  ),
  // 7 all drowned, only Krishna's house stands
  ({t, k}) => (
    <g>
      <City t={t} y={1240} s={0.9} glow={k(2, 3.4)} only={k(0.8, 2.4)} />
      <Sea t={t} y={1180} o={0.88} />
      <g transform="translate(540 820)"><Tick o={k(3.4, 4)} /></g>
    </g>
  ),
  // 7 all drowned, only Krishna's house stands
  ({t, k}) => (
    <g>
      <City t={t} y={1240} s={0.9} glow={k(2, 3.4)} only={k(0.8, 2.4)} />
      <Sea t={t} y={1180} o={0.88} />
      <g transform="translate(540 820)"><Tick o={k(3.4, 4)} /></g>
    </g>
  ),
  // 8 Keshava abides there
  ({t, k}) => (
    <g>
      <City t={t} y={1240} s={0.9} glow={1} only={1} />
      <Sea t={t} y={1180} o={0.88} />
      <g transform={`translate(540 ${880}) scale(0.32)`} opacity={k(0.6, 1.6)}><Krishna t={t} folded={1} /></g>
    </g>
  ),
  // 10 lesson: where God dwells does not sink
  ({t, k}) => (
    <g>
      <City t={t} y={1240} s={0.9} glow={1} only={1} />
      <Sea t={t} y={1180} o={0.88} />
      <Aura cx={540} cy={900} r={360} o={k(0.6, 2)} />
    </g>
  ),
  // 10 lesson: where God dwells does not sink
  ({t, k}) => (
    <g>
      <City t={t} y={1240} s={0.9} glow={1} only={1} />
      <Sea t={t} y={1180} o={0.88} />
      <Aura cx={540} cy={900} r={360} o={k(0.6, 2)} />
    </g>
  ),
  // 11 CTA
  ({t}) => (<g><City t={t} y={FLOOR} s={0.5} glow={0.6} only={1} /></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'rdwarka2', bubble: {line: 8, text: 'ये उसे भेजिए', y: 400}, options: ['हाँ', 'नहीं, पर जाना है']});

const Thumb = () => (
  <Cover sky={STORM} title="द्वारका का एक घर क्यों बचा?" pill="विष्णु पुराण">
    <City t={0.3} y={1300} s={1.05} glow={1} only={1} />
    <Sea t={0.3} y={1240} o={0.9} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="RDWARKA2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="RDWARKA2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
