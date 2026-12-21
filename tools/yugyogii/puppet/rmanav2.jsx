// Re-cut of rmanav.jsx for episode remake-manav-v2 (made by recut_comp.py from recut.json).
// "हम इंसानों को 'मानव' क्यों कहते हैं?" — evening remake, Fri 25 Dec 2026 19:30 IST. Puppet-stage format.
// Sources: Bhagavata Purana 3.12.52-56 (two forms from Brahma's body: Svayambhuva Manu and Shatarupa; their sons
// Priyavrata and Uttanapada, daughters Akuti, Devahuti, Prasuti), 3.13.11 (Brahma asks Manu to populate the earth);
// Vishnu Purana 3.1 (many Manus; the seventh and present one is Vaivasvata, son of the Sun); Gita 4.1 (Vivasvan taught Manu).
// Script: teams/yugyogii/episodes/remake-manav/lines.json. Cast and props from kit.jsx (makeRemake).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Manu, Lady, Brahma, Lotus, Common, Book, SunGod, Medal, Branch, Face, Cal, Q, Groom} from './kit.jsx';
import TIMING from './rmanav2.timing.json';

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const b = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap});
  return [
    b(0, [["हम 'मानव' क्यों?", 0], ['जवाब: एक पिता का नाम', 1.6]], ['Why do we call human beings ', {k: 'manav'}, '?']),
    b(1, [['एक ही पिता', 1.2]], ['Because, as the Puranas say, we are all ', {k: 'children of one father'}, '.']),
    b(2, [['भागवत पुराण 3', 0.4], ['ब्रह्मा जी ध्यान में', 2.6]], ['Bhagavata Purana, book three: while creating the world, ', {k: 'Brahma sat in meditation'}, '.']),
    b(3, [['दो रूप प्रकट', 0.8]], ['Then ', {k: 'two forms appeared'}, ' from his body.']),
    b(4, [['स्वायंभुव मनु', 0.6], ['शतरूपा', 2.4]], ['The man was named ', {k: 'Svayambhuva Manu'}, ', the woman ', {k: 'Shatarupa'}, '.']),
    b(5, [['"पृथ्वी को बसाओ"', 1.2]], ['Brahma said: with your children, ', {k: 'fill this earth'}, '.']),
    b(6, [['2 पुत्र, 3 पुत्रियाँ', 0.6]], ['Two sons, Priyavrata and Uttanapada, and ', {k: 'three daughters'}, ': Akuti, Devahuti and Prasuti.']),
    b(7, [['मनु → मानव', 0.6]], ['In Sanskrit, the children of Manu are ', {k: 'manav'}, '. That is where the word comes from.']),
    b(8, [['ये उसे भेजिए', 0.2]], ['Send this to someone who ', {k: 'did not know this'}, '.']),
    b(9, [['विष्णु पुराण', 0.4], ['मनु कई हुए', 2.6]], ['The Vishnu Purana adds: there was ', {k: 'not one Manu, but many'}, '.']),
    b(10, [['आज: 7वें मनु', 1.6], ['वैवस्वत मनु', 3.4]], ['Svayambhuva was the first. Our age belongs to the ', {k: 'seventh, Vaivasvata Manu'}, '.']),
    b(11, [['सूर्य के पुत्र', 0.4], ['गीता 4.1', 2.6]], ['Vaivasvata means son of the Sun: the Manu who ', {k: 'received the Gita from Surya'}, '.']),
    b(12, [['सबका मूल एक', 2.2]], ['Look down on no one. ', {k: 'We all share one root'}, '.']),
    b(13, [['ये उसे भेजिए', 0.2]], ['Send this to someone who ', {k: 'divides people'}, '.']),
    b(14, [['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['Did you know this? Comment ', {k: '1 or 2'}, '.']),
  ];
};

const DAWN = ['#e39a55', '#f4c77e', '#fbe6b4'];
const COSMOS = ['#120c2a', '#2a1f52', '#5a4598'];
const ROSE = ['#6a2a4a', '#b8587a', '#f2a6b8'];
const NOON = ['#3a8ad0', '#8ac4ec', '#d8eef8'];
const SKY = (L) => [[0, ...DAWN], [L[2], ...COSMOS], [L[4], ...ROSE], [L[5], ...DAWN], [L[9], ...COSMOS], [L[11], '#e39a2a', '#f4c542', '#fbe6b4'], [L[12], ...NOON], [L[14], '#241a52', '#5a4598', '#a88bd6']];

const PEOPLE = ['#c43c3c', '#2a5aa8', '#e0892f', '#6a9e5a', '#8a4ab0', '#d4a01a'];
const Crowd = ({t, y = FLOOR, s = 0.5, n = 6, gap = 160, k = 1}) => (
  <g>{Array.from({length: n}, (_, i) => (
    <g key={i} transform={`translate(${540 + (i - (n - 1) / 2) * gap} ${y}) scale(${s * (i % 2 ? -1 : 1)} ${s})`} opacity={k}>
      <Shadow>{i % 3 === 1 ? <Lady t={t} /> : <Common t={t} c={PEOPLE[i % PEOPLE.length]} />}</Shadow>
    </g>
  ))}</g>
);
// a face in a medal: w = 1 adds a red veil for a daughter
const Kid = ({id, x, y, r = 70, w = 0, skin = '#d9a77a'}) => (
  <Medal id={id} x={x} y={y} r={r}><g transform={`translate(0 ${r * 0.3}) scale(${r / 70})`}>{w ? <path d="M-62 30 Q -66 -66 0 -70 Q 66 -66 62 30 L 52 30 Q 50 -48 0 -52 Q -50 -48 -52 30Z" fill="#c43c3c" /> : null}<Face r={48} skin={skin} /></g></Medal>
);
const Tree = ({o}) => (
  <g>
    <g transform="translate(540 720)"><Medal id="mt-m" x={-90} y={0} r={84}><g transform="translate(0 280) scale(0.5)"><Manu t={0} /></g></Medal><Medal id="mt-s" x={90} y={0} r={84}><g transform="translate(0 280) scale(0.5)"><Lady t={0} /></g></Medal></g>
    {[[180, 0], [360, 0], [540, 1], [720, 1], [900, 1]].map(([x, w], i) => (
      <g key={x} opacity={Math.min(1, Math.max(0, o * 5 - i))}>
        <Branch x1={540} y1={810} x2={x} y2={1010} />
        <Kid id={`mt-k${i}`} x={x} y={1080} w={w} />
      </g>
    ))}
  </g>
);

const scenes = [
  // 0 hook: many different people, one question
  ({t, k}) => (<g><Crowd t={t} y={FLOOR} s={0.55} /><g transform="translate(540 780)"><Q t={t} s={0.9} /></g></g>),
  // 1 one father: the crowd under one glow
  ({t, k}) => (<g><Aura cx={540} cy={820} r={420} o={k(0.6, 2)} /><Crowd t={t} y={FLOOR} s={0.55} /></g>),
  // 2 Brahma in meditation on the lotus
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 380} r={420} o={1} />
      <g transform={`translate(540 ${FLOOR - 60})`}><Lotus s={2.2} /></g>
      <g transform={`translate(540 ${FLOOR - 70}) scale(0.82)`}><Brahma t={t} /></g>
    </g>
  ),
  // 3 two forms appear from his body
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR - 70}) scale(0.72)`} opacity={1 - 0.4 * k(0.4)}><Brahma t={t} /></g>
      <g transform={`translate(${540 - 300 * k(0.4)} ${FLOOR}) scale(0.62)`} opacity={k(0.2, 1.2)}><Shadow><Manu t={t} folded={1} /></Shadow></g>
      <g transform={`translate(${540 + 300 * k(0.4)} ${FLOOR}) scale(-0.6 0.6)`} opacity={k(0.2, 1.2)}><Shadow><Lady t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 4 Svayambhuva Manu and Shatarupa
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 380} r={460} o={0.8} />
      <g transform={`translate(380 ${FLOOR}) scale(0.82)`}><Shadow><Manu t={t} arm={0.4} /></Shadow></g>
      <g transform={`translate(700 ${FLOOR}) scale(-0.78 0.78)`}><Shadow><Lady t={t} /></Shadow></g>
    </g>
  ),
  // 5 Brahma: fill this earth
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${1000}) scale(0.5)`}><Aura cx={0} cy={-380} r={420} o={1} /><Brahma t={t} /></g>
      <g transform={`translate(330 ${FLOOR}) scale(0.62)`}><Shadow><Manu t={t} folded={1} /></Shadow></g>
      <g transform={`translate(750 ${FLOOR}) scale(-0.6 0.6)`}><Shadow><Lady t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 6 the family tree
  ({t, k}) => <Tree o={k(0.4)} />,
  // 7 Manu -> manav: the tree grows into a crowd
  ({t, k}) => (
    <g>
      <g transform="translate(540 760)"><Medal id="mv-m" x={0} y={0} r={110}><g transform="translate(0 370) scale(0.66)"><Manu t={0} /></g></Medal></g>
      {[200, 380, 700, 880].map((x, i) => <Branch key={x} x1={540} y1={870} x2={x} y2={1080} o={k(0.4 + i * 0.3, 1 + i * 0.3)} />)}
      <Crowd t={t} y={FLOOR} s={0.42} n={6} gap={150} k={k(0.6, 2)} />
    </g>
  ),
  // 7 Manu -> manav: the tree grows into a crowd
  ({t, k}) => (
    <g>
      <g transform="translate(540 760)"><Medal id="mv-m" x={0} y={0} r={110}><g transform="translate(0 370) scale(0.66)"><Manu t={0} /></g></Medal></g>
      {[200, 380, 700, 880].map((x, i) => <Branch key={x} x1={540} y1={870} x2={x} y2={1080} o={k(0.4 + i * 0.3, 1 + i * 0.3)} />)}
      <Crowd t={t} y={FLOOR} s={0.42} n={6} gap={150} k={k(0.6, 2)} />
    </g>
  ),
  // 8 Vishnu Purana: many Manus
  ({t, k}) => (
    <g>
      <g transform="translate(540 760) scale(1.1)"><Book glow={1} /></g>
      {Array.from({length: 7}, (_, i) => (
        <g key={i} opacity={Math.min(1, Math.max(0, k(2) * 8 - i))}><Medal id={`vp-${i}`} x={140 + i * 133} y={1130} r={58}><g transform="translate(0 196) scale(0.34)"><Manu t={0} /></g></Medal></g>
      ))}
    </g>
  ),
  // 9 first and seventh
  ({t, k}) => (
    <g>
      {Array.from({length: 7}, (_, i) => (
        <g key={i} opacity={i === 0 || i === 6 ? 1 : 0.35}><Medal id={`vq-${i}`} x={140 + i * 133} y={900} r={i === 6 ? 70 : 58} ring={i === 6 ? '#f5c542' : '#c9a24a'}><g transform="translate(0 196) scale(0.34)"><Manu t={0} /></g></Medal></g>
      ))}
      <g transform="translate(540 1200) scale(0.9)" opacity={k(1.4, 2.2)}><Cal top="मनु" num="7" /></g>
    </g>
  ),
  // 10 son of the Sun, given the Gita
  ({t, k}) => (
    <g>
      <g transform="translate(540 800)"><SunGod t={t} r={120} /></g>
      <g transform={`translate(540 ${FLOOR}) scale(0.72)`}><Shadow><Manu t={t} folded={1} /></Shadow></g>
      <g transform={`translate(${540} ${800 + 260 * k(2.2, 4)}) scale(0.6)`} opacity={k(2, 2.6)}><Book glow={1} /></g>
    </g>
  ),
  // 11 lesson: one root
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={900} r={360} o={k(0.6, 2)} />
      <Crowd t={t} y={FLOOR} s={0.55} />
      {[-375, -225, -75, 75, 225, 375].map((x, i) => <Branch key={x} x1={540} y1={900} x2={540 + x * 1.07} y2={1030} o={k(1.6 + i * 0.2, 2.2 + i * 0.2)} />)}
    </g>
  ),
  // 11 lesson: one root
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={900} r={360} o={k(0.6, 2)} />
      <Crowd t={t} y={FLOOR} s={0.55} />
      {[-375, -225, -75, 75, 225, 375].map((x, i) => <Branch key={x} x1={540} y1={900} x2={540 + x * 1.07} y2={1030} o={k(1.6 + i * 0.2, 2.2 + i * 0.2)} />)}
    </g>
  ),
  // 12 CTA
  ({t}) => (<g><Crowd t={t} y={FLOOR} s={0.4} n={6} gap={150} /></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'rmanav2', bubble: {line: 8, text: 'ये उसे भेजिए', y: 400}, options: ['हाँ', 'नहीं, आज पता चला']});

const Thumb = () => (
  <Cover sky={ROSE} title="हम 'मानव' क्यों?" pill="जवाब: पुराण">
    <Aura cx={540} cy={1100} r={420} o={1} />
    <g transform={`translate(400 1460) scale(0.78)`}><Shadow><Manu t={0.3} arm={0.4} /></Shadow></g>
    <g transform={`translate(690 1460) scale(-0.74 0.74)`}><Shadow><Lady t={0.3} /></Shadow></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="RMANAV2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="RMANAV2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
