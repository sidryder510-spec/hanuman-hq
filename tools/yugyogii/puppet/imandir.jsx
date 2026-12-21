// "भगवान हर जगह हैं, तो मंदिर क्यों?" Instagram-native test reel 1, Sun 3 Jan 2027 13:00 IST. Puppet-stage format.
// Sources: Bhagavad Gita 18.61 (the Lord dwells in the heart of all beings), 9.26 (a leaf, flower, fruit or water offered with love).
// Script: teams/yugyogii/episodes/ig-mandir/lines.json.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Halo, Royal, Krishna, Arjuna, Lady, Common, Rishi, Book, Temple, House, Agni, Medal, Tick, Cross, SunGod, Q, Arrow, Lotus, Leaf, Cloud} from './kit.jsx';
import TIMING from './imandir.timing.json';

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

const BEATS = beatsOf([
  [[['मंदिर क्यों जाएँ?', 0], ['गीता: दोनों सही', 1.6]], ['God is everywhere, so ', {k: 'why go to a temple'}, '?']],
  [[['बेटा भी सही, माँ भी', 0.3]], ['In this argument the Gita says ', {k: 'the son is right, and so is the mother'}, '.']],
  [[['गीता 18.61', 0]], ['Shri Krishna says: ', {k: 'the Lord dwells in the heart of every being'}, '.']],
  [[['भगवान हृदय में', 0.3]], ['So God lives in every heart. ', {k: 'You need not go anywhere'}, ' to find Him.']],
  [[['गीता 9.26', 0], ['पत्ता, फूल, जल', 1.4]], ['Yet in the same Gita: ', {k: 'a leaf, a flower, a little water'}, ' given with love, I accept.']],
  [[['मंदिर = रुकने की जगह', 0.4]], ['A temple is where we ', {k: 'stop and give that love'}, '.']],
  [[['हमें रुकना चाहिए', 0.4]], ['God does not need the temple. ', {k: 'We need that pause'}, '.']],
  [[['घर में एक दिया', 0.6]], ['On days you cannot go, ', {k: 'light a diya at home'}, '. The God of the heart is there.']],
  [[['कमेंट कीजिए', 0], ['फ़ॉलो कीजिए', 0.8]], ['Who is right in your home, ', {k: 'son or mother'}, '? One word.']],
]);
const SKY = (L) => [[0, ...DAWN], [L[2], ...GOLD], [L[4], ...DAY], [L[5], ...GOLD], [L[7], ...DUSK], [L[8], ...NIGHT]];

const scenes = [
  // 0 hook: the argument at home, as chat
  ({t}) => (
    <g>
      <g transform={`translate(540 ${FLOOR - 40}) scale(0.9)`} opacity="0.55"><House w={760} h={420} c="#d9b07a" /></g>
      <Pair A={SON} B={MOM} t={t} />
      <Bub y={470} who="बेटा" lines={['भगवान तो हर जगह हैं,', 'फिर मंदिर क्यों जाएँ?']} />
      <Bub y={720} who="माँ" lines={['बहस मत करो, चलो!']} b="#2f6a2a" left={false} />
    </g>
  ),
  // 1 both right: two ticks
  ({t, k}) => (
    <g><Pair A={SON} B={MOM} t={t} gap={240} /><g transform="translate(300 760)"><Tick o={k(0.4, 1)} /></g><g transform="translate(780 760)"><Tick o={k(1.6, 2.2)} /></g><Tx x={540} y={640} s={70} c="#f5c542" o={k(0.8, 1.6)}>दोनों सही?</Tx></g>
  ),
  // 2 Krishna speaks
  ({t, k}) => (<g><g transform="translate(540 905)"><Halo r={110} t={t} o={k(0, 1)} /></g><KR t={t} s={0.9} /></g>),
  // 3 a light in every heart
  ({t, k}) => (
    <g>
      {[[230, SON], [540, MOM], [850, DAD]].map(([x, P], i) => (
        <g key={x} opacity={k(i * 0.5, i * 0.5 + 0.6)}>
          <At x={x} s={0.6}><P t={t} folded={1} /></At>
          <circle cx={x} cy={FLOOR - 0.6 * 420} r={34 + 6 * Math.sin(t * 4 + i)} fill="#f5c542" />
          <circle cx={x} cy={FLOOR - 0.6 * 420} r={90} fill="url(#aura)" />
        </g>
      ))}
    </g>
  ),
  // 4 a leaf, a flower, water, offered to Krishna
  ({t, k}) => (
    <g>
      <KR x={760} s={0.7} t={t} />
      <g transform="translate(250 640) rotate(-20)" opacity={k(0.6, 1.1)}><path d="M0 90 C -80 40 -90 -50 0 -110 C 90 -50 80 40 0 90Z" fill="#4f9a45" stroke="#2f6a2a" strokeWidth="6" /><path d="M0 90 V -100" stroke="#2f6a2a" strokeWidth="5" /></g>
      <g transform="translate(250 900)" opacity={k(1.6, 2.1)}><Lotus s={0.8} /></g>
      <g opacity={k(2.6, 3.1)}><Drop x={250} y={1140} s={1.1} /></g>
      <Arrow x1={360} y1={900} x2={560} y2={900} o={k(3.2, 3.8)} />
    </g>
  ),
  // 5 the temple: where we stop and give
  ({t, k}) => (
    <g><g transform={`translate(540 ${FLOOR - 60}) scale(${1.15 + 0.08 * k(0, 2)})`}><Temple t={t} /></g><At x={540} s={0.5}><MOM t={t} folded={1} /></At></g>
  ),
  // 6 we need the pause: the son sits still, a calm glow
  ({t, k}) => (<g><Aura cx={540} cy={FLOOR - 300} r={360} o={k(0, 1.5)} /><At x={540} s={0.85}><SON t={t} folded={1} /></At><Tx x={540} y={560} s={64} c="#f5c542" o={k(0.6, 1.4)}>रुकिए, प्रेम दीजिए</Tx></g>),
  // 7 a diya at home
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR}) scale(1.3)`}><House w={420} h={360} c="#e8c48a" t={t} /></g>
      <Diya x={540} y={FLOOR - 30} s={0.2 + 0.04 * k(0, 1.5)} t={t} />
      <Aura cx={540} cy={FLOOR - 160} r={300} o={k(0.4, 1.6)} />
    </g>
  ),
  // 8 CTA: son, mother, and the question
  ({t}) => (<g><Pair A={SON} B={MOM} t={t} gap={270} s={0.66} /><g transform="translate(540 820)"><Q t={t} s={0.8} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'imandir'});

const Thumb = () => (
  <Cover sky={DAWN} title="मंदिर क्यों जाएँ?" pill="गीता: दोनों सही">
    <g transform={`translate(540 ${FLOOR - 40}) scale(0.9)`} opacity="0.5"><House w={760} h={420} c="#d9b07a" /></g>
    <Pair A={SON} B={MOM} t={0.3} gap={250} s={0.72} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="IMANDIR" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="IMANDIRThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
