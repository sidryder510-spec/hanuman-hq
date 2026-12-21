// Re-cut of rsabari.jsx for episode remake-sabarimala-v2 (made by recut_comp.py from recut.json).
// "सबरीमाला की 18 सीढ़ियाँ, हर कोई क्यों नहीं चढ़ सकता?" — evening remake, Sat 26 Dec 2026 19:30 IST (Mandala Puja is 27 Dec).
// Sources: Sabarimala tradition (Travancore Devaswom Board): the 18 steps (Pathinettam Padi) are climbed only by pilgrims carrying
// the irumudi; 41-day mandala vow (black clothes, mala, vegetarian food, celibacy, no haircut or shave, pilgrims call each other
// Swami); ghee-filled coconut in the irumudi; meaning of the 18 steps given as a popular belief (मान्यता), not scripture.
// Script: teams/yugyogii/episodes/remake-sabarimala/lines.json. Cast and props from kit.jsx (makeRemake).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Devotee, Steps, Temple, Irumudi, Coconut, House, Cal, Q, Cross, Tick} from './kit.jsx';
import TIMING from './rsabari2.timing.json';

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const b = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap});
  return [
    b(0, [['18 सीढ़ियाँ: हर कोई नहीं?', 0], ['जवाब: 41 दिन की शर्त', 1.6]], ["Sabarimala's 18 steps: ", {k: 'why can\'t everyone climb them'}, '?']),
    b(1, [['41 दिन पहले', 1.2], ['घर से शुरू', 3.0]], ['Because the condition starts ', {k: 'at home, 41 days before'}, ' the temple.']),
    b(2, [['पतिनेट्टाम पड़ी', 0.8]], ['These sacred steps are called ', {k: 'Pathinettam Padi'}, '.']),
    b(3, [['सिर पर इरुमुडी', 1.6]], ['Tradition: only one who ', {k: 'carries the irumudi on the head'}, ' climbs them.']),
    b(4, [['दो हिस्से', 1.0], ['आगे पूजा, पीछे अपना', 3.0]], ['The irumudi is a two-part bundle: ', {k: "the Lord's offerings in front"}, ', one\'s own things behind.']),
    b(5, [['41 दिन का मंडल व्रत', 1.2]], ['And before lifting it, ', {k: 'a 41-day mandala vow'}, '.']),
    b(6, [['काले वस्त्र, माला', 0.6], ['शाकाहार, ब्रह्मचर्य', 2.6]], ['Black clothes, a mala, ', {k: 'simple vegetarian food'}, ', and celibacy.']),
    b(7, [['न बाल, न दाढ़ी कटे', 0.4], ['एक-दूसरे को "स्वामी"', 2.4]], ['No haircut, no shave. And ', {k: 'everyone calls each other Swami'}, '.']),
    b(8, [['घी भरा नारियल', 0.6], ['इच्छा की जगह भक्ति', 3.2]], ['A ghee-filled coconut: ', {k: 'devotion poured in where desire was'}, '.']),
    b(9, [['ये उसे भेजिए', 0.2]], ['Send this to someone who has ', {k: 'carried the irumudi'}, '.']),
    b(10, [['18 का अर्थ? (मान्यता)', 0.6], ['5 + 8 + 3 + 2', 3.6]], ['The 18 steps, a popular belief: ', {k: '5 senses, 8 vices, 3 gunas'}, ', knowledge and ignorance.']),
    b(11, [['हर सीढ़ी: एक बंधन छूटे', 1.0]], ['On every step, the devotee ', {k: 'leaves one inner bond behind'}, '.']),
    b(12, [['पहले तैयारी', 2.2]], ['Only one who ', {k: 'prepared first'}, ' climbs the high steps.']),
    b(13, [['ये उसे भेजिए', 0.2]], ['Send this to someone ', {k: 'going to Sabarimala this year'}, '.']),
    b(14, [['स्वामिये शरणम् अय्यप्पा', 0], ['कमेंट कीजिए', 2.6], ['फ़ॉलो कीजिए', 3.4]], ['Have you ever kept a 41-day vow? Comment ', {k: '1, 2 or 3'}, '.']),
  ];
};

const HILL = ['#1a3a2a', '#3a6a4a', '#8ab08a'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const NIGHT = ['#0e1a2a', '#1f3550', '#3f6a8a'];
const SKY = (L) => [[0, ...DUSK], [L[1], ...GOLD], [L[2], ...HILL], [L[4], ...GOLD], [L[6], ...DUSK], [L[8], ...GOLD], [L[10], ...NIGHT], [L[12], ...GOLD], [L[12], ...HILL], [L[14], '#241a52', '#5a4598', '#a88bd6']];

// steps with the shrine on top; origin at the foot of the steps
const Shrine = ({t, y = FLOOR, s = 1, lit = 0, glow = 1}) => (
  <g transform={`translate(540 ${y}) scale(${s})`}>
    {glow > 0 && <circle cy={-640} r={300} fill="url(#aura)" opacity={glow} />}
    <g transform="translate(0 -540)"><Temple s={0.62} t={t} /></g>
    <Steps n={18} lit={lit} w={640} />
  </g>
);
// a pilgrim with the irumudi on the head
const Pilgrim = ({t, x, y, s = 0.5, f = 1, irumudi = 1, folded = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>
    <Shadow><Devotee t={t} folded={folded} /></Shadow>
    {irumudi > 0 && <g transform="translate(0 -690)" opacity={irumudi}><Irumudi s={0.9} /></g>}
  </g>
);
const Icon = ({x, y, o, children}) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r="78" fill="#fbf2df" stroke="#c9a24a" strokeWidth="6" />{children}</g>;

const scenes = [
  // 0 hook: the steps, a man without the bundle stopped at the foot
  ({t, k}) => (
    <g>
      <Shrine t={t} y={1380} s={0.9} />
      <Pilgrim t={t} x={250} y={FLOOR} s={0.48} irumudi={0} folded={0} />
      <g transform="translate(250 1000)"><Cross o={k(1.2, 1.8)} /></g>
      <g transform="translate(850 760)"><Q t={t} s={0.7} /></g>
    </g>
  ),
  // 1 the condition starts at home, 41 days before
  ({t, k}) => (
    <g>
      <g transform={`translate(330 ${FLOOR})`}><House w={300} h={260} /></g>
      <g transform="translate(760 900)" opacity={k(0.6, 1.4)}><Cal top="दिन" num="41" /></g>
      <Pilgrim t={t} x={330 + 400 * k(2.6)} y={FLOOR} s={0.42} irumudi={0} />
    </g>
  ),
  // 2 Pathinettam Padi
  ({t, k}) => (<Shrine t={t} y={1440} s={1.05} lit={Math.round(18 * k(0.2))} />),
  // 3 only with the irumudi on the head
  ({t, k}) => (
    <g>
      <Shrine t={t} y={1440} s={1.05} lit={18} glow={0.6} />
      <Pilgrim t={t} x={540} y={FLOOR - 80 * k(1.6)} s={0.5} />
      <g transform="translate(860 900)"><Tick o={k(2, 2.6)} /></g>
    </g>
  ),
  // 4 the two-part bundle
  ({t, k}) => (
    <g>
      <g transform="translate(540 920) scale(2.4)"><Irumudi /></g>
      <Aura cx={540 - 144} cy={920} r={180} o={k(0.8, 1.6) * (1 - k(2.8, 3.4))} />
      <Aura cx={540 + 144} cy={920} r={180} o={k(2.8, 3.4)} />
      <g transform="translate(396 1150)" opacity={k(0.8, 1.6)}><Coconut s={0.7} ghee={1} /></g>
      <g transform="translate(684 1150)" opacity={k(2.8, 3.4)}><rect x="-60" y="-40" width="120" height="80" rx="10" fill="#8a6a4a" /></g>
    </g>
  ),
  // 5 the 41-day mandala vow
  ({t, k}) => (
    <g>
      <g transform="translate(540 880) scale(1.4)"><Cal top="मंडल व्रत" num="41" /></g>
      <Pilgrim t={t} x={540} y={FLOOR} s={0.42} irumudi={0} />
    </g>
  ),
  // 6 black clothes, mala, vegetarian food, celibacy
  ({t, k}) => (
    <g>
      <Pilgrim t={t} x={540} y={FLOOR} s={0.62} irumudi={0} />
      <Icon x={180} y={760} o={k(0.4, 1)}><rect x="-30" y="-44" width="60" height="88" rx="10" fill="#1c1a22" /></Icon>
      <Icon x={900} y={760} o={k(1, 1.6)}><circle r="40" fill="none" stroke="#6a3a1e" strokeWidth="10" strokeDasharray="4 8" /></Icon>
      <Icon x={180} y={1020} o={k(2.4, 3)}><path d="M-34 10 Q 0 -60 34 10Z" fill="#6a9e5a" /><ellipse cy="14" rx="44" ry="12" fill="#c9a24a" /></Icon>
      <Icon x={900} y={1020} o={k(3.6, 4.2)}><path d="M0 -40 L 10 -10 L 40 -10 L 16 10 L 26 40 L 0 22 L -26 40 L -16 10 L -40 -10 L -10 -10Z" fill="#f4c542" /></Icon>
    </g>
  ),
  // 7 no haircut, no shave; they call each other Swami
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 340} r={420} o={k(2, 3)} />
      <Pilgrim t={t} x={360} y={FLOOR} s={0.6} irumudi={0} folded={k(2, 2.6) > 0.5 ? 1 : 0} />
      <Pilgrim t={t} x={720} y={FLOOR} s={0.6} f={-1} irumudi={0} folded={k(2, 2.6) > 0.5 ? 1 : 0} />
    </g>
  ),
  // 8 ghee coconut
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={900} r={340} o={k(2.6, 3.6)} />
      <g transform="translate(540 920) scale(2.6)"><Coconut ghee={k(0.6, 2.6)} /></g>
    </g>
  ),
  // 8 ghee coconut
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={900} r={340} o={k(2.6, 3.6)} />
      <g transform="translate(540 920) scale(2.6)"><Coconut ghee={k(0.6, 2.6)} /></g>
    </g>
  ),
  // 9 meaning of the 18: 5 + 8 + 3 + 2
  ({t, k}) => {
    const groups = [[5, '#f4c542'], [8, '#c43c3c'], [3, '#2a5aa8'], [2, '#f4f1e8']];
    let i0 = 0;
    return (
      <g transform="translate(540 1440) scale(1.05)">
        {groups.map(([n, c], g) => {
          const from = i0; i0 += n;
          return Array.from({length: n}, (_, j) => {
            const i = from + j;
            return <rect key={i} x={-320 + (i * 640) / (18 * 2.2)} y={-(i + 1) * 30} width={640 - (i * 640) / (18 * 1.1)} height="30" fill={c} stroke="#6a4a1a" strokeWidth="2" opacity={0.25 + 0.75 * k(2.6 + g * 0.8, 3.2 + g * 0.8)} />;
          });
        })}
      </g>
    );
  },
  // 10 each step leaves one bond behind
  ({t, k}) => (
    <g>
      <Shrine t={t} y={1440} s={1.05} lit={Math.round(18 * k(0.4))} glow={0.6} />
      <Pilgrim t={t} x={540} y={FLOOR - 400 * k(0.4)} s={0.36} />
    </g>
  ),
  // 12 lesson: prepare first
  ({t, k}) => (
    <g>
      <Shrine t={t} y={1440} s={1.05} lit={18} glow={1} />
      <Pilgrim t={t} x={600} y={1000} s={0.36} />
    </g>
  ),
  // 12 lesson: prepare first
  ({t, k}) => (
    <g>
      <Shrine t={t} y={1440} s={1.05} lit={18} glow={1} />
      <Pilgrim t={t} x={600} y={1000} s={0.36} />
    </g>
  ),
  // 13 CTA
  ({t}) => (<Shrine t={t} y={FLOOR} s={0.6} lit={18} />),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'rsabari2', bubble: {line: 9, text: 'ये उसे भेजिए', y: 400}, options: ['हाँ', 'नहीं', 'रखना है']});

const Thumb = () => (
  <Cover sky={HILL} title="18 सीढ़ियाँ, हर कोई क्यों नहीं?" pill="शर्त: 41 दिन">
    <Shrine t={0.3} y={1500} s={0.9} lit={18} glow={0.8} />
    <Pilgrim t={0.3} x={540} y={1460} s={0.36} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="RSABARI2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="RSABARI2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
