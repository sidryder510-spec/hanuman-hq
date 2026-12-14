// "हनुमान जी के पाँच मुख क्यों हैं?" — stand-out test reel (task "Make every post stand out", Sid 14 Dec 2026), Thu 17 Dec 19:30 slot. Puppet-stage format.
// Source: not Valmiki; Ahiravana episode from regional Ramayana retellings, five-faced form from the Tantric Hanumat Rahasyam (Panchamukha Hanumat Kavacham). Line 3 says so aloud.
// Script: teams/yugyogii/episodes/hanuman-panchmukhi/lines.json. Royal (Ram, Lakshman, Ahiravan) and Hanuman from hmak.jsx; Book and Lamp from h06p.jsx. The four other faces, the five lamps and the compass are new.
// Hook rule (14 Dec): frame 0 moves (faces flicker in around Hanuman's head, "?"); second question by ~3 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Stitch, Mala} from './kit.jsx';
import TIMING from './hpanch.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);
const sub = (i, k, n) => L[i] + ((nx(i) - L[i]) * k) / n; // k-th of n equal slices of line i

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['पाँच मुख', -0.5], ['क्यों?', 0.8]], cap: ['Why does Hanuman ji ', {k: 'have five faces'}, '?']},
  {t: L[1], e: nx(1), pills: [['एक साथ?', L[1] + 1.2]], cap: ['And why did all five ', {k: 'appear at once'}, '?']},
  {t: L[2], e: nx(2), pills: [['वाल्मीकि में नहीं', L[2]], ['लोक परंपरा', L[2] + 1.8]], cap: ['Not in the Valmiki Ramayana: ', {k: 'this is from folk tradition'}, '.']},
  {t: L[3], e: nx(3), pills: [['अहिरावण', L[3]], ['पाताल', L[3] + 1.6]], cap: ['Ahiravan, king of Patal, ', {k: 'carried off Ram and Lakshman'}, '.']},
  {t: L[4], e: nx(4), pills: [['पाँच दीपक', L[4] + 1.0], ['पाँच दिशाएँ', L[4] + 2.4]], cap: ['His life was in ', {k: 'five lamps'}, ', burning in five directions.']},
  {t: L[5], e: nx(5), pills: [['पाँचों एक साथ', L[5] + 0.6]], cap: ['Only if all five went out ', {k: 'at once'}, ' could he die.']},
  {t: L[6], e: nx(6), pills: [['पंचमुखी', L[6] + 1.0]], cap: ['So Hanuman ji ', {k: 'took five faces'}, '.']},
  {t: L[7], e: nx(7), pills: [['हनुमान · नरसिंह · गरुड़', sub(7, 0.6, 5)], ['वराह · हयग्रीव', sub(7, 3, 5)]], cap: ['East Hanuman, south Narasimha, west Garuda, north Varaha, ', {k: 'up Hayagriva'}, '.']},
  {t: L[8], e: nx(8), pills: [['एक ही पल में', L[8]], ['अहिरावण का अंत', L[8] + 2.0]], cap: ['In one moment all five lamps went out, ', {k: 'and Ahiravan fell'}, '.']},
  {t: L[9], e: nx(9), pills: [['हमारी सीख', L[9]], ['हर दिशा से', L[9] + 1.6]], cap: ['Our lesson: trouble from every side ', {k: 'is met from every side'}, '.']},
  {t: L[10], e: nx(10), pills: [['आपके घर में?', L[10]], ['कमेंट कीजिए', L[10] + 2.0]], cap: ['Is there a Panchmukhi Hanuman ', {k: 'in your home'}, '? Comment below.']},
  {t: L[11], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[11]], ['फ़ॉलो कीजिए', L[11] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#241a52', '#5a4598', '#e0a0c8'], // twilight, the five faces
  [L[2], '#3b2348', '#7a3f5a', '#e0a06a'], // the telling
  [L[3], '#120c22', '#2a1840', '#4a2a5a'], // Patal
  [L[6], '#5a3a7a', '#a07ac0', '#f2d8f0'], // the five faces appear
  [L[8], '#120c22', '#2a1840', '#5a2a3a'], // the lamps go out
  [L[9], '#5a3a7a', '#d0805a', '#f8d08a'],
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
const Book = ({glow = 0}) => (
  <g>
    {glow > 0 && <circle r={150} fill="url(#aura)" opacity={glow} />}
    <rect x="-110" y="-70" width="220" height="140" rx="12" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="7" />
    <path d="M0 -70 V 70" stroke="#8a5a2a" strokeWidth="6" />
    {[-40, -15, 10, 35].map((y) => <g key={y}><path d={`M-90 ${y} H -18`} stroke="#b89a6a" strokeWidth="5" /><path d={`M18 ${y} H 90`} stroke="#b89a6a" strokeWidth="5" /></g>)}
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

const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Lakshman = (p) => <Royal skin="#e6b98f" robe="#d8573a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Ahiravan = (p) => <Royal skin="#3a2a4a" robe="#5a1a2a" dhoti="#2a1a2a" trim="#c9a24a" crown="king" {...p} />;

// the four other faces, each a round paper-cut head (r 60) facing right
const Lion = () => (
  <g>
    {Array.from({length: 14}, (_, i) => <path key={i} transform={`rotate(${i * 25.7})`} d="M-14 -58 L 0 -92 L 14 -58Z" fill="#c0602d" />)}
    <circle r="62" fill="#e8a23a" />
    <ellipse cx="22" cy="16" rx="30" ry="22" fill="#f4d38a" />
    <path d="M30 6 l 14 0 l -7 9Z" fill="#5a2a1a" />
    <circle cx="10" cy="-14" r="6" fill="#2b1a10" /><circle cx="36" cy="-14" r="6" fill="#2b1a10" />
    <path d="M14 34 q 16 10 32 0" stroke="#5a2a1a" strokeWidth="4" fill="none" />
  </g>
);
const Eagle = () => (
  <g>
    <circle r="60" fill="#3a6a9a" />
    <path d="M-40 -50 L -10 -80 L 10 -56Z M-10 -56 L 20 -86 L 30 -52Z" fill="#2a4a7a" />
    <path d="M30 -10 Q 96 0 70 40 Q 60 16 30 18Z" fill="#f4c542" stroke="#b8860b" strokeWidth="3" />
    <circle cx="18" cy="-18" r="9" fill="#fff" /><circle cx="20" cy="-18" r="5" fill="#2b1a10" />
  </g>
);
const Boar = () => (
  <g>
    <path d="M-30 -50 L -50 -92 L -6 -60Z" fill="#6a5a6a" />
    <circle r="60" fill="#7a6a7a" />
    <rect x="30" y="-6" width="52" height="40" rx="18" fill="#9a8a9a" />
    <circle cx="70" cy="8" r="5" fill="#3a2a3a" /><circle cx="70" cy="22" r="5" fill="#3a2a3a" />
    <path d="M44 34 Q 40 64 20 66" stroke="#fdf3e0" strokeWidth="9" fill="none" strokeLinecap="round" />
    <circle cx="12" cy="-20" r="6" fill="#2b1a10" />
  </g>
);
const Horse = () => (
  <g>
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-46 + i * 8} ${-40 + i * 4} q -30 10 -20 40`} stroke="#3a2a1a" strokeWidth="10" fill="none" strokeLinecap="round" />)}
    <ellipse r="60" rx="56" ry="64" fill="#f4f1e8" />
    <path d="M20 -20 Q 100 -6 92 40 Q 60 64 26 40Z" fill="#f4f1e8" stroke="#cfc8bb" strokeWidth="3" />
    <circle cx="80" cy="34" r="5" fill="#5a4a3a" />
    <path d="M-10 -56 L 0 -96 L 14 -58Z" fill="#f4f1e8" stroke="#cfc8bb" strokeWidth="3" />
    <circle cx="14" cy="-12" r="7" fill="#2b1a10" />
  </g>
);
const MonkeyHead = () => (
  <g>
    <circle cx="-62" cy="-6" r="20" fill="#c0502d" />
    <circle r="66" fill="#c0502d" />
    <ellipse cx="10" cy="16" rx="46" ry="38" fill="#f0c9a0" />
    <ellipse cx="18" cy="36" rx="32" ry="20" fill="#e8b48a" />
    <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="32" cy="-2" r="6" fill="#2b1a10" />
    <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
  </g>
);
const FACES = [['पूर्व', 'हनुमान', MonkeyHead], ['दक्षिण', 'नरसिंह', Lion], ['पश्चिम', 'गरुड़', Eagle], ['उत्तर', 'वराह', Boar], ['ऊपर', 'हयग्रीव', Horse]];
// Hanuman with the four extra heads fanned around his own (k: 0 = one face, 1 = all five)
const Panch = ({t, k, folded = 1}) => {
  const spots = [[-150, -560, 0.72], [150, -560, 0.72], [-235, -470, 0.6]];
  const extra = [Lion, Eagle, Boar];
  return (
    <g>
      <Aura cx={0} cy={-560} r={300} o={k} />
      {spots.map(([x, y, s], i) => {
        const kk = Math.max(0, Math.min(1, k * 4 - i));
        const E = extra[i];
        return <g key={i} transform={`translate(${x * kk} ${-545 + (y + 545) * kk}) scale(${s * kk})`} opacity={kk}><E /></g>;
      })}
      <g opacity={Math.max(0, Math.min(1, k * 4 - 3))}><g transform={`translate(0 ${-700 - 20 * k}) scale(${0.62 * k})`}><Horse /></g></g>
      <Hanuman t={t} folded={folded} />
    </g>
  );
};
// one oil lamp of Ahiravan's life (lit 1 = burning, 0 = out)
const LifeLamp = ({t, lit = 1, i = 0}) => (
  <g>
    <ellipse cx="0" cy="0" rx="50" ry="16" fill="#b8860b" />
    <path d="M-44 -4 Q 0 30 44 -4Z" fill="#d4a020" />
    <g opacity={lit}>
      <path d={`M0 -14 Q ${-14 + 3 * Math.sin(t * 9 + i)} -44 0 -72 Q ${14 + 3 * Math.sin(t * 7 + i)} -44 0 -14Z`} fill="#ffcf4a" />
      <circle cx="0" cy="-38" r="64" fill="url(#aura)" opacity="0.7" />
    </g>
    {lit < 0.6 && <path d={`M0 -20 q 10 -30 -4 -60 q -10 -20 6 -40`} stroke="#bbb" strokeWidth="5" fill="none" opacity={(0.6 - lit) * 1.5} />}
  </g>
);
const LAMPS = [[540, 520], [860, 860], [760, 1260], [320, 1260], [220, 860]]; // five directions around Ahiravan

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[2] + 0.2);
  const hookK = 0.5 + 0.5 * Math.sin(t * 2.2);                       // the faces flicker in and out at frame 0
  const tlA = vis(t, L[2], L[3] + 0.2);
  const ptA = vis(t, L[3], L[6] + 0.2);                               // 3-5 Patal and the five lamps
  const carry = ramp(t, L[3] + 0.6, nx(3), 0, 1, ease);
  const lampsA = ramp(t, L[4] + 0.4, L[4] + 1.6);
  const linkA = vis(t, L[5], L[6] + 0.2);
  const pmA = vis(t, L[6], L[8] + 0.2);                               // 6-7 the five faces
  const pmK = ramp(t, L[6] + 0.4, nx(6) - 0.2, 0, 1, ease);
  const dirK = (i) => ramp(t, sub(7, i, 5), sub(7, i, 5) + 0.4);
  const outA = vis(t, L[8], L[9] + 0.2);                              // 8 the lamps go out
  const out = ramp(t, L[8] + 1.0, L[8] + 1.4);
  const fall = ramp(t, L[8] + 1.8, L[8] + 3.0, 0, 1, ease);
  const lsA = vis(t, L[9], L[10] + 0.2);
  const qA = vis(t, L[10], L[11] + 0.2);
  const bub = vis(t, L[10] + 0.4, L[11], 0.3);
  const finA = ramp(t, L[11] - 0.3, L[11] + 0.3);
  const malaA = ramp(t, L[11] - 0.2, L[11] + 0.3);
  const count = Math.floor(ramp(t, L[11], DUR - 0.4, 0, 36));
  const push = t >= L[6] && t < L[8] ? ramp(t, L[6], L[6] + 2, 0, 0.08) : 0;
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + push + (t > L[11] ? ramp(t, L[11], DUR, 0, 0.07) : 0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 50%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0-1 hook: faces flicker in around Hanuman's head, five lamps on line 2 */}
          <g opacity={hookA}>
            <g transform={`translate(540 ${FLOOR}) scale(1.05)`}><Shadow><Panch t={t} k={t < L[1] ? hookK : 1} /></Shadow></g>
            <g transform="translate(540 1500)" opacity={vis(t, L[1], L[2] + 0.2)}>{[-360, -180, 0, 180, 360].map((x, i) => <g key={x} transform={`translate(${x} 0) scale(0.8)`}><LifeLamp t={t} i={i} /></g>)}</g>
            <g transform="translate(860 560)"><Q t={t} s={0.9} /></g>
          </g>
          {/* 2 the telling: book by a lamp */}
          <g opacity={tlA}>
            <g transform="translate(540 1000) scale(1.5)"><Book glow={0.7} /></g>
            <g transform={`translate(540 ${FLOOR - 40})`}><Lamp t={t} /></g>
          </g>
          {/* 3-5 Patal: Ahiravan carries the brothers down, then his life in five lamps */}
          <g opacity={ptA}>
            <g transform={`translate(${540 - 200 * (1 - lampsA)} ${FLOOR}) scale(0.95)`}><Shadow><Ahiravan t={t} /></Shadow></g>
            <g opacity={1 - lampsA}>
              <g transform={`translate(${200 + 120 * carry} ${700 + 500 * carry}) scale(0.45) rotate(-70)`}><Ram t={t} /></g>
              <g transform={`translate(${80 + 120 * carry} ${780 + 500 * carry}) scale(0.43) rotate(-70)`}><Lakshman t={t} /></g>
            </g>
            <g opacity={lampsA}>
              {LAMPS.map(([x, y], i) => <path key={i} d={`M540 ${FLOOR - 400} L ${x} ${y}`} stroke="#ffcf4a" strokeWidth="5" strokeDasharray="4 14" opacity={0.3 + 0.5 * linkA} />)}
              <circle cx="540" cy={FLOOR - 400} r={30 + 10 * Math.sin(t * 6)} fill="#ffcf4a" opacity="0.6" />
              {LAMPS.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.15 * linkA})`}><LifeLamp t={t} i={i} /></g>)}
            </g>
          </g>
          {/* 6-7 Panchmukhi: the five faces, then each named with its direction */}
          <g opacity={pmA}>
            <g opacity={1 - ramp(t, L[7], L[7] + 0.5)}><g transform={`translate(540 ${FLOOR}) scale(1.1)`}><Shadow><Panch t={t} k={pmK} /></Shadow></g></g>
            <g opacity={ramp(t, L[7], L[7] + 0.5)}>
              <circle cx="540" cy="960" r="330" fill="none" stroke="#f4d35e" strokeWidth="5" strokeDasharray="4 16" />
              {[[870, 960], [540, 1290], [210, 960], [540, 630], [540, 960]].map(([x, y], i) => {
                const [dir, name, Hd] = FACES[i];
                const k = dirK(i);
                return (
                  <g key={i} transform={`translate(${x} ${y}) scale(${(i === 4 ? 1.05 : 0.95) * (0.6 + 0.4 * k)})`} opacity={k}>
                    <circle r="96" fill="#241a2b" stroke="#c9a24a" strokeWidth="5" />
                    <Hd />
                    <text y="140" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="44" fill="#fff6c8" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">{dir}</text>
                  </g>
                );
              })}
              <path d="M540 820 V 760 M 520 780 L 540 756 L 560 780" stroke="#f4d35e" strokeWidth="8" fill="none" opacity={dirK(4)} />
            </g>
          </g>
          {/* 8 the lamps go out together, Ahiravan falls */}
          <g opacity={outA}>
            <g transform={`translate(540 ${FLOOR}) rotate(${-80 * fall} -40 0) scale(0.9)`} opacity={1 - fall}><Shadow><Ahiravan t={t} /></Shadow></g>
            {LAMPS.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><LifeLamp t={t} i={i} lit={1 - out} /></g>)}
            <g transform={`translate(540 ${FLOOR}) scale(0.85)`} opacity={fall}><Shadow><Panch t={t} k={1} /></Shadow></g>
          </g>
          {/* 9 lesson: Panchmukhi facing every side */}
          <g opacity={lsA}>
            <Aura cx={540} cy={FLOOR - 360} r={420} o={0.9} />
            <g transform={`translate(540 ${FLOOR}) scale(1.05)`}><Shadow><Panch t={t} k={1} /></Shadow></g>
            {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`translate(540 960) rotate(${a + t * 20})`} d="M0 -360 L 18 -320 L -18 -320Z" fill="#f4d35e" opacity="0.8" />)}
          </g>
          {/* 10 your home? */}
          <g opacity={qA}>
            <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Panch t={t} k={1} /></Shadow></g>
            <g transform="translate(800 1150)">
              <path d="M-150 0 L 0 -130 L 150 0Z" fill="#c0392b" /><rect x="-120" y="0" width="240" height="190" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="6" />
              <rect x="-30" y="80" width="60" height="110" fill="#8a5a2a" />
            </g>
          </g>
          {/* 11 finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Panch t={t} k={1} /></g></Shadow>
            <g transform="translate(500 600) scale(0.85)" opacity={malaA}><Mala count={count} /></g>
          </g>
        </svg>
        {bub > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bub, transform: `scale(${0.85 + 0.15 * bub})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 76, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 56px'}}>
              हाँ / नहीं?
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('hpanch/voice.wav')} />
      <Audio src={staticFile('hpanch/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question title + series pill; Panchmukhi Hanuman with all five faces; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#241a52', '#5a4598', '#e0a0c8']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(540 ${FLOOR + 30}) scale(1.12)`}><Shadow><Panch t={0.3} k={1} /></Shadow></g>
      {[[200, 1380], [880, 1380]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><LifeLamp t={0.3} i={i} /></g>)}
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 100, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>पाँच मुख क्यों?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="HPANCH" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="HPANCHThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
