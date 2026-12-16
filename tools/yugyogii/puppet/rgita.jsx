// "जब कोई साथ न दे, तब गीता क्या कहती है?" — evening remake, Sun 20 Dec 2026 19:30 IST (Gita Jayanti). Puppet-stage format.
// Sources: Bhagavad Gita 1.26-30 (Arjuna sees his own, trembles, Gandiva slips), 2.9 (I will not fight), 6.5 (lift yourself by
// yourself; the self is its own friend and its own enemy), 9.22 (yoga-kshemam vahamy aham), 18.73 (I will do as you say).
// Script: teams/yugyogii/episodes/remake-gita-akela/lines.json. Cast and props from kit.jsx (makeRemake).
// Hook (14 Dec rule): frame 0 moves — Arjuna alone, "?" pulsing, dusk sky; the second loop ("यही सवाल अर्जुन के सामने था") by ~3 s.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Krishna, Arjuna, Royal, Bow, Q, Book, Waves2, Cross, Tick} from './kit.jsx';
import TIMING from './rgita.timing.json';

const nxL = (L, i, DUR) => (i + 1 < L.length ? L[i + 1] : DUR);
const BEATS = (L, DUR) => {
  const nx = (i) => nxL(L, i, DUR);
  return [
    {t: -0.3, e: nx(0), pills: [['कोई साथ न दे?', -0.5], ['जवाब: गीता की 2 बातें', 1.2]], cap: ['When no one stands with you, ', {k: 'what do you do'}, '?']},
    {t: L[1], e: nx(1), pills: [['अर्जुन का सवाल', L[1] + 0.4], ['कुरुक्षेत्र', L[1] + 1.6]], cap: ['Arjuna faced this very question, ', {k: 'in the middle of Kurukshetra'}, '.']},
    {t: L[2], e: nx(2), pills: [['गीता 1.26', L[2]], ['सामने अपने', L[2] + 1.2]], cap: ['Before him stood his own: ', {k: 'grandsire Bhishma, guru Drona'}, ', brothers and friends.']},
    {t: L[3], e: nx(3), pills: [['गीता 1.29-30', L[3]], ['गांडीव फिसला', L[3] + 1.6]], cap: ['His body trembled, and ', {k: 'the Gandiva bow'}, ' slipped from his hand.']},
    {t: L[4], e: nx(4), pills: [['गीता 2.9', L[4]], ['मैं नहीं लड़ूँगा', L[4] + 0.6]], cap: ['Arjuna said it plainly: ', {k: 'I will not fight'}, '.']},
    {t: L[5], e: nx(5), pills: [['श्रीकृष्ण की 2 बातें', L[5] + 0.6]], cap: ['Then Shri Krishna told him ', {k: 'two things'}, ', as true today as then.']},
    {t: L[6], e: nx(6), pills: [['पहली बात', L[6]], ['गीता 6.5', L[6] + 0.8]], cap: ['First, chapter 6, verse 5: ', {k: 'uddhared atmanatmanam'}, '.']},
    {t: L[7], e: nx(7), pills: [['ख़ुद को उठाओ', L[7] + 0.4]], cap: ['Lift yourself up by yourself; ', {k: 'do not drag yourself down'}, '.']},
    {t: L[8], e: nx(8), pills: [['मित्र भी आप', L[8] + 0.4], ['शत्रु भी आप', L[8] + 2.4]], cap: ['Your greatest friend is ', {k: 'you'}, ', and your greatest enemy is also ', {k: 'you'}, '.']},
    {t: L[9], e: nx(9), pills: [['दूसरी बात', L[9]], ['गीता 9.22', L[9] + 0.8]], cap: ['Second, chapter 9, verse 22: ', {k: 'yoga-kshemam vahamy aham'}, '.']},
    {t: L[10], e: nx(10), pills: [['कमी मैं पूरी करूँ', L[10] + 0.8], ['रक्षा भी', L[10] + 3.0]], cap: ['Those who remember me with a whole heart: ', {k: 'I supply what they lack and guard what they have'}, '.']},
    {t: L[11], e: nx(11), pills: [['गीता 18.73', L[11]], ['करिष्ये वचनं तव', L[11] + 2.0]], cap: ['And the same Arjuna, whose bow was falling, said: ', {k: 'I will do as you say'}, '.']},
    {t: L[12], e: nx(12), pills: [['हमारी सीख', L[12]], ['पहला क़दम आपका', L[12] + 1.2]], cap: ['Our lesson: ', {k: 'the first step is yours'}, ', and God walks with you. You are not alone.']},
    {t: L[13], e: DUR + 1, pills: [['कमेंट कीजिए', L[13]], ['फ़ॉलो कीजिए', L[13] + 0.8]], cap: ['On Gita Jayanti, comment: ', {k: '1, 2 or 3'}, '.']},
  ];
};

const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const WAR = ['#3a1a1a', '#8a3a2a', '#d08a4a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const NIGHT = ['#1a1236', '#3a2a6a', '#7a6aaa'];
const SKY = (L) => [[0, ...DUSK], [L[1], ...WAR], [L[3], ...DUSK], [L[5], ...DAY], [L[6], ...GOLD], [L[8], ...NIGHT], [L[9], ...GOLD], [L[11], ...DAY], [L[12], ...GOLD], [L[13], '#241a52', '#5a4598', '#a88bd6']];

const Flag = ({x, y, t, c = '#c43c3c'}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0 V -260" stroke="#5a2a1a" strokeWidth="8" />
    <path d={`M0 -260 L ${90 + 8 * Math.sin(t * 4 + x)} -235 L 0 -205Z`} fill={c} />
  </g>
);
const Elder = ({beard = true, robe = '#f4f1e8', dhoti = '#e8e2d2'}) => <Royal skin="#e6b98f" robe={robe} dhoti={dhoti} crown={null} beard={beard} />;
const Foot = ({o}) => (
  <g opacity={o}>
    <ellipse cx="0" cy="0" rx="40" ry="70" fill="#c43c3c" opacity="0.85" />
    {[-30, -12, 6, 22, 34].map((x, i) => <circle key={i} cx={x} cy={-82 + Math.abs(x) * 0.3} r={i === 0 ? 14 : 10} fill="#c43c3c" opacity="0.85" />)}
  </g>
);

const scenes = [
  // 0 hook: Arjuna alone at dusk, "?"
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      <g transform="translate(800 760)"><Q t={t} s={0.9} /></g>
      <g transform="translate(260 900)" opacity="0.6"><Q t={t + 1} s={0.5} /></g>
    </g>
  ),
  // 1 Kurukshetra: banners, Arjuna with his bow
  ({t, k}) => (
    <g>
      {[120, 300, 780, 960].map((x, i) => <Flag key={x} x={x} y={1250} t={t} c={i < 2 ? '#c43c3c' : '#2a5aa8'} />)}
      <g transform={`translate(540 ${FLOOR}) scale(${-0.9 - 0.05 * k(0, 2)} ${0.9 + 0.05 * k(0, 2)})`}><Shadow><Arjuna t={t} arm={0.3} /></Shadow><Bow x={-95} /></g>
    </g>
  ),
  // 2 his own on the other side: Bhishma, Drona, brothers
  ({t, k}) => (
    <g>
      <g transform={`translate(210 ${FLOOR}) scale(-0.7 0.7)`}><Shadow><Arjuna t={t} arm={0.2} /></Shadow></g>
      {[[560, 0.78, true, '#f4f1e8'], [760, 0.74, 'dark', '#e0892f'], [930, 0.66, false, '#c43c3c']].map(([x, s, b, r], i) => (
        <g key={x} transform={`translate(${x} ${FLOOR}) scale(${s})`} opacity={k(0.2 + i * 0.5, 0.8 + i * 0.5)}><Shadow><Elder beard={b} robe={r} /></Shadow></g>
      ))}
    </g>
  ),
  // 3 trembling, the bow slips
  ({t, k}) => {
    const sh = Math.sin(t * 40) * 6 * (1 - k(0, 3) * 0.3);
    return (
      <g>
        <g transform={`translate(${540 + sh} ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
        <g transform={`translate(${430 - 60 * k(0.8)} ${880 + 520 * k(0.8)}) rotate(${-10 - 70 * k(0.8)})`}><Bow x={0} y={0} /></g>
      </g>
    );
  },
  // 4 "I will not fight": seated, bow on the ground
  ({t, k}) => (
    <g>
      <g transform={`translate(560 ${FLOOR + 120}) scale(-0.9 0.78)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      <g transform={`translate(300 ${FLOOR - 20}) rotate(-90)`}><Bow x={0} y={0} /></g>
      <g transform="translate(800 820)"><Cross o={k(0.4, 1.0)} /></g>
    </g>
  ),
  // 5 Krishna steps in with two lessons
  ({t, k}) => (
    <g>
      <Aura cx={330} cy={FLOOR - 400} r={340} o={k(0, 1.2)} />
      <g transform={`translate(${200 + 130 * k(0, 1.4)} ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.5} /></Shadow></g>
      <g transform={`translate(780 ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      <text x="780" y="760" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="180" fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={k(0.8, 1.4)}>2</text>
    </g>
  ),
  // 6 first: Gita 6.5
  ({t, k}) => (
    <g>
      <g transform="translate(560 760)"><Book glow={1} /><g transform="translate(130 0)"><Waves2 t={t} /></g></g>
      <g transform={`translate(280 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.9} /></Shadow></g>
      <g transform={`translate(820 ${FLOOR}) scale(-0.78 0.78)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 7 lift yourself: Arjuna rises
  ({t, k}) => {
    const up = k(0.3);
    return (
      <g>
        <Aura cx={540} cy={FLOOR - 380} r={320} o={up} />
        <g transform={`translate(540 ${FLOOR + 120 * (1 - up)}) scale(-0.95 ${0.78 + 0.17 * up})`}><Shadow><Arjuna t={t} arm={0.6 * up} /></Shadow></g>
        <path d={`M540 ${1060 - 120 * up} l -40 60 h 80Z`} fill="#f5c542" opacity={up} />
      </g>
    );
  },
  // 8 friend and enemy: a bright self and a dark self
  ({t, k}) => (
    <g>
      <Aura cx={330} cy={FLOOR - 380} r={300} o={k(0.2, 1.2)} />
      <g transform={`translate(330 ${FLOOR}) scale(0.9)`} opacity={k(0.2, 1.2)}><Shadow><Arjuna t={t} arm={0.6} /></Shadow></g>
      <g transform={`translate(760 ${FLOOR}) scale(-0.9 0.9)`} opacity={k(1.8, 2.6)}><g filter="url(#shadow)"><Arjuna t={t} folded={1} /></g></g>
      <g transform="translate(330 560)"><Tick o={k(0.6, 1.2)} /></g>
      <g transform="translate(760 560)"><Cross o={k(2.2, 2.8)} /></g>
    </g>
  ),
  // 9 second: Gita 9.22
  ({t, k}) => (
    <g>
      <g transform="translate(560 760)"><Book glow={1} /><g transform="translate(-130 0) scale(-1 1)"><Waves2 t={t} /></g></g>
      <g transform={`translate(820 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Krishna t={t} arm={0.9} /></Shadow></g>
    </g>
  ),
  // 10 I carry what they lack, guard what they have: Krishna's aura over Arjuna
  ({t, k}) => (
    <g>
      <circle cx={600} cy={FLOOR - 380} r={360 * k(0.3, 2.5)} fill="#fff6d0" opacity={0.25} stroke="#f5c542" strokeWidth="8" />
      <g transform={`translate(380 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.7} /></Shadow></g>
      <g transform={`translate(760 ${FLOOR}) scale(-0.9 0.9)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 11 Arjuna takes up the bow: "I will do as you say"
  ({t, k}) => (
    <g>
      {[120, 960].map((x, i) => <Flag key={x} x={x} y={1250} t={t} c={i ? '#2a5aa8' : '#c43c3c'} />)}
      <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Krishna t={t} arm={0.4} /></Shadow></g>
      <g transform={`translate(740 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Arjuna t={t} arm={0.9 * k(0.3, 1.2)} /></Shadow><Bow x={-95} y={-560 - 120 * k(0.3, 1.2)} /></g>
    </g>
  ),
  // 12 lesson: the first step is yours, God walks with you
  ({t, k}) => (
    <g>
      <Aura cx={300} cy={FLOOR - 420} r={320} o={0.8} />
      <g transform={`translate(300 ${FLOOR}) scale(0.85)`} opacity="0.85"><Krishna t={t} folded={1} /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${560 + i * 150} ${1300 - i * 70}) rotate(20)`}><Foot o={k(0.8 + i * 0.5, 1.2 + i * 0.5)} /></g>)}
    </g>
  ),
  // 13 CTA: Krishna with mala, options in HTML
  ({t, k, L}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 230} r={260} o={0.8} />
      <g transform={`translate(540 ${FLOOR}) scale(0.6)`}><Shadow><Krishna t={t} folded={1} /></Shadow></g>
    </g>
  ),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'rgita', options: ['मैं ख़ुद उठूँगा', 'कृष्ण पर भरोसा', 'दोनों']});

// cover: hook in 2-4 words + answer-tease pill, art inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <Cover sky={DUSK} title="कोई साथ न दे तो?" pill="गीता का जवाब">
    <Aura cx={300} cy={FLOOR - 400} r={330} />
    <g transform={`translate(290 ${FLOOR - 10}) scale(0.82)`}><Shadow><Krishna t={0.3} arm={0.9} /></Shadow></g>
    <g transform={`translate(790 ${FLOOR - 10}) scale(-0.8 0.8)`}><Shadow><Arjuna t={0.3} folded={1} /></Shadow></g>
    <g transform="translate(640 1120) rotate(-90)"><Bow x={0} y={0} /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="RGITA" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="RGITAThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
