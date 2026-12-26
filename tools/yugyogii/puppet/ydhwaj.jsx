// YouTube cut yt-hanuman-dhwaj (12 Jan 2027). Script: teams/yugyogii/episodes/yt-hanuman-dhwaj/lines.json (Mahabharata Vana 150, Shalya 62; lines 4-12 लोक कथा). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Stitch, Limb, Shadow, Aura, Halo, Royal, Krishna, Arjuna, Yudhi, Lady, Common, Bow, Q, Medal, Agni, makeRemake, Cover} from './kit.jsx';
import TIMING from './ydhwaj.timing.json';

// shared props (copied in: the workflow stages only kit.jsx and this file)
const At = ({x, y = FLOOR, s = 0.7, flip, o = 1, rot = 0, children}) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}><Shadow>{children}</Shadow></g>
);
const Bub = ({x, y, text, o = 1, s = 1, tail = -1, c = '#fff7e6', ink = '#2b1a10', spiky}) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s * (0.85 + 0.15 * o)})`}>
    {spiky ? (
      <path d={Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2; const r = i % 2 ? 150 : 190; return `${i ? 'L' : 'M'}${(Math.cos(a) * r * 1.5).toFixed(0)} ${(Math.sin(a) * r * 0.55).toFixed(0)}`; }).join(' ') + 'Z'} fill="#f4c542" stroke="#7a1d12" strokeWidth="6" />
    ) : (
      <g>
        <path d={`M${tail * 30} 50 L ${tail * 110} 130 L ${tail * 100} 50Z`} fill={c} stroke="#7a1d12" strokeWidth="5" strokeLinejoin="round" />
        <rect x={-(text.length * 15 + 50)} y="-64" width={text.length * 30 + 100} height="128" rx="50" fill={c} stroke="#7a1d12" strokeWidth="5" />
        <path d={`M${tail * 36} 56 L ${tail * 104} 118 L ${tail * 94} 56Z`} fill={c} />
      </g>
    )}
    <text y="18" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="54" fill={spiky ? '#7a1d12' : ink}>{text}</text>
  </g>
);
const Hanuman = ({t, swing = 0, folded = 0, lift = 0, c = '#c0502d'}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke={c} strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color={c} />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color={c} />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
    {lift > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={95} rot={-165} color={c}><Limb x={0} y={95} len={85} rot={0} color={c}><Limb x={0} y={85} len={30} w={22} rot={0} color={c} /></Limb></Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color={c}><Limb x={0} y={95} len={80} rot={-25} color={c} /></Limb>
      </g>
    ) : folded > 0.5 ? (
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
const BH = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const P = (i, a, b, bt = 1.8) => [[a, L[i] + 0.2]].concat(b ? [[b, L[i] + bt]] : []);
  const B = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills, cap});
  return {P, B};
};
const GLOOM = ['#1a1424', '#3a2a3a', '#5a4a58'];
const DAWN = ['#3a2a5a', '#8a5a8a', '#e8a07a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SUN = ['#c8481a', '#f09040', '#fbe0a0'];
const DUSK = ['#3a1a4a', '#a04a5a', '#f0a060'];
const FIRE = ['#3a0e0e', '#8a2a14', '#e8682a'];
const NIGHT = ['#0c0c24', '#1e2050', '#3a3a7a'];
const STORM = ['#2a2e3a', '#4a5260', '#7a8290'];
const Hair = ({c = '#2b1a10', long}) => <g transform="translate(0 -585)">{long && <path d="M-50 -20 Q -84 40 -62 110 L -30 60Z" fill={c} />}<path d="M-60 8 Q -70 -70 0 -72 Q 52 -72 56 -26 Q 22 -48 -8 -36 Q -40 -22 -42 16Z" fill={c} /></g>;
const Man = ({skin = '#d9a77a', c = '#7a5a9a', d = '#f4f1e8', trim = '#f4d35e', hair = '#2b1a10', ...p}) => <g><Royal skin={skin} robe={c} dhoti={d} trim={trim} {...p} /><Hair c={hair} /></g>;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Woods = ({s = 1, o = 1, c = ['#2f5a34', '#3f6a3a', '#4a7a42']}) => <g opacity={o}>{[[60, 1.5, 0], [1010, 1.6, 1], [250, 1.05, 2], [850, 1.0, 1]].map(([x, k, i]) => <g key={x} transform={`translate(${x} ${FLOOR}) scale(${k * s})`}><rect x="-24" y="-460" width="48" height="460" fill="#5a3e24" /><circle cx="0" cy="-540" r="160" fill={c[i]} /><circle cx="-100" cy="-450" r="100" fill={c[(i + 1) % 3]} /><circle cx="100" cy="-460" r="105" fill={c[(i + 2) % 3]} /></g>)}</g>;
const Zoom = ({k = 0, from = 1, to = 1.12, x = 540, y = 1000, children}) => { const s = from + (to - from) * k; return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>; };
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['अर्जुन का रथ राख!', -0.5], ['अपने आप जल गया', 0.3]], ['The moment the Mahabharata was won, ', {k: "Arjuna's chariot burned to ash by itself"}, '.']),
    B(1, P(1, 'झंडे पर हनुमान जी'), ['For eighteen days, ', {k: 'Hanuman sat on its flag'}, '.']),
    B(2, P(2, 'भीम से वादा', 'मैं झंडे पर बैठूँगा', 2.4), ["During the exile he told Bhima: in the war, ", {k: "I will sit on Arjuna's flag"}, '.']),
    B(3, P(3, 'ऐसे गरजूँगा'), ['And I will roar so loud that ', {k: "the enemy's courage breaks"}, '.']),
    B(4, P(4, 'कर्ण और अर्जुन'), ['Then came the day when ', {k: 'Karna and Arjuna stood face to face'}, '.']),
    B(5, P(5, 'सारथी थे श्रीकृष्ण', 'लोक कथा', 2.2), ["Krishna drove the chariot. A folk tale says ", {k: "Karna's arrows began to hit him too"}, '.']),
    B(6, P(6, 'हथियार न उठाने का वचन'), ['Krishna had vowed not to take up arms. ', {k: 'He quietly held the horses'}, '.']),
    B(7, P(7, 'कवच टूटा, बाण लगा'), ['One arrow broke his armour. ', {k: 'The next one hit his body'}, '.']),
    B(8, P(8, 'हनुमान जी से देखा नहीं गया'), ['Up on the flag, Hanuman ', {k: 'could not bear to watch'}, '.']),
    B(9, P(9, 'ऐसे गरजे!', 'कर्ण का धनुष छूटा', 3), ["He roared so hard that even the Pandava army ran. ", {k: "Karna's bow slipped from his hand"}, '.']),
    B(10, P(10, 'शांत हो जाओ, हनुमान'), ['Krishna looked up: ', {k: 'calm down, Hanuman. Look at me'}, '.']),
    B(11, P(11, 'ये त्रेता युग नहीं है'), ['This is not the Treta Yuga. Keep staring and ', {k: 'Karna will die of your gaze alone'}, '.']),
    B(12, P(12, 'वापस अपनी जगह'), ['Hanuman looked at his Lord and ', {k: 'sat back down'}, '.']),
    B(13, P(13, 'ये उसे भेजिए', 'जिसका ख़ून खौलता है', 1.8), ['Who gets angry first when family is hurt? ', {k: 'Send this to them'}, '.']),
    B(14, P(14, 'महाभारत, शल्य पर्व', 'आज पहले तुम उतरो', 3), ['The war ended. The Mahabharata says Krishna told him at the camp: ', {k: 'today, you get down first'}, '.']),
    B(15, P(15, 'अर्जुन उतर गए'), ['Arjuna took his bow and ', {k: 'stepped down'}, '.']),
    B(16, P(16, 'हनुमान जी ओझल हो गए'), ['Then Krishna got down, and at that moment ', {k: 'Hanuman vanished from the flag'}, '.']),
    B(17, P(17, 'पूरा रथ राख'), ['No fire was seen, yet the whole chariot ', {k: 'turned to ash'}, '. Nothing was left.']),
    B(18, P(18, 'प्रभु, ये क्या हुआ?'), ['Arjuna stood with folded hands: ', {k: 'Lord, what just happened'}, '?']),
    B(19, P(19, 'रथ कब का जल चुका था', 'मैं बैठा था', 3), ['Krishna said: great weapons burned it long ago. ', {k: 'It moved because I sat on it'}, '.']),
    B(20, P(20, 'अब छोड़ दिया'), ['Now your work is done, ', {k: 'so I let it go'}, '.']),
    B(21, P(21, 'द्रोण और कर्ण के अस्त्र'), ["They were Drona's and Karna's weapons, and ", {k: 'Arjuna never knew'}, '.']),
    B(22, P(22, 'बचा कोई और रहा था', 'हनुमान भक्तों को सुनाइए', 2.4), ['Arjuna was fighting, but ', {k: 'someone else was saving him'}, '. Tell a Hanuman devotee.']),
    {t: L[23], e: DUR + 1, pills: [['कमेंट कीजिए', L[23] + 0.2], ['सब्सक्राइब कीजिए', L[23] + 3]], cap: ["Where do you keep Hanuman's picture? ", {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...FIRE], [L[1], ...DAY], [L[2], ...DAWN], [L[4], ...DUSK], [L[6], ...STORM], [L[7], ...FIRE], [L[8], ...STORM], [L[10], ...SUN], [L[11], ...GLOOM], [L[12], ...DAWN], [L[13], ...GOLD], [L[14], ...DUSK], [L[17], ...FIRE], [L[18], ...GLOOM], [L[19], ...DAWN], [L[21], ...NIGHT], [L[22], ...GOLD], [L[23], ...CTA]];
const Horse = ({t = 0, run = 0, s = 1, c = '#f4f1e8'}) => <g transform={`scale(${s})`}>
  <path d={`M-150 -230 Q -230 ${-220 + 12 * Math.sin(t * 4)} -220 -110`} stroke="#cfc4b0" strokeWidth="26" fill="none" strokeLinecap="round" />
  {[[-110, 1], [-70, -1], [80, 1], [116, -1]].map(([x, d]) => <path key={x} d={`M${x} -170 l ${26 * d * Math.sin(t * 12) * run} 90 l ${-14 * d * Math.sin(t * 12) * run} 80`} stroke={c} strokeWidth="26" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  <ellipse cx="0" cy="-220" rx="156" ry="70" fill={c} /><path d="M90 -240 Q 130 -340 170 -390 L 230 -350 Q 200 -260 140 -190Z" fill={c} /><path d="M160 -400 Q 200 -430 240 -400 L 306 -346 Q 312 -316 276 -318 L 200 -336Z" fill={c} /><path d="M176 -400 l 6 -44 l 24 36Z" fill={c} />
  <path d="M100 -260 Q 110 -350 176 -412 Q 140 -330 128 -240Z" fill="#cfc4b0" /><circle cx="226" cy="-376" r="7" fill="#1c1218" /><path d="M196 -340 L 250 -390 M280 -330 L 60 -230" stroke="#c43c3c" strokeWidth="8" />
</g>;
const Karna = (p) => <g><Royal skin="#d9a77a" robe="#e8892f" dhoti="#8a1c14" trim="#f4d35e" crown="king" mustache {...p} /><circle cx="-8" cy="-572" r="13" fill="#f4d35e" stroke="#b8860b" strokeWidth="3" /><path d="M-50 -500 Q 0 -470 50 -500 L 58 -400 Q 0 -376 -58 -400Z" fill="#f4c542" stroke="#b8860b" strokeWidth="5" /></g>;
const Kris = ({armour = 0, hit = 0, ...p}) => <g><Krishna {...p} />{armour > 0 && <g opacity={armour}><path d="M-52 -500 Q 0 -474 52 -500 L 62 -380 Q 0 -350 -62 -380Z" fill="#c8cdd8" stroke="#7a8290" strokeWidth="5" /></g>}{hit > 0 && <g opacity={hit}><path d="M40 -440 L 190 -500" stroke="#6a4a2a" strokeWidth="10" /><path d="M190 -500 l 30 -30 M190 -500 l 40 -6" stroke="#f4f1e8" strokeWidth="8" /></g>}</g>;
// Arjuna's chariot, wheels at the floor. flag: Hanuman on it 0..1; riders kr / ar
const Rath = ({x = 540, y = FLOOR, s = 1, t = 0, flag = 1, kr = 1, ar = 1, horses = 1, roar = 0, burn = 0, run = 0, hs = 0.6}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {horses > 0 && <g opacity={horses} transform="translate(440 0)"><Horse t={t} run={run} s={0.95} /></g>}
  {horses > 0 && <path d="M150 -170 L 420 -220" stroke="#8a5a2a" strokeWidth="16" opacity={horses} />}
  <path d="M-150 -250 V -760" stroke="#b8860b" strokeWidth="18" />
  <path d={`M-150 -760 Q ${-10} ${-800 + 16 * Math.sin(t * 5)} 170 ${-750 + 12 * Math.sin(t * 5 + 1)} L 150 -470 Q 0 ${-500 + 14 * Math.sin(t * 5)} -150 -470Z`} fill="#c8481a" stroke="#f4d35e" strokeWidth="8" />
  {flag > 0 && <g opacity={flag} transform={`translate(10 -478) scale(${hs * 0.72})`}><circle cy="-300" r="330" fill="url(#aura)" /><Hanuman t={t} swing={roar} /></g>}
  {ar > 0 && <g opacity={ar} transform="translate(-60 -190) scale(0.52)"><Bow x={236} y={-495} s={1.2} /><Arjuna arm={1} /></g>}
  {kr > 0 && <g opacity={kr} transform="translate(130 -170) scale(0.5)"><Krishna arm={0.7} /></g>}
  <path d="M-230 -260 L 170 -260 L 230 -120 L -190 -120Z" fill={burn > 0.5 ? '#3a2a22' : '#f4c542'} stroke="#b8860b" strokeWidth="9" /><path d="M-206 -230 H 176 M-200 -160 H 206" stroke="#c43c3c" strokeWidth="12" />
  {[-110, 120].map((cx) => <g key={cx} transform={`translate(${cx} -84) rotate(${t * 60 * run})`}><circle r="80" fill="#5a2a14" fillOpacity="0.25" stroke={burn > 0.5 ? '#2a1a14' : '#b8860b'} strokeWidth="16" />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -76 V 76" stroke="#b8860b" strokeWidth="9" />)}</g>)}
</g>;
const Ash = ({x = 540, t, s = 1}) => <g transform={`translate(${x} ${FLOOR}) scale(${s})`}><path d="M-420 0 Q -300 -120 -160 -110 Q -60 -190 60 -130 Q 220 -160 300 -70 Q 380 -50 430 0Z" fill="#3a3438" /><path d="M-250 0 Q -120 -80 40 -70 Q 160 -90 260 0Z" fill="#5a5258" />{[-180, 120].map((a, i) => <path key={a} d={`M${a} -70 A 70 70 0 0 1 ${a + 130} -${i ? 90 : 60}`} stroke="#1c1618" strokeWidth="14" fill="none" />)}{Array.from({length: 12}, (_, i) => { const k = (t * 0.35 + i / 12) % 1; return <circle key={i} cx={-330 + i * 60 + 30 * Math.sin(t + i)} cy={-100 - 520 * k} r={10 + 26 * k} fill="#8a8288" opacity={0.4 * (1 - k)} />; })}</g>;
const Smoke = ({t}) => <g>{Array.from({length: 10}, (_, i) => { const k = (t * 0.4 + i / 10) % 1; return <circle key={i} cx={260 + (i * i * 31 + i * 80) % 460 + 60 * k} cy={1150 - 700 * k} r={70 + 110 * k} fill="#2a2228" opacity={0.2 * (1 - k)} />; })}</g>;
const Embers = ({t}) => <g>{Array.from({length: 22}, (_, i) => { const k = (t * 0.6 + i / 22) % 1; return <circle key={i} cx={(i * i * 67 + i * 50) % 1080} cy={1420 - 900 * k} r={6 + (i % 4) * 2} fill={i % 2 ? '#ffb347' : '#e8582a'} opacity={1 - k} />; })}</g>;
const Hface = ({t, s = 2.3, x = 480, roar = 0, y = 400}) => <g transform={`translate(${x} ${FLOOR + y}) scale(${s})`}><Hanuman t={t} folded={roar ? 0 : 1} lift={0} swing={0} />{roar > 0 && <g transform="translate(0 -545)"><path d={`M-4 28 Q 18 ${54 + 20 * roar} 42 26 Q 20 18 -4 28Z`} fill="#7a1d12" stroke="#2b1a10" strokeWidth="3" /><path d="M4 28 l 4 8 l 5 -8 M26 28 l 5 8 l 4 -9" fill="#fff" /><path d="M-12 -18 L 8 -10 M46 -18 L 26 -10" stroke="#2b1a10" strokeWidth="6" strokeLinecap="round" /></g>}</g>;
const Rings = ({t, x, y}) => <g>{[0, 1, 2, 3].map((i) => { const k = (t * 0.9 + i / 4) % 1; return <circle key={i} cx={x} cy={y} r={120 + 620 * k} fill="none" stroke="#fff6c8" strokeWidth={18 * (1 - k)} opacity={0.8 * (1 - k)} />; })}</g>;
const Bn = ({x1, y1, x2, y2, o = 1}) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return <g opacity={o} transform={`translate(${x2} ${y2}) rotate(${a})`}><path d="M-190 0 H -10" stroke="#6a4a2a" strokeWidth="11" /><path d="M10 0 l -44 -18 v 36Z" fill="#c8cdd8" /><path d="M-190 0 l -30 -20 M-190 0 l -30 20 M-170 0 l -30 -20 M-170 0 l -30 20" stroke="#c43c3c" strokeWidth="8" /></g>; };
const scenes = [
  ({t, k}) => <g><circle cx="430" cy="1150" r="620" fill="#e8582a" opacity={0.28 + 0.06 * Math.sin(t * 9)} /><g opacity={1 - k(2.0, 3.2)}><Rath x={400} s={1.12} t={t} kr={0} ar={0} hs={0.8} flag={1 - k(0.3, 1)} burn={k(0.5, 0.9)} horses={0.9 - 0.9 * k(1, 1.8)} /><g opacity={k(0.2, 0.9)}>{[[190, 1190], [330, 1230], [470, 1180], [560, 1250], [250, 1340], [500, 1370]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l 26 -34 l 14 26 l 30 -30`} stroke="#ff9a3a" strokeWidth="11" fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 11 + i)} />)}</g></g><g opacity={k(2.2, 3.2)}><Ash t={t} x={500} s={1.15} /></g><Embers t={t} /><Smoke t={t} /></g>,
  ({t, k}) => <g><Zoom k={k(0, 3.4)} x={400} y={700} from={1} to={1.25}><Rath x={400} s={1.18} t={t} hs={0.85} run={1} /></Zoom></g>,
  ({t, k}) => <g><Woods o={0.7} /><At x={290} s={1.15}><Hanuman t={t} swing={0.1} /></At><At x={800} s={1.25} flip><Yudhi skin="#d9a77a" folded={1} /></At><Bub x={420} y={470} text="मैं झंडे पर बैठूँगा" s={0.95} o={k(2.2, 2.6)} /></g>,
  ({t, k}) => <g><Rings t={t} x={520} y={640} /><Shake t={t} a={6}><Hface t={t} s={2.0} x={470} roar={1} y={260} /></Shake></g>,
  ({t, k}) => <g><At x={250} s={1.3}><Bow x={236} y={-495} s={1.25} /><Arjuna arm={1} /></At><At x={830} s={1.3} flip><Bow x={236} y={-495} s={1.25} /><Karna arm={1} /></At></g>,
  ({t, k}) => <g><At x={250} s={1.35}><Kris arm={0.7} /></At><g transform={`translate(810 ${FLOOR}) scale(1.1)`}><Horse t={t} run={0.4} /></g><g opacity={k(2.6, 2.9)}><Bn x1={1080} y1={560} x2={420 + 200 * (1 - k(2.6, 3.4))} y2={760} /><Bn x1={1080} y1={760} x2={450 + 240 * (1 - k(3.2, 4))} y2={900} /></g></g>,
  ({t, k}) => <g><g transform={`translate(760 ${FLOOR}) scale(1.35)`}><Horse t={t} run={0.8} /></g><At x={260} s={1.25}><Kris arm={0.95} /></At><path d={`M560 820 Q 700 ${880 + 20 * Math.sin(t * 5)} 960 930`} stroke="#c43c3c" strokeWidth="12" fill="none" /></g>,
  ({t, k}) => <g><Shake t={t} a={8 * (1 - k(3.2, 4))}><g transform={`translate(430 ${FLOOR + 330}) scale(1.9)`}><Kris armour={1 - k(1.3, 1.6)} hit={k(2.6, 2.8)} /></g></Shake>{k(1.3, 1.6) > 0 && k(1.3, 2.6) < 1 && [0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${430 + (i - 2) * 160 * k(1.3, 2.4)} ${900 + 420 * k(1.3, 2.4) - i * 20}) rotate(${i * 70 + 200 * k(1.3, 2.4)})`} d="M-50 -30 L 40 -44 L 56 30 L -30 44Z" fill="#c8cdd8" stroke="#7a8290" strokeWidth="6" />)}<Bn x1={1080} y1={500} x2={600 + 380 * (1 - k(0.8, 1.3))} y2={840} o={1 - k(1.5, 1.8)} /></g>,
  ({t, k}) => <g><Shake t={t} a={5 * k(1, 2)}><Hface t={t} s={2.2} x={480} roar={0.01} y={330} /></Shake></g>,
  ({t, k}) => <g><g opacity={1 - k(3.4, 3.8)}><Rings t={t} x={500} y={620} /><Shake t={t} a={12}><Hface t={t} s={1.9} x={440} roar={1.3} y={200} /></Shake>{[760, 880, 1000].map((x, i) => <At key={x} x={x + 160 * k(1.4, 3.4)} s={0.6} y={FLOOR - 14 * Math.abs(Math.sin(t * 9 + i))}><Common c={['#6a9e5a', '#c8783a', '#5a7ab0'][i]} arm={0.8} /></At>)}</g><g opacity={k(3.5, 3.9)}><At x={620} s={1.4} flip><Karna arm={0.5} /></At><g transform={`translate(270 ${800 + 520 * k(3.9, 4.8)}) rotate(${-70 * k(3.9, 4.8)})`}><Bow x={0} y={0} s={1.7} /></g></g></g>,
  ({t, k}) => <g><At x={350} s={1.4}><Kris lift={1} /></At><g opacity={0.95} transform="translate(840 860) scale(0.72)"><circle cy="-300" r="400" fill="url(#aura)" /><Hanuman t={t} swing={0.6 * (1 - k(2, 3))} /></g><Bub x={760} y={1010} text="शांत हो जाओ" s={1.05} tail={-1} o={k(1.3, 1.7)} /></g>,
  ({t, k}) => <g><g transform="translate(250 1080) scale(1.0)"><Hanuman t={t} /></g><At x={840} s={1.2} flip><Karna folded={1} /></At><g opacity={0.5 + 0.4 * Math.sin(t * 8)}><path d="M285 535 L 800 640 L 800 780Z" fill="#e8582a" opacity="0.75" /></g><rect x="60" y="1080" width="400" height="40" rx="14" fill="#c8481a" stroke="#f4d35e" strokeWidth="7" /><path d="M260 1120 V 1440" stroke="#b8860b" strokeWidth="24" /></g>,
  ({t, k}) => <g><Glow x={540} y={900} r={560} /><path d="M540 1150 V 1440" stroke="#b8860b" strokeWidth="28" /><rect x="250" y="1120" width="580" height="54" rx="18" fill="#c8481a" stroke="#f4d35e" strokeWidth="8" /><g transform={`translate(540 ${1120 - 60 * (1 - k(1.4, 2))}) scale(1.2)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g></g>,
  ({t, k}) => <g><Glow r={600} /><At x={330} s={1.25}><Man c="#c8573a" arm={0.9} /></At><At x={640} s={0.95}><Man c="#5a7a9a" hair="#c8c8c8" /></At><At x={870} s={1.05}><Lady /></At></g>,
  ({t, k}) => <g><Rath x={400} s={1.1} t={t} /><Bub x={760} y={560} text="पहले तुम उतरो" s={0.95} tail={-1} o={k(3.4, 3.8)} /></g>,
  ({t, k}) => <g><Rath x={270} s={0.85} t={t} ar={0} horses={0} /><g transform={`translate(${540 + 130 * k(0, 1.6)} ${-140 * (1 - k(0, 0.9))})`}><At x={0} s={1.15}><Bow x={236} y={-495} s={1.2} /><Arjuna arm={1} /></At></g></g>,
  ({t, k}) => <g><Rath x={380} s={1.15} t={t} ar={0} kr={1 - k(0, 0.6)} horses={0} flag={1 - k(2.2, 3.4)} hs={0.85} /><g opacity={k(0.3, 0.9)}><At x={820} s={1.1} flip><Kris /></At></g><g opacity={k(2.2, 2.8) * (1 - k(3.4, 4.4))}><circle cx={390} cy={760} r={300} fill="url(#aura)" /></g></g>,
  ({t, k}) => <g><g opacity={1 - k(1.4, 3)}><Rath x={420} s={1.1} t={t} ar={0} kr={0} flag={0} burn={k(0.6, 1.2)} horses={1 - k(1.2, 2)} /></g><g opacity={k(1.4, 2.8)}><Ash t={t} s={1.2} /></g><Embers t={t} /></g>,
  ({t, k}) => <g><Ash t={t} x={820} s={0.62} /><At x={330} s={1.35}><Arjuna folded={1} /></At><g transform="translate(760 640)"><Q t={t} s={1.2} /></g></g>,
  ({t, k}) => <g><At x={250} s={1.25}><Kris arm={0.7} /></At><Medal id="d19" x={760} y={900} r={260}><g transform="translate(-50 190)"><Rath x={0} y={0} s={0.72} t={t} horses={0} ar={0} flag={0} burn={1} /></g><g transform="translate(-60 200) scale(0.8)" opacity="0.65"><Agni t={t} /></g></Medal><g opacity={k(3, 3.5)}><g transform="translate(760 900)"><Halo r={285} t={t} /></g></g></g>,
  ({t, k}) => <g><Glow r={560} /><At x={350} s={1.3}><Kris arm={0.5} /></At><At x={800} s={1.15} flip><Arjuna folded={1} /></At></g>,
  ({t, k}) => <g><At x={230} s={1.2}><Bow x={236} y={-495} s={1.2} /><Royal skin="#d9a77a" robe="#f4f1e8" dhoti="#f4f1e8" trim="#c43c3c" beard jata arm={1} /></At><At x={850} s={1.2} flip><Bow x={236} y={-495} s={1.2} /><Karna arm={1} /></At><circle cx="540" cy="850" r={90 + 20 * Math.sin(t * 9)} fill="#ffcf5a" opacity="0.85" /><circle cx="540" cy="850" r="190" fill="url(#aura)" /></g>,
  ({t, k}) => <g><Glow r={640} /><g transform="translate(560 1010) scale(0.92)" opacity={k(0.6, 1.4)}><Hanuman t={t} swing={0.2} /></g><At x={260} s={1.05}><Bow x={236} y={-495} s={1.2} /><Arjuna arm={1} /></At><At x={860} s={1.05} flip><Kris /></At></g>,
  ({t, k}) => <g><At x={540} s={0.72}><Hanuman t={t} folded={1} /></At></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ydhwaj', bubble: {line: 13, text: 'ये उसे भेजिए', y: 400}, options: ['घर पर', 'गाड़ी में', 'दोनों जगह']});
const Thumb = () => (
  <Cover sky={FIRE} title="रथ क्यों जल गया?" pill="झंडे पर हनुमान">
    <circle cx="430" cy="1180" r="560" fill="#e8582a" opacity="0.4" /><Rath x={400} s={0.84} t={0.3} kr={0} ar={0} hs={0.85} />{[[240, 1270], [400, 1290], [500, 1250], [300, 1370]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l 26 -34 l 14 26 l 30 -30`} stroke="#ff9a3a" strokeWidth="11" fill="none" strokeLinecap="round" />)}<Embers t={0.4} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YDHWAJ" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YDHWAJThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
