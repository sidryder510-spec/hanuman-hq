// "दोस्ती के लिए, राम और सुग्रीव ने आग के फेरे क्यों लिए?" — Hanuman series Part 8, short arm of length test E3 (42-46 s). Puppet-stage format. No part number up front.
// Source: Valmiki Ramayana, Kishkindha Kanda 5.11 (Sugriva offers his hand), 5.13-15 (Hanuman kindles fire with two sticks and sets it between them), 5.15-16 (they circle the fire), 5.17-18 (joys and sorrows shared), 5.25-26 (Ram's vow on Vali), 5.31 (left eyes of Sita, Vali and Ravana throb). Cliffhanger: Kishkindha 9 (why Sugriva fears Vali).
// Script: teams/yugyogii/episodes/hanuman-08/lines.json. Royal, Hanuman, Sugriva, Agni, ValiShadow, Bow, Q from h07p.jsx. Sticks, Eye, Medal, JoySorrow are new.
// Hook rule (14 Dec): frame 0 moves (the two friends already circling a flickering fire, "?" pulses); the second question (three left eyes) lands by ~4 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Stitch, Mala} from './kit.jsx';
import TIMING from './h08p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['आग के फेरे?', -0.5], ['दोस्ती के लिए', 0.9]], cap: ['For a friendship, why did Ram and Sugriva ', {k: 'walk around a fire'}, '?']},
  {t: L[1], e: nx(1), pills: [['तीन बाईं आँखें', L[1] + 0.6]], cap: ['And at that moment, why did ', {k: "three people's left eyes"}, ' throb?']},
  {t: L[2], e: nx(2), pills: [['वाल्मीकि रामायण', L[2]], ['किष्किंधा कांड', L[2] + 1.5]], cap: ['Valmiki Ramayana: Sugriva holds out his hand, ', {k: 'if you want friendship, here it is'}, '.']},
  {t: L[3], e: nx(3), pills: [['दो लकड़ियाँ', L[3] + 1.0], ['अग्नि बीच में', L[3] + 2.6]], cap: ['Hanuman rubs two sticks, lights a fire and ', {k: 'sets it between them'}, '.']},
  {t: L[4], e: nx(4), pills: [['अग्नि साक्षी', L[4] + 0.6], ['परिक्रमा', L[4] + 2.0]], cap: ['With the fire as witness they ', {k: 'walk around it'}, ' and become friends.']},
  {t: L[5], e: nx(5), pills: [['सुख-दुख एक', L[5] + 1.0]], cap: ['Sugriva: from today ', {k: 'our joys and sorrows are one'}, '.']},
  {t: L[6], e: nx(6), pills: [['श्रीराम का वचन', L[6] + 0.6]], cap: ['And Shri Ram vows: ', {k: 'I will end Vali'}, '.']},
  {t: L[7], e: nx(7), pills: [['सीता, बाली, रावण', L[7] + 0.8], ['भाग्य बदला', L[7] + 3.2]], cap: ['At that very moment, the left eyes of ', {k: 'Sita, Vali and Ravana'}, ' throb.']},
  {t: L[8], e: nx(8), pills: [['हमारी सीख', L[8]], ['दुख भी बाँटे', L[8] + 1.6]], cap: ['Our lesson: a true friend shares ', {k: 'sorrow too, not only joy'}, '.']},
  {t: L[9], e: nx(9), pills: [['बाली से डर?', L[9] + 0.8]], cap: ['But why was Sugriva so afraid of ', {k: 'his own brother Vali'}, '?']},
  {t: L[10], e: nx(10), pills: [['कमेंट कीजिए', L[10]]], cap: ['Comment ', {k: 'Jai Shri Ram'}, '.']},
  {t: L[11], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[11]], ['फ़ॉलो कीजिए', L[11] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#2a1030', '#7a2a2a', '#e07a3a'], // fire hook
  [L[1], '#241a3a', '#4a3a5a', '#8a6a7a'], // omen
  [L[2], '#2f5a7a', '#6a9ac0', '#d8e8c8'], // Rishyamuka day
  [L[3], '#3b2348', '#7a3f5a', '#e0a06a'], // fire kindled
  [L[4], '#2a1030', '#7a2a2a', '#e07a3a'],
  [L[5], '#5a3a7a', '#d0805a', '#f8d08a'],
  [L[6], '#2f5a7a', '#6a9ac0', '#d8e8c8'],
  [L[7], '#1a1236', '#3a2a5a', '#6a4a7a'], // three eyes
  [L[8], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[9], '#241a3a', '#4a3a5a', '#8a6a7a'], // fear of Vali
  [L[10], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[11], '#241a52', '#5a4598', '#a88bd6'],
];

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

const Hanuman = ({t, swing = 0, folded = 0, c = '#c0502d', robe = '#d0613a', dhoti = '#e8892f', sash = '#f4d35e'}) => (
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
      <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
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
const Dark = (p) => <Hanuman c="#1a1024" robe="#1a1024" dhoti="#1a1024" sash="#2a1a34" {...p} />;
const Sugriva = ({t, point = 0, folded = 0}) => <Hanuman t={t} c="#9a6a3a" swing={point} folded={folded} />;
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
  <g opacity={o} transform={`translate(540 ${1300 + 6 * Math.sin(t * 2)}) scale(1.6)`}><Dark t={t} /></g>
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

// two sticks rubbed together, sparks between them
const Sticks = ({t, k = 1}) => {
  const rub = Math.sin(t * 22) * 22 * k;
  return (
    <g>
      <rect x="-150" y="-12" width="300" height="24" rx="10" fill="#8a5a2a" transform={`rotate(-12) translate(${rub} 0)`} />
      <rect x="-150" y="-12" width="300" height="24" rx="10" fill="#6a3a1e" transform={`rotate(14) translate(${-rub} 0)`} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = i * 72 + t * 300;
        const d = 30 + 40 * ((t * 3 + i / 5) % 1);
        return <circle key={i} cx={Math.cos(a * Math.PI / 180) * d} cy={Math.sin(a * Math.PI / 180) * d - 10} r="7" fill="#ffcf4a" opacity={k * (1 - ((t * 3 + i / 5) % 1))} />;
      })}
    </g>
  );
};
// a throbbing left eye
const Eye = ({t, s = 1, o = 1}) => {
  const p = 1 + 0.12 * Math.max(0, Math.sin(t * 9));
  return (
    <g opacity={o} transform={`scale(${s * p})`}>
      <path d="M-70 0 Q 0 -54 70 0 Q 0 54 -70 0Z" fill="#fff7e6" stroke="#1d1124" strokeWidth="7" />
      <circle r="24" fill="#3a2a1a" /><circle r="10" fill="#000" /><circle cx="7" cy="-8" r="5" fill="#fff" />
      {[-1, 0, 1].map((i) => <path key={i} d={`M${i * 38} -50 l ${i * 8} -26`} stroke="#f5c542" strokeWidth="7" strokeLinecap="round" />)}
    </g>
  );
};
// a round medallion showing one figure's head and shoulders
const Medal = ({id, x, y, r = 155, ring = '#f5c542', children}) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    <circle r={r} fill="#2a1a3a" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke={ring} strokeWidth="10" />
  </g>
);
const Sita = (p) => <Royal skin="#e6b98f" robe="#c43c3c" dhoti="#f4d35e" crown="queen" braid {...p} />;
const Vali = ({t}) => <Hanuman t={t} c="#c9a13a" />;
const Ravana = (p) => <Royal skin="#5a4a6a" robe="#3a1a2a" dhoti="#2a1a2a" trim="#8a6a4a" crown="king" {...p} />;
// joy (sun) and sorrow (raincloud) drifting together into one
const JoySorrow = ({t, k}) => (
  <g>
    <g transform={`translate(${-230 + 200 * k} 0)`}>
      <circle r="70" fill="#f7c64a" stroke="#fde2a0" strokeWidth="6" />
      {Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36 + t * 20})`} d="M-10 -86 L0 -120 L10 -86Z" fill="#f7b733" />)}
    </g>
    <g transform={`translate(${230 - 200 * k} 0)`}>
      <ellipse cx="0" cy="0" rx="90" ry="44" fill="#8a9ab0" /><circle cx="-30" cy="-26" r="40" fill="#8a9ab0" /><circle cx="28" cy="-32" r="46" fill="#8a9ab0" />
      {[-40, 0, 40].map((x, i) => <path key={x} d={`M${x} ${50 + ((t * 120 + i * 30) % 60)} l -6 18`} stroke="#9ad0f5" strokeWidth="7" strokeLinecap="round" />)}
    </g>
  </g>
);

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2);         // 0 friends circling a fire
  const orbit = t * 0.9;
  const eyeA = vis(t, L[1], L[2] + 0.2);                                   // 1 three eyes
  const handA = vis(t, L[2], L[3] + 0.2);                                  // 2 Sugriva's hand
  const handK = ramp(t, L[2] + 0.4, L[2] + 1.6, 0, 1, ease);
  const fireA = vis(t, L[3], L[4] + 0.2);                                  // 3 sticks, fire
  const kindle = ramp(t, L[3] + 1.4, L[3] + 2.6, 0, 1, ease);
  const placeX = ramp(t, L[3] + 2.6, nx(3) - 0.2, 0, 1, ease);
  const circA = vis(t, L[4], L[5] + 0.2);                                  // 4 circling
  const circK = ramp(t, L[4] + 0.4, nx(4), 0, 1);
  const jsA = vis(t, L[5], L[6] + 0.2);                                    // 5 joys and sorrows
  const jsK = ramp(t, L[5] + 0.6, nx(5) - 0.3, 0, 1, ease);
  const vowA = vis(t, L[6], L[7] + 0.2);                                   // 6 the vow
  const vowK = ramp(t, L[6] + 0.6, L[6] + 1.6, 0, 1, ease);
  const omA = vis(t, L[7], L[8] + 0.2);                                    // 7 three medallions
  const med = (i) => ramp(t, L[7] + 0.6 + i * 0.6, L[7] + 1.0 + i * 0.6, 0, 1, ease);
  const lsA = vis(t, L[8], L[9] + 0.2);                                    // 8 lesson
  const clA = vis(t, L[9], L[10] + 0.2);                                   // 9 cliff: Vali
  const tremble = Math.sin(t * 30) * 4;
  const bub = vis(t, L[10], L[11], 0.3);
  const finA = ramp(t, L[10] - 0.3, L[10] + 0.3);
  const malaA = ramp(t, L[11] - 0.2, L[11] + 0.3);
  const count = Math.floor(ramp(t, L[11], DUR - 0.4, 0, 36));
  const push = t >= L[7] && t < L[8] ? ramp(t, L[7], L[7] + 1.5, 0, 0.06) : t >= L[9] && t < L[10] ? ramp(t, L[9], L[9] + 1.5, 0, 0.08) : 0;
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + push + (t > L[11] ? ramp(t, L[11], DUR, 0, 0.07) : 0);
  // circling positions around the fire (ellipse, back half drawn small and behind)
  const ring = (a) => ({x: 540 + 300 * Math.cos(a), y: FLOOR - 20 + 60 * Math.sin(a), s: 0.72 + 0.12 * Math.sin(a), back: Math.sin(a) < 0});
  const Pair = ({a0}) => {
    const r1 = ring(a0), r2 = ring(a0 + Math.PI);
    const ram = <g key="r" transform={`translate(${r1.x} ${r1.y}) scale(${r1.s})`}><Shadow><Ram t={t} folded={1} /></Shadow></g>;
    const sug = <g key="s" transform={`translate(${r2.x} ${r2.y}) scale(${-r2.s} ${r2.s})`}><Shadow><Sugriva t={t} /></Shadow></g>;
    const back = [r1.back ? ram : null, r2.back ? sug : null];
    const front = [r1.back ? null : ram, r2.back ? null : sug];
    return {back, front};
  };
  const hookPair = Pair({a0: orbit});
  const circPair = Pair({a0: Math.PI + circK * Math.PI * 2 * 1.5});

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0 hook: the two friends already circling a fire */}
          <g opacity={hookA}>
            {hookPair.back}
            <g transform={`translate(540 ${FLOOR - 30})`}><Agni t={t} s={0.9} /></g>
            {hookPair.front}
            <g transform="translate(540 640)"><Q t={t} s={1.1} /></g>
          </g>
          {/* 1 three left eyes throb */}
          <g opacity={eyeA}>
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${260 + i * 280} ${880 + (i === 1 ? -60 : 0)})`}><Eye t={t + i * 0.3} s={1.1} o={ramp(t, L[1] + 0.3 + i * 0.4, L[1] + 0.6 + i * 0.4)} /></g>)}
            <g transform="translate(540 1220)"><Q t={t} s={0.8} /></g>
          </g>
          {/* 2 Sugriva holds out his hand to Ram */}
          <g opacity={handA}>
            <g transform={`translate(300 ${FLOOR}) scale(0.95)`}><Shadow><Ram t={t} arm={0.5 * handK} /></Shadow><Bow /></g>
            <g transform={`translate(${800 - 60 * handK} ${FLOOR}) scale(-0.92 0.92)`}><Shadow><Sugriva t={t} folded={1} /></Shadow></g>
            <g transform="translate(560 980)" opacity={handK}><circle r={90 + 10 * Math.sin(t * 5)} fill="url(#aura)" /></g>
          </g>
          {/* 3 Hanuman rubs two sticks; the fire is set between them */}
          <g opacity={fireA}>
            <g transform={`translate(${230 - 40 * placeX} ${FLOOR}) scale(0.72)`}><Shadow><Ram t={t} folded={1} /></Shadow></g>
            <g transform={`translate(${850 + 40 * placeX} ${FLOOR}) scale(-0.7 0.7)`}><Shadow><Sugriva t={t} /></Shadow></g>
            <g transform={`translate(${540 + 230 * placeX} ${FLOOR}) scale(${-0.8 + 0.2 * placeX} ${0.8 - 0.2 * placeX})`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(540 ${FLOOR - 290 + 250 * placeX})`}>
              <g opacity={1 - placeX}><Sticks t={t} k={1 - kindle * 0.6} /></g>
              <g transform={`scale(${0.15 + 0.75 * kindle})`} opacity={kindle}><Agni t={t} /></g>
            </g>
          </g>
          {/* 4 they circle the fire */}
          <g opacity={circA}>
            {circPair.back}
            <g transform={`translate(540 ${FLOOR - 30})`}><Agni t={t} s={1} /></g>
            {circPair.front}
            <g transform={`translate(150 ${FLOOR}) scale(0.5)`} opacity="0.85"><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
          </g>
          {/* 5 joys and sorrows become one */}
          <g opacity={jsA}>
            <g transform={`translate(${300 + 60 * jsK} ${FLOOR}) scale(0.85)`}><Shadow><Ram t={t} /></Shadow></g>
            <g transform={`translate(${780 - 60 * jsK} ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Sugriva t={t} /></Shadow></g>
            <g transform="translate(540 700)"><JoySorrow t={t} k={jsK} /></g>
            <Aura cx={540} cy={700} r={200} o={jsK * 0.8} />
          </g>
          {/* 6 Ram's vow; Vali's shadow behind the hills */}
          <g opacity={vowA}>
            <ValiShadow t={t} o={0.28} />
            <g transform={`translate(360 ${FLOOR}) scale(1)`}><Shadow><Ram t={t} arm={vowK} /></Shadow><Bow x={95 + 40 * vowK} y={-560 - 120 * vowK} /></g>
            <g transform={`translate(820 ${FLOOR}) scale(-0.75 0.75)`}><Shadow><Sugriva t={t} /></Shadow></g>
            <Aura cx={360} cy={FLOOR - 600} r={260} o={vowK * 0.7} />
          </g>
          {/* 7 Sita, Vali and Ravana: three medallions, each left eye throbs */}
          <g opacity={omA}>
            {[
              {id: 'm-sita', x: 540, y: 760, node: <g transform="translate(0 500) scale(0.85)"><Sita t={t} /></g>},
              {id: 'm-vali', x: 270, y: 1130, node: <g transform="translate(0 470) scale(0.85)"><Vali t={t} /></g>},
              {id: 'm-ravana', x: 810, y: 1130, node: <g transform="translate(0 500) scale(0.85)"><Ravana t={t} /></g>},
            ].map((m, i) => (
              <g key={m.id} opacity={med(i)} transform={`translate(${m.x} ${m.y}) scale(${0.6 + 0.4 * med(i)}) translate(${-m.x} ${-m.y})`}>
                <Medal id={m.id} x={m.x} y={m.y}>{m.node}</Medal>
                <g transform={`translate(${m.x - 110} ${m.y - 140})`}><Eye t={t + i * 0.4} s={0.45} o={ramp(t, L[7] + 2.4, L[7] + 2.8)} /></g>
              </g>
            ))}
          </g>
          {/* 8 lesson: the friends side by side in warm light */}
          <g opacity={lsA}>
            <Aura cx={540} cy={FLOOR - 320} r={420} o={0.9} />
            <g transform={`translate(400 ${FLOOR}) scale(0.95)`}><Shadow><Ram t={t} folded={1} /></Shadow></g>
            <g transform={`translate(680 ${FLOOR}) scale(-0.92 0.92)`}><Shadow><Sugriva t={t} folded={1} /></Shadow></g>
            <g transform="translate(540 700)"><JoySorrow t={t} k={1} /></g>
          </g>
          {/* 9 cliffhanger: Vali's shadow looms, Sugriva trembles */}
          <g opacity={clA}>
            <g transform={`translate(640 ${1330}) scale(1.5)`} opacity="0.75"><Dark t={t} swing={0.6} /></g>
            <g transform={`translate(${230 + tremble} ${FLOOR}) scale(0.7)`}><Shadow><Sugriva t={t} folded={1} /></Shadow></g>
            <g transform="translate(240 780)"><Q t={t} s={1} /></g>
          </g>
          {/* 10-11 finale */}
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
      <Audio src={staticFile('h08p/voice.wav')} />
      <Audio src={staticFile('h08p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question title + series pill; Ram and Sugriva either side of the fire, three small eyes; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#2a1030', '#7a2a2a', '#e07a3a']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(540 ${FLOOR - 30})`}><Agni t={0.4} s={1.15} /></g>
      <g transform={`translate(250 ${FLOOR - 10}) scale(0.9)`}><Shadow><Ram t={0.3} folded={1} /></Shadow></g>
      <g transform={`translate(830 ${FLOOR - 10}) scale(-0.88 0.88)`}><Shadow><Sugriva t={0.3} folded={1} /></Shadow></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${360 + i * 180} 850)`}><Eye t={0.17} s={0.6} /></g>)}
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>आग के फेरे क्यों?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H08P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H08PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
