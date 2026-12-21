// "कड़ा उपवास, बड़ा पुण्य?" Instagram-native test reel 4, Wed 6 Jan 2027 13:00 IST. Puppet-stage format.
// Source: Bhagavad Gita 6.16-17 (not for one who eats too much or not at all; balanced food, rest and waking). Phalahar = tradition.
// Script: teams/yugyogii/episodes/ig-vrat/lines.json.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Halo, Royal, Krishna, Arjuna, Lady, Common, Rishi, Book, Temple, House, Agni, Medal, Tick, Cross, SunGod, Q, Arrow, Lotus, Leaf, Cloud} from './kit.jsx';
import TIMING from './ivrat.timing.json';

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

const Plate = ({x, y, s = 1, items = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={150} ry={46} fill="#c9a24a" stroke="#8a6a2a" strokeWidth={6} />
    <ellipse rx={118} ry={32} fill="#e8d6a0" />
    {[[-60, -18, '#e86a8c'], [0, -26, '#f5c542'], [60, -18, '#6e9e5a'], [-25, -6, '#e0892f'], [30, -8, '#c43c3c']].slice(0, items).map(([cx, cy, c], i) => <circle key={i} cx={cx} cy={cy} r={24} fill={c} />)}
  </g>
);
const Scale = ({tilt = 0}) => (
  <g transform="translate(540 760)">
    <path d="M0 0 V 420" stroke="#8a6a2a" strokeWidth={14} /><path d="M-90 420 H 90" stroke="#8a6a2a" strokeWidth={16} />
    <g transform={`rotate(${tilt})`}>
      <path d="M-300 0 H 300" stroke="#c9a24a" strokeWidth={12} />
      <path d="M-300 0 l -70 160 h 140Z M300 0 l -70 160 h 140Z" fill="none" stroke="#c9a24a" strokeWidth={5} />
    </g>
  </g>
);
const BEATS = beatsOf([
  [[['कड़ा व्रत = बड़ा पुण्य?', 0], ['गीता 6.16', 1.6]], ['The harder the fast, ', {k: 'the bigger the merit'}, '?']],
  [[['कृष्ण साफ़ बोलते हैं', 0.3]], ['In the Gita, Shri Krishna ', {k: 'speaks very clearly'}, ' on this.']],
  [[['गीता 6.16', 0]], ['Yoga is not for one who ', {k: 'eats too much, nor one who eats nothing'}, '.']],
  [[['न बहुत खाना, न बिल्कुल नहीं', 0.4]], ['Practice fails for ', {k: 'the one who overeats'}, ', and for the one who does not eat at all.']],
  [[['गीता 6.17', 0], ['संतुलन = दुख का अंत', 1.6]], ['Balanced food, sleep and waking: ', {k: 'that yoga ends sorrow'}, '.']],
  [[['बेटी सही', 0.3]], ['So the daughter’s worry ', {k: 'stands with the Gita'}, '.']],
  [[['माँ भी सही', 0.3]], ['But mother is right too: a vrat ', {k: 'trains the mind'}, ', and the resolve matters.']],
  [[['व्रत हाँ, अति नहीं', 0.4]], ['The Gita does not forbid the vrat. ', {k: 'It forbids the extreme'}, '.']],
  [[['फलाहार भी व्रत', 0.4], ['पहले डॉक्टर से पूछें', 3.2]], ['In tradition, ', {k: 'a fruit-only vrat is a full vrat'}, '. Unwell? Ask a doctor first.']],
  [[['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['Who keeps the strictest fast at home? ', {k: 'One word'}, '.']],
]);
const SKY = (L) => [[0, ...DAWN], [L[2], ...GOLD], [L[5], ...DAY], [L[7], ...GOLD], [L[8], ...DUSK], [L[9], ...NIGHT]];

const scenes = [
  // 0 hook: the argument
  ({t}) => (
    <g>
      <Pair A={MOM} B={GIRL} t={t} fa={1} />
      <Bub y={470} who="माँ" lines={['आज निर्जल व्रत रखूँगी,', 'पानी भी नहीं!']} />
      <Bub y={720} who="बेटी" lines={['माँ, आपकी तबीयत?']} b="#2a5aa8" left={false} />
    </g>
  ),
  // 1 Krishna
  ({t, k}) => (<g><g transform="translate(540 915)"><Halo r={110} t={t} o={k(0, 1)} /></g><KR t={t} s={0.88} /></g>),
  // 2 the book
  ({t, k}) => (<g><BookL label="गीता 6.16" o={k(0, 0.8)} /><At x={850} s={0.6} flip><Arjuna t={t} folded={1} /></At></g>),
  // 3 a heaped plate (cross) and an empty plate (cross)
  ({t, k}) => (<g><Plate x={300} y={860} s={1.1} items={5} /><g transform="translate(300 720)"><Cross o={k(0.6, 1.2)} /></g><Plate x={780} y={860} s={1.1} items={0} /><g transform="translate(780 720)"><Cross o={k(2, 2.6)} /></g></g>),
  // 4 balance: the scale levels
  ({t, k}) => (<g><Scale tilt={-14 * (1 - k(0.3, 2.2))} /><g transform="translate(540 600)"><SunGod t={t} r={60} glow={k(1.6, 2.6)} /></g></g>),
  // 5 the daughter is right
  ({t, k}) => (<g><At x={540} s={0.85}><GIRL t={t} /></At><g transform="translate(700 760)"><Tick o={k(0.5, 1.1)} /></g></g>),
  // 6 the mother too: resolve
  ({t, k}) => (<g><Aura cx={540} cy={FLOOR - 320} r={320} o={k(0, 1.4)} /><At x={540} s={0.85}><MOM t={t} folded={1} /></At><Diya x={760} y={FLOOR - 20} t={t} /><g transform="translate(700 760)"><Tick o={k(1.6, 2.2)} /></g></g>),
  // 7 yes to vrat, no to extremes
  ({t, k}) => (<g><Tx x={300} y={760} s={64} c="#f5c542" o={k(0, 0.6)}>व्रत</Tx><g transform="translate(300 860)"><Tick o={k(0.4, 1)} /></g><Tx x={780} y={760} s={64} c="#ffb4a8" o={k(1.4, 2)}>अति</Tx><g transform="translate(780 860)"><Cross o={k(1.8, 2.4)} /></g></g>),
  // 8 a fruit plate, and the doctor line
  ({t, k}) => (<g><Plate x={540} y={900} s={1.4} items={5} /><Aura cx={540} cy={880} r={260} o={k(0, 1)} /><Tx x={540} y={1150} s={50} o={k(3.2, 3.8)}>पहले डॉक्टर से पूछें</Tx></g>),
  // 9 CTA
  ({t}) => (<g><Pair A={MOM} B={GIRL} t={t} gap={270} s={0.66} /><g transform="translate(540 820)"><Q t={t} s={0.8} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ivrat'});

const Thumb = () => (
  <Cover sky={DAWN} title="कड़ा व्रत = बड़ा पुण्य?" pill="गीता 6.16 का जवाब">
    <Pair A={MOM} B={GIRL} t={0.3} gap={250} s={0.72} fa={1} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="IVRAT" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="IVRATThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
