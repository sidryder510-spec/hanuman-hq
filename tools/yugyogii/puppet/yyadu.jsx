// YouTube cut yt-yaduvansh (13 Jan 2027). Script: teams/yugyogii/episodes/yt-yaduvansh/lines.json (Mausala Parva 1-4, 7; Bhagavata 11.1, 11.30). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Shadow, Aura, Royal, Krishna, Rishi, Common, Bow, Q, Medal, Cross, Sea, House, makeRemake, Cover} from './kit.jsx';
import TIMING from './yyadu.timing.json';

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
const Moon = ({x = 0, y = 0, r = 56, o = 1}) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r * 2.2} fill="url(#aura)" opacity="0.7" /><circle r={r} fill="#fdf3c8" /><circle cx={r * 0.35} cy={-r * 0.2} r={r * 0.22} fill="#e8dcae" /><circle cx={-r * 0.3} cy={r * 0.3} r={r * 0.14} fill="#e8dcae" /></g>;
const King = ({c = '#2a5aa8', ...p}) => <Royal skin="#e6b98f" robe="#f4c542" dhoti={c} trim="#c43c3c" crown="king" {...p} />;
const Tears = ({x, y, t, o = 1}) => (
  <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 1.4 + i / 3) % 1; return <path key={i} transform={`translate(${x} ${y + 120 * k})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" opacity={1 - k} />; })}</g>
);
const Deer = ({t = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="0" cy="-160" rx="120" ry="60" fill="#e8b23a" stroke="#a8761a" strokeWidth="5" />
    {[[-70, 1], [-40, -1], [50, 1], [80, -1]].map(([x, d], i) => <path key={i} d={`M${x} -120 L ${x + 10 * d * Math.sin(t * 8)} 0`} stroke="#c8922a" strokeWidth="14" strokeLinecap="round" />)}
    <path d="M100 -190 Q 130 -260 150 -280" stroke="#e8b23a" strokeWidth="34" strokeLinecap="round" fill="none" />
    <circle cx="160" cy="-290" r="34" fill="#e8b23a" /><circle cx="170" cy="-298" r="6" fill="#2b1a10" />
    <path d="M150 -320 l -20 -60 m 20 60 l 30 -60" stroke="#a8761a" strokeWidth="7" strokeLinecap="round" />
    {[[-40, -170], [10, -150], [50, -180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="10" fill="#fbe6b4" />)}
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
const NIGHT = ['#0c0c24', '#1e2050', '#3a3a7a'];
const STORM = ['#2a2e3a', '#4a5260', '#7a8290'];
const Sword = ({x, y, rot = 0, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}><rect x="-8" y="-200" width="16" height="200" fill="#d8d8e0" stroke="#7a7a8a" strokeWidth="3" /><rect x="-36" y="0" width="72" height="14" fill="#c9a24a" /><rect x="-8" y="14" width="16" height="50" fill="#5a3a1a" /></g>;
const Hair = ({c = '#2b1a10', long}) => <g transform="translate(0 -585)">{long && <path d="M-50 -20 Q -84 40 -62 110 L -30 60Z" fill={c} />}<path d="M-60 8 Q -70 -70 0 -72 Q 52 -72 56 -26 Q 22 -48 -8 -36 Q -40 -22 -42 16Z" fill={c} /></g>;
const Man = ({skin = '#d9a77a', c = '#7a5a9a', d = '#f4f1e8', trim = '#f4d35e', hair = '#2b1a10', ...p}) => <g><Royal skin={skin} robe={c} dhoti={d} trim={trim} {...p} /><Hair c={hair} /></g>;
const Shut = ({skin = '#e6b98f'}) => <g transform="translate(26 -594)"><ellipse rx="17" ry="11" fill={skin} /><path d="M-13 2 q 13 9 26 0" stroke="#2b1a10" strokeWidth="5" fill="none" strokeLinecap="round" /></g>;
const Laugh = () => <path transform="translate(38 -566)" d="M-16 -4 Q 0 26 18 -8Z" fill="#7a1d12" stroke="#fff" strokeWidth="3" />;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Bed = ({w = 760, c = '#8a2a4a'}) => <g><rect x={-w / 2} y="-120" width={w} height="70" rx="22" fill={c} stroke="#5a1a2a" strokeWidth="5" /><rect x={-w / 2} y="-60" width={w} height="26" fill="#c9a24a" /><rect x={-w / 2 + 10} y="-34" width="34" height="34" fill="#8a5a2a" /><rect x={w / 2 - 44} y="-34" width="34" height="34" fill="#8a5a2a" /><rect x={-w / 2 + 16} y="-164" width="150" height="54" rx="26" fill="#f4e6d0" stroke="#c8a87a" strokeWidth="4" /></g>;
const Lie = ({x, y, s = 0.9, down, o = 1, children}) => <g opacity={o} transform={`translate(${x} ${y}) rotate(-90) scale(${down ? -s : s} ${s})`}>{children}</g>;
const Woods = ({s = 1, o = 1, c = ['#2f5a34', '#3f6a3a', '#4a7a42']}) => <g opacity={o}>{[[60, 1.5, 0], [1010, 1.6, 1], [250, 1.05, 2], [850, 1.0, 1]].map(([x, k, i]) => <g key={x} transform={`translate(${x} ${FLOOR}) scale(${k * s})`}><rect x="-24" y="-460" width="48" height="460" fill="#5a3e24" /><circle cx="0" cy="-540" r="160" fill={c[i]} /><circle cx="-100" cy="-450" r="100" fill={c[(i + 1) % 3]} /><circle cx="100" cy="-460" r="105" fill={c[(i + 2) % 3]} /></g>)}</g>;
const Zoom = ({k = 0, from = 1, to = 1.12, x = 540, y = 1000, children}) => { const s = from + (to - from) * k; return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>; };
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['एक मज़ाक से वंश मिटा?', -0.5], ['श्रीकृष्ण का लगभग पूरा वंश', 0.3]], ['One prank wiped out ', {k: "almost all of Krishna's clan"}, '.']),
    B(1, P(1, 'हथियार थी घास!'), ['They died fighting each other, and ', {k: 'the weapon was grass'}, '.']),
    B(2, P(2, 'महाभारत, मौसल पर्व', 'युद्ध के 36 साल बाद', 2.4), ['The Mausala Parva: 36 years after the war, ', {k: 'three great sages came to Dwarka'}, '.']),
    B(3, P(3, 'साम्ब को साड़ी पहनाई'), ["Some boys dressed Krishna's son Samba ", {k: 'as a woman'}, ' and led him to the sages.']),
    B(4, P(4, 'बताइए, क्या होगा?'), ['They said: she is going to be a mother. ', {k: 'Tell us, what will it be'}, '?']),
    B(5, P(5, 'लोहे का मूसल होगा'), ['The sages knew. An iron pestle, and ', {k: 'it will sink your whole clan'}, '.']),
    B(6, P(6, 'सच में मूसल निकला'), ['The very next day, Samba really ', {k: 'brought forth an iron pestle'}, '.']),
    B(7, P(7, 'चूरा करके समुद्र में'), ['King Ugrasena had it ground to powder and ', {k: 'thrown into the sea'}, '.']),
    B(8, P(8, 'शराब बंद'), ['He banned liquor too: ', {k: 'death for anyone who made it'}, '.']),
    B(9, P(9, 'कृष्ण सब जानते थे'), ['Krishna knew it all, but he ', {k: "did not stop what was to be"}, '.']),
    B(10, P(10, 'ये उसे भेजिए', 'जिसका मज़ाक हद पार करे', 1.8), ['A friend whose jokes sometimes go too far? ', {k: 'Send them this story'}, '.']),
    B(11, P(11, 'द्वारका में अजीब बातें'), ['Strange things began. At night rats ', {k: "nibbled sleeping people's hair and nails"}, '.']),
    B(12, P(12, 'प्रभास तीर्थ'), ['Krishna took everyone to the shore at Prabhasa. There ', {k: 'they drank heavily'}, '.']),
    B(13, P(13, 'पुरानी बात छिड़ गई', 'तलवारें निकलीं', 3), ['Drunk, they argued over who had sinned in the war. ', {k: 'Swords came out'}, '.']),
    B(14, P(14, 'घास बन गई मूसल'), ['Out of weapons, they pulled up the shore grass. In their hands it ', {k: 'became iron pestles'}, '.']),
    B(15, P(15, 'बाप-बेटे भी लड़े'), ['Father struck son, son struck father. ', {k: 'No one was in their senses'}, '.']),
    B(16, P(16, 'भागवत पुराण', 'घास उसी चूरे से उगी', 1.8), ['The Bhagavata says the grass had grown ', {k: 'from that very powder'}, '.']),
    B(17, P(17, 'एक टुकड़ा बच गया था'), ['One piece of iron was left. ', {k: 'A fish had swallowed it'}, '.']),
    B(18, P(18, 'पैर को हिरण समझा'), ["Krishna lay alone in the forest. A hunter took his foot ", {k: 'for a deer, and shot'}, '.']),
    B(19, P(19, 'वही लोहा तीर की नोक पर'), ['The fish had been netted. The iron from its belly ', {k: 'was now the tip of this arrow'}, '.']),
    B(20, P(20, 'शिकारी पैरों में गिरा', 'कृष्ण अपने धाम गए', 3), ['The hunter fell at his feet. Krishna comforted him, and ', {k: 'left for his own abode'}, '.']),
    B(21, P(21, 'मज़ाक एक मिनट का', 'दोस्तों को सुनाइए', 2.6), ['The joke took a minute. ', {k: 'The clan paid for it'}, '. Tell your friends.']),
    {t: L[22], e: DUR + 1, pills: [['कमेंट कीजिए', L[22] + 0.2], ['सब्सक्राइब कीजिए', L[22] + 2.6]], cap: ['Did you know this story? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...DUSK], [L[1], ...FIRE], [L[2], ...DAY], [L[3], ...GOLD], [L[5], ...STORM], [L[6], ...DUSK], [L[7], ...SEA], [L[8], ...DAWN], [L[9], ...GLOOM], [L[10], ...GOLD], [L[11], ...NIGHT], [L[12], ...SUN], [L[13], ...FIRE], [L[14], ...STORM], [L[15], ...FIRE], [L[16], ...DAWN], [L[17], ...SEA], [L[18], ...DAWN], [L[19], ...STORM], [L[20], ...SUN], [L[21], ...DUSK], [L[22], ...CTA]];
const SK = '#c8936a';
const Samb = ({veil = 1, laugh, ...p}) => <g><Royal skin={SK} robe={veil ? '#d8478a' : '#2f8a5a'} dhoti={veil ? '#d8478a' : '#f4d35e'} trim="#f4d35e" crown={veil ? 'veil' : 'prince'} {...p} />{veil > 0 && <path d="M-30 -330 Q 60 -470 96 -360 Q 104 -290 60 -270 L -30 -280Z" fill="#c23a78" />}{veil > 0 && <path d="M30 -552 q 14 8 26 0" stroke="#3a1a10" strokeWidth="7" strokeLinecap="round" />}{laugh && <Laugh />}</g>;
const Boy = ({c = '#2a7ab0', laugh, ...p}) => <g><Royal skin={SK} robe={c} dhoti="#f4d35e" trim="#f4f1e8" crown="prince" {...p} />{laugh && <Laugh />}</g>;
const Musal = ({x = 0, y = 0, rot = 0, s = 1, glow = 0}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{glow > 0 && <circle r="220" fill="url(#aura)" opacity={glow} />}<path d="M-34 -180 Q 0 -206 34 -180 L 22 -20 L 22 20 L 34 180 Q 0 206 -34 180 L -22 20 L -22 -20Z" fill="#6a7280" stroke="#2e343e" strokeWidth="8" /><path d="M-14 -170 L -8 -20 M-8 20 L -14 170" stroke="#aeb6c4" strokeWidth="7" strokeLinecap="round" /><rect x="-38" y="-150" width="76" height="16" fill="#2e343e" /><rect x="-38" y="134" width="76" height="16" fill="#2e343e" /></g>;
const Grass = ({x = 540, w = 1080, y = FLOOR, h = 190, n = 46, t = 0, c = ['#5a8a3a', '#7aa84a', '#3f6a2e']}) => <g>{Array.from({length: n}, (_, i) => { const a = x - w / 2 + (i * w) / (n - 1); const hh = h * (0.7 + 0.3 * Math.abs(Math.sin(i * 7.3))); const b = 18 * Math.sin(t * 2 + i * 0.4) + ((i * 13) % 30) - 15; return <path key={i} d={`M${a - 9} ${y} Q ${a + b * 0.3} ${y - hh * 0.6} ${a + b} ${y - hh} Q ${a + 8 + b * 0.3} ${y - hh * 0.5} ${a + 9} ${y}Z`} fill={c[i % 3]} />; })}</g>;
const Tuft = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 5} 60 Q ${i * 14} -60 ${i * 26} -170 Q ${i * 18 + 10} -50 ${i * 5 + 10} 60Z`} fill={i % 2 ? '#7aa84a' : '#5a8a3a'} />)}</g>;
const Fish = ({t = 0, s = 1, iron = 0, c = '#e89a4a', open = 0}) => <g transform={`scale(${s})`}><path d={`M-170 0 L -290 ${-90 + 14 * Math.sin(t * 6)} L -260 0 L -290 ${90 - 14 * Math.sin(t * 6)}Z`} fill="#c8702a" stroke="#7a3e14" strokeWidth="7" strokeLinejoin="round" /><path d={`M-190 0 Q -60 -150 130 -80 Q 200 -50 220 ${-10 - 20 * open} L ${190 - 40 * open} 6 L 220 ${20 + 24 * open} Q 170 90 60 100 Q -90 120 -190 0Z`} fill={c} stroke="#7a3e14" strokeWidth="8" strokeLinejoin="round" /><path d="M-40 -104 Q 10 -190 90 -100Z" fill="#c8702a" stroke="#7a3e14" strokeWidth="6" /><circle cx="140" cy="-34" r="18" fill="#fff" /><circle cx="146" cy="-34" r="10" fill="#1c1218" /><path d="M84 -70 Q 50 0 84 70" stroke="#7a3e14" strokeWidth="6" fill="none" />{[-110, -60, -10].map((x) => <path key={x} d={`M${x} -40 q 22 20 0 40 q 22 20 0 40`} stroke="#c8702a" strokeWidth="6" fill="none" />)}{iron > 0 && <g opacity={iron}><circle cx="-10" cy="20" r="70" fill="url(#aura)" /><path d="M-40 26 L 0 -14 L 34 20 L 4 50Z" fill="#6a7280" stroke="#2e343e" strokeWidth="6" /></g>}</g>;
const Rat = ({x, y, s = 1, flip, t = 0}) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d={`M-80 -20 Q -150 ${-10 + 14 * Math.sin(t * 5)} -190 -50`} stroke="#8a6a72" strokeWidth="10" fill="none" strokeLinecap="round" /><path d="M-90 0 Q -100 -80 0 -84 Q 60 -84 110 -30 Q 116 -10 90 0Z" fill="#6a6270" stroke="#3a3440" strokeWidth="6" /><circle cx="26" cy="-84" r="24" fill="#8a7a88" stroke="#3a3440" strokeWidth="5" /><circle cx="66" cy="-44" r="7" fill="#e8582a" /><circle cx="110" cy="-24" r="8" fill="#d88a9a" /></g>;
const Madira = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q -110 -90 -40 -150 V -190 H 40 V -150 Q 110 -90 60 0Z" fill="#a85a2a" stroke="#5a2a10" strokeWidth="8" /><rect x="-52" y="-206" width="104" height="24" rx="10" fill="#c8783a" stroke="#5a2a10" strokeWidth="6" /></g>;
const Hunter = (p) => <g><Man skin="#a8704a" c="#5a7a3a" d="#8a5a2a" trim="#c9a24a" {...p} /><path d="M-56 -628 Q 0 -664 56 -626" stroke="#c9862a" strokeWidth="14" fill="none" /></g>;
const KLie = ({x = 960, y = 1330, s = 1.05}) => <Lie x={x} y={y} s={s}><Krishna /></Lie>;
const Net = ({o = 1}) => <g opacity={o}>{Array.from({length: 13}, (_, i) => <g key={i}><path d={`M${i * 90} 480 L ${i * 90 - 540} 1440`} stroke="#e8dcc0" strokeWidth="5" opacity="0.7" /><path d={`M${i * 90} 480 L ${i * 90 + 540} 1440`} stroke="#e8dcc0" strokeWidth="5" opacity="0.7" /></g>)}</g>;
const Shaft = ({x, y, rot = 0, s = 1, glow = 0}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-420 0 H 0" stroke="#8a5a2a" strokeWidth="18" />{glow > 0 && <circle cx="50" r="190" fill="url(#aura)" opacity={glow} />}<path d="M130 0 L -10 -56 L 14 0 L -10 56Z" fill="#6a7280" stroke="#2e343e" strokeWidth="8" /><path d="M-420 0 l -60 -44 M-420 0 l -60 44 M-370 0 l -60 -44 M-370 0 l -60 44" stroke="#c43c3c" strokeWidth="14" /></g>;
const Fight = ({x, s = 1, flip, c, t, w = 'musal', ph = 0}) => <g transform={`translate(${x} ${FLOOR}) scale(${flip ? -s : s} ${s}) rotate(${4 * Math.sin(t * 6 + ph)})`}><Shadow><Boy c={c} arm={0.9 + 0.1 * Math.sin(t * 6 + ph)} /></Shadow><g transform="translate(225 -510)">{w === 'musal' ? <Musal y={-80} rot={14} s={0.8} /> : w === 'grass' ? <Tuft x={0} y={-20} s={0.9} /> : <Sword x={0} y={0} rot={18} />}</g></g>;
const scenes = [
  ({t, k}) => <g><Zoom k={k(0, 3)} to={1.08}><At x={300} s={1.2}><Boy c="#2a7ab0" arm={0.8} laugh /></At><At x={640} s={1.3}><Samb laugh arm={0.1} /></At><At x={890} s={1.05} flip><Boy c="#c8702a" laugh /></At></Zoom><g opacity={k(2.2, 2.8)}><Musal x={540} y={1230} rot={90} s={1.4} glow={1} /></g></g>,
  ({t, k}) => <g><Fight x={270} s={1.2} c="#2a7ab0" t={t} w={t % 1.6 < 0.9 ? 'grass' : 'musal'} /><Fight x={820} s={1.2} flip c="#c8702a" t={t} ph={2} w="grass" /><Grass h={150} t={t} /></g>,
  ({t, k}) => <g><g transform={`translate(560 ${FLOOR}) scale(2.2)`}><House w={230} h={260} palace t={t} /></g>{[[200, 1.15], [540, 1.25], [870, 1.15]].map(([x, s], i) => <At key={x} x={x + 60 * (1 - k(2.4, 3.4))} s={s} o={k(2.2 + i * 0.3, 2.8 + i * 0.3)}><Rishi arm={0.15} />{i === 1 && <g transform="translate(-130 0)"><path d="M0 0 V -560" stroke="#8a5a2a" strokeWidth="18" strokeLinecap="round" /></g>}</At>)}</g>,
  ({t, k}) => <g><g opacity={1 - k(2, 2.4)}><At x={540} s={1.4}><Samb veil={0} laugh /></At></g><g opacity={k(2, 2.5)}><At x={540} s={1.4}><Samb /></At></g><At x={190} s={1.0}><Boy c="#2a7ab0" arm={0.7} laugh /></At><At x={900} s={1.0} flip><Boy c="#c8702a" arm={0.7} laugh /></At></g>,
  ({t, k}) => <g><At x={180} s={1.0}><Boy c="#2a7ab0" arm={0.6} laugh /></At><At x={450} s={1.15}><Samb /></At><At x={860} s={1.15} flip><Rishi /></At><Bub x={400} y={490} text="क्या होगा, बताइए?" s={0.95} o={k(1.4, 1.8)} /></g>,
  ({t, k}) => <g><Shake t={t} a={6}><g transform={`translate(330 ${FLOOR + 260}) scale(1.75)`}><Rishi arm={0.9} /><path d="M6 -612 L 40 -600" stroke="#5a2a10" strokeWidth="9" strokeLinecap="round" /></g></Shake><g opacity={k(1.4, 1.9)}><Musal x={860} y={960} s={1.3} rot={8} glow={1} /></g></g>,
  ({t, k}) => <g><At x={280} s={1.15}><Samb folded={1} /></At><g opacity={k(1.4, 2)}><Musal x={730} y={980} rot={20} s={1.9} glow={1} /></g><Bub x={760} y={500} text="ये क्या!" spiky s={0.95} o={k(2.2, 2.5)} /></g>,
  ({t, k}) => <g><At x={240} y={1300} s={1.1}><King c="#8e1c14" arm={0.9} /></At><Sea t={t} y={1290} />{Array.from({length: 30}, (_, i) => { const q = (t * 0.8 + i / 30) % 1; return <circle key={i} cx={510 + 420 * q} cy={760 + 560 * q * q - 60 * Math.sin(3 * q) + (i % 5) * 14} r={7 + (i % 3) * 3} fill="#8a929e" opacity={1 - 0.3 * q} />; })}</g>,
  ({t, k}) => <g>{[260, 540, 820].map((x) => <Madira key={x} x={x} y={1430} s={1.8} />)}<g transform={`translate(540 1140) scale(${6.5 * (0.7 + 0.3 * k(0.6, 1))})`} opacity={k(0.6, 1)}><Cross /></g></g>,
  ({t, k}) => <g><Glow r={420} o={0.5} /><g transform={`translate(520 ${FLOOR + 420}) scale(2.0)`}><Krishna /></g></g>,
  ({t, k}) => <g><Glow r={600} /><At x={320} s={1.2}><Man c="#3a6a9a" arm={0.8} /><Laugh /></At><At x={790} s={1.2} flip><Man c="#c8573a" hair="#1c1218" folded={0} /></At><g transform="translate(870 640)"><Tears x={0} y={0} t={t} o={0} /></g></g>,
  ({t, k}) => <g><g transform="translate(840 560)"><Moon r={80} /></g><g transform="translate(540 1440) scale(1.25)"><Bed w={820} c="#3a4a7a" /></g><Lie x={930} y={1275} s={1.05}><Common c="#6a9e5a" /><Hair /><Shut skin="#d9a77a" /></Lie><Rat x={270 + 14 * Math.sin(t * 3)} y={1120} s={0.95} t={t} flip /><Rat x={470} y={1165} s={0.8} t={t} /><Rat x={860 + 10 * Math.sin(t * 4)} y={1150} s={0.85} t={t + 1} /></g>,
  ({t, k}) => <g><Sea t={t} y={1090} /><path d="M0 1250 Q 300 1210 540 1250 T 1080 1240 V 1440 H 0Z" fill="#e8c878" />{[[180, '#2a7ab0'], [440, '#c8702a'], [880, '#7a4ab0']].map(([x, c], i) => <g key={x} transform={`rotate(${(i % 2 ? 5 : -5) * Math.sin(t * 2 + i)} ${x} 1440)`}><At x={x} s={1.05} flip={i > 1}><Boy c={c} arm={0.8} laugh /><g transform="translate(236 -490) scale(0.5)"><Madira x={0} y={60} /></g></At></g>)}</g>,
  ({t, k}) => <g><Shake t={t} a={5 * k(2.6, 3.4)}><At x={270} s={1.3}><Boy c="#2a7ab0" arm={0.95} /></At><At x={810} s={1.3} flip><Boy c="#c8702a" arm={0.95} /></At></Shake><g opacity={k(3.4, 3.8)}><Sword x={530} y={890} rot={28} /><Sword x={560} y={890} rot={-28} /></g><Bub x={310} y={470} text="पाप तूने किया!" spiky s={0.9} o={k(0.8, 1.1) * (1 - k(3.2, 3.5))} /></g>,
  ({t, k}) => { const m = k(3, 3.6); return <g><Grass t={t} h={260} n={52} /><g transform={`translate(540 ${900})`}><path d="M-420 560 Q -230 330 -90 210 L 60 150 Q 110 190 60 230 L -60 300 Q -200 470 -260 640Z" fill={SK} stroke="#8a5a3a" strokeWidth="8" /><g opacity={1 - m}><Tuft x={20} y={120} s={2.0} /></g><g opacity={m}><Musal x={30} y={40} rot={10} s={1.7} glow={1} /></g><path d="M-40 130 Q 40 100 90 140 M-30 170 Q 50 140 100 180 M-16 208 Q 50 186 92 218" stroke={SK} strokeWidth="44" strokeLinecap="round" fill="none" /></g></g>; },
  ({t, k}) => <g><Fight x={270} s={1.25} c="#7a4ab0" t={t} /><g transform={`translate(830 ${FLOOR}) scale(-1.25 1.25) rotate(${4 * Math.sin(t * 6 + 2)})`}><Shadow><Royal skin={SK} robe="#8e1c14" dhoti="#f4d35e" crown="king" beard="dark" arm={0.9} /></Shadow><g transform="translate(225 -510)"><Musal y={-80} rot={14} s={0.8} /></g></g><Grass h={130} t={t} /></g>,
  ({t, k}) => <g><Sea t={t} y={1180} /><path d="M0 1310 Q 300 1270 600 1310 T 1080 1300 V 1440 H 0Z" fill="#e8c878" /><g opacity={1 - 0.5 * k(1.4, 2.4)}>{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 131) % 1080} cy={1330 + (i * 37) % 90} r="9" fill="#5a626e" />)}</g><g transform={`translate(0 ${FLOOR - 40}) scale(1 ${Math.max(0.02, k(1.4, 3))}) translate(0 ${-(FLOOR - 40)})`}><Grass y={FLOOR - 40} h={560} t={t} n={40} /></g></g>,
  ({t, k}) => <g><rect x="-40" y="-40" width="1160" height="1480" fill="#1e5a8a" opacity="0.75" />{Array.from({length: 10}, (_, i) => { const q = (t * 0.3 + i / 10) % 1; return <circle key={i} cx={(i * 197) % 1080} cy={1420 - 1000 * q} r={10 + (i % 3) * 5} fill="none" stroke="#bfe0f4" strokeWidth="5" opacity={0.7 * (1 - q)} />; })}<g transform={`translate(${430 + 60 * k(0.6, 2)} 940)`}><Fish t={t} s={1.55} open={1 - k(1.9, 2.3)} iron={k(2.4, 2.9)} /></g><g opacity={1 - k(1.8, 2.1)} transform={`translate(${930 - 60 * k(0.6, 2)} 930) rotate(${t * 40})`}><circle r="110" fill="url(#aura)" /><path d="M-50 10 L 0 -44 L 50 4 L 6 48Z" fill="#6a7280" stroke="#2e343e" strokeWidth="8" /></g></g>,
  ({t, k}) => <g><Woods o={0.85} /><KLie x={760} y={1340} s={0.85} /><g opacity={k(1.8, 2.4)}><At x={960} s={0.95} flip><Bow x={236} y={-495} s={1.2} /><Hunter arm={1} /></At></g><g opacity={k(3.4, 3.8)}><Medal id="y18" x={420} y={740} r={170}><g transform="translate(0 110) scale(0.7)"><Deer t={0} /></g></Medal></g></g>,
  ({t, k}) => <g><g opacity={1 - k(2.4, 2.9)}><g transform="translate(560 940) rotate(14)"><Fish t={t} s={1.5} iron={k(1.2, 1.8)} /></g><Net o={0.9} /></g><g opacity={k(2.4, 2.9)}><Shaft x={680} y={920} rot={-12} s={1.35} glow={1} /></g></g>,
  ({t, k}) => <g><Woods o={0.6} /><g opacity={1 - k(4, 5)}><Lie x={620} y={1345} s={0.82}><Krishna /></Lie><g transform={`translate(900 ${FLOOR - 20}) rotate(-38) scale(-0.95 0.95)`}><Hunter folded={1} /></g></g><g opacity={k(3.6, 4.8)}><circle cx="380" cy={1000 - 160 * k(4, 6)} r="520" fill="url(#aura)" /><g transform={`translate(380 ${1300 - 220 * k(4, 6)}) scale(1.0)`}><Krishna /></g></g></g>,
  ({t, k}) => <g><g opacity={1 - 0.7 * k(1.8, 2.6)}><At x={220} s={1.05}><Boy c="#2a7ab0" laugh /></At><At x={500} s={1.15}><Samb laugh /></At></g><Musal x={840} y={980} rot={10} s={1.5} glow={k(1.8, 2.6)} /></g>,
  ({t, k}) => <g><At x={250} s={0.62}><Krishna /></At><Musal x={840} y={1270} rot={14} s={0.8} /></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'yyadu', bubble: {line: 10, text: 'ये उसे भेजिए', y: 400}, options: ['हाँ, पूरी', 'थोड़ी-सी', 'बिल्कुल नहीं']});
const Thumb = () => (
  <Cover sky={FIRE} title="लगभग पूरा वंश मिटा?" pill="कृष्ण और एक मज़ाक">
    <At x={270} s={0.78}><Krishna /></At><Musal x={780} y={1130} rot={14} s={1.35} glow={1} /><Grass h={130} t={0.3} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YYADU" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YYADUThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
