// "रात 2 बजे सोए, फिर भी ब्रह्म मुहूर्त?" Instagram-native test reel 5, Thu 7 Jan 2027 13:00 IST. Puppet-stage format.
// Sources: Manusmriti 4.92 (wake in brahma muhurta); brahma muhurta ~1.5 h before sunrise = tradition; Gita 6.16 named, not quoted.
// Script: teams/yugyogii/episodes/ig-muhurt/lines.json.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Halo, Royal, Krishna, Arjuna, Lady, Common, Rishi, Book, Temple, House, Agni, Medal, Tick, Cross, SunGod, Q, Arrow, Lotus, Leaf, Cloud} from './kit.jsx';
import TIMING from './imuhurt.timing.json';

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
const Diya = ({x, y, s = 0.2, t}) => <g transform={`translate(${x} ${y})`}><Agni t={t} s={s} /></g>;
const Drop = ({x, y, s = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -70 C 30 -30 46 0 46 22 A 46 46 0 0 1 -46 22 C -46 0 -30 -30 0 -70Z" fill="#5aa8e0" stroke="#2a5a8a" strokeWidth="5" />;
const BookL = ({x = 540, y = 860, s = 1.4, label, o = 1, t}) => (
  <g opacity={o}><g transform={`translate(${x} ${y}) scale(${s})`}><Book glow={1} /></g>{label && <Tx x={x} y={y + 210 * s / 1.4} s={60} c="#f5c542">{label}</Tx>}</g>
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

const Clock = ({x = 540, y = 820, r = 190, h = 5, m = 0, o = 1, label}) => {
  const ha = (h % 12 + m / 60) * 30, ma = m * 6;
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#fff7e6" stroke="#7a1d12" strokeWidth={10} />
      {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 ${-r + 14} V ${-r + 40}`} stroke="#2b1a10" strokeWidth={8} />)}
      <path transform={`rotate(${ha})`} d={`M0 0 V ${-r * 0.5}`} stroke="#2b1a10" strokeWidth={14} strokeLinecap="round" />
      <path transform={`rotate(${ma})`} d={`M0 0 V ${-r * 0.78}`} stroke="#7a1d12" strokeWidth={9} strokeLinecap="round" />
      <circle r={14} fill="#2b1a10" />
      {label && <Tx x={0} y={r + 80} s={56}>{label}</Tx>}
    </g>
  );
};
const Bed = ({x = 540, y = FLOOR, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-260} y={-120} width={520} height={90} rx={20} fill="#8a5a3a" /><rect x={-250} y={-150} width={500} height={50} rx={22} fill="#f4f1e8" /><rect x={-250} y={-180} width={120} height={50} rx={20} fill="#fff" /><path d="M-260 -30 V 0 M260 -30 V 0" stroke="#5a3a2a" strokeWidth={16} /></g>
);
const BEATS = beatsOf([
  [[['ब्रह्म मुहूर्त ज़रूरी?', 0], ['शास्त्र की एक शर्त', 1.6]], ['Slept at 2 a.m. ', {k: 'Still rise in brahma muhurta'}, '?']],
  [[['पापा सही, पर...', 0.3]], ['The texts side with dad, ', {k: 'but with one condition'}, '.']],
  [[['मनुस्मृति 4.92', 0]], ['Manusmriti says: ', {k: 'wake in brahma muhurta'}, '.']],
  [[['जागो, और सोचो', 0.4]], ['Wake, and think about ', {k: 'the day’s dharma and work'}, '.']],
  [[['सूर्योदय से ~1.5 घंटा पहले', 0.4]], ['In tradition, brahma muhurta is ', {k: 'about an hour and a half before sunrise'}, '.']],
  [[['पापा सही', 0.3]], ['So rising early is ', {k: 'an old teaching'}, '. Dad is right.']],
  [[['गीता अध्याय 6', 0.3]], ['But in Gita chapter 6, Krishna says ', {k: 'one who stays awake too much'}, ' cannot hold yoga.']],
  [[['दो अतियाँ एक साथ', 0.4]], ['Awake till 2, up at 5: ', {k: 'two extremes at once'}, '.']],
  [[['बेटा भी सही', 0.3], ['जल्दी सोना पहले', 2.4]], ['Rising early ', {k: 'starts with sleeping early'}, '.']],
  [[['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['Who wakes first in your home? ', {k: 'One word'}, '.']],
]);
const SKY = (L) => [[0, ...NIGHT], [L[2], '#1a1440', '#3a3a7a', '#7a6ab0'], [L[4], ...DAWN], [L[5], ...GOLD], [L[6], ...DUSK], [L[8], ...DAWN], [L[9], ...NIGHT]];

const scenes = [
  // 0 hook: the argument at night
  ({t}) => (
    <g>
      <Pair A={DAD} B={SON} t={t} />
      <Bub y={470} who="पापा" lines={['ब्रह्म मुहूर्त में उठो,', 'सुबह 5 बजे!']} />
      <Bub y={720} who="बेटा" lines={['पापा, रात 2 बजे सोया था!']} b="#2a5aa8" left={false} />
    </g>
  ),
  // 1 one condition
  ({t, k}) => (<g><At x={300} s={0.75}><DAD t={t} arm={0.7} /></At><g transform="translate(300 700)"><Tick o={k(0.3, 0.9)} /></g><Tx x={760} y={860} s={150} c="#f5c542" o={k(1, 1.6)}>1</Tx><Tx x={760} y={960} s={52} o={k(1, 1.6)}>शर्त</Tx></g>),
  // 2 the book and a rishi at dawn
  ({t, k}) => (<g><BookL label="मनुस्मृति 4.92" o={k(0, 0.8)} /><At x={220} s={0.6}><Rishi t={t} folded={1} /></At></g>),
  // 3 wake and think: rishi meditating under stars
  ({t, k}) => (<g>{[[200, 560], [420, 500], [700, 540], [900, 620], [330, 680]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7 + 3 * Math.sin(t * 3 + i)} fill="#fff6c8" />)}<Aura cx={540} cy={FLOOR - 300} r={300} o={k(0, 1.4)} /><At x={540} s={0.8}><Rishi t={t} folded={1} /></At></g>),
  // 4 about 1.5 hours before sunrise
  ({t, k}) => (<g><Clock y={760} h={4} m={30} label="सूर्योदय से ~1.5 घंटा पहले" /><g transform={`translate(860 ${1250 - 90 * k(0.6, 2.4)})`}><SunGod t={t} r={70} /></g></g>),
  // 5 dad is right
  ({t, k}) => (<g><g transform="translate(300 900)"><SunGod t={t} r={90} glow={0.6} /></g><At x={720} s={0.82}><DAD t={t} folded={1} /></At><g transform="translate(720 720)"><Tick o={k(0.4, 1)} /></g></g>),
  // 6 Krishna, chapter 6
  ({t, k}) => (<g><g transform="translate(540 915)"><Halo r={110} t={t} o={k(0, 1)} /></g><KR t={t} s={0.88} /></g>),
  // 7 two clocks: 2 a.m. and 5 a.m.
  ({t, k}) => (<g><Clock x={290} y={800} r={150} h={2} label="रात 2" o={k(0, 0.6)} /><Clock x={790} y={800} r={150} h={5} label="सुबह 5" o={k(1, 1.6)} /><Tx x={540} y={1180} s={60} c="#ffb4a8" o={k(2, 2.6)}>दो अतियाँ</Tx></g>),
  // 8 the son goes to bed early
  ({t, k}) => (<g><Clock x={780} y={640} r={120} h={10} label="रात 10" o={k(1.6, 2.2)} /><Bed x={420} y={FLOOR - 20} s={1} /><circle cx={235} cy={FLOOR - 225} r={44} fill="#d9a77a" /><path d="M215 1215 q 10 6 20 0 M245 1215 q 10 6 20 0" stroke="#2b1a10" strokeWidth={5} fill="none" /><rect x={268} y={FLOOR - 200} width={392} height={60} rx={24} fill="#2a5aa8" /><Tx x={330} y={1100 - 20 * Math.sin(t * 2)} s={54} c="#bfe6ff" o={k(0.4, 1)}>Z z</Tx><g transform="translate(420 1060)"><Tick o={k(2.6, 3.2)} /></g></g>),
  // 9 CTA
  ({t}) => (<g><Pair A={DAD} B={SON} t={t} gap={270} s={0.66} /><g transform="translate(540 820)"><Q t={t} s={0.8} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'imuhurt'});

const Thumb = () => (
  <Cover sky={NIGHT} title="ब्रह्म मुहूर्त ज़रूरी?" pill="शास्त्र की एक शर्त">
    <Pair A={DAD} B={SON} t={0.3} gap={250} s={0.72} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="IMUHURT" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="IMUHURTThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
