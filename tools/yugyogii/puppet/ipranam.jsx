// "पैर छूना ज़रूरी है, या नमस्ते काफ़ी?" Instagram-native test reel 3, Tue 5 Jan 2027 13:00 IST. Puppet-stage format.
// Source: Manusmriti 2.121 (abhivadana and upaseva of elders; the four gains are the text's own claim).
// Script: teams/yugyogii/episodes/ig-pranam/lines.json.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Halo, Royal, Krishna, Arjuna, Lady, Common, Rishi, Book, Temple, House, Agni, Medal, Tick, Cross, SunGod, Q, Arrow, Lotus, Leaf, Cloud} from './kit.jsx';
import TIMING from './ipranam.timing.json';

// shared by the Instagram-native test (audit fix 6): a family argument as chat bubbles at frame 0, answered from scripture
const Tx = ({x, y, s = 52, c = '#fff', o = 1, children}) => (
  <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={s} fill={c} stroke="#1d1124" strokeWidth={s / 7} paintOrder="stroke">{children}</text>
);
const Bub = ({x = 540, y, w = 900, who, lines, o = 1, b = '#7a1d12', left = true}) => {
  const h = 74 + lines.length * 62;
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={0} width={w} height={h} rx={34} fill="#fff7e6" stroke={b} strokeWidth={6} />
      <path d={left ? `M${-w / 2 + 70} ${h - 3} l 10 46 l 40 -46Z` : `M${w / 2 - 70} ${h - 3} l -10 46 l -40 -46Z`} fill="#fff7e6" stroke={b} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-w / 2 + 60} y={h - 9} width={70} height={12} fill="#fff7e6" />
      <text x={-w / 2 + 38} y={48} fontFamily="Poppins" fontWeight="800" fontSize={34} fill={b}>{who}</text>
      {lines.map((l, i) => <text key={i} x={-w / 2 + 38} y={110 + i * 62} fontFamily="Poppins" fontWeight="800" fontSize={52} fill="#2b1a10">{l}</text>)}
    </g>
  );
};
const SON = (p) => <Common c="#2a5aa8" {...p} />;
const MOM = (p) => <Lady {...p} />;
const DAD = (p) => <Common c="#6a9e5a" beard="dark" {...p} />;
const GIRL = (p) => <Royal skin="#e6b98f" robe="#e0892f" dhoti="#f4f1e8" trim="#c43c3c" crown="queen" braid {...p} />;
const NANI = (p) => <Royal skin="#d9a77a" robe="#f4f1e8" dhoti="#f4f1e8" trim="#c9a24a" crown="veil" {...p} />;
const At = ({x, s = 0.8, flip, o = 1, children}) => <g opacity={o} transform={`translate(${x} ${FLOOR}) scale(${flip ? -s : s} ${s})`}><Shadow>{children}</Shadow></g>;
const Pair = ({A, B, t, gap = 250, s = 0.78, fa = 0, fb = 0}) => (
  <g><At x={540 - gap} s={s}><A t={t} folded={fa} /></At><At x={540 + gap} s={s} flip><B t={t} folded={fb} /></At></g>
);
const KR = ({x = 540, s = 0.85, t, o = 1}) => (
  <g opacity={o}><Aura cx={x} cy={FLOOR - 420 * s} r={330 * s + 60} /><At x={x} s={s}><Krishna t={t} arm={0.6} /></At></g>
);
const Diya = ({x, y, s = 0.32, t}) => <g transform={`translate(${x} ${y})`}><Agni t={t} s={s} /></g>;
const Drop = ({x, y, s = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -70 C 30 -30 46 0 46 22 A 46 46 0 0 1 -46 22 C -46 0 -30 -30 0 -70Z" fill="#5aa8e0" stroke="#2a5a8a" strokeWidth="5" />;
const BookL = ({x = 540, y = 860, s = 1.4, label, o = 1, t}) => (
  <g opacity={o}><g transform={`translate(${x} ${y}) scale(${s})`}><Book glow={1} /></g>{label && <Tx x={x} y={y + 150 * s / 1.4} s={60} c="#f5c542">{label}</Tx>}</g>
);
const DAWN = ['#3a2a5a', '#c0708a', '#f6c89a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const NIGHT = ['#241a52', '#5a4598', '#a88bd6'];
const beatsOf = (rows) => (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  return rows.map(([pills, cap], i) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap}));
};

const FOUR = [['आयु', '#e0892f'], ['विद्या', '#2a5aa8'], ['यश', '#c9a24a'], ['बल', '#c43c3c']];
const BEATS = beatsOf([
  [[['पैर छूना ज़रूरी?', 0], ['मनुस्मृति 2.121', 1.6]], ['Must you touch elders’ feet, or is ', {k: 'a namaste enough'}, '?']],
  [[['जवाब: 4 चीज़ें', 0.3]], ['Manusmriti answers with ', {k: 'four things'}, '.']],
  [[['मनुस्मृति 2.121', 0]], ['One who greets and serves elders: ', {k: 'four things grow for him'}, '.']],
  [[['आयु • विद्या • यश • बल', 0.6]], ['So says the text: ', {k: 'life, learning, fame and strength'}, '.']],
  [[['दादी सही', 0.3]], ['So grandma is right: bowing to elders is ', {k: 'a very old teaching'}, '.']],
  [[['शब्द: अभिवादन', 0.3]], ['But the word is abhivadana, ', {k: 'a respectful greeting'}, '. No rule about feet.']],
  [[['दूसरा शब्द: सेवा', 0.3]], ['The second word is service. ', {k: 'Touched the feet but did not listen'}, '? Only half done.']],
  [[['बेटा भी सही', 0.3]], ['So the son is not wrong: ', {k: 'a heartfelt namaste is abhivadana too'}, '.']],
  [[['मन का झुकना', 0.4]], ['What matters is ', {k: 'the mind that bows'}, '. Where the hands go comes after.']],
  [[['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['How do you greet elders at home? ', {k: 'One word'}, '.']],
]);
const SKY = (L) => [[0, ...DAWN], [L[2], ...GOLD], [L[4], ...DAY], [L[6], ...DUSK], [L[7], ...GOLD], [L[9], ...NIGHT]];

const scenes = [
  // 0 hook: the argument
  ({t}) => (
    <g>
      <Pair A={SON} B={NANI} t={t} />
      <Bub y={470} who="बेटा" lines={['पैर छूना ज़रूरी है?', 'नमस्ते काफ़ी है!']} />
      <Bub y={720} who="दादी" lines={['आशीर्वाद ऐसे नहीं मिलता!']} b="#2f6a2a" left={false} />
    </g>
  ),
  // 1 four closed boxes
  ({t, k}) => (<g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${210 + i * 220} 820)`} opacity={k(i * 0.3, i * 0.3 + 0.5)}><rect x={-80} y={-80} width={160} height={160} rx={20} fill="#4a3a5a" stroke="#f5c542" strokeWidth={6} /><Tx x={0} y={26} s={90} c="#f5c542">?</Tx></g>)}</g>),
  // 2 the book and a rishi
  ({t, k}) => (<g><BookL label="मनुस्मृति 2.121" o={k(0, 0.8)} /><At x={850} s={0.62}><Rishi t={t} arm={0.7} /></At></g>),
  // 3 the four, opened
  ({t, k}) => (<g>{FOUR.map(([w, c], i) => <g key={w} transform={`translate(${210 + i * 220} 820)`} opacity={k(0.6 + i * 0.5, 1.1 + i * 0.5)}><rect x={-90} y={-90} width={180} height={180} rx={24} fill={c} stroke="#fff7e6" strokeWidth={6} /><Tx x={0} y={22} s={56}>{w}</Tx></g>)}</g>),
  // 4 grandma right: the son bows
  ({t, k}) => (<g><At x={700} s={0.8} flip><NANI t={t} arm={0.6} /></At><g transform={`translate(380 ${FLOOR}) scale(0.78) rotate(${-28 * k(0.2, 1.2)} 0 -300)`}><Shadow><SON t={t} folded={1} /></Shadow></g><g transform="translate(700 700)"><Tick o={k(1, 1.6)} /></g></g>),
  // 5 the word abhivadana
  ({t, k}) => (<g><g transform="translate(540 820)" opacity={k(0, 0.8)}><rect x={-330} y={-110} width={660} height={190} rx={30} fill="#fff7e6" stroke="#c9a24a" strokeWidth={8} /><text x={0} y={20} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={96} fill="#7a1d12">अभिवादन</text></g><Tx x={540} y={1060} s={54} o={k(1, 1.8)}>= आदर से प्रणाम</Tx></g>),
  // 6 the word seva: feet touched, ears closed
  ({t, k}) => (<g><g transform="translate(540 660)" opacity={k(0, 0.8)}><rect x={-230} y={-90} width={460} height={160} rx={30} fill="#fff7e6" stroke="#c9a24a" strokeWidth={8} /><text x={0} y={20} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={90} fill="#2f6a2a">सेवा</text></g><Pair A={SON} B={NANI} t={t} gap={220} s={0.6} /><g transform="translate(540 1000)"><Cross o={k(2, 2.6)} /></g></g>),
  // 7 namaste from the heart
  ({t, k}) => (<g><At x={540} s={0.85}><SON t={t} folded={1} /></At><circle cx={540} cy={FLOOR - 0.85 * 420} r={46 + 6 * Math.sin(t * 4)} fill="#f5c542" opacity={k(0.6, 1.2)} /><Aura cx={540} cy={FLOOR - 360} r={300} o={k(0.6, 1.6)} /></g>),
  // 8 the mind bows: lotus and a bowed pair
  ({t, k}) => (<g><g transform="translate(540 760)"><Lotus s={1.3 + 0.1 * k(0, 2)} /></g><Pair A={SON} B={NANI} t={t} gap={260} s={0.6} fa={1} /></g>),
  // 9 CTA
  ({t}) => (<g><Pair A={SON} B={NANI} t={t} gap={270} s={0.66} /><g transform="translate(540 820)"><Q t={t} s={0.8} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ipranam'});

const Thumb = () => (
  <Cover sky={DAWN} title="पैर छूना ज़रूरी?" pill="मनुस्मृति का जवाब">
    <Pair A={SON} B={NANI} t={0.3} gap={250} s={0.72} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="IPRANAM" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="IPRANAMThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
