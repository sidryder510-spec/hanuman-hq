// YouTube cut yt-vastu (9 Jan 2027). Script: teams/yugyogii/episodes/yt-vastu/lines.json (Matsya Purana 252-253). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Sky, Face, Shadow, Aura, Royal, Yudhi, Indra, Q, Cross, House, Brahma, makeRemake, Cover} from './kit.jsx';
import TIMING from './yvastu.timing.json';

// shared props (copied in: the workflow stages only kit.jsx and this file)
const At = ({x, y = FLOOR, s = 0.7, flip, o = 1, rot = 0, children}) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}><Shadow>{children}</Shadow></g>
);
const Tag = ({x = 540, y, text, o = 1, s = 1, bg = '#8e1c14'}) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-(text.length * 17 + 40)} y="-46" width={text.length * 34 + 80} height="80" rx="40" fill={bg} stroke="#f4d35e" strokeWidth="4" />
    <text y="12" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="46" fill="#fff">{text}</text>
  </g>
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
const Crescent = ({s = 1}) => <path transform={`scale(${s})`} d="M10 -40 A40 40 0 1 0 10 40 A30 30 0 1 1 10 -40Z" fill="#fdf3c8" />;
const Chakra = ({t, r = 60, spin = 1}) => (
  <g>
    <circle r={r * 2.2} fill="url(#aura)" />
    <g transform={`rotate(${t * 360 * spin})`}>
      {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M${-r * 0.14} ${-r * 0.95} L0 ${-r * 1.35} L${r * 0.14} ${-r * 0.95}Z`} fill="#f7b733" />)}
      <circle r={r} fill="none" stroke="#f5c542" strokeWidth={r * 0.2} />
      {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 0 V ${-r * 0.9}`} stroke="#f5c542" strokeWidth={r * 0.08} />)}
      <circle r={r * 0.25} fill="#f7b733" />
    </g>
  </g>
);
const Trident = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M0 0 V -420" stroke="#6a5a4a" strokeWidth="14" />
    <path d="M-60 -380 Q -64 -450 -40 -490 M60 -380 Q 64 -450 40 -490 M0 -380 V -520 M-62 -380 H 62" stroke="#d6d6e0" strokeWidth="14" fill="none" strokeLinecap="round" />
  </g>
);
const Shiva = ({t = 0, folded = 0, arm = 0, blue = 1}) => (
  <g>
    <Royal skin="#a9c2e0" robe="#8a5a32" dhoti="#8a5a32" trim="#f4d35e" jata folded={folded} arm={arm} />
    <g transform="translate(-32 -735)"><Crescent s={0.55} /></g>
    <path d="M-36 -522 Q 0 -508 36 -522" stroke="#2a3fa8" strokeWidth="14" strokeLinecap="round" fill="none" opacity={blue} />
    <path d={`M-64 -505 Q 0 -462 64 -505 Q 80 ${-520 + 6 * Math.sin(t * 5)} 92 -536`} stroke="#2f8a5a" strokeWidth="11" fill="none" strokeLinecap="round" />
  </g>
);
const Vishnu = ({t = 0, chakra = 1, ...p}) => (
  <g>
    <Royal skin="#3a5fa8" robe="#f4c542" dhoti="#f4d35e" trim="#c43c3c" crown="king" {...p} />
    {chakra > 0 && <g transform="translate(170 -470)" opacity={chakra}><Chakra t={t} r={36 * (p.big || 1)} /></g>}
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
const Diya = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cy="-60" rx="60" ry="90" fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-80 * (1 + 0.06 * Math.sin(t * 10))} Q 24 -28 0 -14 Q -24 -28 0 ${-80 * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" />
    <path d="M-70 -20 Q 0 44 70 -20Z" fill="#b5652a" /><path d="M-70 -20 H 70" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);
const Num = ({x = 540, y, n, s = 1, o = 1}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={170 * s} fill="#f5c542" stroke="#1d1124" strokeWidth={11 * s} paintOrder="stroke">{n}</text>;
const Plate = ({full = 1, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx="150" ry="44" fill="#d8b04a" stroke="#9a7a2a" strokeWidth="6" />
    {full > 0 && <g opacity={full}>{[[-70, -14, '#f4f1e8'], [0, -22, '#e8892f'], [70, -14, '#6a9e3a'], [-30, 6, '#c43c3c'], [40, 6, '#f4d35e']].map(([x, y, c], i) => <ellipse key={i} cx={x} cy={y} rx="36" ry="18" fill={c} />)}</g>}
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
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;
const Asura = ({t = 0, c = '#6a1a2a', ...p}) => <g><Royal skin="#5a4a6a" robe={c} dhoti="#2a1a2a" trim="#c9a24a" crown="king" {...p} /><path d="M-50 -640 Q -96 -690 -70 -740 M50 -640 Q 96 -690 70 -740" stroke="#e8dcc0" strokeWidth="18" fill="none" strokeLinecap="round" /><path d="M20 -556 l 8 20 l 8 -20Z" fill="#fff" /></g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['घर के नीचे कौन लेटा है?', -0.5], ['औंधे मुँह!', 0.3]], ['Under the ground your house stands on, ', {k: 'someone lies face down'}, '.']),
    B(1, P(1, 'ऊपर बैठे 45 देवता'), ['Forty-five gods sit on top of him, ', {k: "so that he can't get up"}, '.']),
    B(2, P(2, 'मत्स्य पुराण', 'महादेव और अंधकासुर', 2.0), ['The Matsya Purana says: when Mahadev was ', {k: 'fighting the demon Andhaka'}, '.']),
    B(3, P(3, 'पसीने की एक बूँद'), ["A drop of sweat fell from ", {k: "Mahadev's forehead"}, ' to the ground.']),
    B(4, P(4, 'एक भयानक जीव', 'और भूख लगी', 2.4), ['From that drop rose a terrible being, and at once ', {k: 'he was hungry'}, '.']),
    B(5, P(5, 'पेट फिर भी नहीं भरा'), ['He drank up all the blood on the battlefield. ', {k: 'Still not full'}, '.']),
    B(6, P(6, 'महादेव की तपस्या', 'क्या चाहिए?', 3), ['So he did penance to Mahadev, who was pleased: ', {k: 'what do you want'}, '?']),
    B(7, P(7, 'तीनों लोक खाने हैं'), ['I want to eat ', {k: 'all three worlds'}, '.']),
    B(8, P(8, 'ठीक है'), ['And Mahadev said: ', {k: 'all right'}, '.']),
    B(9, P(9, 'आकाश, धरती, पाताल'), ['Sky, earth, underworld: ', {k: 'nothing would be left'}, '.']),
    B(10, P(10, 'आकाश तक फैला', 'धरती पर आ गिरा', 2.4), ['He grew up to the sky, then ', {k: 'crashed down over the whole earth'}, '.']),
    B(11, P(11, 'देवता और असुर एक साथ'), ['The gods panicked. So did the asuras. ', {k: 'Together they fell on him'}, '.']),
    B(12, P(12, 'जो हिस्सा मिला, वहीं बैठे'), ['Each one sat on the part he had caught: ', {k: 'head, shoulder, knee'}, '.']),
    B(13, P(13, 'बीच में ब्रह्मा जी'), ['Brahma himself sat in the middle. Now ', {k: "he couldn't even move"}, '.']),
    B(14, P(14, 'मैं जिऊँगा कैसे?'), ['A voice from below: you all sit on me, and ', {k: "I'm hungry. How will I live"}, '?']),
    B(15, P(15, 'बात सही थी'), ['Well, ', {k: 'he had a point'}, '.']),
    B(16, P(16, 'पूजा का भोग तुम्हारा'), ['The gods said: whoever builds a house, ', {k: "the puja offering will be yours"}, '.']),
    B(17, P(17, 'ये उसे भेजिए', 'जिसका घर बन रहा है', 1.8), ['Someone you know is building a home? ', {k: 'Send this before the bhoomi pujan'}, '.']),
    B(18, P(18, 'नाम पड़ा वास्तु', 'यानी वास करना', 2.4), ['The gods made their home on his body, so he was called ', {k: 'Vastu'}, '.']),
    B(19, P(19, '81 खानों का नक़्शा', 'वास्तु पुरुष का शरीर', 3.2), ['The 81-square plan the pandit draws is ', {k: "this Vastu Purush's body"}, '.']),
    B(20, P(20, 'पैर दक्षिण-पश्चिम', 'सिर उत्तर-पूर्व', 2.6), ['Feet in the south-west, ', {k: 'head in the north-east corner'}, '. What do you keep there?']),
    B(21, P(21, 'बीच के 9 ब्रह्मा जी के'), ['Every god sits where he sat that day. ', {k: "The middle nine are Brahma's"}, '.']),
    B(22, P(22, 'एक थाली उनकी भी', 'घर में बताइए', 2.8), ['Build a house, and keep one plate ', {k: 'for the one it stands on'}, '. Tell your family.']),
    {t: L[23], e: DUR + 1, pills: [['कमेंट कीजिए', L[23] + 0.2], ['सब्सक्राइब कीजिए', L[23] + 3]], cap: ['Was a vastu puja done at your home? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...DAY], [L[1], ...DAWN], [L[2], ...FIRE], [L[4], ...GLOOM], [L[5], ...FIRE], [L[6], ...DAWN], [L[7], ...STORM], [L[8], ...SEA], [L[9], ...NIGHT], [L[10], ...STORM], [L[11], ...FIRE], [L[12], ...DUSK], [L[14], ...GLOOM], [L[15], ...DUSK], [L[16], ...SUN], [L[17], ...GOLD], [L[18], ...DAWN], [L[19], ...GOLD], [L[22], ...SUN], [L[23], ...CTA]];
const VS = '#8a5a3a';
// the being: wild hair, wide hungry mouth
const Jeev = ({open = 1, shut, eat = 0, ...p}) => <g><g transform="translate(0 -585)"><path d={Array.from({length: 15}, (_, i) => { const a = Math.PI * (0.92 + i * 0.0866); const r = i % 2 ? 70 : 128; return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)}`; }).join(' ') + 'Z'} fill="#1c1218" /></g><Royal skin={VS} robe="#5a2a22" dhoti="#2e1a1a" trim="#c9862a" {...p} />{open > 0 && <g transform="translate(34 -560)"><path d={`M-26 -8 Q 2 ${30 * open} 30 -12 Q 4 -20 -26 -8Z`} fill="#7a1d12" stroke="#2b1a10" strokeWidth="4" /><path d="M-14 -8 l 6 10 l 6 -10 M8 -10 l 6 10 l 6 -11" fill="#fff" /></g>}<circle cx="29" cy="-595" r="9" fill="#e8582a" /></g>;
// face down across the frame, head on the left
const Down = ({y = 1330, s = 1.35, x = 1010, wig = 0, t = 0}) => <g transform={`translate(${x} ${y}) rotate(${-90 + 1.2 * Math.sin(t * 16) * wig}) scale(${-s} ${s})`}><Jeev open={0.6} /></g>;
const Ground = ({y = 1080}) => <g><rect x="0" y={y} width="1080" height={1440 - y} fill="#6a4a2e" /><path d={`M0 ${y} H 1080`} stroke="#4f8a3a" strokeWidth="26" />{Array.from({length: 22}, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={y + 60 + (i * 67) % (1440 - y - 60)} r={6 + (i % 4) * 3} fill="#8a6a4a" />)}</g>;
const BigHouse = ({x = 540, y = 1080, s = 2.3, t}) => <g transform={`translate(${x} ${y}) scale(${s})`}><House w={250} h={190} t={t} /></g>;
const GODS = [(p) => <Vishnu chakra={0} {...p} />, (p) => <Indra {...p} />, (p) => <Royal skin="#e6b98f" robe="#c43c3c" dhoti="#e8892f" crown="king" {...p} />, (p) => <Royal skin="#d9a77a" robe="#2f8a5a" dhoti="#f4d35e" crown="prince" {...p} />, (p) => <Yudhi {...p} />, (p) => <Royal skin="#e8b46a" robe="#6a4a9a" dhoti="#f4f1e8" crown="king" {...p} />, (p) => <Asura {...p} />];
// gods seated in a row: legs hidden behind the body they sit on
const Row = ({xs, y, s = 0.55, t = 0, from = 0, k = 1}) => <g>{xs.map((x, i) => { const Gd = GODS[(i + from) % GODS.length]; return <g key={x} transform={`translate(${x} ${y + s * 170 - 260 * (1 - k)}) scale(${i % 2 ? -s : s} ${s})`} opacity={Math.min(1, k * 1.4)}><g clipPath="url(#sit)"><Gd arm={0.1} /></g></g>; })}</g>;
const SitClip = () => <defs><clipPath id="sit"><rect x="-320" y="-900" width="640" height="730" /></clipPath></defs>;
const Mandala = ({x = 540, y = 900, c = 100, fig = 0, mid = 0, ne = 0, sw = 0, t = 0}) => <g transform={`translate(${x} ${y})`}>
  <rect x={-4.5 * c - 14} y={-4.5 * c - 14} width={9 * c + 28} height={9 * c + 28} fill="#8e1c14" stroke="#f4d35e" strokeWidth="8" rx="10" />
  {Array.from({length: 81}, (_, i) => { const cx = i % 9, cy = Math.floor(i / 9); const m = cx > 2 && cx < 6 && cy > 2 && cy < 6; const n = cx > 6 && cy < 2, q = cx < 2 && cy > 6; return <rect key={i} x={(cx - 4.5) * c + 2} y={(cy - 4.5) * c + 2} width={c - 4} height={c - 4} fill={m && mid > 0.5 ? '#f4b942' : n && ne > 0.5 ? '#7ec07a' : q && sw > 0.5 ? '#e8a07a' : (cx + cy) % 2 ? '#fbf2df' : '#f3e2bd'} />; })}
  {fig > 0 && <g opacity={fig} transform={`rotate(45) translate(0 ${c * 5.0}) scale(${c / 78})`}><Jeev open={0.4} /></g>}
</g>;
const FF = ({x, y, s = 1, t}) => <g>{[0, 1, 2].map((i) => <text key={i} x={x + i * 90} y={y - 20 * Math.sin(t * 3 + i)} fontSize={90 * s} fontFamily="Poppins" fontWeight="800" fill="#f5c542" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">!</text>)}</g>;
const Drop = ({x, y, s = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -60 Q 44 10 0 40 Q -44 10 0 -60Z" fill="#7ec8f0" stroke="#2a6a9a" strokeWidth="5" />;
const Worlds = ({k = [1, 1, 1], t}) => <g>{[['आकाश', '#6a9ac0', 600], ['धरती', '#4f8a3a', 900], ['पाताल', '#5a2a3a', 1200]].map(([n, c, y], i) => <g key={n} opacity={k[i]} transform={`translate(${540 + 8 * Math.sin(t * 2 + i)} ${y})`}><ellipse rx="390" ry="120" fill={c} stroke="#f4d35e" strokeWidth="8" /><text y="26" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="92" fill="#fff" stroke="#1d1124" strokeWidth="9" paintOrder="stroke">{n}</text></g>)}</g>;
const scenes = [
  ({t, k}) => <g><BigHouse t={t} y={1010} s={2.15} /><Ground y={1010} /><g transform="translate(0 0)"><Down y={1250} s={1.4} t={t} wig={1} /></g></g>,
  ({t, k}) => <g><SitClip /><Row xs={[150, 330, 510, 690, 870]} y={1180} s={0.72} k={k(0, 0.8)} /><Down y={1320} s={1.4} t={t} wig={k(1.5, 2)} /><Num x={540} y={620} n="45 देवता" s={1.0} o={k(0.3, 0.7)} /></g>,
  ({t, k}) => <g><At x={280} s={1.25}><Shiva t={t} arm={1} /></At><g transform="translate(585 1440)"><Trident s={2.0} /></g><At x={850} s={1.15} flip><Asura arm={0.9} /></At></g>,
  ({t, k}) => <g><g transform={`translate(440 ${FLOOR + 720}) scale(2.7)`}><Shiva t={t} /></g><Drop x={620} y={480 + 900 * Math.pow(k(0.8, 2.6), 2)} s={1.3} /></g>,
  ({t, k}) => <g><Drop x={540} y={1400} s={1.6 * (1 - k(0, 0.6))} /><Shake t={t} a={6 * (1 - k(1, 2))}><g transform={`translate(540 ${FLOOR}) scale(${0.3 + 1.1 * k(0.2, 1.6)})`}><Shadow><Jeev open={k(2, 2.6)} arm={0.5} /></Shadow></g></Shake></g>,
  ({t, k}) => <g><path d={`M-20 ${1330 + 90 * k(0.4, 2.4)} Q 300 ${1300 + 90 * k(0.4, 2.4)} 560 ${1330 + 90 * k(0.4, 2.4)} T 1100 ${1330 + 90 * k(0.4, 2.4)} V 1460 H -20Z`} fill="#8a1c14" />{[[120, 20], [880, -30]].map(([x, r]) => <Sword key={x} x={x} y={1400} rot={r + 180} />)}<At x={540} s={1.35}><Jeev open={1} arm={0.2} /></At><g opacity={k(2.4, 2.9)}><Bub x={760} y={490} text="और!" spiky s={0.9} /></g></g>,
  ({t, k}) => <g><At x={300} s={1.15}><Jeev open={0} folded={1} /></At><g opacity={k(1.8, 2.6)}><Glow x={790} r={460} /><At x={790} s={1.3} flip><Shiva t={t} arm={0.6} /></At></g><Bub x={430} y={480} text="क्या चाहिए?" s={1.0} tail={1} o={k(3, 3.4)} /></g>,
  ({t, k}) => <g><g transform={`translate(420 ${FLOOR + 560}) scale(2.3)`}><Jeev open={1.2} /></g><Bub x={690} y={460} text="तीनों लोक!" spiky s={1.0} o={k(0.1, 0.4)} /></g>,
  ({t, k}) => <g><Glow r={600} /><g transform={`translate(470 ${FLOOR + 420}) scale(2.0)`}><Shiva t={t} arm={0.3} /></g><Bub x={760} y={470} text="ठीक है" s={1.2} tail={-1} o={k(0, 0.3)} /></g>,
  ({t, k}) => <g><Worlds t={t} k={[1 - 0.5 * k(1.0, 1.4), 1 - 0.5 * k(1.6, 2.0), 1 - 0.5 * k(2.2, 2.6)]} />{[[600, 1.0], [900, 1.6], [1200, 2.2]].map(([y, a]) => <g key={y} opacity={k(a, a + 0.3)} transform={`translate(860 ${y}) scale(2.6)`}><Cross /></g>)}</g>,
  ({t, k}) => { const g = k(0, 1.8), f = k(2.6, 3.4); return <g><Ground y={1300} /><Shake t={t} a={12 * (f > 0 && f < 1 ? 1 : 0)}><g transform={`translate(${260 + 780 * f} ${1430 - 60 * f}) rotate(${-90 * f}) scale(${(0.8 + 0.75 * g) * (f > 0.5 ? -1 : 1)} ${0.8 + 0.75 * g})`}><Jeev open={1} /></g></Shake></g>; },
  ({t, k}) => <g><g transform={`translate(${-240 * (1 - k(0, 1.4))} 0)`}><At x={190} s={0.95}><Vishnu t={t} arm={0.9} /></At><At x={40} s={0.8}><Indra arm={0.9} /></At></g><g transform={`translate(${240 * (1 - k(1, 2.4))} 0)`}><At x={890} s={0.95} flip><Asura arm={0.9} /></At><At x={1040} s={0.8} flip><Asura c="#3a4a2a" arm={0.9} /></At></g><At x={540} s={1.15}><Jeev open={1} arm={0} /></At><FF x={420} y={530} t={t} s={1} /></g>,
  ({t, k}) => <g><SitClip /><Row xs={[190]} y={1175} s={0.85} k={k(1.8, 2.3)} from={0} /><Row xs={[430]} y={1175} s={0.85} k={k(2.8, 3.3)} from={2} /><Row xs={[900]} y={1175} s={0.85} k={k(3.8, 4.3)} from={6} /><Row xs={[665]} y={1175} s={0.85} k={k(0.2, 0.7)} from={1} /><Down y={1320} s={1.4} t={t} wig={1} /></g>,
  ({t, k}) => <g><SitClip /><Row xs={[130, 290, 790, 950]} y={1175} s={0.68} /><g transform={`translate(540 ${1175 + 1.15 * 170 - 200 * (1 - k(0, 0.7))}) scale(1.15)`}><g clipPath="url(#sit)"><Brahma4 /></g></g><Down y={1320} s={1.4} t={t} wig={1 - k(1.6, 2.2)} /></g>,
  ({t, k}) => <g><SitClip /><Row xs={[620, 800, 980]} y={1010} s={0.6} /><g transform={`translate(1440 1230) rotate(-90) scale(-2.1 2.1)`}><Jeev open={0.7 + 0.5 * Math.abs(Math.sin(t * 6))} /></g><Bub x={400} y={560} text="मैं भूखा हूँ!" s={1.2} o={k(2.4, 2.8)} /></g>,
  ({t, k}) => <g><At x={250} s={1.1}><Indra /></At><At x={820} s={1.1} flip><Vishnu t={t} /></At><At x={540} s={0.95}><Brahma4 /></At><g transform="translate(540 590)"><Q t={t} s={0.9} /></g></g>,
  ({t, k}) => <g><Glow r={600} /><BigHouse t={t} x={760} y={1230} s={2.0} /><Ground y={1230} /><At x={250} y={1230} s={1.05}><Brahma4 arm={0.6} /></At><g transform="translate(560 1330) scale(1.3)"><Plate /></g><g transform="translate(860 1370)"><Diya t={t} s={1.2} /></g></g>,
  ({t, k}) => <g><Glow r={600} /><g transform={`translate(700 ${FLOOR}) scale(2.0)`}><rect x="-120" y="-190" width="240" height="190" fill="#c8703a" stroke="#6a3018" strokeWidth="5" />{Array.from({length: 6}, (_, r) => <path key={r} d={`M-120 ${-30 * (r + 1)} H 120`} stroke="#6a3018" strokeWidth="3" />)}<path d="M-120 -190 h 60 v -50 h -60Z M20 -190 h 60 v -30 h -60Z" fill="#c8703a" stroke="#6a3018" strokeWidth="5" /></g><At x={230} s={1.1}><Man c="#3a6a9a" folded={1} /></At></g>,
  ({t, k}) => <g><SitClip /><Row xs={[150, 330, 510, 690, 870]} y={1180} s={0.72} from={1} /><Down y={1320} s={1.4} t={t} /><g opacity={k(2.0, 2.5)}><Tag x={540} y={600} text="वास्तु" s={2} /></g></g>,
  ({t, k}) => <g><Mandala y={900} c={104} fig={k(3, 3.8)} t={t} /></g>,
  ({t, k}) => <g><Mandala y={910} c={100} fig={1} sw={k(0.6, 1)} ne={k(2.4, 2.8)} t={t} /><Tag x={250} y={1400} text="दक्षिण-पश्चिम" s={0.75} o={k(0.6, 1)} /><Tag x={850} y={440} text="उत्तर-पूर्व" s={0.85} bg="#2f6a2a" o={k(2.4, 2.8)} /></g>,
  ({t, k}) => <g><Mandala y={900} c={104} fig={0.25} mid={k(1.8, 2.2)} t={t} /><g opacity={k(1.8, 2.4)} transform="translate(540 1040) scale(0.52)"><Shadow><Brahma4 /></Shadow></g></g>,
  ({t, k}) => <g><Glow r={600} /><BigHouse t={t} y={980} s={2.0} /><Ground y={980} /><Down y={1300} s={1.35} t={t} /><g transform="translate(180 1130) scale(1.0)"><Plate /></g></g>,
  ({t, k}) => <g><g transform={`translate(540 ${FLOOR}) scale(1.35)`}><House w={250} h={150} t={t} /></g></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'yvastu', bubble: {line: 17, text: 'ये उसे भेजिए', y: 400}, options: ['हाँ', 'नहीं', 'घर में पूछना पड़ेगा']});
const Thumb = () => (
  <Cover sky={DUSK} title="घर के नीचे कौन?" pill="वास्तु पुरुष">
    <g transform="translate(540 1130) scale(1.35)"><House w={250} h={150} t={0.3} /></g><Ground y={1130} /><Down x={960} y={1300} s={1.2} t={0.3} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YVASTU" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YVASTUThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
