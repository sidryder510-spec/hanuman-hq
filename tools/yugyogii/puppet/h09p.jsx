// "सुग्रीव अपने ही भाई बाली से जान बचाकर क्यों भाग रहे थे?" — Hanuman series Part 9, long arm of length test E3 (75-85 s). Puppet-stage format. No part number up front.
// Source: Valmiki Ramayana, Kishkindha Kanda 9 (Mayavi, the cave, the year of waiting, the blood, the rock, the crowning) and 10 (Vali's return, Sugriva's plea, the misunderstanding, exile, Rishyamuka). Cliffhanger: Kishkindha 11 (why Vali cannot enter Rishyamuka).
// Script: teams/yugyogii/episodes/hanuman-09/lines.json. Royal, Hanuman (now with robe colours), Q, Peak from h08p.jsx. Cave, Boulder, Blood, Mayavi, CrownIt, Thought are new; Throne from hchir.jsx.
// Hook rule (14 Dec): frame 0 moves (Sugriva already running, Vali's shadow behind him, "?" pulses); the second question (the cave) lands by ~5 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Stitch, Mala, Cal} from './kit.jsx';
import TIMING from './h09p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['भाई से डर?', -0.5], ['जान बचाकर', 1.2]], cap: ['Why was Sugriva ', {k: 'running for his life'}, ' from his own brother Vali?']},
  {t: L[1], e: nx(1), pills: [['एक बंद गुफा', L[1] + 0.6]], cap: ['And how did ', {k: 'one closed cave'}, ' make two brothers enemies?']},
  {t: L[2], e: nx(2), pills: [['वाल्मीकि रामायण', L[2]], ['किष्किंधा कांड', L[2] + 1.5]], cap: ['Valmiki Ramayana: one night the asura ', {k: 'Mayavi'}, ' came to challenge Vali.']},
  {t: L[3], e: nx(3), pills: [['पीछा', L[3] + 0.6]], cap: ['Vali chased him, Sugriva went too, and the asura ', {k: 'ran into a cave'}, '.']},
  {t: L[4], e: nx(4), pills: [['यहीं रुको', L[4] + 0.8]], cap: ['Vali: Sugriva, ', {k: 'wait here at the mouth'}, '. I will kill him and come back.']},
  {t: L[5], e: nx(5), pills: [['एक साल से ज़्यादा', L[5] + 0.6]], cap: ['Sugriva waited ', {k: 'more than a year'}, '.']},
  {t: L[6], e: nx(6), pills: [['झाग वाला खून', L[6] + 0.8]], cap: ['Then foaming ', {k: 'blood flowed out'}, ', and no sound of Vali.']},
  {t: L[7], e: nx(7), pills: [['भाई मारे गए?', L[7] + 0.6], ['शिला से बंद', L[7] + 3.4]], cap: ['Sugriva thought his brother was dead, and ', {k: 'sealed the cave with a huge rock'}, '.']},
  {t: L[8], e: nx(8), pills: [['राजा सुग्रीव', L[8] + 1.0]], cap: ['He came back grieving, and the ministers ', {k: 'made him king'}, '.']},
  {t: L[9], e: nx(9), pills: [['बाली जीवित!', L[9] + 0.4]], cap: ['But Vali was alive. He came back and ', {k: 'saw Sugriva on the throne'}, '.']},
  {t: L[10], e: nx(10), pills: [['क्षमा', L[10] + 0.8]], cap: ['Sugriva begged forgiveness and ', {k: 'offered the kingdom back'}, '.']},
  {t: L[11], e: nx(11), pills: [['गलतफहमी', L[11] + 0.6]], cap: ['But Vali believed Sugriva had ', {k: 'shut him in for the throne'}, '.']},
  {t: L[12], e: nx(12), pills: [['एक वस्त्र में', L[12] + 0.8], ['पत्नी भी छीनी', L[12] + 3.2]], cap: ['He threw Sugriva out ', {k: 'with one cloth'}, ' and took his wife too.']},
  {t: L[13], e: nx(13), pills: [['ऋष्यमूक पर्वत', L[13] + 0.6]], cap: ['Since then Sugriva lived on ', {k: 'Rishyamuka'}, ', where Vali could not come.']},
  {t: L[14], e: nx(14), pills: [['हमारी सीख', L[14]], ['बात कीजिए', L[14] + 2.0]], cap: ['Our lesson: ', {k: 'one unspoken misunderstanding'}, ' can make even brothers enemies.']},
  {t: L[15], e: nx(15), pills: [['पर्वत पर क्यों नहीं?', L[15] + 0.6]], cap: ['But why could Vali ', {k: 'never set foot on Rishyamuka'}, '?']},
  {t: L[16], e: nx(16), pills: [['कमेंट कीजिए', L[16]]], cap: ['Comment ', {k: 'Jai Shri Ram'}, '.']},
  {t: L[17], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[17]], ['फ़ॉलो कीजिए', L[17] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const NIGHT = ['#120c2a', '#2a1f4a', '#4a3a6a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const RED = ['#2a0c16', '#5a1a24', '#a04a3a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const SKY = [
  [0, ...['#241a3a', '#4a3a5a', '#8a6a7a']], [L[1], ...NIGHT], [L[2], ...NIGHT], [L[3], ...NIGHT], [L[4], ...NIGHT],
  [L[5], ...DAY], [L[6], ...RED], [L[7], ...RED], [L[8], ...GOLD], [L[9], ...RED], [L[10], ...RED], [L[11], ...RED],
  [L[12], '#241a3a', '#4a3a5a', '#8a6a7a'], [L[13], ...DAY], [L[14], ...GOLD], [L[15], ...NIGHT], [L[16], ...GOLD], [L[17], '#241a52', '#5a4598', '#a88bd6'],
].map(([t, a, b, c]) => [t, a, b, c]);

const Royal = ({skin, robe, dhoti, trim = '#f4d35e', crown, beard, braid, folded = 0, arm = 0, t = 0}) => (
  <g>
    {braid && <path d="M-40 -600 Q -120 -520 -90 -330" stroke="#1c1218" strokeWidth="26" fill="none" strokeLinecap="round" />}
    <Limb x={-24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <Limb x={24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <path d="M-82 -320 L82 -320 L98 -150 L-98 -150Z" fill={dhoti} />
    <path d="M-98 -170 L98 -170 L98 -150 L-98 -150Z" fill={trim} />
    <Stitch d="M-72 -310 L-88 -170 M72 -310 L88 -170" />
    <path d="M-66 -510 Q 0 -535 66 -510 L 82 -320 L -82 -320Z" fill={robe} />
    <path d="M-66 -470 L82 -380" stroke={trim} strokeWidth="10" strokeDasharray="2 14" strokeLinecap="round" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-495} len={85} rot={-125} color={robe}><Limb x={0} y={85} len={70} rot={-80} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={85} rot={-55} color={robe}><Limb x={0} y={85} len={90} rot={80} color={robe} /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-495} len={90} rot={-20 - 70 * arm} color={robe}><Limb x={0} y={90} len={85} rot={-30 * (1 - arm)} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={90} rot={25} color={robe}><Limb x={0} y={90} len={80} rot={-20} color={robe} /></Limb>
      </g>
    )}
    <g transform="translate(0 -585)">
      <Face r={58} skin={skin} tilak="#c43c3c" />
      {beard && <path d="M-34 24 Q 0 110 52 40 Q 20 70 -34 24Z" fill="#f2eee6" stroke="#cfc8bb" strokeWidth="3" />}
      {crown === 'king' && <g><path d="M-46 -40 L-46 -78 L-26 -96 L0 -120 L26 -96 L46 -78 L46 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-80" r="10" fill="#c43c3c" /></g>}
      {crown === 'prince' && <g><path d="M-44 -38 L-40 -84 L-18 -70 L0 -110 L18 -70 L40 -84 L44 -38Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-70" r="9" fill="#3a8fd6" /></g>}
      {crown === 'queen' && <g><path d="M-52 -30 Q -50 -96 0 -100 Q 50 -96 52 -30Z" fill="#1c1218" /><path d="M-26 -62 L0 -92 L26 -62Z" fill="#f4d35e" /><circle cx="0" cy="-66" r="6" fill="#c43c3c" /></g>}
    </g>
  </g>
);

const Hanuman = ({t, swing = 0, folded = 0, angry = 0, c = '#c0502d', robe = '#d0613a', dhoti = '#e8892f', sash = '#f4d35e'}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke={c} strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color={c} />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color={c} />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill={dhoti} />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill={robe} />
    <path d="M-70 -440 L80 -300" stroke={sash} strokeWidth="12" />
    {folded > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={90} rot={-125} color={c}><Limb x={0} y={90} len={75} rot={-80} color={c} /></Limb>
        <Limb x={-70} y={-455} len={90} rot={-55} color={c}><Limb x={0} y={90} len={95} rot={80} color={c} /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={70} y={-455} len={95} rot={-30 - 110 * swing} color={c}>
          <Limb x={0} y={95} len={85} rot={-30} color={c}>
            <g transform="translate(0 95)">
              <rect x="-9" y="-10" width="18" height="150" rx="8" fill="#b8860b" />
              <circle cx="0" cy="170" r="52" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />
              <circle cx="0" cy="170" r="18" fill="#c43c3c" />
            </g>
          </Limb>
        </Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color={c}><Limb x={0} y={95} len={80} rot={-25} color={c} /></Limb>
      </g>
    )}
    <g transform="translate(0 -545)">
      <circle cx="-62" cy="-6" r="20" fill={c} />
      <circle r="66" fill={c} />
      <ellipse cx="10" cy="16" rx="46" ry="38" fill="#f0c9a0" />
      <ellipse cx="18" cy="36" rx="32" ry="20" fill="#e8b48a" />
      <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="32" cy="-2" r="6" fill="#2b1a10" />
      {angry ? <path d="M8 46 q 14 -10 28 0" stroke="#2b1a10" strokeWidth="5" fill="none" /> : <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />}
      {angry ? <path d="M-14 -20 L 10 -10 M 48 -20 L 24 -10" stroke="#2b1a10" strokeWidth="6" strokeLinecap="round" /> : null}
      <path d="M-50 -40 L-30 -96 L-10 -60 L10 -110 L30 -60 L50 -96 L62 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <path d="M16 -56 v 26" stroke="#c43c3c" strokeWidth="7" strokeLinecap="round" />
    </g>
  </g>
);

const Q = ({t, s = 1}) => <text x="0" y="0" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={200 * s} fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={0.7 + 0.3 * Math.sin(t * 4)}>?</text>;
const Peak = ({x, y, s = 1, c = '#5a3a5a'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-320 0 L -120 -300 L -40 -220 L 60 -380 L 320 0Z" fill={c} />
);
const BigSun = ({t, rise}) => (
  <g transform={`translate(540 ${980 - 380 * rise})`}>
    <circle r={260} fill="url(#aura)" />
    <g transform={`rotate(${t * 10})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-16 -150 L0 -215 L16 -150Z" fill="#f7b733" />)}</g>
    <circle r="135" fill="#f5a623" stroke="#fde2a0" strokeWidth="8" />
    <circle r="100" fill="#f7c64a" />
  </g>
);

const Book = ({glow = 0}) => (
  <g>
    {glow > 0 && <circle r={150} fill="url(#aura)" opacity={glow} />}
    <rect x="-110" y="-70" width="220" height="140" rx="12" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="7" />
    <path d="M0 -70 V 70" stroke="#8a5a2a" strokeWidth="6" />
    {[-40, -15, 10, 35].map((y) => <g key={y}><path d={`M-90 ${y} H -18`} stroke="#b89a6a" strokeWidth="5" /><path d={`M18 ${y} H 90`} stroke="#b89a6a" strokeWidth="5" /></g>)}
  </g>
);

const Waves2 = ({t, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const k = (t * 0.8 + i / 3) % 1;
      return <path key={i} d={`M 0 ${-60 - 90 * k} Q ${70 + 90 * k} 0 0 ${60 + 90 * k}`} stroke="#fff6c8" strokeWidth="10" fill="none" strokeLinecap="round" opacity={1 - k} />;
    })}
  </g>
);

const Cloud = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x + Math.sin(t * 0.6 + x) * 14} ${y}) scale(${s})`} opacity="0.85">
    <ellipse cx="0" cy="0" rx="110" ry="46" fill="#fff" /><circle cx="-40" cy="-30" r="46" fill="#fff" /><circle cx="36" cy="-38" r="56" fill="#fff" />
  </g>
);

const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Lakshman = (p) => <Royal skin="#e6b98f" robe="#d8573a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Enemy = (p) => <Royal skin="#5a4a6a" robe="#3a1a2a" dhoti="#2a1a2a" trim="#8a6a4a" crown="king" {...p} />;
// a bow slung on the shoulder (drawn in front of a Royal, at its side)
const Bow = ({x = 95, y = -560, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -150 Q 70 0 0 150" stroke="#8a5a2a" strokeWidth="12" fill="none" strokeLinecap="round" />
    <path d="M0 -150 L 0 150" stroke="#f4f1e8" strokeWidth="3" />
  </g>
);
// the mendicant: ochre robe to the ankles, shaved head, staff; a vanara tail peeks out under the hem
const Bhikshu = ({t, folded = 1, tail = 1}) => (
  <g>
    <path d={`M30 -10 Q 120 ${-20 + 14 * Math.sin(t * 4)} 140 -90`} stroke="#c0502d" strokeWidth="18" fill="none" strokeLinecap="round" opacity={tail} />
    <rect x="-150" y="-760" width="14" height="760" rx="7" fill="#8a5a2a" />
    <circle cx="-143" cy="-770" r="16" fill="#b8860b" />
    <path d="M-70 -500 Q 0 -525 70 -500 L 104 -20 L -104 -20Z" fill="#e0892f" />
    <path d="M-60 -480 L 96 -60" stroke="#c0602d" strokeWidth="16" />
    <Stitch d="M-80 -420 L -96 -40 M80 -420 L 96 -40" />
    <rect x="-60" y="-24" width="40" height="24" rx="10" fill="#c0502d" /><rect x="20" y="-24" width="40" height="24" rx="10" fill="#c0502d" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-480} len={85} rot={-125} color="#e0892f"><Limb x={0} y={85} len={70} rot={-80} color="#e0892f" /></Limb>
        <Limb x={-66} y={-480} len={85} rot={-55} color="#e0892f"><Limb x={0} y={85} len={90} rot={80} color="#e0892f" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-480} len={90} rot={-60} color="#e0892f"><Limb x={0} y={90} len={80} rot={-40} color="#e0892f" /></Limb>
        <Limb x={-66} y={-480} len={90} rot={60} color="#e0892f"><Limb x={0} y={90} len={80} rot={-30} color="#e0892f" /></Limb>
      </g>
    )}
    <g transform="translate(0 -565)">
      <Face r={58} skin="#d9a77a" tilak="#f4f1e8" ear={false} />
      <path d="M-58 -10 Q -50 -64 0 -66 Q 40 -62 52 -30" stroke="#b5845a" strokeWidth="4" fill="none" />
      <circle cx="-30" cy="-58" r="7" fill="#3a2a1a" />
    </g>
  </g>
);
// Vali's shadow over the hills
const ValiShadow = ({t, o}) => (
  <g opacity={o} transform={`translate(540 ${1300 + 6 * Math.sin(t * 2)}) scale(1.6)`}><Hanuman t={t} c="#1a1024" /></g>
);
// an upraised sword that tips down and drops
const Sword = ({k}) => (
  <g transform={`rotate(${-20 + 130 * k})`}>
    <rect x="-10" y="-300" width="20" height="260" rx="6" fill="#d8d8e0" stroke="#8a8a9a" strokeWidth="3" />
    <path d="M-10 -300 L 0 -340 L 10 -300Z" fill="#d8d8e0" />
    <rect x="-44" y="-44" width="88" height="16" rx="6" fill="#b8860b" />
    <rect x="-10" y="-28" width="20" height="70" rx="6" fill="#5a2a1a" />
  </g>
);
const Agni = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle cy="-120" r="240" fill="url(#aura)" />
    <path d="M-150 0 L 150 0 L 120 50 L -120 50Z" fill="#6a3a1e" />
    {[[-70, 0.9], [70, 0.9], [0, 1.25]].map(([x, h], i) => (
      <path key={i} transform={`translate(${x} 0) scale(1 ${h + 0.08 * Math.sin(t * 9 + i)})`} d={`M-60 0 Q -70 -120 ${-6 + 8 * Math.sin(t * 7 + i)} -230 Q 70 -120 60 0Z`} fill={i === 2 ? '#f7b733' : '#e8582a'} />
    ))}
    <path transform={`scale(1 ${1 + 0.1 * Math.sin(t * 11)})`} d="M-30 0 Q -34 -70 0 -130 Q 34 -70 30 0Z" fill="#fff1a8" />
  </g>
);
const Tick = ({o = 1}) => <g opacity={o}><circle r="34" fill="#2f6a2a" /><path d="M-16 0 l 11 12 l 22 -24" stroke="#fff" strokeWidth="7" fill="none" /></g>;
const Swirl = ({t, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => <path key={i} transform={`rotate(${t * 60 + i * 120})`} d="M0 -160 Q 120 -120 140 0" stroke="#e8f4ff" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.7" />)}
  </g>
);

const Throne = () => (
  <g>
    <path d="M-170 0 L-170 -560 Q 0 -700 170 -560 L 170 0Z" fill="#a0302a" stroke="#f4d35e" strokeWidth="10" />
    <rect x="-200" y="-260" width="400" height="60" rx="16" fill="#f4d35e" />
    <circle cx="0" cy="-560" r="40" fill="#f4d35e" /><circle cx="0" cy="-560" r="18" fill="#c43c3c" />
  </g>
);
// the cave in a rock face; the mouth is dark
const Cave = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-340 0 Q -360 -470 -120 -560 Q 40 -620 200 -540 Q 360 -460 340 0Z" fill="#5a4a5a" />
    <path d="M-250 -300 q 60 -40 130 -20 M 120 -430 q 70 10 120 60" stroke="#7a6a7a" strokeWidth="12" fill="none" strokeLinecap="round" />
    <path d="M-180 0 Q -200 -350 0 -370 Q 200 -350 180 0Z" fill="#0e0810" />
  </g>
);
const Boulder = ({rot = 0}) => (
  <g transform={`rotate(${rot} 0 -200)`}>
    <ellipse cx="0" cy="-200" rx="225" ry="205" fill="#7a6a6a" stroke="#3a2a2a" strokeWidth="8" />
    <path d="M-120 -300 q 50 -40 110 -14 M 40 -120 q 60 10 100 -30" stroke="#9a8a8a" strokeWidth="12" fill="none" strokeLinecap="round" />
  </g>
);
// foaming blood spreading out of the cave mouth
const Blood = ({k, t}) => (
  <g opacity={Math.min(1, k * 3)}>
    <path d={`M-90 0 Q -40 ${-10} 0 -6 Q 50 -12 90 0 Q ${150 + 160 * k} ${30 + 40 * k} 0 ${40 + 60 * k} Q ${-150 - 160 * k} ${30 + 40 * k} -90 0Z`} fill="#8a1a1a" />
    {Array.from({length: 7}, (_, i) => <circle key={i} cx={(i - 3) * (40 + 60 * k)} cy={22 + 30 * k + 6 * Math.sin(t * 4 + i)} r={10 + 4 * Math.sin(t * 5 + i * 2)} fill="#f2d6d6" opacity="0.8" />)}
  </g>
);
const Vali = ({t, swing = 0, folded = 0, angry = 0}) => <Hanuman t={t} angry={angry} c="#c9a13a" robe="#7a1d12" dhoti="#4a1a1a" swing={swing} folded={folded} />;
const Sugriva = ({t, swing = 0, folded = 0}) => <Hanuman t={t} c="#9a6a3a" robe="#2f7a5a" dhoti="#e8dcc8" sash="#c9e8a0" swing={swing} folded={folded} />;
const Minister = ({t}) => <Hanuman t={t} c="#7a5a4a" robe="#5a4a7a" folded={1} />;
const Dark = (p) => <Hanuman c="#1a1024" robe="#1a1024" dhoti="#1a1024" sash="#2a1a34" {...p} />;
const Ruma = (p) => <Royal skin="#b07a4a" robe="#2a7a7a" dhoti="#f4d35e" crown="queen" braid {...p} />;
// the asura: dark skin, horns, raised fist
const Mayavi = ({t, arm = 0}) => (
  <g>
    <Royal skin="#4a3a5a" robe="#2a1020" dhoti="#1a0a14" trim="#8a2a2a" crown={null} arm={arm} t={t} />
    <g transform="translate(0 -585)">
      <path d="M-40 -46 Q -100 -100 -70 -160 Q -60 -104 -18 -62Z" fill="#e8dcc8" stroke="#6a5a4a" strokeWidth="4" />
      <path d="M40 -46 Q 100 -100 70 -160 Q 60 -104 18 -62Z" fill="#e8dcc8" stroke="#6a5a4a" strokeWidth="4" />
      <path d="M-6 18 l 6 18 l 6 -18" fill="#fff" />
    </g>
  </g>
);
const CrownIt = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-60 0 L-60 -50 L-30 -80 L0 -120 L30 -80 L60 -50 L60 0Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="6" />
    <circle cx="0" cy="-60" r="14" fill="#c43c3c" />
  </g>
);
// a thought cloud (what Vali believes)
const Thought = ({o = 1, children}) => (
  <g opacity={o}>
    <circle cx="-170" cy="210" r="16" fill="#fff7e6" /><circle cx="-130" cy="170" r="24" fill="#fff7e6" />
    <ellipse cx="0" cy="0" rx="230" ry="170" fill="#fff7e6" stroke="#7a1d12" strokeWidth="6" />
    {children}
  </g>
);
const Moon = ({x, y, r = 56}) => <g transform={`translate(${x} ${y})`}><circle r={r * 2.2} fill="url(#aura)" opacity="0.6" /><circle r={r} fill="#fdf3c8" /><circle cx={r * 0.35} cy={-r * 0.2} r={r * 0.85} fill="#2a1f4a" opacity="0.25" /></g>;

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const run = Math.abs(Math.sin(t * 9)) * 18;
  const tremble = Math.sin(t * 30) * 4;
  const A = (i) => (i === 0 ? (t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2)) : vis(t, L[i], (i + 1 < L.length ? L[i + 1] : DUR) + 0.2));
  const k = (i, a = 0.4, b) => ramp(t, L[i] + a, b === undefined ? nx(i) - 0.2 : L[i] + b, 0, 1, ease);
  const hookX = 820 - 380 * ramp(t, 0, nx(0), 0, 1);
  const chase = k(3, 0.3);
  const enter = k(4, 2.6);
  const months = Math.max(1, Math.min(12, 1 + Math.floor(ramp(t, L[5] + 0.3, nx(5) - 0.3, 0, 12))));
  const bloodK = k(6, 0.6);
  const roll = k(7, 2.2);
  const push = k(9, 0.2, 1.6);
  const offer = k(10, 0.8);
  const exile = k(12, 0.6);
  const bub = vis(t, L[16], L[17], 0.3);
  const finA = ramp(t, L[16] - 0.3, L[16] + 0.3);
  const malaA = ramp(t, L[17] - 0.2, L[17] + 0.3);
  const count = Math.floor(ramp(t, L[17], DUR - 0.4, 0, 36));
  const zoom = t >= L[6] && t < L[8] ? ramp(t, L[6], L[6] + 2, 0, 0.06) : t >= L[15] && t < L[16] ? ramp(t, L[15], L[15] + 1.5, 0, 0.08) : 0;
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + zoom + (t > L[17] ? ramp(t, L[17], DUR, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0 hook: Sugriva already running, Vali's shadow behind him */}
          <g opacity={A(0)}>
            <g transform={`translate(${Math.min(hookX + 200, 820)} ${1330}) scale(1.55)`} opacity="0.6"><Dark t={t} swing={0.7} /></g>
            <g transform={`translate(${hookX} ${FLOOR - run}) scale(-0.82 0.82)`}><Shadow><Sugriva t={t * 3} swing={0.3} /></Shadow></g>
            <g transform="translate(250 680)"><Q t={t} s={1.1} /></g>
          </g>
          {/* 1 the cave between the two brothers */}
          <g opacity={A(1)}>
            <g transform={`translate(540 ${FLOOR})`}><Cave s={0.9} /><g transform="translate(70 0) scale(0.6)"><Boulder /></g></g>
            <g transform={`translate(190 ${FLOOR}) scale(0.72)`}><Shadow><Vali t={t} swing={0.6} /></Shadow></g>
            <g transform={`translate(890 ${FLOOR}) scale(-0.7 0.7)`}><Shadow><Sugriva t={t} folded={1} /></Shadow></g>
            <g transform="translate(540 640)"><Q t={t} s={0.9} /></g>
          </g>
          {/* 2 night: Mayavi roars a challenge, Vali steps out */}
          <g opacity={A(2)}>
            <Moon x={830} y={560} />
            <g transform={`translate(760 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Mayavi t={t} arm={0.5 + 0.5 * Math.abs(Math.sin(t * 3))} /></Shadow></g>
            <g transform={`translate(${250 + 60 * k(2, 1.0)} ${FLOOR}) scale(0.9)`}><Shadow><Vali t={t} swing={0.5 * k(2, 1.0)} /></Shadow></g>
          </g>
          {/* 3 the chase into the cave */}
          <g opacity={A(3)}>
            <Moon x={300} y={560} r={44} />
            <g transform={`translate(860 ${FLOOR}) scale(0.75)`}><Cave /></g>
            <g transform={`translate(${560 + 300 * chase} ${FLOOR - run * 0.6}) scale(${0.75 - 0.35 * chase})`} opacity={1 - Math.max(0, chase - 0.7) / 0.3}><Shadow><Mayavi t={t} /></Shadow></g>
            <g transform={`translate(${180 + 330 * chase} ${FLOOR - run}) scale(0.78)`}><Shadow><Vali t={t * 2} swing={0.4} /></Shadow></g>
            <g transform={`translate(${-40 + 260 * chase} ${FLOOR - run}) scale(0.62)`}><Shadow><Sugriva t={t * 2} /></Shadow></g>
          </g>
          {/* 4 "wait here": Vali goes in, Sugriva stays */}
          <g opacity={A(4)}>
            <g transform={`translate(640 ${FLOOR})`}><Cave s={0.9} /></g>
            <g transform={`translate(${560 + 80 * enter} ${FLOOR - 40 * enter}) scale(${-(0.8 - 0.45 * enter)} ${0.8 - 0.45 * enter})`} opacity={1 - enter}><Shadow><Vali t={t} swing={0.7 * (1 - enter)} /></Shadow></g>
            <g transform={`translate(220 ${FLOOR}) scale(0.78)`}><Shadow><Sugriva t={t} folded={1} /></Shadow></g>
          </g>
          {/* 5 a year of waiting */}
          <g opacity={A(5)}>
            <g transform={`translate(660 ${FLOOR})`}><Cave s={0.85} /></g>
            <g transform={`translate(220 ${FLOOR}) scale(0.78)`}><Shadow><Sugriva t={t} folded={1} /></Shadow></g>
            <g transform="translate(800 720) scale(0.9)"><Cal top="महीना" num={months} /></g>
            <g transform={`translate(${200 + 680 * ((t - L[5]) * 0.6 % 1)} ${600 - 140 * Math.sin(Math.PI * ((t - L[5]) * 0.6 % 1))})`}><circle r="34" fill="#fdf3c8" /></g>
          </g>
          {/* 6 blood flows out, no sound of Vali */}
          <g opacity={A(6)}>
            <g transform={`translate(640 ${FLOOR})`}><Cave s={0.9} /><g transform="translate(0 -70)"><Blood k={bloodK} t={t} /></g></g>
            <g transform={`translate(${220 + tremble} ${FLOOR}) scale(0.78)`}><Shadow><Sugriva t={t} swing={0.15} /></Shadow></g>
          </g>
          {/* 7 he thinks his brother is dead and seals the cave with a rock */}
          <g opacity={A(7)}>
            <g transform={`translate(640 ${FLOOR})`}><Cave s={0.9} /><g transform="translate(0 -70)"><Blood k={1} t={t} /></g></g>
            <g transform={`translate(${1000 - 360 * roll} ${FLOOR}) scale(0.95)`}><Boulder rot={-200 * roll} /></g>
            <g transform={`translate(${220 + 40 * roll} ${FLOOR}) scale(0.78)`}><Shadow><Sugriva t={t} swing={0.3 + 0.4 * roll} /></Shadow></g>
          </g>
          {/* 8 the ministers make him king */}
          <g opacity={A(8)}>
            <Aura cx={540} cy={FLOOR - 420} r={380} o={0.8} />
            <g transform={`translate(540 ${FLOOR}) scale(0.95)`}><Throne /></g>
            <g transform={`translate(540 ${FLOOR - 140}) scale(0.7)`}><Sugriva t={t} folded={1} /></g>
            <g transform={`translate(160 ${FLOOR}) scale(0.55)`}><Shadow><Minister t={t} /></Shadow></g>
            <g transform={`translate(920 ${FLOOR}) scale(-0.55 0.55)`}><Shadow><Minister t={t} /></Shadow></g>
          </g>
          {/* 9 Vali is alive: he pushes the rock aside and sees the new king */}
          <g opacity={A(9)}>
            <g transform={`translate(300 ${FLOOR})`}><Cave s={0.7} /></g>
            <g transform={`translate(${300 + 220 * push} ${FLOOR}) scale(0.65)`}><Boulder rot={60 * push} /></g>
            <Aura cx={300} cy={FLOOR - 300} r={260} o={push * 0.7} />
            <g transform={`translate(300 ${FLOOR}) scale(${0.45 + 0.35 * push})`} opacity={push}><Shadow><Vali t={t} swing={0.8} angry={1} /></Shadow></g>
            <g transform={`translate(850 ${FLOOR}) scale(0.55)`}><Throne /></g>
            <g transform={`translate(850 ${FLOOR - 80}) scale(0.42)`}><Sugriva t={t} folded={1} /></g>
          </g>
          {/* 10 Sugriva begs pardon and offers the crown */}
          <g opacity={A(10)}>
            <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Vali t={t} /></Shadow></g>
            <g transform={`translate(780 ${FLOOR}) scale(-0.8 0.8)`}><Shadow><Sugriva t={t} folded={1} /></Shadow></g>
            <g transform={`translate(${740 - 300 * offer} ${880 - 120 * offer + 10 * Math.sin(t * 3)})`}><Aura cx={0} cy={-60} r={120} o={0.7} /><CrownIt s={0.9} /></g>
          </g>
          {/* 11 what Vali believes: shut in for the throne */}
          <g opacity={A(11)}>
            <Aura cx={300} cy={FLOOR - 350} r={300} o={0.5} />
            <g transform={`translate(300 ${FLOOR}) scale(0.9)`}><Shadow><Vali t={t} swing={0.3 + 0.2 * Math.abs(Math.sin(t * 4))} angry={1} /></Shadow></g>
            <g transform="translate(720 760)">
              <Thought o={k(11, 0.4, 1.0)}>
                <g transform="translate(-80 110) scale(0.32)"><Cave /><g transform="translate(0 0)"><Boulder /></g></g>
                <g transform="translate(110 20)"><CrownIt s={0.8} /></g>
                <text x="10" y="-80" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="70" fill="#a3241a">+</text>
              </Thought>
            </g>
          </g>
          {/* 12 exiled in one cloth; his wife taken */}
          <g opacity={A(12)}>
            <g transform={`translate(130 ${FLOOR}) scale(0.62)`} opacity={ramp(t, L[12] + 2.8, L[12] + 3.6)}><Shadow><Ruma t={t} /></Shadow></g>
            <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Vali t={t} swing={1} angry={1} /></Shadow></g>
            <g transform={`translate(${640 + 340 * exile} ${FLOOR - run * 0.5}) scale(${0.75 - 0.2 * exile})`} opacity={1 - Math.max(0, exile - 0.75) / 0.25}><Shadow><Sugriva t={t * 2} /></Shadow></g>
          </g>
          {/* 13 Rishyamuka: Sugriva on the peak, Vali stops at its foot */}
          <g opacity={A(13)}>
            <Peak x={600} y={FLOOR} s={1.45} c="#4a3a5a" />
            <g transform={`translate(687 ${FLOOR - 540}) scale(0.38)`}><Sugriva t={t} folded={1} /></g>
            <path d={`M 120 ${FLOOR} Q 600 ${FLOOR - 820} 1080 ${FLOOR}`} stroke="#f5c542" strokeWidth="8" strokeDasharray="20 18" fill="none" opacity={0.5 + 0.3 * Math.sin(t * 4)} />
            <g transform={`translate(120 ${FLOOR}) scale(0.5)`}><Shadow><Vali t={t} swing={0.5} /></Shadow></g>
          </g>
          {/* 14 lesson: two brothers, a crack between them, words never said */}
          <g opacity={A(14)}>
            <Aura cx={540} cy={FLOOR - 340} r={420} o={0.7} />
            <g transform={`translate(300 ${FLOOR}) scale(0.82)`}><Shadow><Vali t={t} /></Shadow></g>
            <g transform={`translate(780 ${FLOOR}) scale(-0.8 0.8)`}><Shadow><Sugriva t={t} /></Shadow></g>
            <path d={`M540 ${FLOOR} l -30 -120 l 40 -110 l -40 -120 l 30 -140`} stroke="#c43c3c" strokeWidth="10" fill="none" opacity={0.5 + 0.5 * k(14, 0.5, 1.5)} />
            {[[380, 700], [700, 700]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`} opacity={0.4 + 0.3 * Math.sin(t * 3 + i)}>
                <ellipse rx="90" ry="60" fill="#fff7e6" stroke="#7a1d12" strokeWidth="5" />
                <text y="14" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="56" fill="#7a1d12">…</text>
              </g>
            ))}
          </g>
          {/* 15 cliffhanger: Vali's giant shadow stops at the mountain's edge */}
          <g opacity={A(15)}>
            <Peak x={700} y={FLOOR} s={1.4} c="#3a2a4a" />
            <path d={`M 260 ${FLOOR} Q 700 ${FLOOR - 800} 1140 ${FLOOR}`} stroke="#f5c542" strokeWidth="10" strokeDasharray="22 18" fill="none" opacity={0.5 + 0.4 * Math.sin(t * 5)} />
            <g transform={`translate(330 ${1330}) scale(1.4)`} opacity="0.75"><Dark t={t} swing={0.6} /></g>
            <g transform="translate(910 780)"><Q t={t} s={1} /></g>
          </g>
          {/* 16-17 finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 600) scale(0.85)" opacity={malaA}><Mala count={count} /></g>
          </g>
        </svg>
        {bub > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bub, transform: `scale(${0.85 + 0.15 * bub})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 56px'}}>
              जय श्रीराम
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('h09p/voice.wav')} />
      <Audio src={staticFile('h09p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question title + series pill; the sealed cave between angry Vali and a pleading Sugriva; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={RED} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(540 ${FLOOR})`}><Cave s={0.8} /><g transform="translate(0 0) scale(0.7)"><Boulder /></g></g>
      <Aura cx={820} cy={FLOOR - 330} r={260} o={0.6} />
      <g transform={`translate(830 ${FLOOR - 10}) scale(-0.84 0.84)`}><Shadow><Vali t={0.3} swing={0.9} angry={1} /></Shadow></g>
      <g transform={`translate(240 ${FLOOR - 10}) scale(0.85)`}><Shadow><Sugriva t={0.3} folded={1} /></Shadow></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 460, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 92, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>भाई से इतना डर क्यों?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H09P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H09PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
