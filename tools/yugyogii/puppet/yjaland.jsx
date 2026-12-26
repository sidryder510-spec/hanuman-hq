// YouTube cut yt-jalandhar (11 Jan 2027). Script: teams/yugyogii/episodes/yt-jalandhar/lines.json (Shiva Purana, Rudra Samhita, Yuddha Khanda 13-24). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Limb, Face, Shadow, Aura, Royal, Indra, Bow, Q, Medal, Cross, Sea, House, Lotus, Brahma, makeRemake, Cover} from './kit.jsx';
import TIMING from './yjaland.timing.json';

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
const Lakshmi = ({t = 0, coins = 1, ...p}) => (
  <g>
    <Royal skin="#e6b98f" robe="#c43c3c" dhoti="#c43c3c" trim="#f4d35e" crown="queen" {...p} />
    <g transform="translate(120 -430)"><Lotus s={0.45} /></g>
    {coins > 0 && Array.from({length: 5}, (_, i) => {
      const k = (t * 0.7 + i / 5) % 1;
      return <circle key={i} cx={-130 + 10 * Math.sin(i)} cy={-380 + 300 * k} r="16" fill="#f4c542" stroke="#b8860b" strokeWidth="3" opacity={coins * (1 - k)} />;
    })}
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
const King = ({c = '#2a5aa8', ...p}) => <Royal skin="#e6b98f" robe="#f4c542" dhoti={c} trim="#c43c3c" crown="king" {...p} />;
const Tears = ({x, y, t, o = 1}) => (
  <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 1.4 + i / 3) % 1; return <path key={i} transform={`translate(${x} ${y + 120 * k})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" opacity={1 - k} />; })}</g>
);
const Parvati = (p) => <Royal skin="#e6b98f" robe="#2f8a5a" dhoti="#c43c3c" trim="#f4d35e" crown="queen" braid {...p} />;
const Skull = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-60 0 Q -70 -90 0 -96 Q 70 -90 60 0 L 40 20 L 40 46 L -40 46 L -40 20Z" fill="#f2eee6" stroke="#8a8478" strokeWidth="5" />
    <ellipse cx="-24" cy="-20" rx="16" ry="20" fill="#2b1a10" /><ellipse cx="24" cy="-20" rx="16" ry="20" fill="#2b1a10" />
    <path d="M-4 10 L0 0 L4 10Z" fill="#2b1a10" /><path d="M-26 34 V 46 M-8 34 V 46 M10 34 V 46 M28 34 V 46" stroke="#8a8478" strokeWidth="4" />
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
const Hair = ({c = '#2b1a10', long}) => <g transform="translate(0 -585)">{long && <path d="M-50 -20 Q -84 40 -62 110 L -30 60Z" fill={c} />}<path d="M-60 8 Q -70 -70 0 -72 Q 52 -72 56 -26 Q 22 -48 -8 -36 Q -40 -22 -42 16Z" fill={c} /></g>;
const Man = ({skin = '#d9a77a', c = '#7a5a9a', d = '#f4f1e8', trim = '#f4d35e', hair = '#2b1a10', ...p}) => <g><Royal skin={skin} robe={c} dhoti={d} trim={trim} {...p} /><Hair c={hair} /></g>;
const Laugh = () => <path transform="translate(38 -566)" d="M-16 -4 Q 0 26 18 -8Z" fill="#7a1d12" stroke="#fff" strokeWidth="3" />;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Lie = ({x, y, s = 0.9, down, o = 1, children}) => <g opacity={o} transform={`translate(${x} ${y}) rotate(-90) scale(${down ? -s : s} ${s})`}>{children}</g>;
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['लक्ष्मी जी का भाई?', -0.5], ['असुरों का राजा!', 0.3]], ['Lakshmi had a brother who was ', {k: 'king of the asuras'}, '.']),
    B(1, P(1, 'लड़ने गए, वहीं रहने लगे'), ['Vishnu went to fight him, and then ', {k: 'began living in his house'}, '.']),
    B(2, P(2, 'शिव पुराण: जालंधर', 'आँख का तेज समुद्र में', 3.4), ["The Shiva Purana calls him Jalandhar. ", {k: "Mahadev's angry fire fell into the sea"}, '.']),
    B(3, P(3, 'तेज से बना बच्चा'), ['There it became a child, who cried so loud that ', {k: 'three worlds shook'}, '.']),
    B(4, P(4, 'ब्रह्मा जी की गर्दन पकड़ी'), ["Brahma came to see. The child ", {k: 'grabbed his neck'}, ' till tears came.']),
    B(5, P(5, 'आँसू यानी जल', 'नाम पड़ा जालंधर', 1.8), ['Tears are water, jal. So he was named ', {k: 'Jalandhar'}, '.']),
    B(6, P(6, 'दोनों समुद्र से निकले', 'तो हुए भाई-बहन', 2.4), ['Lakshmi too came from the sea. So they were ', {k: 'brother and sister'}, '.']),
    B(7, P(7, 'पिता के रत्न ले लिए'), ["Grown up, he learned the gods had churned the sea and ", {k: "taken his father's jewels"}, '.']),
    B(8, P(8, 'सामान लौटा दो'), ["He sent word to Indra: give back my father's things. ", {k: 'Indra refused'}, '.']),
    B(9, P(9, 'देवता हार गए'), ['Jalandhar beat the gods. ', {k: 'They ran to Vishnu'}, '.']),
    B(10, P(10, 'वो मेरा भाई है'), ['As Vishnu left, Lakshmi said: ', {k: 'he is my brother. Will you kill him'}, '?']),
    B(11, P(11, 'लड़ूँगा, पर मारूँगा नहीं'), ["Vishnu said: I'll fight him, but ", {k: "I won't kill him"}, '.']),
    B(12, P(12, 'धनुष, गदा, हाथापाई'), ['They fought for long: bows broke, maces swung, then ', {k: 'bare hands'}, '.']),
    B(13, P(13, 'माँगो, क्या चाहिए?'), ['At last Vishnu stopped: how well you fight! ', {k: 'Ask, what do you want'}, '?']),
    B(14, P(14, 'जीजाजी, मेरे घर चलिए'), ['Jalandhar: brother-in-law, ', {k: 'bring my sister and live at my home'}, '.']),
    B(15, P(15, 'विष्णु जी मान गए'), ['Vishnu agreed, and went to his city ', {k: 'with Lakshmi'}, '.']),
    B(16, P(16, 'ये उसे भेजिए', 'जिसकी जीजा से जमती है', 1.6), ['Someone who gets on well with their jijaji? ', {k: 'Send them this'}, '.']),
    B(17, P(17, 'मदद करने वाले ही मेहमान!'), ['The gods were worried. The one they called for help was ', {k: "their enemy's guest"}, '.']),
    B(18, P(18, 'न कोई बीमार, न ग़रीब'), ['He did rule well: no one in his kingdom was ', {k: 'sick or poor'}, '.']),
    B(19, P(19, 'फिर लालच आया', 'पार्वती मुझे दे दो', 2.4), ['Then came greed. He sent word to Mahadev: ', {k: 'give me Parvati'}, '.']),
    B(20, P(20, 'महादेव के चक्र से मारा गया'), ["Born of Mahadev's fire, he was killed by ", {k: "Mahadev's own chakra"}, '.']),
    B(21, P(21, 'तेज लौट गया महादेव में'), ['And his fire went back where it came from: ', {k: 'into Mahadev'}, '.']),
    B(22, P(22, 'रिश्ते से भगवान आए', 'लालच से सब गया', 2.2), ['A bond brought God home, greed lost it all. ', {k: 'Tell your brothers and sisters'}, '.']),
    {t: L[23], e: DUR + 1, pills: [['कमेंट कीजिए', L[23] + 0.2], ['सब्सक्राइब कीजिए', L[23] + 3]], cap: ["Was it right for Vishnu to live in an asura's house? ", {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...SEA], [L[1], ...DUSK], [L[2], ...FIRE], [L[3], ...STORM], [L[4], ...SEA], [L[5], ...DAWN], [L[6], ...GOLD], [L[7], ...SEA], [L[8], ...DUSK], [L[9], ...FIRE], [L[10], ...DAWN], [L[12], ...FIRE], [L[13], ...GOLD], [L[14], ...DAY], [L[15], ...SUN], [L[16], ...GOLD], [L[17], ...GLOOM], [L[18], ...DAY], [L[19], ...STORM], [L[20], ...FIRE], [L[21], ...NIGHT], [L[22], ...DAWN], [L[23], ...CTA]];
const JS = '#5aa08e';
const Jal = ({laugh, ...p}) => <g><path d="M-54 -640 Q -120 -668 -112 -744 Q -80 -704 -40 -690 M54 -640 Q 120 -668 112 -744 Q 80 -704 40 -690" fill="#f4d35e" stroke="#b8860b" strokeWidth="5" /><Royal skin={JS} robe="#7a1d3a" dhoti="#1e3a5a" trim="#f4d35e" crown="king" beard="dark" {...p} />{[-452, -424].map((y) => <path key={y} d={`M-40 ${y} q 12 14 24 0 q 12 14 24 0 q 12 14 24 0`} stroke="#f4d35e" strokeWidth="4" fill="none" opacity="0.7" />)}{laugh && <Laugh />}</g>;
const JBaby = ({s = 1, cry = 0, t = 0}) => <g transform={`scale(${s})`}><ellipse cx="0" cy="-70" rx="86" ry="78" fill="#7a1d3a" /><Limb x={-60} y={-100} len={100} w={34} rot={cry ? 140 + 12 * Math.sin(t * 9) : 60} color={JS} /><Limb x={60} y={-100} len={100} w={34} rot={cry ? -140 - 12 * Math.sin(t * 9) : -100} color={JS} /><g transform="translate(0 -200)"><circle r="92" fill={JS} /><path d="M-60 -70 Q 0 -140 60 -70 Q 0 -94 -60 -70Z" fill="#1c1218" />{cry ? <g><path d="M-52 -14 l 34 12 M52 -14 l -34 12" stroke="#1c1218" strokeWidth="9" strokeLinecap="round" /><ellipse cy="42" rx="32" ry={24 + 6 * Math.sin(t * 12)} fill="#7a1d12" /><Tears x={-40} y={10} t={t} /><Tears x={40} y={10} t={t + 0.3} /></g> : <g><circle cx="-32" cy="-6" r="13" fill="#1c1218" /><circle cx="32" cy="-6" r="13" fill="#1c1218" /><path d="M-24 36 q 24 22 48 0" stroke="#7a1d12" strokeWidth="8" fill="none" strokeLinecap="round" /></g>}</g></g>;
const Gem = ({x, y, s = 1, c = '#e8582a', t = 0}) => <g transform={`translate(${x} ${y + 8 * Math.sin(t * 2 + x)}) scale(${s})`}><circle r="90" fill="url(#aura)" /><path d="M-46 -20 L -24 -48 H 24 L 46 -20 L 0 46Z" fill={c} stroke="#fff" strokeWidth="5" /><path d="M-46 -20 H 46 M-14 -20 L 0 46 L 14 -20" stroke="#fff" strokeWidth="3" fill="none" opacity="0.7" /></g>;
const Gada = ({x, y, rot = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x="-11" y="-20" width="22" height="260" rx="10" fill="#b8860b" /><circle cy="-60" r="74" fill="#f4c542" stroke="#b8860b" strokeWidth="8" /><circle cy="-146" r="18" fill="#c43c3c" /></g>;
const Fort = ({x, s = 1, t}) => <g transform={`translate(${x} ${FLOOR}) scale(${s})`}><House w={230} h={260} palace t={t} c="#c8a0b0" /></g>;
const Beam = ({x1, y1, x2, y2, w = 46, o = 1}) => <g opacity={o}><path d={`M${x1} ${y1} L ${x2 - w} ${y2} L ${x2 + w} ${y2}Z`} fill="#ffcf5a" opacity="0.85" /><path d={`M${x1} ${y1} L ${x2 - w / 3} ${y2} L ${x2 + w / 3} ${y2}Z`} fill="#fff6d0" /></g>;
const scenes = [
  ({t, k}) => <g><Sea t={t} y={1230} /><Glow x={300} r={420} /><At x={290} s={1.25}><Lakshmi t={t} coins={0} arm={0.4} /></At><At x={800} s={1.4} flip><Jal arm={0.3} /></At></g>,
  ({t, k}) => <g><Fort x={560} s={2.2} t={t} /><g opacity={1 - k(2, 2.5)}><At x={230} s={1.15}><Vishnu t={t} arm={0.9} /></At><At x={860} s={1.15} flip><Jal arm={0.9} /></At></g><g opacity={k(2.1, 2.7)}><At x={250} s={1.05}><Vishnu t={t} chakra={0} /></At><At x={480} s={1.0}><Lakshmi t={t} coins={0} /></At><At x={850} s={1.15} flip><Jal folded={1} /></At></g></g>,
  ({t, k}) => <g><g transform={`translate(330 ${FLOOR + 260}) scale(1.75)`}><Shiva t={t} arm={0.2} /></g><g opacity={k(2.8, 3.2)}><circle cx="389" cy="614" r="26" fill="#fff6d0" /><Beam x1={392} y1={616} x2={860} y2={1330} /></g><Sea t={t} y={1330} /><g opacity={k(3.4, 4)}><circle cx="860" cy="1330" r="170" fill="url(#aura)" /></g></g>,
  ({t, k}) => <g><Shake t={t} a={9 * k(1.6, 2)}><Glow x={540} y={1060} r={480} /><g transform="translate(540 1330)"><JBaby s={2.1} cry={1} t={t} /></g></Shake><Sea t={t} y={1290} /></g>,
  ({t, k}) => <g><Shake t={t} a={5}><At x={590} s={1.35}><Brahma4 /></At><g transform={`translate(330 ${FLOOR - 270})`}><JBaby s={1.05} t={t} /></g><path d="M400 940 Q 470 850 580 750" stroke={JS} strokeWidth="44" strokeLinecap="round" /><circle cx="590" cy="742" r="34" fill={JS} /><Tears x={625} y={655} t={t} o={k(2.8, 3.3)} /></Shake><Sea t={t} y={1390} /></g>,
  ({t, k}) => <g><g transform={`translate(540 ${880})`}><circle r="280" fill="url(#aura)" /><path d="M0 -230 Q 160 20 0 130 Q -160 20 0 -230Z" fill="#7ec8f0" stroke="#2a6a9a" strokeWidth="9" /><g opacity={k(1.6, 2.2)} transform="translate(0 90) scale(0.62)"><JBaby t={t} /></g></g><Tag x={540} y={1190} text="जल से जालंधर" s={1.3} o={k(1.8, 2.3)} /></g>,
  ({t, k}) => <g><Glow r={560} /><g transform="translate(300 1300) scale(1.9)"><Lotus /></g><At x={300} y={1300} s={1.05}><Lakshmi t={t} /></At><g opacity={k(1.6, 2.2)}><At x={790} y={1330} s={1.2} flip><Jal arm={0.6} /></At></g><Sea t={t} y={1290} /></g>,
  ({t, k}) => <g><Sea t={t} y={1240} /><At x={280} s={1.2}><Jal folded={0} /></At>{[[620, 640, '#e8582a'], [800, 560, '#4fa86a'], [930, 720, '#4a7ad8'], [700, 850, '#e8c24a'], [880, 960, '#d86ab0']].map(([x, y, c], i) => <g key={x} opacity={k(1.4 + i * 0.35, 1.8 + i * 0.35)}><Gem x={x} y={y} c={c} s={1.35} t={t} /></g>)}</g>,
  ({t, k}) => <g><At x={250} s={1.25}><Jal arm={0.9} /></At><At x={840} s={1.2} flip><Indra arm={0.1} /></At><Bub x={360} y={455} text="सामान लौटा दो" s={0.95} o={k(1.2, 1.6)} /><Bub x={820} y={500} text="नहीं!" spiky s={0.85} o={k(3.6, 3.9)} /></g>,
  ({t, k}) => <g><At x={250} s={1.35}><Jal arm={1} laugh /></At>{[600, 780, 950].map((x, i) => <At key={x} x={x + 130 * k(0.6, 4)} y={FLOOR - 12 * Math.abs(Math.sin(t * 8 + i))} s={0.9 - i * 0.06}>{i === 0 ? <Indra arm={0.6} /> : <King c={['', '#2f8a5a', '#8a5a2a'][i]} arm={0.6} />}</At>)}</g>,
  ({t, k}) => <g><At x={320} s={1.25}><Vishnu t={t} arm={0.2} /></At><At x={800} s={1.2} flip><Lakshmi t={t} coins={0} folded={1} /></At><Bub x={660} y={460} text="वो मेरा भाई है" s={1.0} tail={1} o={k(1.8, 2.2)} /></g>,
  ({t, k}) => <g><Glow r={560} /><At x={540} s={1.35}><Vishnu t={t} arm={0.4} chakra={0} /></At><g transform="translate(250 760) scale(1)"><Gada x={0} y={0} rot={-20} s={0.9} /></g><g opacity={k(2, 2.4)}><g transform="translate(880 830) scale(0.8)"><Skull /></g><g transform="translate(880 810) scale(3.4)"><Cross /></g></g></g>,
  ({t, k}) => { const a = k(1.4, 1.7), b = k(3.0, 3.3); return <g><Shake t={t} a={7}><At x={300 + 60 * b} s={1.2}><Vishnu t={t} chakra={0} arm={0.9} /></At><At x={800 - 60 * b} s={1.2} flip><Jal arm={0.9} /></At><g opacity={1 - a}><g transform="translate(540 820) rotate(35)"><Bow x={0} y={0} s={1.2} /></g><g transform="translate(600 820) rotate(-40)"><Bow x={0} y={0} s={1.2} /></g></g><g opacity={a * (1 - b)}><Gada x={520} y={760} rot={40 + 14 * Math.sin(t * 9)} s={0.9} /><Gada x={600} y={760} rot={-40 - 14 * Math.sin(t * 9)} s={0.9} /></g></Shake><Bub x={550} y={530} text="धड़ाम!" spiky s={0.9} o={k(0.3, 0.6)} /></g>; },
  ({t, k}) => <g><Glow r={600} /><At x={330} s={1.3}><Vishnu t={t} chakra={0} arm={0.7} /></At><At x={820} s={1.2} flip><Jal folded={1} /></At><Bub x={450} y={455} text="क्या ख़ूब लड़ते हो!" s={0.95} o={k(1.2, 1.6)} /></g>,
  ({t, k}) => <g><At x={250} s={1.1}><Vishnu t={t} chakra={0} /></At><At x={740} s={1.35} flip><Jal folded={1} laugh /></At><Bub x={560} y={455} text="जीजाजी, घर चलिए" s={1.0} tail={1} o={k(0.6, 1)} /></g>,
  ({t, k}) => <g><Fort x={810} s={2.4} t={t} /><g transform={`translate(${100 * k(0, 3)} 0)`}><At x={190} s={1.15}><Vishnu t={t} chakra={0} /></At><At x={430} s={1.05}><Lakshmi t={t} /></At></g></g>,
  ({t, k}) => <g><Glow r={600} /><At x={330} s={1.2}><Man c="#3a6a9a" arm={0.7} /><Laugh /></At><At x={760} s={1.2} flip><Man c="#c8573a" hair="#1c1218" arm={0.7} /><Laugh /></At></g>,
  ({t, k}) => <g>{[[170, 0.95], [430, 1.1]].map(([x, s], i) => <At key={x} x={x} s={s}>{i ? <Indra folded={1} /> : <King c="#2f8a5a" folded={1} />}</At>)}<Fort x={850} s={1.9} t={t} /><g transform="translate(300 560)"><Q t={t} s={1} /></g><Medal id="j17" x={850} y={730} r={170}><g transform="translate(-10 560) scale(1.0)"><Vishnu chakra={0} t={t} /></g></Medal></g>,
  ({t, k}) => <g><At x={300} s={1.3}><Jal arm={0.4} /></At>{[[640, '#6a9e5a'], [800, '#c8783a'], [960, '#5a7ab0']].map(([x, c], i) => <At key={x} x={x} s={0.85} y={FLOOR - 16 * Math.abs(Math.sin(t * 4 + i))} flip><Man c={c} arm={0.7} /><Laugh /></At>)}</g>,
  ({t, k}) => <g><At x={270} s={1.3}><Jal arm={1} /></At><g opacity={k(1.8, 2.4)}><At x={910} s={1.05} flip><Parvati /></At><At x={700} s={1.2} flip><Shiva t={t} /></At></g><Bub x={380} y={455} text="पार्वती मुझे दे दो" s={0.9} o={k(3.6, 4)} /></g>,
  ({t, k}) => { const a = k(1.8, 3.2); return <g><At x={250} s={1.3}><Shiva t={t} arm={1} /></At><g opacity={1 - 0.7 * k(3.2, 3.9)} transform={`translate(860 ${FLOOR}) rotate(${70 * k(3.2, 3.9)})`}><g transform="scale(-1.2 1.2)"><Shadow><Jal folded={0} /></Shadow></g></g><g transform={`translate(${590 + 270 * a} ${800})`}><Chakra t={t * 2} r={90} /></g></g>; },
  ({t, k}) => <g><At x={300} s={1.4}><Shiva t={t} arm={0.6} /></At><Glow x={300} y={760} r={420} o={k(2, 3)} />{Array.from({length: 14}, (_, i) => { const q = (t * 0.6 + i / 14) % 1; return <circle key={i} cx={930 - 560 * q} cy={1330 - 560 * q + 60 * Math.sin(i * 2 + q * 5)} r={20 - 10 * q} fill="#ffcf5a" opacity={0.9 * (1 - q * 0.5)} />; })}<Lie x={1050} y={1390} s={0.55} o={0.5}><Jal /></Lie></g>,
  ({t, k}) => <g><g opacity={1 - 0.75 * k(1.8, 2.4)}><At x={250} s={1.1}><Vishnu t={t} chakra={0} /></At><At x={480} s={1.0}><Lakshmi t={t} coins={0} /></At></g><At x={830} s={1.2} flip><Jal folded={1} /></At></g>,
  ({t, k}) => <g><At x={250} s={0.62}><Vishnu t={t} chakra={0} /></At><At x={830} s={0.62} flip><Jal /></At></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'yjaland', bubble: {line: 16, text: 'ये उसे भेजिए', y: 400}, options: ['हाँ, वचन दिया था', 'नहीं', 'पता नहीं']});
const Thumb = () => (
  <Cover sky={SEA} title="लक्ष्मी जी का भाई?" pill="असुर जालंधर">
    <At x={310} s={0.95}><Lakshmi t={0.3} coins={0} /></At><At x={780} s={1.0} flip><Jal arm={0.3} /></At>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YJALAND" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YJALANDThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
