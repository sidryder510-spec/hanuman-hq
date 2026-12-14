// "गीता सबसे पहले अर्जुन को नहीं, किसे सुनाई गई थी?" — Gita Jayanti standalone (Sat 19 Dec 07:30, eve of Gita Jayanti Sun 20 Dec 2026). Puppet-stage format.
// Source: Bhagavad Gita 4.1 (taught first to Vivasvan, the Sun; he to Manu, Manu to Ikshvaku), 4.2 (passed down, then lost over time), 4.3 (the same yoga now, to a devotee and friend), 4.4 (Arjuna: you were born later), 4.5 (many births; I remember them all). Bridge line to our Part 6: Valmiki Uttara 36.42.
// Script: teams/yugyogii/episodes/gita-surya/lines.json. Royal, Hanuman, Q, Book, Waves2 from h08p.jsx. Krishna, Arjuna, Manu, Ikshvaku, SunGod, Medal are new or redrawn.
// Hook rule (14 Dec): frame 0 moves (sun rays turning, "?" pulses over Arjuna); the second question lands by ~4 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Stitch, Mala, Cal} from './kit.jsx';
import TIMING from './gsurya.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['पहले किसे?', -0.5], ['अर्जुन से पहले', 1.4]], cap: ['The Gita was not first told to Arjuna. ', {k: 'Who heard it first'}, '?']},
  {t: L[1], e: nx(1), pills: [['खुद श्रीकृष्ण ने', L[1] + 0.6]], cap: ['And why did ', {k: 'Shri Krishna himself'}, ' say so in the Gita?']},
  {t: L[2], e: nx(2), pills: [['कल गीता जयंती', L[2]], ['अध्याय 4', L[2] + 1.8]], cap: ['Tomorrow is Gita Jayanti. In ', {k: 'chapter 4'}, ', Shri Krishna says,']},
  {t: L[3], e: nx(3), pills: [['गीता 4.1', L[3]], ['सूर्य देव', L[3] + 1.6]], cap: ['I first taught this imperishable yoga to ', {k: 'Vivasvan, the Sun god'}, '.']},
  {t: L[4], e: nx(4), pills: [['सूर्य → मनु → इक्ष्वाकु', L[4] + 0.4]], cap: ['Vivasvan told ', {k: 'Manu'}, ', and Manu told ', {k: 'King Ikshvaku'}, '.']},
  {t: L[5], e: nx(5), pills: [['गीता 4.2', L[5]], ['समय के साथ खोया', L[5] + 1.8]], cap: ['It passed from teacher to student, but ', {k: 'was lost over time'}, '.']},
  {t: L[6], e: nx(6), pills: [['गीता 4.3', L[6]], ['भक्त और मित्र', L[6] + 2.4]], cap: ['The same ancient yoga I tell you today, for you are ', {k: 'my devotee and friend'}, '.']},
  {t: L[7], e: nx(7), pills: [['गीता 4.4', L[7]], ['अर्जुन का प्रश्न', L[7] + 0.8]], cap: ['Arjuna asks: you were born just now, ', {k: 'the Sun god is far older'}, '.']},
  {t: L[8], e: nx(8), pills: [['गीता 4.5', L[8]], ['बहुत से जन्म', L[8] + 1.6]], cap: ['Krishna: many births of yours and mine have passed. ', {k: 'I remember them all'}, ', you do not.']},
  {t: L[9], e: nx(9), pills: [['हमारी सीख', L[9]], ['युगों का ज्ञान', L[9] + 1.8]], cap: ['Our lesson: the Gita is not a new book, but ', {k: 'knowledge from age to age'}, '.']},
  {t: L[10], e: nx(10), pills: [['सूर्य, हनुमान के गुरु', L[10] + 0.6]], cap: ['And remember, Hanuman also ', {k: 'learned from this same Sun god'}, '.']},
  {t: L[11], e: nx(11), pills: [['कमेंट कीजिए', L[11]]], cap: ['On Gita Jayanti tomorrow, comment ', {k: 'Jai Shri Krishna'}, '.']},
  {t: L[12], e: DUR + 1, pills: [['ॐ नमो भगवते वासुदेवाय', L[12]], ['फ़ॉलो कीजिए', L[12] + 0.8]], cap: [{k: 'Om Namo Bhagavate Vasudevaya'}]},
];

const DAWN = ['#3b2348', '#c0603a', '#f4b06a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const SKY = [
  [0, ...DAWN], [L[1], ...DUSK], [L[2], ...DAY], [L[3], ...GOLD], [L[4], ...GOLD], [L[5], ...DUSK], [L[6], ...DAY],
  [L[7], ...DUSK], [L[8], '#1a1236', '#3a2a6a', '#7a6aaa'], [L[9], ...GOLD], [L[10], ...DAWN], [L[11], ...GOLD], [L[12], '#241a52', '#5a4598', '#a88bd6'],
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
const Feather = () => (
  <g transform="rotate(22)">
    <ellipse cx="0" cy="-40" rx="16" ry="46" fill="#2f8a5a" />
    <ellipse cx="0" cy="-58" rx="9" ry="14" fill="#2a5aa8" /><circle cx="0" cy="-58" r="5" fill="#f4d35e" />
    <path d="M0 0 V -80" stroke="#1a5a3a" strokeWidth="3" />
  </g>
);
const Krishna = (p) => (
  <g>
    <Royal skin="#3a5fa8" robe="#f4c542" dhoti="#f4d35e" trim="#2f8a5a" crown="prince" {...p} />
    <g transform="translate(24 -690)"><Feather /></g>
  </g>
);
const Arjuna = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#c43c3c" trim="#c43c3c" crown="king" {...p} />;
const Manu = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#e8892f" crown={null} beard {...p} />;
const Ikshvaku = (p) => <Royal skin="#d9a77a" robe="#a0302a" dhoti="#f4d35e" crown="king" {...p} />;
// the Sun god: rays, disc and a calm face
const SunGod = ({t, r = 135, glow = 1}) => (
  <g>
    <circle r={r * 2} fill="url(#aura)" opacity={glow} />
    <g transform={`rotate(${t * 10})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={`M-${r * 0.12} -${r * 1.1} L0 -${r * 1.6} L${r * 0.12} -${r * 1.1}Z`} fill="#f7b733" />)}</g>
    <circle r={r} fill="#f5a623" stroke="#fde2a0" strokeWidth={r * 0.06} />
    <circle r={r * 0.75} fill="#f7c64a" />
    <path d={`M-${r * 0.35} -${r * 0.1} q ${r * 0.1} -${r * 0.08} ${r * 0.2} 0 M${r * 0.15} -${r * 0.1} q ${r * 0.1} -${r * 0.08} ${r * 0.2} 0`} stroke="#8a4a1a" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />
    <path d={`M-${r * 0.2} ${r * 0.25} q ${r * 0.2} ${r * 0.14} ${r * 0.4} 0`} stroke="#8a4a1a" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />
    <circle cx="0" cy={-r * 0.35} r={r * 0.06} fill="#c43c3c" />
  </g>
);
const Medal = ({id, x, y, r = 150, ring = '#f5c542', children}) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    <circle r={r} fill="#2a1a3a" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke={ring} strokeWidth="10" />
  </g>
);
const Arrow = ({x1, y1, x2, y2, o = 1}) => {
  const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return (
    <g opacity={o}>
      <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#fff6c8" strokeWidth="10" strokeDasharray="18 14" strokeLinecap="round" />
      <path transform={`translate(${x2} ${y2}) rotate(${a})`} d="M0 0 L-34 -20 L-34 20Z" fill="#fff6c8" />
    </g>
  );
};
// a golden thread of knowledge between two points, with a bead travelling along it
const Thread = ({x1, y1, x2, y2, t, o = 1}) => {
  const k = (t * 0.7) % 1;
  return (
    <g opacity={o}>
      <path d={`M${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 160} ${x2} ${y2}`} stroke="#f5c542" strokeWidth="8" fill="none" strokeDasharray="4 14" strokeLinecap="round" />
      <circle cx={(1 - k) * (1 - k) * x1 + 2 * (1 - k) * k * (x1 + x2) / 2 + k * k * x2} cy={(1 - k) * (1 - k) * y1 + 2 * (1 - k) * k * (Math.min(y1, y2) - 160) + k * k * y2} r="14" fill="#fff1a8" />
    </g>
  );
};

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const A = (i) => (i === 0 ? (t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2)) : vis(t, L[i], (i + 1 < L.length ? L[i + 1] : DUR) + 0.2));
  const k = (i, a = 0.4, b) => ramp(t, L[i] + a, b === undefined ? nx(i) - 0.2 : L[i] + b, 0, 1, ease);
  const med = (i) => ramp(t, L[4] + 0.3 + i * 1.1, L[4] + 0.8 + i * 1.1, 0, 1, ease);
  const fade = (i) => 1 - 0.85 * ramp(t, L[5] + 1.4 + i * 0.35, L[5] + 2.2 + i * 0.35, 0, 1);
  const bub = vis(t, L[11], L[12], 0.3);
  const finA = ramp(t, L[11] - 0.3, L[11] + 0.3);
  const malaA = ramp(t, L[12] - 0.2, L[12] + 0.3);
  const count = Math.floor(ramp(t, L[12], DUR - 0.4, 0, 36));
  const zoom = t >= L[8] && t < L[9] ? ramp(t, L[8], L[8] + 2, 0, 0.06) : 0;
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + zoom + (t > L[12] ? ramp(t, L[12], DUR, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0 hook: the Sun already rising behind Krishna, "?" over Arjuna */}
          <g opacity={A(0)}>
            <g transform={`translate(540 ${700 - 60 * ramp(t, 0, nx(0), 0, 1)})`}><SunGod t={t} r={110} glow={0.8} /></g>
            <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Krishna t={t} arm={0.6} /></Shadow></g>
            <g transform={`translate(780 ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Arjuna t={t} folded={1} /></Shadow><Bow x={-95} /></g>
            <g transform="translate(900 760)"><Q t={t} s={0.8} /></g>
          </g>
          {/* 1 the glowing Gita; Krishna himself tells it */}
          <g opacity={A(1)}>
            <g transform="translate(560 780)"><Book glow={1} /><g transform="translate(130 0)"><Waves2 t={t} /></g></g>
            <g transform={`translate(280 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.5} /></Shadow></g>
            <g transform="translate(850 1080)"><Q t={t} s={0.8} /></g>
          </g>
          {/* 2 tomorrow is Gita Jayanti; chapter 4 */}
          <g opacity={A(2)}>
            <g transform="translate(800 760)"><Cal top="दिसंबर" num="20" color="#c0602d" /></g>
            <g transform={`translate(300 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.4 * k(2, 0.4, 1.4)} /></Shadow></g>
            <g transform={`translate(800 ${FLOOR}) scale(-0.72 0.72)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
          </g>
          {/* 3 first taught to Vivasvan, the Sun god */}
          <g opacity={A(3)}>
            <g transform={`translate(760 ${700 + 20 * Math.sin(t)})`}><SunGod t={t} r={150} /></g>
            <Thread x1={360} y1={FLOOR - 560} x2={700} y2={830} t={t} o={k(3, 0.6, 1.6)} />
            <g transform={`translate(300 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.9} /></Shadow></g>
          </g>
          {/* 4 Sun -> Manu -> Ikshvaku */}
          <g opacity={A(4)}>
            {[
              {id: 'g-sun', x: 540, y: 640, node: <SunGod t={t} r={95} glow={0} />},
              {id: 'g-manu', x: 270, y: 1020, node: <g transform="translate(0 610) scale(1.05)"><Manu t={t} /></g>},
              {id: 'g-iksh', x: 810, y: 1020, node: <g transform="translate(0 610) scale(1.05)"><Ikshvaku t={t} /></g>},
            ].map((m, i) => (
              <g key={m.id} opacity={med(i)} transform={`translate(${m.x} ${m.y}) scale(${0.6 + 0.4 * med(i)}) translate(${-m.x} ${-m.y})`}>
                <Medal id={m.id} x={m.x} y={m.y}>{m.node}</Medal>
              </g>
            ))}
            <Arrow x1={440} y1={760} x2={350} y2={880} o={med(1)} />
            <Arrow x1={440} y1={1020} x2={630} y2={1020} o={med(2)} />
          </g>
          {/* 5 handed down, then lost over time */}
          <g opacity={A(5)}>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${130 + i * 205} ${FLOOR}) scale(0.5)`} opacity={fade(i)}><Shadow>{i % 2 ? <Manu t={t} /> : <Ikshvaku t={t} />}</Shadow></g>
            ))}
            <g transform={`translate(${130 + 820 * ramp(t, L[5] + 0.3, nx(5) - 0.4, 0, 1)} 900) scale(0.55)`} opacity={1 - 0.9 * ramp(t, L[5] + 2.6, nx(5) - 0.2, 0, 1)}><Book glow={0.8} /></g>
          </g>
          {/* 6 the same yoga, to a devotee and friend */}
          <g opacity={A(6)}>
            <Aura cx={540} cy={FLOOR - 380} r={380} o={0.8 * k(6, 1.0, 2.4)} />
            <g transform={`translate(380 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.3} /></Shadow></g>
            <g transform={`translate(720 ${FLOOR}) scale(-0.88 0.88)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
            <g transform="translate(550 700) scale(0.75)"><Book glow={1} /></g>
          </g>
          {/* 7 Arjuna asks: the Sun god is far older */}
          <g opacity={A(7)}>
            <g transform="translate(220 560)"><SunGod t={t} r={80} glow={0.6} /></g>
            <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Krishna t={t} /></Shadow></g>
            <g transform={`translate(760 ${FLOOR}) scale(-0.92 0.92)`}><Shadow><Arjuna t={t} arm={0.7 * k(7, 0.4, 1.2)} /></Shadow></g>
            <g transform="translate(820 660)"><Q t={t} s={0.9} /></g>
          </g>
          {/* 8 many births: Krishna remembers them all, Arjuna's past selves are dim */}
          <g opacity={A(8)}>
            {[3, 2, 1].map((i) => (
              <g key={i}>
                <g transform={`translate(${330 - i * 70} ${FLOOR - i * 30}) scale(${0.9 - i * 0.08})`} opacity={0.18 + 0.12 * (3 - i)}><Krishna t={t} /></g>
                <g transform={`translate(${760 + i * 70} ${FLOOR - i * 30}) scale(${-(0.9 - i * 0.08)} ${0.9 - i * 0.08})`} opacity={0.08}><Arjuna t={t} /></g>
              </g>
            ))}
            <Aura cx={330} cy={FLOOR - 400} r={300} o={0.9} />
            <g transform={`translate(330 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.5} /></Shadow></g>
            <g transform={`translate(760 ${FLOOR}) scale(-0.9 0.9)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
          </g>
          {/* 9 lesson: knowledge from age to age */}
          <g opacity={A(9)}>
            <Aura cx={540} cy={760} r={320} o={0.9} />
            <g transform="translate(540 760)"><Book glow={1} /><g transform="translate(130 0)"><Waves2 t={t} /></g><g transform="translate(-130 0) scale(-1 1)"><Waves2 t={t + 0.4} /></g></g>
            <g transform={`translate(270 ${FLOOR}) scale(0.78)`}><Shadow><Krishna t={t} folded={1} /></Shadow></g>
            <g transform={`translate(810 ${FLOOR}) scale(-0.74 0.74)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
          </g>
          {/* 10 bridge: Hanuman learned from the same Sun (Part 6) */}
          <g opacity={A(10)}>
            <g transform="translate(800 640)"><SunGod t={t} r={120} /></g>
            <g transform={`translate(${380 - 60 * k(10, 0.2)} ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform="translate(560 980) scale(0.6)"><Book glow={0.8} /></g>
          </g>
          {/* 11-12 finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Krishna t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 600) scale(0.85)" opacity={malaA}><Mala count={count} /></g>
          </g>
        </svg>
        {bub > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bub, transform: `scale(${0.85 + 0.15 * bub})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 80, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 50px'}}>
              जय श्रीकृष्ण
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('gsurya/voice.wav')} />
      <Audio src={staticFile('gsurya/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question title + "Gita Jayanti special" pill; Krishna points up to the Sun god, Arjuna wonders; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={DAWN} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform="translate(560 930)"><SunGod t={0.2} r={125} /></g>
      <g transform={`translate(250 ${FLOOR - 10}) scale(0.92)`}><Shadow><Krishna t={0.3} arm={0.9} /></Shadow></g>
      <g transform={`translate(840 ${FLOOR - 10}) scale(-0.86 0.86)`}><Shadow><Arjuna t={0.3} folded={1} /></Shadow></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 460, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 88, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>गीता सबसे पहले किसे?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0602d', borderRadius: 60, padding: '10px 46px'}}>गीता जयंती विशेष</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="GSURYA" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="GSURYAThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
