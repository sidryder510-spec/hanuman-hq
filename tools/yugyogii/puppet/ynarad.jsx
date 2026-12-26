// YouTube cut yt-narad-shrap (10 Jan 2027). Script: teams/yugyogii/episodes/yt-narad-shrap/lines.json (Brahma Vaivarta Purana, Brahma Khanda 8; Bhagavata 1.6). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Limb, Face, Shadow, Aura, Halo, Royal, Krishna, Rishi, Q, Medal, Cloud, Peak, Cross, Temple, Brahma, makeRemake, Cover} from './kit.jsx';
import TIMING from './ynarad.timing.json';

// shared props (copied in: the workflow stages only kit.jsx and this file)
const At = ({x, y = FLOOR, s = 0.7, flip, o = 1, rot = 0, children}) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}><Shadow>{children}</Shadow></g>
);
const Lbl = ({x = 540, y, text, s = 1, o = 1, c = '#fff'}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={56 * s} fill={c} stroke="#1d1124" strokeWidth={9 * s} paintOrder="stroke">{text}</text>;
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
const Moon = ({x = 0, y = 0, r = 56, o = 1}) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r * 2.2} fill="url(#aura)" opacity="0.7" /><circle r={r} fill="#fdf3c8" /><circle cx={r * 0.35} cy={-r * 0.2} r={r * 0.22} fill="#e8dcae" /><circle cx={-r * 0.3} cy={r * 0.3} r={r * 0.14} fill="#e8dcae" /></g>;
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
const Tears = ({x, y, t, o = 1}) => (
  <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 1.4 + i / 3) % 1; return <path key={i} transform={`translate(${x} ${y + 120 * k})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" opacity={1 - k} />; })}</g>
);
const Num = ({x = 540, y, n, s = 1, o = 1}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={170 * s} fill="#f5c542" stroke="#1d1124" strokeWidth={11 * s} paintOrder="stroke">{n}</text>;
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
const Skull = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-60 0 Q -70 -90 0 -96 Q 70 -90 60 0 L 40 20 L 40 46 L -40 46 L -40 20Z" fill="#f2eee6" stroke="#8a8478" strokeWidth="5" />
    <ellipse cx="-24" cy="-20" rx="16" ry="20" fill="#2b1a10" /><ellipse cx="24" cy="-20" rx="16" ry="20" fill="#2b1a10" />
    <path d="M-4 10 L0 0 L4 10Z" fill="#2b1a10" /><path d="M-26 34 V 46 M-8 34 V 46 M10 34 V 46 M28 34 V 46" stroke="#8a8478" strokeWidth="4" />
  </g>
);
const River = ({t, y = 1320, o = 1}) => (
  <g opacity={o}>
    <rect x="0" y={y} width="1080" height="200" fill="#2a6a9a" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + ((t * 60 + i * 300) % 1300)} ${y + 40 + i * 30} q 40 -14 80 0`} stroke="#9ad0f0" strokeWidth="6" fill="none" opacity="0.7" />)}
  </g>
);
const Plate = ({full = 1, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx="150" ry="44" fill="#d8b04a" stroke="#9a7a2a" strokeWidth="6" />
    {full > 0 && <g opacity={full}>{[[-70, -14, '#f4f1e8'], [0, -22, '#e8892f'], [70, -14, '#6a9e3a'], [-30, 6, '#c43c3c'], [40, 6, '#f4d35e']].map(([x, y, c], i) => <ellipse key={i} cx={x} cy={y} rx="36" ry="18" fill={c} />)}</g>}
  </g>
);
const Hut = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x="-180" y="-220" width="360" height="220" fill="#b8865a" stroke="#6a4a2a" strokeWidth="6" />
    <path d="M-230 -200 L 0 -380 L 230 -200Z" fill="#c8a24a" stroke="#8a6a2a" strokeWidth="6" />
    <rect x="-50" y="-140" width="100" height="140" fill="#4a2a14" />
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
const Shut = ({skin = '#e6b98f'}) => <g transform="translate(26 -594)"><ellipse rx="17" ry="11" fill={skin} /><path d="M-13 2 q 13 9 26 0" stroke="#2b1a10" strokeWidth="5" fill="none" strokeLinecap="round" /></g>;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Hall = ({c = '#7a3a4a', gold = '#d9a441'}) => <g>{[70, 1010].map((x) => <g key={x}><rect x={x - 46} y="420" width="92" height="1020" fill={c} stroke="#00000033" strokeWidth="4" /><rect x={x - 64} y="400" width="128" height="50" rx="10" fill={gold} /><rect x={x - 64} y="1396" width="128" height="44" rx="8" fill={gold} />{[600, 900, 1200].map((y) => <rect key={y} x={x - 46} y={y} width="92" height="20" fill={gold} opacity="0.8" />)}</g>)}<path d="M24 420 Q 540 250 1056 420" stroke={gold} strokeWidth="26" fill="none" /></g>;
const Woods = ({s = 1, o = 1, c = ['#2f5a34', '#3f6a3a', '#4a7a42']}) => <g opacity={o}>{[[60, 1.5, 0], [1010, 1.6, 1], [250, 1.05, 2], [850, 1.0, 1]].map(([x, k, i]) => <g key={x} transform={`translate(${x} ${FLOOR}) scale(${k * s})`}><rect x="-24" y="-460" width="48" height="460" fill="#5a3e24" /><circle cx="0" cy="-540" r="160" fill={c[i]} /><circle cx="-100" cy="-450" r="100" fill={c[(i + 1) % 3]} /><circle cx="100" cy="-460" r="105" fill={c[(i + 2) % 3]} /></g>)}</g>;
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['पिता को ही श्राप!', -0.5], ['नारद और ब्रह्मा जी', 0.3]], ['Narada once cursed ', {k: 'his own father, Brahma'}, '.']),
    B(1, P(1, 'कोई आपको नहीं पूजेगा'), ['The curse: ', {k: 'no one in the world will worship you'}, '.']),
    B(2, P(2, 'विवाह करो, दुनिया बसाओ'), ['Creation was new. Brahma told his sons: ', {k: 'marry, fill the world'}, '.']),
    B(3, P(3, 'वो तप करने चले गए'), ['Sanaka and his brothers ', {k: 'went straight off to meditate'}, '.']),
    B(4, P(4, 'नारद ने मना कर दिया'), ["When Narada's turn came, he ", {k: 'flatly refused'}, '.']),
    B(5, P(5, 'श्रीकृष्ण का नाम लेना है'), ["Father, I want to chant Krishna's name. ", {k: 'Family life is poison to me'}, '.']),
    B(6, P(6, 'ब्रह्मवैवर्त पुराण', 'ग़ुस्से से काँपे', 1.8), ['The Brahma Vaivarta Purana says Brahma ', {k: 'shook with anger'}, '.']),
    B(7, P(7, 'सारा ज्ञान चला जाएगा', '50 स्त्रियों का पति', 3.4), ['He cursed him: lose all your knowledge; be a gandharva, ', {k: 'husband of fifty women'}, '.']),
    B(8, P(8, 'उसी में डूबा रहेगा'), ["The family life you run from, ", {k: "you'll drown in it"}, '.']),
    B(9, P(9, 'दासी के घर जन्म'), ['And after that, ', {k: 'you will be born to a maidservant'}, '.']),
    B(10, P(10, 'नारद रोने लगे'), ['Narada ', {k: 'began to cry'}, '.']),
    B(11, P(11, 'मेरी ग़लती क्या थी?'), ['Curse a son who goes wrong. ', {k: "I was only going to take God's name"}, '.']),
    B(12, P(12, 'नारद का श्राप', '3 कल्प तक पूजा नहीं', 2.2), ['Then Narada cursed him too: for three kalpas ', {k: 'no one will worship you'}, '.']),
    B(13, P(13, '1 कल्प = 4 अरब+ साल'), ['One kalpa is ', {k: 'more than four billion years'}, '.']),
    B(14, P(14, 'किसी ने वापस नहीं लिया'), ['One spoke in anger, one in tears. ', {k: 'Neither took it back'}, '.']),
    B(15, P(15, 'ये उसे भेजिए', 'फ़ैमिली ग्रुप में', 2.2), ['Which home has no father-son quarrel? ', {k: 'Share this in the family group'}, '.']),
    B(16, P(16, 'नारद गंधर्व बने'), ['Narada did become a gandharva, playing the veena, ', {k: 'lost among his wives'}, '.']),
    B(17, P(17, 'दासी के घर जन्मे', 'नाम वापस मिला', 3), ['Then, born to a maidservant, he served sages and ', {k: "got Krishna's name back"}, '.']),
    B(18, P(18, 'अकेले जंगल में'), ['His mother died, and he went alone into the forest ', {k: 'to look for God'}, '.']),
    B(19, P(19, 'पल भर को दर्शन', 'इस जन्म में दोबारा नहीं', 3.8), ['Under a peepal he saw God for a moment. ', {k: 'Then a voice: not again in this birth'}, '.']),
    B(20, P(20, 'फिर से नारद'), ['In his next birth he was ', {k: 'Narada once more'}, '.']),
    B(21, P(21, 'नारायण-नारायण'), ['The same Narada who still goes about chanting ', {k: 'Narayan, Narayan'}, '.']),
    B(22, P(22, 'ब्रह्मा जी के मंदिर गिनती के', 'पुष्कर सबसे मशहूर', 2.6), ['And Brahma? His temples are still few. ', {k: "Pushkar's is the best known"}, '.']),
    B(23, P(23, 'दोनों को भारी पड़ी', 'घर में सुनाइए', 2.4), ['Words said in anger ', {k: 'cost both father and son'}, '. Tell this at home.']),
    {t: L[24], e: DUR + 1, pills: [['कमेंट कीजिए', L[24] + 0.2], ['सब्सक्राइब कीजिए', L[24] + 2.6]], cap: ['Whose fault was it? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...FIRE], [L[1], ...GLOOM], [L[2], ...DAWN], [L[3], ...DAY], [L[4], ...GOLD], [L[6], ...FIRE], [L[8], ...DUSK], [L[9], ...GLOOM], [L[10], ...STORM], [L[12], ...FIRE], [L[13], ...NIGHT], [L[14], ...DUSK], [L[15], ...GOLD], [L[16], ...CTA], [L[17], ...DAWN], [L[18], ...NIGHT], [L[19], ...SUN], [L[20], ...GOLD], [L[21], ...DAY], [L[22], ...SUN], [L[23], ...DUSK], [L[24], ...CTA]];
const NS = '#e8bd92';
const Veena = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-210 60 L 230 -170" stroke="#8a4a1a" strokeWidth="26" strokeLinecap="round" /><path d="M-200 46 L 236 -182" stroke="#f4d35e" strokeWidth="4" /><circle cx="-190" cy="66" r="78" fill="#c8783a" stroke="#6a3a14" strokeWidth="7" /><circle cx="180" cy="-128" r="56" fill="#c8783a" stroke="#6a3a14" strokeWidth="7" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${20 + i * 46} ${-74 - i * 24} l 12 22`} stroke="#fbf2df" strokeWidth="7" />)}</g>;
const Nar = ({veena = 1, cry, t = 0, ...p}) => <g><Royal skin={NS} robe="#f4a03a" dhoti="#f4d35e" trim="#c43c3c" jata {...p} /><path d="M-58 -600 Q 0 -634 56 -606" stroke="#c43c3c" strokeWidth="12" strokeDasharray="6 8" fill="none" />{veena > 0 && <g transform="translate(20 -360)"><Veena s={0.9} /></g>}{cry && <Tears x={36} y={-580} t={t} />}</g>;
const Gandh = (p) => <g><Royal skin={NS} robe="#6a4ab0" dhoti="#f4d35e" trim="#f4d35e" crown="prince" {...p} /><g transform="translate(20 -360)"><Veena s={0.9} /></g></g>;
const Kid = ({c = '#8a6a4a', ...p}) => <Man skin={NS} c={c} d="#c8b89a" {...p} />;
const Br = ({angry = 0, ...p}) => <g>{angry > 0 && <g opacity={angry}><circle cy="-560" r="260" fill="#e8582a" opacity="0.35" /></g>}<Brahma4 {...p} />{angry > 0 && <g opacity={angry}><path d="M10 -616 L 46 -604" stroke="#7a1d12" strokeWidth="10" strokeLinecap="round" /><circle cx="29" cy="-595" r="7" fill="#c4241a" /></g>}</g>;
const Bolt = ({x, y, s = 1, o = 1, c = '#ffe08a'}) => <path opacity={o} transform={`translate(${x} ${y}) scale(${s})`} d="M-120 -40 L 20 -60 L -10 -10 L 130 -30 L -20 60 L 6 12Z" fill={c} stroke="#e8582a" strokeWidth="6" strokeLinejoin="round" />;
const Peepal = ({x = 540, s = 1}) => <g transform={`translate(${x} ${FLOOR}) scale(${s})`}><path d="M-60 0 Q -30 -200 -50 -460 L 50 -460 Q 30 -200 70 0Z" fill="#6a4a2a" />{[[0, -640, 230], [-200, -540, 160], [200, -550, 165], [-110, -740, 150], [120, -740, 150]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={i % 2 ? '#4a8a42' : '#3f7a3a'} />)}{Array.from({length: 16}, (_, i) => <path key={i} transform={`translate(${-270 + (i * i * 71 + i * 40) % 550} ${-770 + (i * i * 53 + i * 90) % 320}) scale(0.5)`} d="M0 60 Q -60 10 -40 -30 Q -20 -56 0 -30 Q 20 -56 40 -30 Q 60 10 0 60Z" fill="#7ab85a" />)}</g>;
const Notes = ({t, x = 540, y = 700}) => <g>{[0, 1, 2, 3].map((i) => { const k = (t * 0.5 + i / 4) % 1; return <g key={i} transform={`translate(${x + 60 * Math.sin(i * 3 + t) + i * 50} ${y - 240 * k})`} opacity={1 - k}><circle r="18" fill="#f5c542" /><path d="M16 0 V -70 q 30 6 34 34" stroke="#f5c542" strokeWidth="9" fill="none" /></g>; })}</g>;
const RedTemple = ({s = 1, t}) => <g transform={`scale(${s})`}><Temple t={t} c="#d8573a" /></g>;
const Sit2 = ({x, y = FLOOR, s = 1, flip, children, id}) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><defs><clipPath id={id}><rect x="-300" y="-900" width="600" height="700" /></clipPath></defs><g transform="translate(0 160)"><g clipPath={`url(#${id})`}>{children}</g></g><path d="M-150 0 Q -170 -70 -60 -80 H 60 Q 170 -70 150 0Z" fill="#c8a870" stroke="#8a6a3a" strokeWidth="5" /></g>;
const scenes = [
  ({t, k}) => <g><At x={280} s={1.25}><Nar arm={0.95} /></At><At x={830} s={1.15} flip><Br folded={1} /></At><Bolt x={590} y={800} s={1.0 + 0.1 * Math.sin(t * 20)} o={k(0, 0.4)} /></g>,
  ({t, k}) => <g><At x={540} s={1.3}><Br folded={0} /></At><g opacity={k(0.8, 1.3)}><g transform="translate(220 1390) scale(0.9)"><Plate full={0} /></g><g transform="translate(860 1390) scale(0.9)"><Plate full={0} /></g><g transform="translate(220 1330) scale(2.2)"><Cross /></g><g transform="translate(860 1330) scale(2.2)"><Cross /></g></g></g>,
  ({t, k}) => <g><Glow x={270} r={440} /><At x={260} s={1.25}><Br arm={0.8} /></At>{[600, 760, 920].map((x, i) => <At key={x} x={x} s={0.85} flip><Man skin={NS} c={['#8a6a4a', '#b07a3a', '#6a7a4a'][i]} d="#e0892f" folded={1} /></At>)}</g>,
  ({t, k}) => <g><g transform={`translate(760 ${FLOOR}) scale(1.0)`}><Peak x={0} y={0} s={1.4} c="#8aa0b8" /></g>{[0, 1, 2, 3].map((i) => <At key={i} x={170 + i * 170 + 190 * k(0, 3.5)} s={0.95 - i * 0.08} y={FLOOR - 8 * Math.abs(Math.sin(t * 6 + i))}><Kid c={['#e0892f', '#c8702a', '#e0a04a', '#b86a2a'][i]} d="#e0892f" /></At>)}</g>,
  ({t, k}) => <g><At x={230} s={0.95}><Br arm={0.3} /></At><At x={720} s={1.3} flip><Nar veena={0} arm={0.8} /></At><Bub x={680} y={455} text="नहीं, पिताजी" s={1.0} o={k(0.8, 1.2)} /></g>,
  ({t, k}) => <g><At x={330} s={1.2}><Nar veena={0} folded={1} /></At><g opacity={k(0.8, 1.4)}><Glow x={780} y={840} r={330} /><Medal id="n5" x={780} y={840} r={230}><g transform="translate(0 700) scale(1.15)"><Krishna /></g></Medal></g><g opacity={k(3.4, 3.9)} transform="translate(780 1270)"><path d="M-70 90 Q -90 -40 -30 -60 V -110 H 30 V -60 Q 90 -40 70 90Z" fill="#4a7a3a" stroke="#1e3a1a" strokeWidth="7" /><g transform="translate(0 20) scale(0.62)"><Skull /></g></g></g>,
  ({t, k}) => <g><Shake t={t} a={11}><g transform={`translate(520 ${FLOOR + 380}) scale(1.85)`}><Br angry={1} /></g></Shake></g>,
  ({t, k}) => <g><At x={250} s={1.2}><Br arm={1} angry={1} /></At><Bolt x={600} y={800} s={0.9} o={1 - k(2, 2.6)} /><g opacity={1 - k(3, 3.5)}><At x={860} s={1.05} flip><Nar veena={0} folded={1} /></At></g><g opacity={k(3, 3.6)}><At x={840} s={1.0} flip><Gandh /></At><Num x={820} y={600} n="50" s={0.9} /></g></g>,
  ({t, k}) => <g>{[120, 320, 760, 960].map((x, i) => <At key={x} x={x} s={0.92} flip={i > 1}><Royal skin="#e6b98f" robe={['#d8578a', '#2f8a5a', '#c43c3c', '#3a6ab0'][i]} dhoti="#f4d35e" crown="queen" braid arm={0.6} /></At>)}<At x={540} s={1.05}><Gandh /></At></g>,
  ({t, k}) => <g><g transform={`translate(270 ${FLOOR}) scale(1.5)`}><Hut /></g><At x={720} s={1.15}><Royal skin="#c89a72" robe="#8a7a6a" dhoti="#6a5a4a" trim="#a89a80" crown="veil" braid folded={1} /></At><g transform="translate(900 1400) scale(0.9)"><Baby /></g></g>,
  ({t, k}) => <g><g transform={`translate(500 ${FLOOR + 480}) scale(2.1)`}><Nar veena={0} t={t} cry folded={0} /><g transform="translate(0 0)"><path d="M14 -622 L 46 -632" stroke="#5a3a1a" strokeWidth="6" /></g></g></g>,
  ({t, k}) => <g><At x={300} s={1.25}><Nar veena={0} cry t={t} arm={0.6} /></At><At x={850} s={1.05} flip><Br angry={0.6} /></At><Bub x={430} y={455} text="मेरी ग़लती क्या थी?" s={0.95} o={k(0.6, 1)} /></g>,
  ({t, k}) => <g><At x={250} s={1.25}><Nar veena={0} arm={1} cry t={t} /></At><Bolt x={600} y={815} s={1.0 + 0.1 * Math.sin(t * 20)} o={k(0.4, 0.8)} /><At x={850} s={1.1} flip><Br folded={1} /></At><Num x={820} y={560} n="3 कल्प" s={0.7} o={k(2.2, 2.6)} /></g>,
  ({t, k}) => <g><g transform={`translate(540 960) rotate(${t * 20})`}>{Array.from({length: 40}, (_, i) => <circle key={i} cx={Math.cos(i * 0.6) * (60 + i * 10)} cy={Math.sin(i * 0.6) * (60 + i * 10)} r={4 + (i % 4) * 2} fill={i % 3 ? '#fff' : '#f5c542'} opacity="0.8" />)}</g><Num x={540} y={960} n="4 अरब+" s={1.35} o={k(0.6, 1)} /><Lbl x={540} y={1090} text="साल" s={1.8} o={k(1, 1.4)} /></g>,
  ({t, k}) => <g><At x={270} s={1.2} flip><Br angry={1} /></At><At x={820} s={1.2}><Nar veena={0} cry t={t} /></At><path d="M540 560 L 510 720 L 570 860 L 505 1020 L 565 1180 L 530 1440" stroke="#1d1124" strokeWidth="22" fill="none" strokeLinejoin="round" opacity={k(0.4, 1.2)} /></g>,
  ({t, k}) => <g><Glow r={600} /><At x={280} s={1.15}><Man c="#5a7a9a" hair="#c8c8c8" arm={0.5} /></At><At x={820} s={1.15} flip><Man c="#c8573a" arm={0.5} /></At><g transform={`translate(545 1050) rotate(${4 * Math.sin(t * 6)}) scale(1.1)`}><rect x="-95" y="-180" width="190" height="350" rx="28" fill="#1d1124" stroke="#f4d35e" strokeWidth="8" /><rect x="-78" y="-150" width="156" height="280" rx="8" fill="#e7f3dc" />{[[-60, -120, 100], [-30, -60, 100], [-60, 0, 90]].map(([a, b, w], i) => <rect key={i} x={a} y={b} width={w} height="40" rx="14" fill={i % 2 ? '#9ed88a' : '#fff'} />)}</g></g>,
  ({t, k}) => <g><Hall c="#4a3a8a" /><Notes t={t} x={600} y={620} /><At x={540} s={1.25}><Gandh /></At>{[220, 860].map((x, i) => <At key={x} x={x} s={0.9} flip={i > 0}><Royal skin="#e6b98f" robe={['#d8578a', '#2f8a5a'][i]} dhoti="#f4d35e" crown="queen" braid folded={1} /></At>)}</g>,
  ({t, k}) => <g><g transform={`translate(160 ${FLOOR}) scale(1.2)`}><Hut /></g><Sit2 id="n17a" x={620} s={1.0}><Rishi arm={0.5} /></Sit2><Sit2 id="n17b" x={900} s={0.95} flip><Rishi /></Sit2><At x={330} s={0.8}><Kid folded={1} /></At><g opacity={k(3.2, 3.8)}><Glow x={620} y={560} r={260} /><Lbl x={620} y={560} text="कृष्ण" s={1.7} c="#f5c542" /></g></g>,
  ({t, k}) => <g><g transform="translate(820 560)"><Moon r={80} /></g><Woods o={0.85} /><At x={330 + 200 * k(0, 4)} s={1.05}><Kid arm={0.2} /></At></g>,
  ({t, k}) => { const v = Math.min(k(1.8, 2.3), 1 - k(3.6, 4.1)); return <g><Peepal x={330} s={1.15} /><Sit2 id="n19" x={330} s={1.05}><g><Kid folded={0} />{v < 0.5 && <Shut skin={NS} />}</g></Sit2><g opacity={v}><Glow x={790} y={900} r={460} /><At x={790} s={1.25} flip><Vishnu t={t} arm={0.5} /></At></g><g opacity={k(4.2, 4.6)}><Bub x={700} y={620} text="इस जन्म में नहीं" s={0.95} /></g></g>; },
  ({t, k}) => <g><Glow r={640} /><g transform="translate(540 960)"><Halo r={430} t={t} o={0.7} /></g><At x={540} s={1.35} o={k(0, 0.6)}><Nar /></At></g>,
  ({t, k}) => <g><Cloud x={250} y={1330} s={1.8} t={t} /><Cloud x={800} y={1370} s={2.0} t={t} /><g transform={`translate(${20 * Math.sin(t * 1.5)} ${-14 * Math.abs(Math.sin(t * 2.5))})`}><At x={480} y={1330} s={1.2}><Nar arm={0.3} /></At></g><Cloud x={480} y={1370} s={2.2} t={t} /><Bub x={690} y={455} text="नारायण नारायण" s={1.0} o={k(0.8, 1.2)} /></g>,
  ({t, k}) => <g><g transform={`translate(660 ${FLOOR - 120})`}><RedTemple s={1.75} t={t} /></g><River t={t} y={1320} /><At x={210} y={1320} s={1.05}><Br /></At><g opacity={k(2.8, 3.2)}><Tag x={660} y={1240} text="पुष्कर" s={1.2} /></g></g>,
  ({t, k}) => <g><At x={290} s={1.2} flip><Br folded={0} /></At><At x={800} s={1.2}><Nar veena={0} /></At><Glow r={300} o={0.5} /></g>,
  ({t, k}) => <g><At x={240} s={0.62}><Br /></At><At x={830} s={0.62} flip><Nar /></At></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ynarad', bubble: {line: 15, text: 'ये ग्रुप में भेजिए', y: 400}, options: ['ब्रह्मा जी की', 'नारद की', 'दोनों की']});
const Thumb = () => (
  <Cover sky={FIRE} title="पिता को ही श्राप?" pill="नारद और ब्रह्मा">
    <At x={300} s={0.92}><Nar arm={0.95} veena={0} /></At><At x={800} s={0.92} flip><Brahma4 folded={1} /></At><Bolt x={560} y={985} s={0.8} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YNARAD" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YNARADThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
