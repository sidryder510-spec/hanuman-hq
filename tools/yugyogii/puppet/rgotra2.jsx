// "शादी से पहले गोत्र क्यों पूछा जाता है?" v2 — re-cut of rgotra.jsx (Sid 21 Dec: new rules till 26 Dec, shorter lesson).
// Same Charon take (episodes/remake-gotra-v2/recut.json): fact on screen from frame 0, mid-story share ask, one-line lesson + share ask.
// Sources: gotra as paternal rishi lineage (Kashyapa, Bharadvaja, Vasishtha, Gautama, Atri); Manusmriti 3.5 (asapinda on the
// mother's side, not of the father's gotra); Hindu Marriage Act does not bar same-gotra marriage (custom, not law).
// Script: teams/yugyogii/episodes/remake-gotra/lines.json. Cast and props from kit.jsx (makeRemake).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Rishi, Lady, Groom, Common, Q, Book, Medal, Branch, Tick, Cross, Agni} from './kit.jsx';
import TIMING from './rgotra2.timing.json';

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const b = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap});
  return [
    b(0, [['गोत्र = एक ऋषि का नाम!', 0], ['शादी से पहले क्यों पूछते हैं?', 0.9]], ['Why is the ', {k: 'gotra'}, ' asked before a wedding?']),
    b(1, [['जवाब: एक ऋषि', 0.4]], ['The answer hides in the name of ', {k: 'a rishi from thousands of years ago'}, '.']),
    b(2, [['गोत्र = पिता का वंश', 0.3]], ['Gotra means your lineage on ', {k: "your father's side"}, ': which rishi it began with.']),
    b(3, [['5 ऋषि, 5 गोत्र', 0.3]], ['Like ', {k: 'Kashyapa, Bharadvaja, Vasishtha, Gautama, Atri'}, '.']),
    b(4, [['एक गोत्र = एक ऋषि', 0.3]], ['The belief: everyone of one gotra is ', {k: 'a child of the same rishi'}, '.']),
    b(5, [['रिश्ते में भाई-बहन', 0.6]], ['So a boy and girl of one gotra are seen as ', {k: 'brother and sister'}, '.']),
    b(6, [['शादी की बात चल रही है?', 0.2]], ['Someone at home talking about a wedding? ', {k: 'Send them this'}, '.']),
    b(7, [['मनुस्मृति, अध्याय 3', 0.2]], ['That is why ', {k: 'Manusmriti, chapter 3'}, ' says:']),
    b(8, [['मनुस्मृति 3.5', 0], ['पिता का गोत्र नहीं', 1.4], ['माता की सपिंड नहीं', 3.4]], ['Best for marriage: a bride ', {k: "not of the father's gotra"}, ', and ', {k: "not sapinda on the mother's side"}, '.']),
    b(9, [['सपिंड = माँ की ओर का ख़ून', 0.4]], ['Sapinda means a ', {k: "close blood relation on the mother's side"}, '.']),
    b(10, [['माँ का गोत्र भी', 0.8]], ['Many families still check ', {k: "the mother's gotra too"}, ', along with the father’s.']),
    b(11, [['क़ानून: मना नहीं', 0.8], ['परंपरा का विषय', 3.4]], ['One more thing: the law ', {k: 'does not forbid'}, ' same-gotra marriage. It is a matter of tradition.']),
    b(12, [['जड़ें एक ऋषि तक', 0.3]], ['The gotra reminds us ', {k: 'our roots go back to a rishi'}, '.']),
    b(13, [['जड़ें एक ऋषि तक', -0.5], ['ये उसे भेजिए', 0.2]], ['Send this to someone who ', {k: "doesn't know their gotra"}, '.']),
    b(14, [['कमेंट कीजिए: 1, 2 या 3', 0], ['फ़ॉलो कीजिए', 0.8]], ['What does your family match? Comment ', {k: '1, 2 or 3'}, '.']),
  ];
};

const DAWN = ['#3a2a5a', '#c0708a', '#f6c89a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const SKY = (L) => [[0, ...DAWN], [L[1], ...GOLD], [L[3], ...DAY], [L[7], ...GOLD], [L[9], ...DUSK], [L[10], ...DAY], [L[12], ...GOLD], [L[14], '#241a52', '#5a4598', '#a88bd6']];

const Tx = ({x, y, s = 52, c = '#fff', o = 1, children}) => (
  <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={s} fill={c} stroke="#1d1124" strokeWidth={s / 7} paintOrder="stroke">{children}</text>
);
const RishiM = ({id, x, y, r = 110, o = 1, name}) => (
  <g opacity={o}>
    <Medal id={id} x={x} y={y} r={r}><g transform={`translate(0 ${r * 3.3}) scale(${r / 170})`}><Rishi /></g></Medal>
    {name && <Tx x={x} y={y + r + 62} s={44}>{name}</Tx>}
  </g>
);
const Couple = ({t, gap = 170, s = 0.85, x = 540}) => (
  <g>
    <g transform={`translate(${x - gap} ${FLOOR}) scale(${s})`}><Shadow><Groom t={t} /></Shadow></g>
    <g transform={`translate(${x + gap} ${FLOOR}) scale(${-s} ${s})`}><Shadow><Lady t={t} /></Shadow></g>
  </g>
);
const NAMES = ['कश्यप', 'भारद्वाज', 'वसिष्ठ', 'गौतम', 'अत्रि'];

const scenes = [
  // 0 hook: the fact as a picture from frame 0: a rishi medal over the couple, the name of the gotra
  ({t}) => (<g><Aura cx={540} cy={640} r={240} /><RishiM id="g0r" x={540} y={640} r={115} /><Tx x={540} y={845} s={50} c="#f5c542">आपका गोत्र</Tx><Couple t={t} gap={190} s={0.72} /></g>),
  // 1 a rishi of long ago appears
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 420} r={380} o={k(0, 1.2)} />
      <g transform={`translate(540 ${FLOOR}) scale(${0.8 + 0.12 * k(0, 2)})`} opacity={k(0, 1)}><Shadow><Rishi t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 2 rishi -> father -> son
  ({t, k}) => (
    <g>
      <RishiM id="g2r" x={540} y={620} r={120} />
      <Branch x1={540} y1={740} x2={330} y2={1020} o={k(0.4, 1.2)} />
      <Branch x1={540} y1={740} x2={750} y2={1020} o={k(1.2, 2)} />
      <g transform={`translate(330 ${FLOOR}) scale(0.62)`} opacity={k(0.4, 1.2)}><Shadow><Common t={t} beard="dark" /></Shadow></g>
      <g transform={`translate(750 ${FLOOR}) scale(0.55)`} opacity={k(1.2, 2)}><Shadow><Groom t={t} /></Shadow></g>
      <Tx x={330} y={1010} s={44} o={k(0.4, 1.2)}>पिता</Tx>
      <Tx x={750} y={1050} s={44} o={k(1.2, 2)}>आप</Tx>
    </g>
  ),
  // 3 five rishis
  ({t, k}) => (
    <g>
      {NAMES.map((n, i) => {
        const pos = [[270, 640], [810, 640], [540, 860], [270, 1110], [810, 1110]][i];
        return <RishiM key={n} id={'g3' + i} x={pos[0]} y={pos[1]} r={105} name={n} o={k(i * 0.7, i * 0.7 + 0.5)} />;
      })}
    </g>
  ),
  // 4 one gotra = children of one rishi
  ({t, k}) => (
    <g>
      <RishiM id="g4r" x={540} y={600} r={115} name="एक ऋषि" />
      {[180, 420, 660, 900].map((x, i) => (
        <g key={x} opacity={k(0.4 + i * 0.4, 0.9 + i * 0.4)}>
          <Branch x1={540} y1={760} x2={x} y2={980} />
          <g transform={`translate(${x} ${FLOOR}) scale(0.55)`}><Shadow><Common t={t} c={['#6a9e5a', '#c43c3c', '#2a5aa8', '#e0892f'][i]} /></Shadow></g>
        </g>
      ))}
    </g>
  ),
  // 5 boy and girl of one gotra = siblings
  ({t, k}) => (
    <g>
      <RishiM id="g5r" x={540} y={600} r={110} />
      <Branch x1={540} y1={710} x2={390} y2={960} />
      <Branch x1={540} y1={710} x2={690} y2={960} />
      <Couple t={t} gap={150} s={0.72} />
      <Tx x={540} y={1010} s={60} c="#f5c542" o={k(0.6, 1.2)}>भाई-बहन</Tx>
    </g>
  ),
  // new 6: mid-story share ask: the couple, a wedding at home
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 300} r={330} o={k(0, 0.8)} />
      <Couple t={t} gap={160} s={0.8} />
      <g transform="translate(540 800)"><Agni t={t} s={0.55} /></g>
    </g>
  ),
  // 6 Manusmriti, chapter 3
  ({t, k}) => (
    <g>
      <g transform={`translate(540 860) scale(${1.4 + 0.2 * k(0, 1.5)})`}><Book glow={1} /></g>
      <Tx x={540} y={1120} s={64} c="#f5c542" o={k(0.3, 1)}>मनुस्मृति 3</Tx>
      <g transform={`translate(200 ${FLOOR}) scale(0.7)`}><Shadow><Rishi t={t} arm={0.7} /></Shadow></g>
    </g>
  ),
  // 7 bride: not of father's gotra (tick), not sapinda (tick)
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR}) scale(0.82)`}><Shadow><Lady t={t} folded={1} /></Shadow></g>
      <g opacity={k(1.2, 1.8)}><RishiM id="g7a" x={250} y={700} r={95} name="पिता का गोत्र" /><g transform="translate(330 630)"><Cross /></g></g>
      <g opacity={k(3.2, 3.8)}><RishiM id="g7b" x={830} y={700} r={95} name="माँ की सपिंड" /><g transform="translate(910 630)"><Cross /></g></g>
    </g>
  ),
  // 8 sapinda: mother's side close blood
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR - 260}) scale(0.5)`}><Shadow><Lady t={t} /></Shadow></g>
      <Tx x={540} y={720} s={46}>माँ</Tx>
      <Branch x1={540} y1={1200} x2={300} y2={1260} o={k(0.4, 1)} />
      <Branch x1={540} y1={1200} x2={780} y2={1260} o={k(0.8, 1.4)} />
      <g transform={`translate(300 ${FLOOR}) scale(0.42)`} opacity={k(0.4, 1)}><Common t={t} c="#c43c3c" /></g>
      <g transform={`translate(780 ${FLOOR}) scale(0.42)`} opacity={k(0.8, 1.4)}><Common t={t} c="#2a5aa8" /></g>
      <path d="M200 1450 H 880" stroke="#c43c3c" strokeWidth="10" strokeDasharray="4 18" strokeLinecap="round" opacity={k(1.4, 2)} />
    </g>
  ),
  // 9 both gotras checked
  ({t, k}) => (
    <g>
      <RishiM id="g9a" x={300} y={680} r={100} name="पिता का गोत्र" />
      <RishiM id="g9b" x={780} y={680} r={100} name="माँ का गोत्र" o={k(0.8, 1.4)} />
      <Couple t={t} gap={150} s={0.6} />
      <g transform="translate(540 760)"><Tick o={k(1.6, 2.2)} /></g>
    </g>
  ),
  // 10 law vs tradition
  ({t, k}) => (
    <g>
      <g transform="translate(300 880) scale(1.1)"><Book /></g>
      <Tx x={300} y={1060} s={50}>क़ानून</Tx>
      <g transform="translate(300 760)"><Tick o={k(0.6, 1.2)} /></g>
      <g transform={`translate(760 ${FLOOR}) scale(0.62)`} opacity={k(2.8, 3.6)}><Shadow><Rishi t={t} folded={1} /></Shadow></g>
      <Tx x={760} y={940} s={50} o={k(2.8, 3.6)}>परंपरा</Tx>
    </g>
  ),
  // 11 lesson: roots go back to a rishi (a tree down to the couple)
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={620} r={260} />
      <RishiM id="g11" x={540} y={620} r={120} />
      {[[540, 740, 420, 900], [540, 740, 660, 900], [420, 900, 370, 1020], [660, 900, 710, 1020]].map((b, i) => <Branch key={i} x1={b[0]} y1={b[1]} x2={b[2]} y2={b[3]} o={k(0.3 + i * 0.4, 0.8 + i * 0.4)} />)}
      <Couple t={t} gap={170} s={0.62} />
    </g>
  ),
  // new 13: end share ask, over the same tree as the lesson (final picture)
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={620} r={280} />
      <RishiM id="g13" x={540} y={620} r={120} />
      {[[540, 740, 420, 900], [540, 740, 660, 900], [420, 900, 370, 1020], [660, 900, 710, 1020]].map((b, i) => <Branch key={i} x1={b[0]} y1={b[1]} x2={b[2]} y2={b[3]} />)}
      <Couple t={t} gap={170} s={0.62} />
    </g>
  ),
  // 12 CTA
  ({t}) => (<g><Aura cx={540} cy={FLOOR - 230} r={260} o={0.8} /><g transform={`translate(540 ${FLOOR}) scale(0.6)`}><Shadow><Rishi t={t} folded={1} /></Shadow></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'rgotra2', bubble: {line: 6, text: 'ये उसे ज़रूर भेजिए', y: 600}, options: ['सिर्फ़ गोत्र', 'गोत्र और कुंडली', 'कुछ नहीं']});

const Thumb = () => (
  <Cover sky={DAWN} title="गोत्र क्यों पूछते हैं?" pill="जवाब: एक ऋषि">
    <Aura cx={540} cy={980} r={260} />
    <RishiM id="gc" x={540} y={980} r={120} />
    <Couple t={0.3} gap={250} s={0.62} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="RGOTRA2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="RGOTRA2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
