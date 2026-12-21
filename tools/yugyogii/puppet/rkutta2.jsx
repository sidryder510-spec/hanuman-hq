// Re-cut of rkutta.jsx for episode remake-kutta-dharma-v2 (made by recut_comp.py from recut.json).
// "कुत्ता पालना पाप है या पुण्य?" — evening remake, Wed 23 Dec 2026 19:30 IST (Datta Jayanti). Puppet-stage format.
// Sources: Mahabharata, Mahaprasthanika Parva (the dog that follows Yudhishthira, Indra's chariot, Yudhishthira refuses to
// abandon one who depends on him, the dog is Dharma); Dattatreya shown with four dogs, popularly read as the four Vedas (मान्यता).
// Script: teams/yugyogii/episodes/remake-kutta-dharma/lines.json. Cast and props from kit.jsx (makeRemake).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Face, Yudhi, Indra, Common, Lady, Rishi, Royal, Dog, Chariot, Peak, Q, Cross, Tick, Cal} from './kit.jsx';
import TIMING from './rkutta2.timing.json';

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const b = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap});
  return [
    b(0, [['कुत्ता: पाप या पुण्य?', 0], ['जवाब: महाभारत', 1.6]], ['Is keeping a dog ', {k: 'a sin or a virtue'}, '?']),
    b(1, [['स्वर्ग ठुकराया', 1.2]], ['In the Mahabharata, a king answered this by ', {k: 'turning down heaven'}, '.']),
    b(2, [['महाप्रस्थानिक पर्व', 0.2], ['अंतिम यात्रा', 2.6]], ['Yudhishthira, his brothers and Draupadi set out on ', {k: 'their last journey'}, ', to the Himalaya.']),
    b(3, [['एक कुत्ता साथ', 0.6]], ['All the way, ', {k: 'a dog'}, ' kept following them.']),
    b(4, [['सब गिर गए', 0.6], ['बचे: युधिष्ठिर + कुत्ता', 2.6]], ['One by one, all fell. Only ', {k: 'Yudhishthira and the dog'}, ' were left.']),
    b(5, [['इंद्र का रथ', 0.6]], ['Then Indra came with his chariot: ', {k: 'come to heaven in this body'}, '.']),
    b(6, [['ये मेरा भक्त है', 1.0]], ['Yudhishthira said: ', {k: 'this dog is devoted to me'}, '. It comes too.']),
    b(7, [['इंद्र: इसे छोड़ दो', 1.0]], ['Indra said: there is no place in heaven for dogs. ', {k: 'Leave it here'}, '.']),
    b(8, [['आश्रित को नहीं छोड़ूँगा', 1.0]], ['Yudhishthira said: ', {k: 'I will not abandon one who depends on me'}, ', not even for heaven.']),
    b(9, [['पालतू वाले को भेजिए', 0.2]], ['Anyone at home with a pet? ', {k: 'Send them this story'}, '.']),
    b(10, [['कुत्ता = धर्मराज', 1.2]], ['At that moment the dog changed. ', {k: 'It was Dharma himself'}, ', testing him.']),
    b(11, [['बर्ताव में धर्म', 0.3]], ['Sin and virtue are ', {k: 'in how we treat them'}, '.']),
    b(12, [['ये कथा उसे भेजिए', 0.2]], ['Send this to someone who ', {k: 'puts loyalty first'}, '.']),
    b(13, [['कमेंट कीजिए', 0]], ['Is there a ', {k: 'pet at home'}, '?']),
    b(14, [['कमेंट कीजिए', -1.1], ['फ़ॉलो कीजिए', 0.8]], ['Comment ', {k: '1, 2, 3 or 4'}, '.']),
  ];
};

const SNOW = ['#3a4a6a', '#8aa0c0', '#e8eef4'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const SKY = (L) => [[0, ...DUSK], [L[2], ...SNOW], [L[4], ...DUSK], [L[5], ...GOLD], [L[7], ...DUSK], [L[10], ...GOLD], [L[13], '#241a52', '#5a4598', '#a88bd6']];

const Himalaya = ({o = 1}) => (
  <g opacity={o}>
    <Peak x={160} y={1250} s={1.6} c="#6a7a9a" /><Peak x={520} y={1250} s={2.2} c="#5a6a8a" /><Peak x={900} y={1250} s={1.7} c="#6a7a9a" />
  </g>
);
const Walker = ({x, s, t, P, flip, o = 1, fall = 0}) => (
  <g opacity={o} transform={`translate(${x} ${FLOOR}) rotate(${-80 * fall}) scale(${flip ? -s : s} ${s})`}><Shadow><P t={t} /></Shadow></g>
);
const PAND = [(p) => <Common c="#c43c3c" {...p} />, (p) => <Common c="#e0892f" {...p} />, (p) => <Common c="#6a9e5a" {...p} />, (p) => <Common c="#2a5aa8" {...p} />, (p) => <Lady {...p} />];
const Dharma = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#1c1a22" trim="#f4d35e" crown="king" beard {...p} />;
const Datta = ({t}) => (
  <g>
    <Rishi folded={1} />
    <g transform="translate(-92 -585) scale(0.72)"><Face r={58} skin="#d9a77a" tilak="#c43c3c" /></g>
    <g transform="translate(92 -585) scale(-0.72 0.72)"><Face r={58} skin="#d9a77a" tilak="#c43c3c" /></g>
  </g>
);

const scenes = [
  // 0 hook: a dog, a pulsing "?"
  ({t}) => (<g><g transform={`translate(540 ${FLOOR})`}><Dog t={t} s={1.2} /></g><g transform="translate(720 800)"><Q t={t} s={0.9} /></g></g>),
  // 1 a king turned down heaven
  ({t, k}) => (
    <g>
      <g transform="translate(760 1100) scale(0.7)" opacity={0.85}><Chariot t={t} /></g>
      <g transform="translate(760 820)"><Cross o={k(1.4, 2)} /></g>
      <Walker x={330} s={0.9} t={t} P={Yudhi} />
    </g>
  ),
  // 2 the last journey towards the Himalaya
  ({t, k}) => (
    <g>
      <Himalaya />
      {[Yudhi, ...PAND].map((P, i) => <Walker key={i} x={880 - i * 135 + 40 * k(0, 6)} s={0.55} t={t} P={P} flip />)}
    </g>
  ),
  // 3 a dog follows
  ({t, k}) => (
    <g>
      <Himalaya o={0.7} />
      <Walker x={700} s={0.72} t={t} P={Yudhi} flip />
      <g transform={`translate(${200 + 160 * k(0.2)} ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.8} /></g>
    </g>
  ),
  // 4 one by one they fall
  ({t, k}) => (
    <g>
      <Himalaya o={0.5} />
      {PAND.map((P, i) => <Walker key={i} x={160 + i * 110} s={0.5} t={t} P={P} flip fall={k(0.3 + i * 0.4, 0.7 + i * 0.4)} o={1 - 0.7 * k(0.3 + i * 0.4, 0.7 + i * 0.4)} />)}
      <Walker x={800} s={0.7} t={t} P={Yudhi} flip />
      <g transform={`translate(960 ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.55} /></g>
    </g>
  ),
  // 5 Indra arrives with his chariot
  ({t, k}) => (
    <g>
      <g transform={`translate(${720 + 400 * (1 - k(0, 1.6))} ${FLOOR - 40 - 260 * (1 - k(0, 1.6))}) scale(0.9)`}><Chariot t={t} /></g>
      <Walker x={300} s={0.75} t={t} P={Yudhi} />
      <g transform={`translate(110 ${FLOOR})`}><Dog t={t} s={0.55} /></g>
      <g transform={`translate(760 ${FLOOR - 120}) scale(0.55)`} opacity={k(0.8, 1.6)}><Indra t={t} arm={0.7} /></g>
    </g>
  ),
  // 6 "this dog is devoted to me"
  ({t, k}) => (
    <g>
      <Walker x={460} s={0.85} t={t} P={(p) => <Yudhi {...p} arm={0.2} />} />
      <g transform={`translate(${640 - 0} ${FLOOR})`}><Dog t={t} s={0.75} glow={0.4} /></g>
      <g transform={`translate(900 ${FLOOR}) scale(-0.7 0.7)`}><Shadow><Indra t={t} /></Shadow></g>
    </g>
  ),
  // 7 Indra: leave it here
  ({t, k}) => (
    <g>
      <g transform={`translate(780 ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Indra t={t} arm={0.9} /></Shadow></g>
      <g transform={`translate(380 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
      <g transform="translate(400 1050)"><Cross o={k(1, 1.6)} /></g>
    </g>
  ),
  // 8 "I will not abandon him": Yudhishthira stays with the dog, heaven's chariot crossed out
  ({t, k}) => (
    <g>
      <g transform="translate(830 900) scale(0.5)" opacity={0.7}><Chariot t={t} /></g>
      <g transform="translate(830 760)"><Cross o={k(1.4, 2)} /></g>
      <Walker x={300} s={0.88} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
      <g transform={`translate(520 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
    </g>
  ),
  // 8 "I will not abandon him": Yudhishthira stays with the dog, heaven's chariot crossed out
  ({t, k}) => (
    <g>
      <g transform="translate(830 900) scale(0.5)" opacity={0.7}><Chariot t={t} /></g>
      <g transform="translate(830 760)"><Cross o={k(1.4, 2)} /></g>
      <Walker x={300} s={0.88} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
      <g transform={`translate(520 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
    </g>
  ),
  // 9 the dog was Dharma himself
  ({t, k}) => (
    <g>
      <Aura cx={640} cy={FLOOR - 380} r={420} o={k(0.6, 1.8)} />
      <g transform={`translate(640 ${FLOOR})`} opacity={1 - k(1, 2)}><Dog t={t} s={0.8} glow={1} /></g>
      <g transform={`translate(640 ${FLOOR}) scale(${0.6 + 0.3 * k(1, 2.4)})`} opacity={k(1, 2.2)}><Shadow><Dharma t={t} arm={0.6} /></Shadow></g>
      <Walker x={250} s={0.75} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
    </g>
  ),
  // 11 lesson: the king and the dog, together in light
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 380} r={440} o={0.9} />
      <Walker x={440} s={0.9} t={t} P={(p) => <Yudhi {...p} arm={0.2} />} />
      <g transform={`translate(640 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
      <g transform="translate(540 760)"><Tick o={k(1.6, 2.2)} /></g>
    </g>
  ),
  // 11 lesson: the king and the dog, together in light
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 380} r={440} o={0.9} />
      <Walker x={440} s={0.9} t={t} P={(p) => <Yudhi {...p} arm={0.2} />} />
      <g transform={`translate(640 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
      <g transform="translate(540 760)"><Tick o={k(1.6, 2.2)} /></g>
    </g>
  ),
  // 12 CTA
  ({t}) => (<g><g transform={`translate(540 ${FLOOR})`}><Dog t={t} s={0.6} /></g></g>),
  // 12 CTA
  ({t}) => (<g><g transform={`translate(540 ${FLOOR})`}><Dog t={t} s={0.6} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'rkutta2', bubble: {line: 9, text: 'ये उसे भेजिए', y: 400}, options: ['कुत्ता', 'बिल्ली', 'गाय', 'कोई नहीं']});

const Thumb = () => (
  <Cover sky={DUSK} title="कुत्ता: पाप या पुण्य?" pill="युधिष्ठिर का जवाब">
    <Aura cx={540} cy={1100} r={380} />
    <g transform={`translate(360 ${FLOOR - 10}) scale(0.8)`}><Shadow><Yudhi t={0.3} arm={0.2} /></Shadow></g>
    <g transform={`translate(640 ${FLOOR - 10})`}><Dog t={0.3} s={0.95} glow={0.6} /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="RKUTTA2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="RKUTTA2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
