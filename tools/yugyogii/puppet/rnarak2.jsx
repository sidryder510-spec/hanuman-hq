// Re-cut of rnarak.jsx for episode remake-narak-dwar-v2 (made by recut_comp.py from recut.json).
// "नरक के तीन दरवाज़े कौन-से हैं?" — evening remake, Tue 22 Dec 2026 19:30 IST. Puppet-stage format.
// Sources: Bhagavad Gita 16.21 (trividham narakasyedam dvaram nashanam atmanah: kama, krodha, lobha) and 16.22 (one freed from
// these three gates does what is good for the self and reaches the highest goal).
// Script: teams/yugyogii/episodes/remake-narak-dwar/lines.json. Cast and props from kit.jsx (makeRemake).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Krishna, Common, Book, Gate, Agni, Cal, Tick, Cross, Cloud} from './kit.jsx';
import TIMING from './rnarak2.timing.json';

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const b = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap});
  return [
    b(0, [['नरक के 3 दरवाज़े?', 0], ['तीनों आपके घर में!', 0.6]], ['Which are the ', {k: 'three gates of hell'}, '?']),
    b(1, [['गरुड़ पुराण नहीं', 0.4], ['गीता में', 1.8]], ['The answer is not in the Garuda Purana but ', {k: 'in the Gita'}, ', and all three are in our own home.']),
    b(2, [['गीता 16.21', 0]], ['Chapter 16, verse 21: ', {k: 'trividham narakasyedam dvaram'}, '.']),
    b(3, [['काम', 1.4], ['क्रोध', 2.0], ['लोभ', 2.6]], ['Shri Krishna says: ', {k: 'desire, anger and greed'}, ' are the three gates of hell. Leave them.']),
    b(4, [['1. काम', 0], ['बस अभी चाहिए', 1.6]], ['The first gate, desire: ', {k: 'what I want, I want right now'}, '.']),
    b(5, [['2. क्रोध', 0], ['एक पल का ग़ुस्सा', 1.2]], ['The second, anger: ', {k: 'one moment of rage'}, ' that breaks a bond of years.']),
    b(6, [['ग़ुस्सा जल्दी आता है?', 0.2]], ['Know someone who ', {k: 'gets angry fast'}, '? Send them this.']),
    b(7, [['3. लोभ', 0], ['कभी संतोष नहीं', 1.0]], ['The third, greed: ', {k: 'never content'}, ' with what we have.']),
    b(8, [['आत्मा का नाश', 0.8]], ['Note: Krishna calls them ', {k: 'destroyers of the self'}, '.']),
    b(9, [['मरने के बाद नहीं', 0.6], ['आज, मन में', 2.6]], ['These gates open not after death but ', {k: 'today, in our own mind'}, '.']),
    b(10, [['आज कितनी बार?', 0.6]], ['Look at today: ', {k: 'how many times'}, ' did these three come knocking?']),
    b(11, [['गीता डराती नहीं', 0.2]], ['But the Gita ', {k: 'does not frighten'}, '.']),
    b(12, [['गीता 16.22', 0.3], ['परम गति', 3.4]], ['The next verse: one freed from these three does good for himself, and ', {k: 'reaches the highest goal'}, '.']),
    b(13, [['डर से नहीं, समझ से', 0.1]], ['Leave them through ', {k: 'understanding, not fear'}, '.']),
    b(14, [['डर से नहीं, समझ से', -1.6], ['रोज़ एक दरवाज़ा बंद', 0.1]], [{k: 'Close one gate a day'}, '.']),
    b(15, [['रोज़ एक दरवाज़ा बंद', -0.5], ['ये श्लोक उसे भेजिए', 0.2]], ['Send this verse to ', {k: 'someone you do not want to lose'}, '.']),
    b(16, [['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['Which is hardest for you? ', {k: 'Comment 1, 2 or 3'}, '.']),
    b(17, [['कमेंट कीजिए', -2], ['फ़ॉलो कीजिए', -1.2]], ['Which is hardest for you? ', {k: 'Comment 1, 2 or 3'}, '.']),
  ];
};

const EMBER = ['#1a0a14', '#4a1a1a', '#a0402a'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const SKY = (L) => [[0, ...EMBER], [L[1], ...DUSK], [L[2], ...GOLD], [L[4], ...EMBER], [L[8], ...DUSK], [L[12], ...GOLD], [L[13], ...DAY], [L[16], ...GOLD], [L[17], '#241a52', '#5a4598', '#a88bd6']];

const LAB = ['काम', 'क्रोध', 'लोभ'];
const Three = ({y = 1180, s = 0.62, open = [1, 1, 1], labels = true, dx = 300}) => (
  <g>{LAB.map((l, i) => <g key={l} transform={`translate(${540 + (i - 1) * dx} ${y}) scale(${s})`}><Gate k={open[i]} label={labels ? l : undefined} /></g>)}</g>
);
const Coins = ({n, x, y}) => <g>{Array.from({length: n}, (_, i) => <ellipse key={i} cx={x + (i % 2) * 8} cy={y - i * 16} rx="46" ry="14" fill="#f4c542" stroke="#b8860b" strokeWidth="4" />)}</g>;

const scenes = [
  // 0 hook: three glowing gates
  ({t, k}) => <Three y={1260} s={0.72} open={[0.6 + 0.4 * Math.sin(t * 2) ** 2, 0.5, 0.6 + 0.4 * Math.cos(t * 2) ** 2]} labels={false} />,
  // 1 not the Garuda Purana: the Gita; the gates sit in our own home
  ({t, k}) => (
    <g>
      <g transform="translate(540 820) scale(1.3)"><Book glow={k(1.6, 2.4)} /></g>
      <g opacity={k(3, 4)}><Three y={1300} s={0.48} labels={false} open={[0.4, 0.4, 0.4]} /></g>
    </g>
  ),
  // 2 the verse: Krishna with the Gita
  ({t, k}) => (
    <g>
      <g transform="translate(720 820) scale(1.2)"><Book glow={1} /></g>
      <g transform={`translate(330 ${FLOOR}) scale(0.92)`}><Shadow><Krishna t={t} arm={0.9} /></Shadow></g>
    </g>
  ),
  // 3 kama, krodha, lobha: the three gates appear one by one
  ({t, k}) => (
    <g>
      <g transform={`translate(160 ${FLOOR}) scale(0.62)`}><Shadow><Krishna t={t} arm={0.8} /></Shadow></g>
      {LAB.map((l, i) => <g key={l} opacity={k(1.4 + i * 0.6, 1.8 + i * 0.6)} transform={`translate(${430 + i * 230} 1200) scale(0.5)`}><Gate k={0.6} label={l} /></g>)}
    </g>
  ),
  // 4 kama: a man reaching through the first gate for more
  ({t, k}) => (
    <g>
      <g transform="translate(680 1300) scale(0.85)"><Gate k={k(0, 2)} label="काम" /></g>
      <g transform={`translate(${300 + 80 * k(0.6)} ${FLOOR}) scale(0.78)`}><Shadow><Common t={t} arm={0.9} /></Shadow></g>
      {[0, 1, 2].map((i) => <rect key={i} x={620 + i * 50} y={1010 - 40 * i * k(1, 3)} width="40" height="40" rx="6" fill={['#f4c542', '#e8582a', '#3a8fd6'][i]} opacity={k(1 + i * 0.4)} />)}
    </g>
  ),
  // 5 krodha: fire between two people
  ({t, k}) => (
    <g>
      <g transform="translate(540 880) scale(0.6)"><Gate k={0.8} label="क्रोध" /></g>
      <g transform={`translate(540 ${FLOOR - 10}) scale(${0.4 + 0.5 * k(0.4, 1.4)})`}><Agni t={t} /></g>
      <g transform={`translate(${250 - 40 * k(1.6, 3)} ${FLOOR}) scale(0.7)`}><Shadow><Common t={t} arm={0.6} /></Shadow></g>
      <g transform={`translate(${830 + 40 * k(1.6, 3)} ${FLOOR}) scale(-0.7 0.7)`}><Shadow><Common t={t} c="#2a5aa8" arm={0.6} /></Shadow></g>
    </g>
  ),
  // new 6: mid-story share ask: the two people after anger, apart, the fire low
  ({t, k}) => (
    <g>
      <g transform="translate(540 880) scale(0.6)"><Gate k={0.8} label="क्रोध" /></g>
      <g transform={`translate(540 ${FLOOR - 10}) scale(0.5)`}><Agni t={t} /></g>
      <g transform={`translate(210 ${FLOOR}) scale(-0.7 0.7)`}><Shadow><Common t={t} arm={0} /></Shadow></g>
      <g transform={`translate(870 ${FLOOR}) scale(0.7)`}><Shadow><Common t={t} c="#2a5aa8" arm={0} /></Shadow></g>
    </g>
  ),
  // 6 lobha: a man on a pile of gold, still reaching
  ({t, k}) => (
    <g>
      <g transform="translate(780 1260) scale(0.6)"><Gate k={0.8} label="लोभ" /></g>
      <Coins n={Math.round(3 + 10 * k(0, 3))} x={300} y={1420} />
      <Coins n={Math.round(2 + 6 * k(0, 3))} x={420} y={1420} />
      <g transform={`translate(540 ${FLOOR}) scale(0.72)`}><Shadow><Common t={t} c="#e0892f" arm={0.9} /></Shadow></g>
    </g>
  ),
  // 7 destroyers of the self: the man fades behind dark gates
  ({t, k}) => (
    <g>
      <Three y={1250} s={0.62} open={[1, 1, 1]} />
      <g transform={`translate(540 ${FLOOR - 40}) scale(0.62)`} opacity={1 - 0.7 * k(0.6, 2.4)}><Common t={t} folded={1} /></g>
    </g>
  ),
  // 8 today, in our own mind: three small gates in a thought cloud
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR}) scale(0.82)`}><Shadow><Common t={t} folded={1} /></Shadow></g>
      <g opacity={k(2.4, 3.2)}>
        <ellipse cx="540" cy="640" rx="380" ry="150" fill="#fff" opacity="0.9" />
        <circle cx="620" cy="830" r="26" fill="#fff" opacity="0.9" /><circle cx="590" cy="880" r="16" fill="#fff" opacity="0.9" />
        <Three y={720} s={0.3} dx={190} labels={false} open={[0.7, 0.7, 0.7]} />
      </g>
    </g>
  ),
  // 9 today's tally
  ({t, k}) => (
    <g>
      <g transform="translate(540 760)"><Cal top="आज" num="?" /></g>
      <Three y={1300} s={0.5} labels />
      {[0, 1, 2].map((i) => <text key={i} x={240 + i * 300} y={1010} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="64" fill="#f5c542" stroke="#1d1124" strokeWidth="9" paintOrder="stroke" opacity={k(0.6 + i * 0.6, 1 + i * 0.6)}>{'|'.repeat(Math.max(0, Math.min(5, Math.floor((t - 44) * 1.2) + i)))}</text>)}
    </g>
  ),
  // 10 the Gita does not frighten: Krishna, the gates closing
  ({t, k}) => (
    <g>
      <Aura cx={220} cy={FLOOR - 420} r={300} />
      <g transform={`translate(200 ${FLOOR}) scale(0.7)`}><Shadow><Krishna t={t} arm={0.6} /></Shadow></g>
      {LAB.map((l, i) => <g key={l} transform={`translate(${470 + i * 210} 1260) scale(0.46)`}><Gate k={1 - k(1.5 + i * 0.6, 2.5 + i * 0.6)} label={l} /></g>)}
    </g>
  ),
  // 11 does good, reaches the highest goal: the man walks up into light
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={600} r={420} o={k(0, 2)} />
      <circle cx="540" cy="600" r={90 + 20 * Math.sin(t * 2)} fill="#fff6d0" opacity={0.8 * k(0, 2)} />
      <g transform={`translate(540 ${FLOOR - 120 * k(0.4)}) scale(${0.8 - 0.15 * k(0.4)})`}><Shadow><Common t={t} arm={0.9} /></Shadow></g>
    </g>
  ),
  // 12 lesson: close one gate a day
  ({t, k}) => (
    <g>
      <Three y={1280} s={0.62} open={[1 - k(1.2, 2), 1 - k(2.4, 3.2), 1 - k(3.6, 4.4)]} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${240 + i * 300} 920)`}><Tick o={k(2 + i * 1.2, 2.4 + i * 1.2)} /></g>)}
    </g>
  ),
  // 12 lesson: close one gate a day
  ({t, k}) => (
    <g>
      <Three y={1280} s={0.62} open={[1 - k(1.2, 2), 1 - k(2.4, 3.2), 1 - k(3.6, 4.4)]} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${240 + i * 300} 920)`}><Tick o={k(2 + i * 1.2, 2.4 + i * 1.2)} /></g>)}
    </g>
  ),
  // new 14: end share ask over the lesson picture (final picture)
  ({t, k}) => (
    <g>
      <Three y={1280} s={0.62} open={[1 - 1, 1 - 1, 1 - 1]} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${240 + i * 300} 920)`}><Tick o={1} /></g>)}
    </g>
  ),
  // 13 CTA
  ({t}) => <g><Three y={FLOOR - 20} s={0.36} dx={220} open={[0.5, 0.5, 0.5]} /></g>,
  // 13 CTA
  ({t}) => <g><Three y={FLOOR - 20} s={0.36} dx={220} open={[0.5, 0.5, 0.5]} /></g>,
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'rnarak2', bubble: {line: 6, text: 'ये उसे भेजिए', y: 400}, options: ['काम', 'क्रोध', 'लोभ']});

const Thumb = () => (
  <Cover sky={EMBER} title="नरक के 3 दरवाज़े?" pill="गीता 16.21" pillColor="#a3241a">
    <Three y={1250} s={0.82} dx={320} open={[0.9, 0.9, 0.9]} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="RNARAK2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="RNARAK2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
