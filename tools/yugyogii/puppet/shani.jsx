// Shani margi Short (Thu 10 Dec 2026) — puppet-stage look, English captions.
// Facts: Drik Panchang — Saturn retrograde 27 Jul 2026, direct 11 Dec 2026 05:00 AM (New Delhi), in Meena, Uttara Bhadrapada (lord: Shani).
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Mala, Leaf, Cal, Stitch} from './kit.jsx';

const DUR = 58.4;
const f = (s) => Math.round(s * FPS);

const BEATS = [
  {t: 0, e: 4.1, pills: [['11 दिसंबर', 0], ['शनि मार्गी', 1.2]], cap: ['On the morning of ', {k: '11 December'}, ', Shani Dev moves straight again.']},
  {t: 4.1, e: 8.6, pills: [['27 जुलाई से वक्री', 4.1]], cap: ['Since ', {k: '27 July'}, ' he was retrograde: he seemed to move backwards.']},
  {t: 8.6, e: 12.1, pills: [['तीन बातें', 8.6], ['तीसरी सबसे ज़रूरी', 10.4]], cap: ['Know ', {k: 'three things'}, ' about this turn. The third matters most.']},
  {t: 12.1, e: 18.65, pills: [['पहली', 12.1], ['सिर्फ़ दिखता है', 14.6]], cap: ['One: Shani never really goes back. ', {k: 'Earth overtakes him'}, ', so it only looks that way.']},
  {t: 18.65, e: 24.9, pills: [['दूसरी', 18.65], ['उत्तर भाद्रपद', 20.6]], cap: ['Two: he turns direct in ', {k: 'Uttara Bhadrapada'}, ', the nakshatra ruled by Shani himself.']},
  {t: 24.9, e: 30.7, pills: [['तीसरी', 24.9], ['लोक कथा', 26.4]], cap: ['Three: a folk tale says ', {k: 'Hanuman'}, " freed Shani Dev from Ravana's prison."]},
  {t: 30.7, e: 35.4, pills: [['शनि का वचन', 30.7]], cap: ['Shani promised not to trouble ', {k: "Hanuman's devotees"}, '.']},
  {t: 35.4, e: 42.9, pills: [['शनिवार की शाम', 35.4], ['हनुमान चालीसा', 37.9], ['लोक परंपरा', 39.8]], cap: ['So on ', {k: 'Saturday evening'}, ', read the Hanuman Chalisa and light a mustard-oil diya under a peepal.']},
  {t: 42.9, e: 44.95, pills: [['सेव कीजिए', 42.9]], cap: [{k: 'Save'}, ' this video,']},
  {t: 44.95, e: 46.8, pills: [['परिवार को भेजिए', 44.95]], cap: ['share it with your ', {k: 'family'}, ',']},
  {t: 46.8, e: 50.4, pills: [['कमेंट कीजिए', 46.8]], cap: ['and comment ', {k: 'Jai Shani Dev'}, '.']},
  {t: 50.4, e: 52.6, pills: [['आँखें बंद कीजिए', 50.4]], cap: ['Now close your eyes.']},
  {t: 52.6, e: DUR, pills: [['ॐ शं शनैश्चराय नमः', 52.6]], cap: [{k: 'Om Sham Shanaishcharaya Namah'}]},
];

const SKY = [
  [0, '#241a52', '#5a4598', '#a88bd6'],
  [8.8, '#3a2a6b', '#8e74c9', '#c9a9e8'],
  [12.3, '#141030', '#2a2250', '#4a3c78'],
  [24.9, '#3b2348', '#7a3f5a', '#c0766a'],
  [30.8, '#6d3f86', '#d98aa0', '#f4c98e'],
  [35.5, '#4a2a6a', '#b0607a', '#f0a868'],
  [42.9, '#e39a55', '#f4c77e', '#fbe6b4'],
  [50.4, '#241a52', '#5a4598', '#a88bd6'],
];

// ---------- characters & props ----------
const Crow = ({t, flap = 1}) => (
  <g>
    <ellipse cx="0" cy="0" rx="70" ry="34" fill="#16121c" />
    <circle cx="62" cy="-22" r="26" fill="#16121c" />
    <path d="M84 -24 L120 -16 L84 -10Z" fill="#3a3340" />
    <circle cx="68" cy="-28" r="5" fill="#f4d35e" />
    <path d="M-60 -6 L-120 -20 L-110 10Z" fill="#16121c" />
    <path d={`M-10 -20 Q -40 ${-90 - 30 * Math.sin(t * 8) * flap} -100 ${-70 - 20 * Math.sin(t * 8) * flap} Q -50 -30 -10 -10Z`} fill="#24202c" />
    <path d="M0 30 v 30 M20 30 v 30" stroke="#3a3340" strokeWidth="6" />
  </g>
);

const Shani = ({t, folded = 0, staff = 1}) => (
  <g>
    <Limb x={-24} y={-190} len={190} w={32} rot={0} color="#2c3a78" />
    <Limb x={24} y={-190} len={190} w={32} rot={0} color="#2c3a78" />
    <path d="M-82 -320 L82 -320 L98 -150 L-98 -150Z" fill="#1d1e3a" />
    <path d="M-98 -170 L98 -170 L98 -150 L-98 -150Z" fill="#f4d35e" />
    <Stitch d="M-72 -310 L-88 -170 M72 -310 L88 -170" />
    <path d="M-66 -510 Q 0 -535 66 -510 L 82 -320 L -82 -320Z" fill="#2c3a78" />
    <path d="M-66 -470 L82 -380" stroke="#f4d35e" strokeWidth="10" strokeDasharray="2 14" strokeLinecap="round" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-495} len={85} rot={-125} color="#2c3a78"><Limb x={0} y={85} len={70} rot={-80} color="#2c3a78" /></Limb>
        <Limb x={-66} y={-495} len={85} rot={-55} color="#2c3a78"><Limb x={0} y={85} len={90} rot={80} color="#2c3a78" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-495} len={90} rot={-20} color="#2c3a78">
          <Limb x={0} y={90} len={85} rot={-60} color="#2c3a78">
            {staff > 0 && <g opacity={staff}><rect x="-7" y="-160" width="14" height="420" rx="7" fill="#8a5a2a" /><circle cx="0" cy="-170" r="18" fill="#f4d35e" /></g>}
          </Limb>
        </Limb>
        <Limb x={-66} y={-495} len={90} rot={25} color="#2c3a78"><Limb x={0} y={90} len={80} rot={-20} color="#2c3a78" /></Limb>
      </g>
    )}
    <g transform="translate(0 -585)">
      <Face r={58} skin="#33417f" eye="#f4f1e8" tilak="#f4d35e" />
      <path d="M-46 -40 L-46 -78 L-26 -96 L0 -120 L26 -96 L46 -78 L46 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <circle cx="0" cy="-80" r="10" fill="#3a5fbf" />
    </g>
  </g>
);

// Hanuman (grown): vanara, saffron, gada
const Hanuman = ({t, swing = 0, folded = 0}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke="#c0502d" strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color="#c0502d" />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color="#c0502d" />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
    {folded > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={90} rot={-125} color="#c0502d"><Limb x={0} y={90} len={75} rot={-80} color="#c0502d" /></Limb>
        <Limb x={-70} y={-455} len={90} rot={-55} color="#c0502d"><Limb x={0} y={90} len={95} rot={80} color="#c0502d" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={70} y={-455} len={95} rot={-30 - 110 * swing} color="#c0502d">
          <Limb x={0} y={95} len={85} rot={-30} color="#c0502d">
            <g transform="translate(0 95)">
              <rect x="-9" y="-10" width="18" height="150" rx="8" fill="#b8860b" />
              <circle cx="0" cy="170" r="52" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />
              <circle cx="0" cy="170" r="18" fill="#c43c3c" />
            </g>
          </Limb>
        </Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color="#c0502d"><Limb x={0} y={95} len={80} rot={-25} color="#c0502d" /></Limb>
      </g>
    )}
    <g transform="translate(0 -545)">
      <circle cx="-62" cy="-6" r="20" fill="#c0502d" />
      <circle r="66" fill="#c0502d" />
      <ellipse cx="10" cy="16" rx="46" ry="38" fill="#f0c9a0" />
      <ellipse cx="18" cy="36" rx="32" ry="20" fill="#e8b48a" />
      <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="32" cy="-2" r="6" fill="#2b1a10" />
      <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
      <path d="M-50 -40 L-30 -96 L-10 -60 L10 -110 L30 -60 L50 -96 L62 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <path d="M16 -56 v 26" stroke="#c43c3c" strokeWidth="7" strokeLinecap="round" />
    </g>
  </g>
);

const Planet = ({r = 90, dir = 1, arrow = 1, t}) => (
  <g>
    <circle r={r * 1.6} fill="url(#aura)" />
    <ellipse rx={r * 1.75} ry={r * 0.42} fill="none" stroke="#e8c46a" strokeWidth="14" transform="rotate(-18)" />
    <circle r={r} fill="#3f4fa0" />
    <path d={`M${-r} 0 A ${r} ${r} 0 0 0 ${r} 0`} fill="#33418a" />
    <ellipse rx={r * 1.75} ry={r * 0.42} fill="none" stroke="#f4d35e" strokeWidth="14" strokeDasharray={`${r * 2.6} ${r * 6}`} strokeDashoffset={-r * 2.2} transform="rotate(-18)" />
    <g opacity={arrow} transform={`translate(0 ${r + 70}) scale(${dir} 1)`}>
      <path d={`M-120 0 H 80`} stroke={dir > 0 ? '#f4d35e' : '#e86a5a'} strokeWidth="14" strokeLinecap="round" />
      <path d="M70 -30 L120 0 L70 30Z" fill={dir > 0 ? '#f4d35e' : '#e86a5a'} />
    </g>
  </g>
);

// Earth overtaking Saturn (sky seen from above)
const Orbits = ({t, k}) => {
  const ae = -Math.PI / 2 + k * Math.PI * 1.1, as = -Math.PI / 2 + k * Math.PI * 0.18;
  const ex = Math.cos(ae) * 170, ey = Math.sin(ae) * 170, sx = Math.cos(as) * 330, sy = Math.sin(as) * 330;
  return (
    <g>
      <circle r="170" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" strokeDasharray="6 10" />
      <circle r="330" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" strokeDasharray="6 10" />
      <circle r="46" fill="#ffb347" /><circle r="70" fill="#ffb347" opacity="0.25" />
      <line x1={ex} y1={ey} x2={sx + (sx - ex) * 0.5} y2={sy + (sy - ey) * 0.5} stroke="#f4d35e" strokeWidth="3" strokeDasharray="8 8" opacity="0.8" />
      <circle cx={ex} cy={ey} r="26" fill="#3d8fd6" /><path d={`M${ex - 12} ${ey - 6} q 10 -8 20 0 q -6 12 -18 6Z`} fill="#5fae5a" />
      <g transform={`translate(${sx} ${sy}) scale(0.32)`}><Planet r={90} arrow={0} t={t} /></g>
      <text x={ex} y={ey + 60} textAnchor="middle" fontFamily="Poppins" fontWeight="700" fontSize="34" fill="#fff">पृथ्वी</text>
      <text x={sx} y={sy - 60} textAnchor="middle" fontFamily="Poppins" fontWeight="700" fontSize="34" fill="#fff">शनि</text>
    </g>
  );
};

const Cage = ({open}) => (
  <g>
    <rect x="-170" y="-640" width="340" height="40" rx="10" fill="#5a4a3a" />
    <rect x="-170" y="-30" width="340" height="30" rx="8" fill="#5a4a3a" />
    {[-130, -65, 0, 65, 130].map((x, i) => (
      <rect key={i} x={x - 9} y="-600" width="18" height="570" rx="8" fill="#7a6a58"
        transform={`rotate(${(i - 2) * 22 * open} ${x} -30) translate(0 ${-open * 30 * Math.abs(i - 2)})`} opacity={1 - open * (i === 2 ? 0.9 : 0.4)} />
    ))}
  </g>
);

const Peepal = ({t, grow = 1}) => (
  <g transform={`scale(${grow})`}>
    <path d="M-30 0 L-22 -300 Q 0 -330 22 -300 L30 0Z" fill="#6a4426" />
    <path d="M-26 -120 h 52 M-26 -100 h 52" stroke="#c43c3c" strokeWidth="8" />
    <ellipse cx="0" cy="-470" rx="230" ry="170" fill="#3f7f3a" />
    {Array.from({length: 40}, (_, i) => {
      const a = (i / 40) * Math.PI * 2, rr = 90 + (i % 4) * 50;
      return <path key={i} transform={`translate(${Math.cos(a) * rr} ${-470 + Math.sin(a) * rr * 0.65}) rotate(${(a * 180) / Math.PI + 90 + Math.sin(t + i) * 5}) scale(0.55)`}
        d="M0 60 C -14 36 -60 20 -55 -12 C -50 -45 -16 -50 0 -32 C 16 -50 50 -45 55 -12 C 60 20 14 36 0 60Z" fill={i % 2 ? '#4f9a45' : '#5fae4f'} />;
    })}
  </g>
);

const BigDiya = ({t, lit}) => (
  <g>
    <ellipse cy="-60" rx={70 * lit} ry={100 * lit} fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-90 * lit * (1 + 0.06 * Math.sin(t * 10))} Q 26 -30 0 -14 Q -26 -30 0 ${-90 * lit * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" opacity={lit} />
    <path d="M-80 -20 Q 0 50 80 -20Z" fill="#b5652a" />
    <path d="M-80 -20 H 80" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);

const Book = ({open}) => (
  <g>
    <path d={`M0 -110 L ${-150 * (0.4 + 0.6 * open)} -90 L ${-150 * (0.4 + 0.6 * open)} 100 L 0 110Z`} fill="#fbf2df" stroke="#c9a24a" strokeWidth="4" />
    <path d={`M0 -110 L ${150 * (0.4 + 0.6 * open)} -90 L ${150 * (0.4 + 0.6 * open)} 100 L 0 110Z`} fill="#fff8e8" stroke="#c9a24a" strokeWidth="4" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M20 ${-50 + i * 38} h ${100 * open}`} stroke="#8a6a4a" strokeWidth="5" opacity="0.6" />)}
    <text x={-75 * open} y="10" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="34" fill="#a3241a" opacity={open}>श्री</text>
  </g>
);

const IconBtn = ({kind}) => (
  <g>
    <circle r="120" fill="#8e1c14" stroke="#f4d35e" strokeWidth="8" strokeDasharray="4 10" />
    {kind === 'save'
      ? <path d="M-40 -60 H40 V60 L0 30 L-40 60Z" fill="#fff" />
      : <path d="M-55 10 L55 -50 L15 60 L0 18Z" fill="#fff" />}
  </g>
);

// ---------- the Short ----------
const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  // opening Shani + crow + planet
  const shaniA = Math.max(vis(t, 0, 8.7), vis(t, 30.6, 35.5), vis(t, 50.3, 60));
  const planetA = vis(t, 0.3, 8.7);
  const dir = t < 4.1 ? 1 : t < 7.6 ? -1 : 1;
  const flip = t > 4.1 && t < 4.6 ? Math.abs(Math.cos(ramp(t, 4.1, 4.6) * Math.PI)) : 1;
  const calA = vis(t, 0.5, 8.7);
  // three leaves
  const leavesA = vis(t, 8.6, 12.2);
  // orbit diagram
  const orbA = vis(t, 12.1, 18.7);
  const orbK = ramp(t, 12.6, 18.2);
  // nakshatra
  const nakA = vis(t, 18.65, 24.9);
  const nakArrive = ramp(t, 19.0, 20.6, 0, 1, ease);
  // folk tale: cage + Hanuman
  const taleA = vis(t, 24.9, 30.8);
  const hanIn = ramp(t, 25.2, 26.6, 0, 1, ease);
  const swing = ramp(t, 27.4, 28.2, 0, 1, ease);
  const cageOpen = ramp(t, 28.1, 28.9, 0, 1, ease);
  const promiseA = vis(t, 30.6, 35.5);
  // Saturday ritual
  const satA = vis(t, 35.4, 43.0);
  const calFlip = ramp(t, 35.6, 36.4);
  const bookA = ramp(t, 37.8, 38.6);
  const diyaLit = ramp(t, 40.6, 41.3);
  // asks
  const saveA = vis(t, 42.9, 45.0, 0.25), shareA = vis(t, 44.95, 46.85, 0.25), bubA = vis(t, 46.8, 50.4, 0.3);
  const finA = ramp(t, 50.3, 50.9);
  const count = Math.floor(ramp(t, 52.7, 58.0, 0, 36));
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + (t > 50.4 ? ramp(t, 50.4, 58.4, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* opening */}
          <g opacity={planetA} transform={`translate(720 ${560 + Math.sin(t) * 10})`}><Planet r={100} dir={dir} arrow={ramp(t, 1.0, 1.5) * flip} t={t} /></g>
          <g opacity={calA} transform={`translate(230 560) rotate(-6)`}>
            {t < 4.4 ? <Cal top="शुक्रवार" num="11" /> : <g><Cal top="जुलाई" num="27" color="#3a5fbf" /></g>}
            {t >= 7.4 && <g opacity={ramp(t, 7.4, 7.9)}><Cal top="दिसंबर" num="11" /></g>}
          </g>
          <g opacity={shaniA}>
            <Aura cx={t > 50 ? 380 : 540} cy={FLOOR - 470} r={330} />
            <g transform={`translate(${t > 50 ? 380 : 540} ${FLOOR - 640})`}><Halo r={120} t={t} o={0.9} /></g>
            <Shadow><g transform={`translate(${t > 50 ? 380 : 540} ${FLOOR}) scale(1.05)`}><Shani t={t} folded={(t > 31.5 && t < 35.5) || t > 50.3 ? 1 : 0} staff={t > 30 ? 0 : 1} /></g></Shadow>
            <g transform={`translate(${t > 50 ? 200 : 780} ${FLOOR - 40}) scale(${t > 50 ? -0.9 : 0.9} 0.9)`}><Shadow><Crow t={t} flap={0.3} /></Shadow></g>
          </g>
          {/* three leaves */}
          <g opacity={leavesA}>
            {[1, 2, 3].map((n, i) => {
              const pop = ramp(t, 8.9 + i * 0.35, 9.3 + i * 0.35, 0, 1, ease);
              const big = n === 3 ? 1 + 0.45 * ramp(t, 10.4, 11.0, 0, 1, ease) : 1 - 0.2 * ramp(t, 10.4, 11.0);
              return <g key={n} transform={`translate(${260 + i * 280} ${720 - (n === 2 ? 80 : 0)}) scale(${pop * big})`}><Leaf n={n} s={1.15} /></g>;
            })}
          </g>
          {/* Earth overtakes Saturn */}
          <g opacity={orbA} transform="translate(540 820)"><Orbits t={t} k={orbK} /></g>
          {/* Uttara Bhadrapada */}
          <g opacity={nakA}>
            {[[380, 520], [700, 560], [420, 760], [740, 790]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * Math.sin(t * 3 + i)})`}>
                <circle r="34" fill="#fff6c8" opacity="0.3" />
                <path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z" fill="#fff6c8" />
              </g>
            ))}
            <path d="M380 520 L700 560 L740 790 L420 760Z" fill="none" stroke="#fff6c8" strokeWidth="3" strokeDasharray="6 10" opacity="0.6" />
            <g transform={`translate(${1250 - 690 * nakArrive} 660) scale(0.75)`}><Planet r={100} dir={1} arrow={ramp(t, 21, 21.6)} t={t} /></g>
            <g opacity={ramp(t, 22.4, 23.0)} transform="translate(540 1180)">
              <rect x="-230" y="-48" width="460" height="96" rx="48" fill="#241a2b" stroke="#c9a24a" strokeWidth="3" strokeDasharray="3 8" />
              <text x="0" y="16" textAnchor="middle" fontFamily="Poppins" fontWeight="700" fontSize="46" fill="#f5c542">स्वामी: शनि</text>
            </g>
          </g>
          {/* folk tale */}
          <g opacity={taleA}>
            <g transform={`translate(330 ${FLOOR})`}>
              <Shadow><g transform="scale(0.9)"><Shani t={t} staff={0} folded={cageOpen > 0.5 ? 1 : 0} /></g></Shadow>
              <Cage open={cageOpen} />
            </g>
            <Shadow><g transform={`translate(${1300 - 520 * hanIn} ${FLOOR}) scale(-1.05 1.05)`}><Hanuman t={t} swing={swing} /></g></Shadow>
            {cageOpen > 0 && cageOpen < 1 && <circle cx="420" cy={FLOOR - 320} r={120 * cageOpen} fill="#fff6c8" opacity={1 - cageOpen} />}
          </g>
          {/* promise */}
          <g opacity={promiseA}>
            <Shadow><g transform={`translate(820 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
          </g>
          {/* Saturday ritual */}
          <g opacity={satA}>
            <g transform={`translate(300 ${FLOOR})`}><Shadow><Peepal t={t} grow={ramp(t, 35.4, 36.2, 0.6, 1, ease)} /></Shadow></g>
            <g transform={`translate(300 ${FLOOR - 20})`}><BigDiya t={t} lit={diyaLit} /></g>
            <g transform={`translate(800 470) rotate(5)`}>
              <Cal top="शनिवार" num="12" color="#3a5fbf" />
              {calFlip < 1 && <g transform={`translate(${-200 * calFlip} ${400 * calFlip * calFlip}) rotate(${-40 * calFlip})`} opacity={1 - calFlip}><Cal top="शुक्रवार" num="11" /></g>}
            </g>
            <g opacity={bookA} transform={`translate(790 ${FLOOR - 330}) scale(${0.9 + 0.1 * bookA})`}><Book open={ramp(t, 38.0, 38.8)} /></g>
          </g>
          {/* asks */}
          <g opacity={saveA} transform={`translate(540 760) scale(${0.8 + 0.2 * saveA})`}><IconBtn kind="save" /></g>
          <g opacity={shareA} transform={`translate(540 760) scale(${0.8 + 0.2 * shareA})`}><IconBtn kind="share" /></g>
          {/* finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 450) scale(0.85)"><Mala count={count} /></g>
          </g>
        </svg>
        {bubA > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bubA, transform: `scale(${0.85 + 0.15 * bubA})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 56px'}}>
              जय शनि देव
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('shani/voice.wav')} />
      <Audio src={staticFile('shani/music.wav')} volume={0.28} />
    </AbsoluteFill>
  );
};

const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#241a52', '#5a4598', '#a88bd6']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform="translate(760 760)"><Planet r={130} dir={1} arrow={1} t={0} /></g>
      <Aura cx={380} cy={FLOOR - 470} r={360} />
      <g transform={`translate(380 ${FLOOR - 640})`}><Halo r={120} t={0} /></g>
      <Shadow><g transform={`translate(380 ${FLOOR}) scale(1.1)`}><Shani t={0} /></g></Shadow>
      <g transform={`translate(800 ${FLOOR - 40}) scale(1.1)`}><Crow t={0.3} /></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0.75) 0%, rgba(20,8,28,0) 30%)'}} />
    <div style={{position: 'absolute', top: 140, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 150, color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>शनि मार्गी</div>
    <div style={{position: 'absolute', top: 360, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 62, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>11 दिसंबर · 3 बातें</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="Shani" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="ShaniThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
