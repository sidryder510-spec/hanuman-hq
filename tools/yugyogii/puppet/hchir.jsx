// "हनुमान जी आज भी जीवित क्यों माने जाते हैं?" — standalone hook test (Fri 18 Dec 07:30). Puppet-stage format.
// Source: Valmiki Ramayana, Uttara Kanda 39.15-19 (after the coronation the vanaras take leave; Hanuman asks that his love stay with Ram and that his life last as long as Ram's story is told on earth; Ram embraces him and grants it). Line 8 is the living belief, voiced as "मान्यता है".
// Script: teams/yugyogii/episodes/hanuman-chiranjeevi/lines.json. Royal, Hanuman, Book, Waves2, Cloud from h07p.jsx; Lamp from h06p.jsx. Throne, Globe, Listener are new.
// Hook rule (14 Dec): frame 0 moves (halo turns, "?" pulses); the second question (what he asked for) lands by ~3 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Stitch, Mala, Halo} from './kit.jsx';
import TIMING from './hchir.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['आज भी जीवित?', -0.5]], cap: ['Why is Hanuman believed to be ', {k: 'alive even today'}, '?']},
  {t: L[1], e: nx(1), pills: [['क्या माँगा?', L[1] + 0.4]], cap: ['And what did he ', {k: 'ask for'}, ' to receive this boon?']},
  {t: L[2], e: nx(2), pills: [['वाल्मीकि रामायण', L[2]], ['उत्तर कांड', L[2] + 1.6]], cap: ['Valmiki Ramayana, Uttara Kanda: after the coronation, ', {k: 'the vanaras take leave'}, ' of Shri Ram.']},
  {t: L[3], e: nx(3), pills: [['प्रेम सदा आप में', L[3] + 1.0]], cap: ['Hanuman says: O King, may ', {k: 'my love always stay in you'}, '.']},
  {t: L[4], e: nx(4), pills: [['जब तक राम कथा', L[4] + 0.6], ['तब तक प्राण', L[4] + 2.8]], cap: ['As long as I hear ', {k: "Ram's story on earth"}, ', may my life stay in this body.']},
  {t: L[5], e: nx(5), pills: [['गले लगा लिया', L[5] + 1.4]], cap: ['Shri Ram rises from his seat and ', {k: 'embraces Hanuman'}, '.']},
  {t: L[6], e: nx(6), pills: [['ऐसा ही होगा', L[6] + 0.2], ['जब तक लोक', L[6] + 2.0]], cap: ['So it shall be. As long as the worlds last, ', {k: 'my story will last'}, '.']},
  {t: L[7], e: nx(7), pills: [['तब तक तुम्हारे प्राण', L[7] + 1.4]], cap: ['And as long as my story goes on, ', {k: 'your life goes on'}, '.']},
  {t: L[8], e: nx(8), pills: [['मान्यता', L[8] + 0.3], ['राम कथा = हनुमान', L[8] + 2.0]], cap: ['So it is believed: wherever Ram katha is told, ', {k: 'Hanuman comes'}, '.']},
  {t: L[9], e: nx(9), pills: [['हमारी सीख', L[9]], ['अमरता नहीं, कथा', L[9] + 1.6]], cap: ['Our lesson: Hanuman asked not for immortality but ', {k: "for Ram's story"}, '.']},
  {t: L[10], e: nx(10), pills: [['कमेंट कीजिए', L[10] + 0.6]], cap: ['Heard the story? Comment ', {k: 'Jai Shri Ram'}, '.']},
  {t: L[11], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[11]], ['फ़ॉलो कीजिए', L[11] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#241a52', '#5a4598', '#a88bd6'], // night, the question
  [L[2], '#e39a55', '#f4c77e', '#fbe6b4'], // Ayodhya court
  [L[3], '#3b2348', '#7a3f5a', '#e0a06a'], // the request
  [L[5], '#5a3a7a', '#d0805a', '#f8d08a'], // embrace
  [L[6], '#1a1236', '#3a2a5a', '#6a4a7a'], // the worlds
  [L[8], '#2a1030', '#7a2a2a', '#e07a3a'], // katha by lamplight
  [L[9], '#e39a55', '#f4c77e', '#fbe6b4'],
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

const Hanuman = ({t, swing = 0, folded = 0, c = '#c0502d'}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke={c} strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color={c} />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color={c} />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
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

const Lamp = ({t}) => (
  <g>
    <ellipse cx="0" cy="0" rx="70" ry="22" fill="#b8860b" />
    <path d="M-60 -6 Q 0 40 60 -6Z" fill="#d4a020" />
    <path d={`M0 -20 Q ${-18 + 4 * Math.sin(t * 9)} -60 0 -96 Q ${18 + 4 * Math.sin(t * 7)} -60 0 -20Z`} fill="#ffcf4a" />
    <circle cx="0" cy="-50" r="90" fill="url(#aura)" opacity="0.7" />
  </g>
);
// a royal seat
const Throne = () => (
  <g>
    <path d="M-170 0 L-170 -560 Q 0 -700 170 -560 L 170 0Z" fill="#a0302a" stroke="#f4d35e" strokeWidth="10" />
    <rect x="-200" y="-260" width="400" height="60" rx="16" fill="#f4d35e" />
    <circle cx="0" cy="-560" r="40" fill="#f4d35e" /><circle cx="0" cy="-560" r="18" fill="#c43c3c" />
  </g>
);
// the earth with the story glowing on it
const Globe = ({t, r = 230}) => (
  <g>
    <circle r={r + 60} fill="url(#aura)" />
    <circle r={r} fill="#2f6a9a" stroke="#d8e8f8" strokeWidth="8" />
    <g transform={`translate(${((t * 30) % 120) - 60} 0)`}>
      <path d={`M${-r * 0.6} ${-r * 0.3} q 60 -60 130 -10 q 30 60 -40 90 q -70 10 -90 -80Z`} fill="#5a9a4a" />
      <path d={`M${r * 0.1} ${r * 0.1} q 80 -30 120 20 q -10 80 -80 70 q -50 -20 -40 -90Z`} fill="#5a9a4a" />
    </g>
  </g>
);
// a seated listener, seen from behind
const Listener = ({c = '#8a4a6a', skin = '#d9a77a'}) => (
  <g>
    <ellipse cx="0" cy="-60" rx="70" ry="66" fill={c} />
    <circle cx="0" cy="-150" r="42" fill={skin} />
    <path d="M-42 -160 Q 0 -210 42 -160 Q 30 -190 0 -192 Q -30 -190 -42 -160Z" fill="#1c1218" />
  </g>
);

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const step = Math.sin(t * 6) * 8;
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2);          // 0 Hanuman alive today?
  const askA = vis(t, L[1], L[2] + 0.2);                                  // 1 what did he ask?
  const crtA = vis(t, L[2], L[3] + 0.2);                                  // 2 court, vanaras leave
  const leaveX = ramp(t, L[2] + 1.2, nx(2), 0, 420);
  const reqA = vis(t, L[3], L[5] + 0.2);                                  // 3-4 the request
  const kathaK = ramp(t, L[4] + 0.4, L[4] + 1.4, 0, 1, ease);
  const embA = vis(t, L[5], L[6] + 0.2);                                  // 5 embrace
  const embK = ramp(t, L[5] + 0.6, L[5] + 2.0, 0, 1, ease);
  const glA = vis(t, L[6], L[8] + 0.2);                                   // 6-7 worlds, story, life
  const lifeK = ramp(t, L[7] + 0.4, L[7] + 1.6, 0, 1, ease);
  const ktA = vis(t, L[8], L[9] + 0.2);                                   // 8 Hanuman comes to the katha
  const comeK = ramp(t, L[8] + 1.4, L[8] + 3.0, 0, 1, ease);
  const lsA = vis(t, L[9], L[10] + 0.2);                                  // 9 lesson
  const bub = vis(t, L[10], L[11], 0.3);
  const finA = ramp(t, L[10] - 0.3, L[10] + 0.3);
  const malaA = ramp(t, L[11] - 0.2, L[11] + 0.3);
  const count = Math.floor(ramp(t, L[11], DUR - 0.4, 0, 36));
  const push = t >= L[5] && t < L[6] ? ramp(t, L[5], L[5] + 1.5, 0, 0.08) : t >= L[8] && t < L[9] ? ramp(t, L[8], L[8] + 2, 0, 0.06) : 0;
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + push + (t > L[11] ? ramp(t, L[11], DUR, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0 hook: Hanuman in a turning halo, "?" */}
          <g opacity={hookA}>
            <Aura cx={540} cy={FLOOR - 560} r={360} o={0.8} />
            <g transform={`translate(540 ${FLOOR - 545 * 1.05})`}><Halo r={150} t={t} /></g>
            <g transform={`translate(540 ${FLOOR}) scale(1.05)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform="translate(860 700)"><Q t={t} s={1.1} /></g>
          </g>
          {/* 1 what did he ask for: a boon of light between his hands */}
          <g opacity={askA}>
            <g transform={`translate(420 ${FLOOR}) scale(1)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(760 ${860 + 10 * Math.sin(t * 3)})`}><circle r={110 + 10 * Math.sin(t * 5)} fill="url(#aura)" /><circle r="46" fill="#fff6c8" opacity="0.9" /></g>
            <g transform="translate(760 640)"><Q t={t} s={0.8} /></g>
          </g>
          {/* 2 the court of Ayodhya: Ram on the throne, the vanaras take leave */}
          <g opacity={crtA}>
            <g transform={`translate(540 ${FLOOR})`}><Throne /></g>
            <g transform={`translate(540 ${FLOOR - 40}) scale(0.9)`}><Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="king" t={t} /></g>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${780 + i * 130 + leaveX} ${FLOOR + step * 0.3}) scale(${0.5 - i * 0.04})`}><Shadow><Hanuman t={t + i} c={['#9a6a3a', '#7a5a3a', '#a07a4a'][i]} /></Shadow></g>
            ))}
            <g transform={`translate(230 ${FLOOR}) scale(-0.62 0.62)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
          </g>
          {/* 3-4 Hanuman's request; at 4 the story-book glows, sound arcs reach him */}
          <g opacity={reqA}>
            <g transform={`translate(300 ${FLOOR - 30}) scale(0.82)`}><Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="king" t={t} /></g>
            <g transform={`translate(760 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(520 ${880 + 10 * Math.sin(t * 2)})`} opacity={1 - kathaK}>
              <path d="M0 30 C -60 -20 -50 -70 0 -40 C 50 -70 60 -20 0 30Z" fill="#e0405a" transform="scale(1.6)" />
            </g>
            <g transform="translate(520 860)" opacity={kathaK}>
              <g transform="scale(0.9)"><Book glow={0.9} /></g>
              <g transform="translate(140 0)"><Waves2 t={t} /></g>
            </g>
          </g>
          {/* 5 Ram rises and embraces Hanuman */}
          <g opacity={embA}>
            <Aura cx={540} cy={FLOOR - 380} r={420} o={0.4 + 0.5 * embK} />
            <g transform={`translate(${330 + 140 * embK} ${FLOOR}) scale(0.95)`}><Shadow><Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="king" t={t} arm={embK} /></Shadow></g>
            <g transform={`translate(${780 - 120 * embK} ${FLOOR}) scale(-0.92 0.92)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
          </g>
          {/* 6-7 the worlds, the story on them, and Hanuman's life tied to it */}
          <g opacity={glA}>
            <g transform="translate(540 860)"><Globe t={t} /></g>
            <g transform={`translate(540 ${640 + 8 * Math.sin(t * 2)}) scale(0.7)`}><Book glow={1} /></g>
            <g transform={`translate(250 ${FLOOR}) scale(0.7)`}><Shadow><Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="king" t={t} arm={0.6} /></Shadow></g>
            <g transform={`translate(840 ${FLOOR}) scale(-0.72 0.72)`} opacity={0.4 + 0.6 * lifeK}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(840 ${FLOOR - 400})`} opacity={lifeK}><Halo r={95} t={t} /></g>
            <path d="M600 700 Q 760 760 820 980" stroke="#f5c542" strokeWidth="8" strokeDasharray="4 18" strokeLinecap="round" fill="none" opacity={lifeK} />
          </g>
          {/* 8 a Ram katha by lamplight; Hanuman appears at the back */}
          <g opacity={ktA}>
            <Aura cx={540} cy={900} r={300} o={comeK * 0.9} />
            <g transform={`translate(540 ${1130 - 60 * comeK}) scale(0.55)`} opacity={comeK}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(540 ${1130 - 60 * comeK - 300})`} opacity={comeK}><Halo r={60} t={t} /></g>
            <g transform="translate(540 1215) scale(0.6)"><Book glow={0.8} /></g>
            {[[250, 1230], [830, 1230]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><Lamp t={t + x} /></g>)}
            {[[160, '#8a4a6a'], [330, '#3a6a8a'], [500, '#a0602a'], [670, '#5a7a3a'], [850, '#8a3a3a']].map(([x, c], i) => (
              <g key={x} transform={`translate(${x + (i % 2) * 40} ${FLOOR + 30}) scale(1.05)`}><Listener c={c} /></g>
            ))}
          </g>
          {/* 9 lesson */}
          <g opacity={lsA}>
            <Aura cx={540} cy={FLOOR - 320} r={420} o={0.9} />
            <g transform={`translate(440 ${FLOOR}) scale(1)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(780 ${860 + 8 * Math.sin(t * 2)}) scale(0.75)`}><Book glow={1} /></g>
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
      <Audio src={staticFile('hchir/voice.wav')} />
      <Audio src={staticFile('hchir/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question title + series pill; Hanuman in a halo listening to the glowing story-book; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#241a52', '#5a4598', '#a88bd6']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <Aura cx={600} cy={FLOOR - 560} r={380} o={0.85} />
      <g transform={`translate(620 ${FLOOR - 10 - 545 * 0.96})`}><Halo r={155} t={0.5} /></g>
      <g transform={`translate(620 ${FLOOR - 10}) scale(0.96)`}><Shadow><Hanuman t={0.3} folded={1} /></Shadow></g>
      <g transform="translate(270 1000) scale(0.8)"><Book glow={1} /></g>
      <g transform="translate(270 1000) translate(140 0)"><Waves2 t={0.2} /></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 100, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>आज भी जीवित क्यों?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="HCHIR" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="HCHIRThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
