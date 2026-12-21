// "गुस्से में बोल दिया, तो क्या हुआ?" Instagram-native test reel 2, Mon 4 Jan 2027 13:00 IST. Puppet-stage format.
// Source: Bhagavad Gita 2.62-63 (the chain: dwelling on things, attachment, desire, anger, delusion, loss of memory, loss of
// understanding, ruin). Script: teams/yugyogii/episodes/ig-krodh/lines.json.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Halo, Royal, Krishna, Arjuna, Lady, Common, Rishi, Book, Temple, House, Agni, Medal, Tick, Cross, SunGod, Q, Arrow, Lotus, Leaf, Cloud} from './kit.jsx';
import TIMING from './ikrodh.timing.json';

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

const STEPS = ['सोचना', 'लगाव', 'चाह', 'गुस्सा', 'धुंध', 'भूल', 'समझ गई', 'पतन'];
const Stair = ({lit, t, o = 1, hot = -1}) => (
  <g opacity={o}>
    {STEPS.map((s, i) => {
      const x = 170 + i * 105, y = 560 + i * 92, on = i < lit;
      return (
        <g key={s}>
          <rect x={x - 60} y={y} width={150} height={70} rx={10} fill={i === hot ? '#c43c3c' : on ? '#f5c542' : '#4a3a5a'} stroke="#1d1124" strokeWidth={5} />
          <text x={x + 15} y={y + 48} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={30} fill={on || i === hot ? '#1d1124' : '#d8cce8'}>{s}</text>
        </g>
      );
    })}
  </g>
);
const BEATS = beatsOf([
  [[['गुस्से में बोला?', 0], ['गीता की 8 सीढ़ियाँ', 1.6]], ['I said it in anger. ', {k: 'So what'}, '?']],
  [[['सीढ़ी नीचे जाती है', 0.4]], ['The Gita says anger is ', {k: 'the middle step of a ladder that goes down'}, '.']],
  [[['1 सोचना → 2 लगाव', 0.3]], ['Dwelling on a thing again and again ', {k: 'creates attachment'}, '.']],
  [[['3 चाह → 4 गुस्सा', 0.3]], ['Attachment wakes desire; desire unmet ', {k: 'becomes anger'}, '.']],
  [[['गीता 2.63', 0]], ['Then Krishna says: ', {k: 'from anger comes delusion'}, '.']],
  [[['5 धुंध → 6 भूल', 0.3]], ['Anger clouds the mind, ', {k: 'memory slips'}, ', and understanding goes.']],
  [[['8 पतन', 0.3]], ['And when understanding goes, ', {k: 'a person falls'}, '.']],
  [[['बेटी सही', 0.3]], ['So the daughter is right: angry words come ', {k: 'from that fog'}, '.']],
  [[['पापा भी ग़लत नहीं', 0.3], ['पहली सीढ़ी पर रुकें', 2.6]], ['Anger is human. The Gita asks us to ', {k: 'stop at the first step'}, '.']],
  [[['बोलने से पहले एक साँस', 0.4]], ['Next time, before you speak, ', {k: 'take one long breath'}, '.']],
  [[['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['Who gets angry first in your home? ', {k: 'One word'}, '.']],
]);
const SKY = (L) => [[0, ...DUSK], [L[1], ...GOLD], [L[4], '#3a1a2a', '#8a2a2a', '#e8582a'], [L[6], ...DUSK], [L[7], ...DAY], [L[9], ...GOLD], [L[10], ...NIGHT]];

const scenes = [
  // 0 hook: the argument
  ({t}) => (
    <g>
      <Pair A={DAD} B={GIRL} t={t} />
      <Bub y={470} who="पापा" lines={['गुस्से में बोल दिया,', 'तो क्या हुआ?']} />
      <Bub y={720} who="बेटी" lines={['पर बोले शब्द वापस नहीं आते!']} b="#2a5aa8" left={false} />
    </g>
  ),
  // 1 the ladder appears, all dark
  ({t, k}) => (<g><Stair lit={0} t={t} o={k(0, 0.8)} /><g transform="translate(860 560)"><Arrow x1={0} y1={0} x2={0} y2={300} o={k(1, 1.6)} /></g></g>),
  // 2 thinking -> attachment: the father keeps looking at something
  ({t, k}) => (<g><Stair lit={2} t={t} o={0.45} /><At x={300} s={0.75}><DAD t={t} /></At><g transform="translate(720 980)" opacity={k(0.4, 1)}><Q t={t} s={0.7} /></g></g>),
  // 3 desire -> anger: steps 3-4 light, anger red
  ({t, k}) => (<g><Stair lit={3} hot={3} t={t} /><Aura cx={485} cy={870} r={160} o={k(0.6, 1.4)} /></g>),
  // 4 Krishna speaks
  ({t, k}) => (<g><g transform="translate(540 915)"><Halo r={110} t={t} o={k(0, 1)} /></g><KR t={t} s={0.88} /></g>),
  // 5 fog, forgetting, understanding gone
  ({t, k}) => (
    <g>
      <Stair lit={7} t={t} o={0.5} />
      {[[300, 720], [560, 820], [780, 940], [420, 1040]].map(([x, y], i) => <Cloud key={i} x={x} y={y} s={1.3} t={t} />)}
      <rect x={0} y={420} width={W} height={1080} fill="#d8d0e0" opacity={0.35 * k(0.3, 2)} />
    </g>
  ),
  // 6 the fall: last step lit red
  ({t, k}) => (<g><Stair lit={7} hot={7} t={t} /><g transform={`translate(905 ${1150 + 60 * k(0.2, 1.4)})`}><Cross o={k(0.6, 1.2)} /></g></g>),
  // 7 the daughter is right
  ({t, k}) => (<g><At x={540} s={0.85}><GIRL t={t} /></At><g transform="translate(700 760)"><Tick o={k(0.5, 1.1)} /></g></g>),
  // 8 the father too: stop at step 1
  ({t, k}) => (<g><g transform="translate(330 820)"><rect x={-170} y={-75} width={340} height={150} rx={22} fill="#f5c542" stroke="#1d1124" strokeWidth={8} /><text x={0} y={28} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={72} fill="#1d1124">सोचना</text></g><Tx x={330} y={980} s={46}>पहली सीढ़ी</Tx><g transform="translate(470 720)"><Tick o={k(2.6, 3.2)} /></g><At x={780} s={0.72}><DAD t={t} folded={1} /></At></g>),
  // 9 one long breath
  ({t, k}) => {
    const b = 1 + 0.12 * Math.sin(t * 1.6);
    return (<g><circle cx={540} cy={800} r={180 * b} fill="none" stroke="#bfe6ff" strokeWidth={10} opacity={0.8} /><circle cx={540} cy={800} r={120 * b} fill="url(#aura)" /><At x={540} s={0.7}><DAD t={t} folded={1} /></At></g>);
  },
  // 10 CTA
  ({t}) => (<g><Pair A={DAD} B={GIRL} t={t} gap={270} s={0.66} /><g transform="translate(540 820)"><Q t={t} s={0.8} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ikrodh'});

const Thumb = () => (
  <Cover sky={DUSK} title="गुस्से में बोला?" pill="गीता की 8 सीढ़ियाँ">
    <Pair A={DAD} B={GIRL} t={0.3} gap={250} s={0.72} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="IKRODH" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="IKRODHThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
