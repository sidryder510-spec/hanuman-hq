// YouTube cut yt-kaushalya (14 Jan 2027). Script: teams/yugyogii/episodes/yt-kaushalya/lines.json (Ananda Ramayana, Sara Kanda 1, as retold). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Limb, Face, Shadow, Aura, Royal, Lady, Q, Medal, Cross, Agni, Sea, House, Brahma, makeRemake, Cover} from './kit.jsx';
import TIMING from './ykaush.timing.json';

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
const Brahma4 = (p) => (
  <g>
    <Royal skin="#e8b46a" robe="#e8582a" dhoti="#f4d35e" trim="#f4f1e8" beard {...p} />
    <g transform="translate(-92 -585) scale(0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(92 -585) scale(-0.72 0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(0 -626)"><path d="M-40 0 L-30 -50 L0 -70 L30 -50 L40 0Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /></g>
  </g>
);
const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Num = ({x = 540, y, n, s = 1, o = 1}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={170 * s} fill="#f5c542" stroke="#1d1124" strokeWidth={11 * s} paintOrder="stroke">{n}</text>;
const Sita = (p) => <Royal skin="#e6b98f" robe="#c43c3c" dhoti="#f4d35e" crown="queen" braid {...p} />;
const Ravana = ({heads = 1, ...p}) => (
  <g>
    {heads > 0 && [-4, -3, -2, -1, 1, 2, 3, 4, 5].map((i) => (
      <g key={i} opacity={heads} transform={`translate(${i * 64} ${-585 + Math.abs(i) * 6}) scale(0.62)`}><Face r={58} skin="#5a4a6a" tilak="#8a6a4a" mustache /></g>
    ))}
    <Royal skin="#5a4a6a" robe="#3a1a2a" dhoti="#2a1a2a" trim="#8a6a4a" crown="king" {...p} />
  </g>
);
const GHead = ({s = 1, grey}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="-118" cy="10" rx="78" ry="96" fill={grey ? '#9a9aa6' : '#f2b483'} stroke={grey ? '#6a6a78' : '#c9845a'} strokeWidth="5" />
    <ellipse cx="118" cy="10" rx="78" ry="96" fill={grey ? '#9a9aa6' : '#f2b483'} stroke={grey ? '#6a6a78' : '#c9845a'} strokeWidth="5" />
    <circle r="100" fill={grey ? '#a8a8b4' : '#f7c08e'} />
    <path d="M-34 50 Q -40 150 0 190 Q 40 230 70 190 Q 40 200 24 160 Q 20 110 30 50Z" fill={grey ? '#a8a8b4' : '#f7c08e'} stroke={grey ? '#6a6a78' : '#c9845a'} strokeWidth="4" />
    <path d="M44 60 L 92 96 L 54 104Z" fill="#fbf2df" />
    <circle cx="-38" cy="-6" r="11" fill="#2b1a10" /><circle cx="38" cy="-6" r="11" fill="#2b1a10" />
    {!grey && <path d="M0 -60 V -26" stroke="#c43c3c" strokeWidth="10" strokeLinecap="round" />}
    {!grey && <path d="M-70 -80 L -64 -150 L -30 -128 L 0 -180 L 30 -128 L 64 -150 L 70 -80Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="5" />}
  </g>
);
const Baby = ({head = 'boy', glow = 0, extra = 0}) => (
  <g>
    {glow > 0 && <circle cy="-120" r="200" fill="url(#aura)" opacity={glow} />}
    <rect x="-170" y="-60" width="340" height="60" rx="14" fill="#8a5a2a" /><rect x="-150" y="0" width="20" height="60" fill="#6a4a2a" /><rect x="130" y="0" width="20" height="60" fill="#6a4a2a" />
    <ellipse cx="0" cy="-92" rx="110" ry="42" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
    <Limb x={40} y={-120} len={90} w={26} rot={150} color="#e6b98f" /><Limb x={150} y={-120} len={90} w={26} rot={-150} color="#e6b98f" />
    {extra > 0 && <g opacity={extra}><Limb x={20} y={-110} len={95} w={26} rot={105} color="#e6b98f" /><Limb x={170} y={-110} len={95} w={26} rot={-105} color="#e6b98f" /></g>}
    {head === 'boy' && <g transform="translate(110 -110) scale(0.62)"><Face r={58} skin="#e6b98f" tilak="#c43c3c" />{extra > 0 && <ellipse cy="-34" rx="12" ry="18" fill="#2b1a10" stroke="#fff" strokeWidth="5" opacity={extra} />}</g>}
    {head === 'ganesh' && <g transform="translate(118 -120) scale(0.42)"><GHead /></g>}
  </g>
);
const Dark = ({x, y, o = 1, t = 0}) => (
  <g opacity={o} transform={`translate(${x} ${y + 8 * Math.sin(t * 2)})`}>
    <ellipse rx="150" ry="60" fill="#3a3448" /><ellipse cx="-80" cy="10" rx="80" ry="46" fill="#4a4258" /><ellipse cx="90" cy="14" rx="86" ry="44" fill="#2e2a3a" />
  </g>
);
const BH = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const P = (i, a, b, bt = 1.8) => [[a, L[i] + 0.2]].concat(b ? [[b, L[i] + bt]] : []);
  const B = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills, cap});
  return {P, B};
};
const SEA = ['#0e2a4a', '#2a5a8a', '#6aa0c8'];
const GLOOM = ['#1a1424', '#3a2a3a', '#5a4a58'];
const DAWN = ['#3a2a5a', '#8a5a8a', '#e8a07a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SUN = ['#c8481a', '#f09040', '#fbe0a0'];
const DUSK = ['#3a1a4a', '#a04a5a', '#f0a060'];
const FIRE = ['#3a0e0e', '#8a2a14', '#e8682a'];
const STORM = ['#2a2e3a', '#4a5260', '#7a8290'];
const Sword = ({x, y, rot = 0, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}><rect x="-8" y="-200" width="16" height="200" fill="#d8d8e0" stroke="#7a7a8a" strokeWidth="3" /><rect x="-36" y="0" width="72" height="14" fill="#c9a24a" /><rect x="-8" y="14" width="16" height="50" fill="#5a3a1a" /></g>;
const Hair = ({c = '#2b1a10', long}) => <g transform="translate(0 -585)">{long && <path d="M-50 -20 Q -84 40 -62 110 L -30 60Z" fill={c} />}<path d="M-60 8 Q -70 -70 0 -72 Q 52 -72 56 -26 Q 22 -48 -8 -36 Q -40 -22 -42 16Z" fill={c} /></g>;
const Man = ({skin = '#d9a77a', c = '#7a5a9a', d = '#f4f1e8', trim = '#f4d35e', hair = '#2b1a10', ...p}) => <g><Royal skin={skin} robe={c} dhoti={d} trim={trim} {...p} /><Hair c={hair} /></g>;
const Laugh = () => <path transform="translate(38 -566)" d="M-16 -4 Q 0 26 18 -8Z" fill="#7a1d12" stroke="#fff" strokeWidth="3" />;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Lie = ({x, y, s = 0.9, down, o = 1, children}) => <g opacity={o} transform={`translate(${x} ${y}) rotate(-90) scale(${down ? -s : s} ${s})`}>{children}</g>;
const Hall = ({c = '#7a3a4a', gold = '#d9a441'}) => <g>{[70, 1010].map((x) => <g key={x}><rect x={x - 46} y="420" width="92" height="1020" fill={c} stroke="#00000033" strokeWidth="4" /><rect x={x - 64} y="400" width="128" height="50" rx="10" fill={gold} /><rect x={x - 64} y="1396" width="128" height="44" rx="8" fill={gold} />{[600, 900, 1200].map((y) => <rect key={y} x={x - 46} y={y} width="92" height="20" fill={gold} opacity="0.8" />)}</g>)}<path d="M24 420 Q 540 250 1056 420" stroke={gold} strokeWidth="26" fill="none" /></g>;
const Zoom = ({k = 0, from = 1, to = 1.12, x = 540, y = 1000, children}) => { const s = from + (to - from) * k; return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>; };
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['राम की माँ को उठा ले गया!', -0.5], ['रावण और कौशल्या', 0.3]], ['Before Sita, Ravana had carried off ', {k: "Rama's mother"}, '.']),
    B(1, P(1, 'शादी भी नहीं हुई थी'), ["Rama wasn't born yet. Kaushalya ", {k: 'was not even married'}, '.']),
    B(2, P(2, 'आनंद रामायण की कथा', 'मुझे मारेगा कौन?', 3.4), ['They say this is from the Ananda Ramayana, not Valmiki. Ravana asked Brahma: ', {k: 'who will kill me'}, '?']),
    B(3, P(3, 'दशरथ और कौशल्या का बेटा'), ['Brahma said: the son of Dasharatha and Kaushalya, ', {k: 'Rama'}, '.']),
    B(4, P(4, 'कोसल की राजकुमारी'), ["Kaushalya was the Kosala king's daughter, and ", {k: 'her marriage to Dasharatha was being arranged'}, '.']),
    B(5, P(5, 'शादी ही नहीं होने दूँगा'), ['Ravana thought: ', {k: 'no wedding, no son'}, '.']),
    B(6, P(6, 'नाव तोड़ दी'), ["He broke Dasharatha's boat. He and minister Sumantra ", {k: 'floated to the sea on a plank'}, '.']),
    B(7, P(7, 'संदूक में बंद', 'मछली को सौंपा', 3.4), ['He took Kaushalya, shut her in a box, and ', {k: 'gave it to a great fish to guard'}, '.']),
    B(8, P(8, 'संदूक टापू पर'), ['An enemy attacked the fish. She left the box ', {k: 'on an island'}, ' and went to fight.']),
    B(9, P(9, 'दशरथ भी उसी टापू पर'), ['The waves brought Dasharatha ', {k: 'to the same island'}, '.']),
    B(10, P(10, 'अंदर कौशल्या थीं'), ['He opened the box. ', {k: 'Inside was Kaushalya'}, '.']),
    B(11, P(11, 'एक डूबते-डूबते बचा'), ['One had just escaped drowning, ', {k: 'the other had come out of a box'}, '.']),
    B(12, P(12, 'वहीं शादी कर ली'), ['They married right there, ', {k: 'with only Sumantra present'}, '.']),
    B(13, P(13, 'ये उन्हें भेजिए', 'जिनकी शादी में अड़चनें आईं', 1.8), ['A couple who married after many hurdles? ', {k: 'Send this to them now'}, '.']),
    B(14, P(14, 'तीनों उसी संदूक में'), ['How to leave the island? All three got into the box, and ', {k: 'the fish carried it back'}, '.']),
    B(15, P(15, 'अब कौन मारेगा मुझे?'), ['Ravana laughed before Brahma: he drowned, she is in my box. ', {k: 'Who will kill me now'}, '?']),
    B(16, P(16, 'शादी तो हो चुकी'), ['Brahma said: ', {k: 'the wedding is already done'}, '.']),
    B(17, P(17, 'बंद एक, निकले तीन!'), ['The box was brought. He had locked in one, ', {k: 'and three came out'}, '.']),
    B(18, P(18, 'राम आज ही आ जाएँगे'), ['Ravana ran with his sword. Brahma stopped him: kill them today, and ', {k: 'Rama will come today'}, '.']),
    B(19, P(19, 'अयोध्या भिजवा दिया'), ['Beaten, Ravana ', {k: 'sent all three to Ayodhya'}, '.']),
    B(20, P(20, 'बरसों बाद, राम आए'), ["And years later, in that same Kaushalya's lap, ", {k: 'came Rama'}, '.']),
    B(21, P(21, 'शादी ख़ुद करवा दी!', 'घर में सुनाइए', 2.6), ['The wedding he set out to stop, ', {k: 'Ravana himself brought about'}, '. Tell this at home.']),
    {t: L[22], e: DUR + 1, pills: [['कमेंट कीजिए', L[22] + 0.2], ['सब्सक्राइब कीजिए', L[22] + 2.6]], cap: ['Can fate be changed? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...STORM], [L[1], ...DAWN], [L[2], ...FIRE], [L[3], ...GOLD], [L[4], ...DAY], [L[5], ...GLOOM], [L[6], ...STORM], [L[7], ...SEA], [L[8], ...STORM], [L[9], ...DAY], [L[10], ...SUN], [L[11], ...DAWN], [L[12], ...GOLD], [L[14], ...SEA], [L[15], ...FIRE], [L[16], ...DAWN], [L[17], ...DUSK], [L[18], ...FIRE], [L[19], ...DAY], [L[20], ...SUN], [L[21], ...DUSK], [L[22], ...CTA]];
const Kau = (p) => <Royal skin="#e6b98f" robe="#2f9a8a" dhoti="#f4d35e" trim="#c43c3c" crown="queen" braid {...p} />;
const Dash = (p) => <Royal skin="#d9a77a" robe="#f4f1e8" dhoti="#c43c3c" trim="#f4d35e" crown="king" beard="dark" {...p} />;
const Sum = (p) => <Man skin="#d9a77a" c="#6a7a9a" d="#f4f1e8" hair="#8a8a90" {...p} />;
const RavB = ({laugh, ...p}) => <g>{[-4, -3, -2, -1, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${i * 62} ${-592 + Math.abs(i) * 7}) scale(0.6)`}><Face r={58} skin="#6a5284" tilak="#f4d35e" mustache /><path d="M-40 -44 L-30 -84 L0 -64 L30 -84 L40 -44Z" fill="#c9a24a" /></g>)}<Royal skin="#a58cc4" robe="#8a1c3a" dhoti="#2a1a44" trim="#f4d35e" crown="king" {...p} /><path d="M20 -566 q 16 -10 34 2" stroke="#1c1218" strokeWidth="8" strokeLinecap="round" fill="none" />{laugh && <Laugh />}</g>;
const Box = ({x, y, s = 1, open = 0, children, id = 'bx'}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {open > 0 && <g transform={`translate(0 ${-200 - 100 * open})`} opacity={open}><path d="M-190 60 L -170 -70 H 170 L 190 60Z" fill="#6a3a1e" stroke="#3a1e0e" strokeWidth="9" /></g>}
  {open > 0 && <circle cy="-240" r={260 * open} fill="url(#aura)" />}
  {children && <g><defs><clipPath id={id}><rect x="-400" y="-1200" width="800" height="1010" /></clipPath></defs><g clipPath={`url(#${id})`}>{children}</g></g>}
  <rect x="-200" y="-200" width="400" height="200" rx="14" fill="#8a4e26" stroke="#3a1e0e" strokeWidth="10" /><path d="M-200 -140 H 200 M-200 -50 H 200" stroke="#f4c542" strokeWidth="16" /><path d="M-120 -200 V 0 M120 -200 V 0" stroke="#f4c542" strokeWidth="12" />
  {open < 0.5 && <path d="M-206 -200 Q -190 -300 0 -304 Q 190 -300 206 -200Z" fill="#9a5a2e" stroke="#3a1e0e" strokeWidth="10" />}
  <rect x="-34" y="-226" width="68" height="70" rx="10" fill="#f4c542" stroke="#8a6a1a" strokeWidth="6" /><circle cy="-190" r="10" fill="#3a1e0e" />
</g>;
const BFish = ({x, y, s = 1, flip, t = 0, c = '#4f8aa8', d = '#2a5a78', mad = 0}) => <g transform={`translate(${x} ${y + 10 * Math.sin(t * 2)}) scale(${flip ? -s : s} ${s})`}><path d={`M-210 -10 L -350 ${-120 + 16 * Math.sin(t * 6)} L -310 0 L -350 ${110 - 16 * Math.sin(t * 6)}Z`} fill={d} stroke="#16384c" strokeWidth="8" strokeLinejoin="round" /><path d="M-240 0 Q -80 -210 160 -120 Q 260 -80 280 -10 Q 240 110 60 140 Q -120 150 -240 0Z" fill={c} stroke="#16384c" strokeWidth="9" /><path d="M-60 -150 Q 0 -270 110 -146Z" fill={d} stroke="#16384c" strokeWidth="8" /><path d="M-200 30 Q 0 160 240 60 Q 160 130 40 132 Q -110 136 -200 30Z" fill="#d8ecf2" /><circle cx="170" cy="-46" r="24" fill="#fff" /><circle cx="178" cy="-44" r="13" fill="#1c1218" />{mad > 0 && <path d="M144 -84 L 204 -62" stroke="#16384c" strokeWidth="12" strokeLinecap="round" />}<path d="M210 30 Q 240 26 266 8" stroke="#16384c" strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M90 -90 Q 50 0 90 90" stroke="#16384c" strokeWidth="7" fill="none" /></g>;
const Isle = ({x = 540, y = 1300, w = 460}) => <g><path d={`M${x - w} ${y + 60} Q ${x - w * 0.5} ${y - 34} ${x} ${y - 20} Q ${x + w * 0.5} ${y - 34} ${x + w} ${y + 60}Z`} fill="#e8c878" stroke="#b8924a" strokeWidth="7" /></g>;
const Palm = ({x, y, s = 1, t = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-16 0 Q 26 -240 60 -460 L 84 -456 Q 60 -230 22 0Z" fill="#8a6238" stroke="#5a3e1e" strokeWidth="5" />{[-160, -120, -70, -20, 30].map((a, i) => <path key={a} transform={`translate(72 -460) rotate(${a + 4 * Math.sin(t * 2 + i)})`} d="M0 0 Q 110 -70 230 10 Q 110 -10 0 0Z" fill={i % 2 ? '#4f9a45' : '#3f7a3a'} />)}</g>;
const Boat = ({x, y, s = 1, rot = 0, half = 0}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{half ? <path d={half > 0 ? 'M10 -60 L 330 -60 Q 270 80 150 80 H 20 L 50 30Z' : 'M-330 -60 L -10 -60 L 20 0 L -20 80 H -150 Q -270 80 -330 -60Z'} fill="#8a4e26" stroke="#3a1e0e" strokeWidth="9" /> : <path d="M-330 -60 H 330 Q 270 80 150 80 H -150 Q -270 80 -330 -60Z" fill="#8a4e26" stroke="#3a1e0e" strokeWidth="9" />}<path d={half > 0 ? 'M60 -20 H 300' : half < 0 ? 'M-300 -20 H -30' : 'M-300 -20 H 300'} stroke="#c9862a" strokeWidth="10" /></g>;
const Garl = () => <path d="M-54 -505 Q 0 -330 54 -505" stroke="#e8582a" strokeWidth="20" strokeDasharray="4 16" strokeLinecap="round" fill="none" />;
const scenes = [
  ({t, k}) => <g><Zoom k={k(0, 3)} to={1.08}><g transform={`translate(0 ${-40 * k(0, 3)})`}><Dark x={420} y={1330} t={t} /><Dark x={700} y={1360} t={t + 1} /><At x={400} y={1340} s={1.15}><RavB arm={1} laugh /></At><Lie x={1010} y={735} s={0.72}><Kau arm={0.6} /></Lie></g></Zoom></g>,
  ({t, k}) => <g><Hall c="#3a7a72" /><At x={540} s={1.4}><Kau /></At><g opacity={k(1.0, 1.4)}><g transform="translate(260 690) scale(0.9)"><circle r="110" fill="#1d1124" opacity="0.6" stroke="#f4d35e" strokeWidth="6" strokeDasharray="14 12" /><g transform="translate(0 70) scale(0.7)"><Baby /></g></g><g transform="translate(260 690) scale(2.4)"><Cross /></g></g></g>,
  ({t, k}) => <g><At x={300} s={1.3}><RavB arm={0.6} /></At><At x={840} s={1.2} flip><Brahma4 /></At><Bub x={410} y={470} text="मुझे मारेगा कौन?" s={0.95} o={k(3.6, 4)} /></g>,
  ({t, k}) => <g><Glow y={1130} r={420} /><Medal id="q3a" x={270} y={680} r={190}><g transform="translate(-14 660) scale(1.15)"><Dash /></g></Medal><Medal id="q3b" x={810} y={680} r={190}><g transform="translate(-14 660) scale(1.15)"><Kau /></g></Medal><g opacity={k(2.2, 2.7)}><path d="M270 880 Q 280 990 420 1060 M810 880 Q 800 990 660 1060" stroke="#8e1c14" strokeWidth="12" fill="none" /><Medal id="q3c" x={540} y={1150} r={240}><g transform="translate(-14 820) scale(1.45)"><Ram /></g></Medal></g></g>,
  ({t, k}) => <g><g transform={`translate(250 ${FLOOR}) scale(2.1)`}><House w={230} h={260} palace t={t} /></g><At x={470} s={1.25}><Kau folded={1} /></At><g opacity={k(1.8, 2.4)}><Glow x={840} y={840} r={300} /><Medal id="q4" x={850} y={850} r={190}><g transform="translate(14 660) scale(-1.15 1.15)"><Dash /></g></Medal></g></g>,
  ({t, k}) => <g><g transform={`translate(400 ${FLOOR + 320}) scale(1.85)`}><RavB arm={0.1} /></g><g opacity={k(1.4, 1.9)}><g transform="translate(860 760) scale(1.2)"><circle r="150" fill="url(#aura)" /><path d="M-70 -20 Q 0 90 70 -20" stroke="#e8582a" strokeWidth="24" strokeDasharray="6 18" strokeLinecap="round" fill="none" /></g><g transform="translate(860 770) scale(3)"><Cross /></g></g></g>,
  ({t, k}) => { const b = k(1.6, 2.2), c = k(3.4, 4); return <g><g opacity={1 - c}><g opacity={1 - b}><At x={360} y={1260} s={0.95}><Dash /></At><At x={660} y={1260} s={0.9}><Sum /></At></g>{b < 0.05 ? <Boat x={520} y={1290} s={1.35} rot={2 * Math.sin(t * 3)} /> : <g><Boat x={520 - 110 * b} y={1290 + 40 * b} s={1.35} rot={-20 * b} half={-1} /><Boat x={520 + 110 * b} y={1290 + 40 * b} s={1.35} rot={20 * b} half={1} /></g>}<g transform={`translate(${880 - 60 * b} 1010) scale(-0.72 0.72)`}><RavB arm={1} /></g></g><g opacity={c} transform={`translate(${-40 + 60 * Math.sin(t * 0.8)} ${14 * Math.sin(t * 2.4)})`}><At x={420} y={1400} s={0.95}><Dash arm={0.4} /></At><At x={700} y={1400} s={0.9}><Sum arm={0.4} /></At><rect x="200" y="1200" width="720" height="60" rx="18" fill="#a8743a" stroke="#5a3a1a" strokeWidth="8" /></g><Sea t={t} y={1240 + 0 * c} /></g>; },
  ({t, k}) => { const c = k(3.6, 4.2); return <g><g opacity={1 - c}><At x={220} s={1.15}><RavB arm={0.9} /></At><Box x={740} y={1440} s={1.45} open={1 - k(2.2, 2.7)} id="b7"><g transform="translate(0 40) scale(0.85)"><Kau folded={1} /></g></Box></g><g opacity={c}><rect x="0" y="600" width="1080" height="840" fill="#1e5a8a" opacity="0.8" /><Sea t={t} y={640} o={0.35} /><BFish x={420} y={1010} s={1.4} t={t} /><Box x={840} y={1160} s={0.75} /></g></g>; },
  ({t, k}) => { const c = k(3.0, 3.6); return <g><g opacity={1 - c}><Sea t={t} y={620} o={0.5} /><Shake t={t} a={6}><BFish x={330} y={1000} s={1.15} t={t} mad={1} /><BFish x={820} y={960} s={1.1} flip t={t + 1} c="#a84a4a" d="#7a2a2a" mad={1} /></Shake><Bub x={570} y={600} text="धड़ाम!" spiky s={0.8} o={k(1, 1.3)} /></g><g opacity={c}><Sea t={t} y={1290} /><Isle y={1290} /><Palm x={250} y={1280} s={1.4} t={t} /><Box x={600} y={1300} s={1.35} /></g></g>; },
  ({t, k}) => <g><Sea t={t} y={1270} /><Isle x={640} y={1290} w={500} /><Palm x={860} y={1280} s={1.4} t={t} /><Box x={680} y={1300} s={0.85} /><g transform={`translate(${-120 + 130 * k(0, 2)} 0)`}><At x={300} y={1330} s={1.05}><Dash arm={0.5} />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${-60 + i * 40} ${-300 + 160 * ((t + i * 0.3) % 1)})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" />)}</At></g></g>,
  ({t, k}) => <g><Isle x={540} y={1400} w={760} /><At x={210} y={1420} s={1.15}><Dash arm={0.7} /></At><Box x={710} y={1430} s={1.55} open={k(0.4, 1.0)} id="b10"><g transform={`translate(0 ${60 + 300 * (1 - k(1.4, 2))}) scale(0.88)`}><Kau arm={0.1} /></g></Box></g>,
  ({t, k}) => <g><Glow r={560} /><At x={300} s={1.3}><Dash />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${-60 + i * 40} ${-420 + 260 * ((t + i * 0.3) % 1)})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" />)}</At><At x={790} s={1.25} flip><Kau /></At></g>,
  ({t, k}) => <g><Glow r={600} /><g transform={`translate(540 ${FLOOR - 10}) scale(0.7)`}><Agni t={t} /></g><At x={300} s={1.25}><Dash folded={1} /><Garl /></At><At x={780} s={1.2} flip><Kau folded={1} /><Garl /></At><At x={985} s={0.75} flip><Sum folded={1} /></At>{Array.from({length: 14}, (_, i) => { const q = (t * 0.4 + i / 14) % 1; return <ellipse key={i} cx={(i * 173) % 1080} cy={420 + 900 * q} rx="16" ry="10" fill={i % 2 ? '#e8582a' : '#f4d35e'} opacity={1 - q} />; })}</g>,
  ({t, k}) => <g><Glow r={620} /><At x={330} s={1.25}><Man c="#8e1c14" d="#f4d35e" arm={0.2} /><Garl /></At><At x={760} s={1.2} flip><Lady /><Garl /></At></g>,
  ({t, k}) => { const c = k(3, 3.6); return <g><g opacity={1 - c}><Isle x={540} y={1400} w={760} /><Box x={540} y={1430} s={1.9} open={1} id="b14"><g transform="translate(-105 0) scale(0.62)"><Dash /></g><g transform="translate(105 0) scale(0.62)"><Sum /></g><g transform="translate(0 20) scale(0.62)"><Kau /></g></Box></g><g opacity={c}><rect x="0" y="600" width="1080" height="840" fill="#1e5a8a" opacity="0.8" /><g transform={`translate(${-60 + 60 * k(3.4, 5)} 0)`}><Box x={600} y={880} s={0.85} /><BFish x={500} y={1040} s={1.45} t={t} /></g></g></g>; },
  ({t, k}) => <g><Shake t={t} a={4}><At x={350} s={1.4}><RavB arm={0.7} laugh /></At></Shake><At x={890} s={1.05} flip><Brahma4 /></At><Bub x={620} y={450} text="हा हा हा!" spiky s={0.95} o={k(0.6, 0.9)} /></g>,
  ({t, k}) => <g><Glow r={600} /><g transform={`translate(520 ${FLOOR + 420}) scale(1.95)`}><Brahma4 /></g></g>,
  ({t, k}) => <g><At x={170} s={1.0}><RavB /></At><Box x={690} y={1440} s={1.55} open={k(0.8, 1.3)} id="b17">{[[-120, 2.0, 0], [0, 2.4, 1], [120, 2.8, 2]].map(([x, a, i]) => <g key={i} opacity={k(a - 0.3, a)} transform={`translate(${x} ${40 + 200 * (1 - k(a - 0.3, a + 0.3))}) scale(0.7)`}>{i === 0 ? <Dash /> : i === 1 ? <Kau /> : <Sum />}</g>)}</Box><g opacity={k(3, 3.4)}><Num x={250} y={600} n="1 → 3" s={0.8} /></g></g>,
  ({t, k}) => <g><g transform={`translate(${-160 + 200 * k(0, 1)} 0)`}><At x={240} s={1.25}><RavB arm={0.95} /></At><Sword x={546} y={850} rot={24} /></g><g opacity={k(1.4, 1.9)}><At x={820} s={1.2} flip><Brahma4 arm={1} /></At></g><g opacity={k(3.4, 4)}><Glow x={560} y={600} r={190} /><g transform={`translate(560 ${710}) scale(0.32)`}><Ram /></g></g></g>,
  ({t, k}) => <g><g transform={`translate(810 ${FLOOR}) scale(2.2)`}><House w={230} h={260} palace t={t} /></g><g transform={`translate(${120 * k(0, 3)} 0)`}><At x={120} s={0.95}><Sum /></At><At x={290} s={1.05}><Dash /><Garl /></At><At x={470} s={1.0}><Kau /><Garl /></At></g></g>,
  ({t, k}) => <g><Glow r={640} /><g transform={`translate(470 ${FLOOR + 300}) scale(1.7)`}><Kau arm={0.4} /></g><g transform="translate(640 1130)"><circle r="260" fill="url(#aura)" /><g transform="scale(1.0)"><path d="M-130 20 Q -140 -70 -20 -80 Q 110 -80 130 0 Q 100 80 -20 80 Q -110 80 -130 20Z" fill="#f4d35e" stroke="#c9862a" strokeWidth="7" /><g transform="translate(74 -46) scale(1.05)"><Face r={58} skin="#4f93b8" tilak="#c43c3c" /></g></g></g></g>,
  ({t, k}) => <g><At x={830} s={1.05} flip><RavB /></At><At x={230} s={1.2}><Dash /><Garl /></At><At x={490} s={1.15}><Kau folded={1} /><Garl /></At></g>,
  ({t, k}) => <g><Box x={540} y={1430} s={1.1} /></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ykaush', bubble: {line: 13, text: 'ये उन्हें भेजिए', y: 400}, options: ['हाँ, मेहनत से', 'नहीं', 'थोड़ा-बहुत']});
const Thumb = () => (
  <Cover sky={STORM} title="सीता से पहले कौशल्या?" pill="रावण का संदूक">
    <At x={270} s={0.84}><RavB arm={0.9} laugh /></At><Box x={760} y={1430} s={1.05} open={1} id="bt"><g transform="translate(0 40) scale(0.66)"><Kau folded={1} /></g></Box>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YKAUSH" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YKAUSHThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
