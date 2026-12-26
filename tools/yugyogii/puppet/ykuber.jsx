// YouTube cut yt-kuber (7 Jan 2027). Script: teams/yugyogii/episodes/yt-kuber/lines.json (Shiva Purana, Rudra Samhita, Srishti Khanda 17-20). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Shadow, Aura, Royal, Rishi, Lady, Common, Q, Book, Medal, Peak, House, Temple, makeRemake, Cover} from './kit.jsx';
import TIMING from './ykuber.timing.json';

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
const King = ({c = '#2a5aa8', ...p}) => <Royal skin="#e6b98f" robe="#f4c542" dhoti={c} trim="#c43c3c" crown="king" {...p} />;
const Diya = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cy="-60" rx="60" ry="90" fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-80 * (1 + 0.06 * Math.sin(t * 10))} Q 24 -28 0 -14 Q -24 -28 0 ${-80 * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" />
    <path d="M-70 -20 Q 0 44 70 -20Z" fill="#b5652a" /><path d="M-70 -20 H 70" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);
const Linga = ({s = 1, leaves = 0, glow = 0}) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <circle cy="-150" r="260" fill="url(#aura)" opacity={glow} />}
    <path d="M-170 -40 Q -170 -90 0 -90 Q 170 -90 170 -40 L 250 -60 L 260 -30 L 170 -10 Q 160 20 0 20 Q -170 20 -170 -40Z" fill="#4a4a5a" stroke="#2a2a3a" strokeWidth="5" />
    <path d="M-80 -80 V -250 Q -80 -330 0 -330 Q 80 -330 80 -250 V -80Z" fill="#3a3a4a" stroke="#1e1e2a" strokeWidth="5" />
    {[-250, -225, -200].map((y) => <path key={y} d={`M-56 ${y} Q 0 ${y - 14} 56 ${y}`} stroke="#f2eee6" strokeWidth="8" fill="none" strokeLinecap="round" />)}
    <circle cx="0" cy="-212" r="10" fill="#c43c3c" />
    {leaves > 0 && <g opacity={leaves} transform="translate(0 -330)">{[-40, 0, 40].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 Q -26 -50 0 -90 Q 26 -50 0 0Z" fill="#4f9a45" stroke="#2f6a2a" strokeWidth="3" />)}</g>}
  </g>
);
const Tears = ({x, y, t, o = 1}) => (
  <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 1.4 + i / 3) % 1; return <path key={i} transform={`translate(${x} ${y + 120 * k})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" opacity={1 - k} />; })}</g>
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
const Shut = ({skin = '#e6b98f'}) => <g transform="translate(26 -594)"><ellipse rx="17" ry="11" fill={skin} /><path d="M-13 2 q 13 9 26 0" stroke="#2b1a10" strokeWidth="5" fill="none" strokeLinecap="round" /></g>;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Lie = ({x, y, s = 0.9, down, o = 1, children}) => <g opacity={o} transform={`translate(${x} ${y}) rotate(-90) scale(${down ? -s : s} ${s})`}>{children}</g>;
const Hall = ({c = '#7a3a4a', gold = '#d9a441'}) => <g>{[70, 1010].map((x) => <g key={x}><rect x={x - 46} y="420" width="92" height="1020" fill={c} stroke="#00000033" strokeWidth="4" /><rect x={x - 64} y="400" width="128" height="50" rx="10" fill={gold} /><rect x={x - 64} y="1396" width="128" height="44" rx="8" fill={gold} />{[600, 900, 1200].map((y) => <rect key={y} x={x - 46} y={y} width="92" height="20" fill={gold} opacity="0.8" />)}</g>)}<path d="M24 420 Q 540 250 1056 420" stroke={gold} strokeWidth="26" fill="none" /></g>;
const Coins = ({x = 540, y = 1440, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({length: 26}, (_, i) => { const r = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2), c = i - r * (r + 1) / 2; return <circle key={i} cx={(c - r / 2) * 62} cy={-190 + r * 30} r="34" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />; })}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['कुबेर पहले चोर थे?', -0.5], ['मंदिर में चोरी', 0.3]], ['Kubera, god of wealth, once crept into a temple ', {k: 'to steal'}, '.']),
    B(1, P(1, 'पकड़े गए, मारे गए', 'आज सारे ख़ज़ाने उनके', 2.2), ['He was caught and killed. Yet today ', {k: 'all treasures are his'}, '.']),
    B(2, P(2, 'नाम था गुणनिधि', 'शिव पुराण', 1.8), ['Then his name was Gunanidhi: a scholar father, ', {k: 'a gambler son'}, '.']),
    B(3, P(3, 'जुए में सब हारा', 'माँ छिपाती रही', 3), ['He gambled away things from home. ', {k: 'His mother hid it'}, ' from his father.']),
    B(4, P(4, 'अपनी ही अँगूठी!'), ['One day his father saw ', {k: 'his own ring'}, " on a gambler's hand."]),
    B(5, P(5, 'घर छोड़कर भागा'), ['The truth was out, and Gunanidhi ', {k: 'ran away from home'}, '.']),
    B(6, P(6, 'दिन भर भूखा'), ['Not a morsel all day. By evening, ', {k: 'the smell of food'}, ' from somewhere.']),
    B(7, P(7, 'उस दिन शिवरात्रि थी'), ['It was Shivratri. He sat at the temple door ', {k: 'watching the puja'}, ' till all slept.']),
    B(8, P(8, 'दीया बुझने को था'), ['He tiptoed in. The lamp was dying; ', {k: 'he could not see the food'}, '.']),
    B(9, P(9, 'कपड़ा फाड़कर बत्ती'), ['So he tore his cloth into a wick, and ', {k: 'the lamp burned again'}, '.']),
    B(10, P(10, 'रोशनी शिवलिंग पर पड़ी'), ['He only wanted food. But ', {k: 'the light fell on the Shivling'}, ' too.']),
    B(11, P(11, 'पकड़ो! पकड़ो!'), ['Running with the food, he ', {k: 'stepped on a sleeping man'}, '. Catch him!']),
    B(12, P(12, 'वहीं मारा गया'), ['The guards caught him, and ', {k: 'he was killed right there'}, '.']),
    B(13, P(13, 'यमदूत आ पहुँचे'), ["Yama's messengers came. ", {k: 'A thief and a gambler'}, ': what was there to think about?']),
    B(14, P(14, 'शिव के गण आ गए'), ["Then Shiva's attendants came: ", {k: 'we will take him'}, '.']),
    B(15, P(15, 'भूखा रहा, दीया जलाया'), ['He fasted, watched the Shivratri puja, and ', {k: 'lit a lamp before Mahadev'}, '.']),
    B(16, P(16, 'ये उसे भेजिए', 'जो रोज़ दीया जलाता है', 1.6), ['Who lights the lamp at your home? ', {k: 'Share this with them'}, '.']),
    B(17, P(17, 'यमदूत ख़ाली हाथ लौटे'), ["Yama's messengers went back ", {k: 'empty-handed'}, '.']),
    B(18, P(18, 'कलिंग का राजा दम'), ['Next birth: king Dama of Kalinga, with ', {k: 'just one obsession'}, '.']),
    B(19, P(19, 'हर शिव मंदिर में दीया'), ['A lamp must burn in ', {k: 'every Shiva temple'}, ' of my kingdom.']),
    B(20, P(20, 'काशी में कठोर तप'), ['In another birth he did such penance in Kashi that only ', {k: 'skin and bone'}, ' remained.']),
    B(21, P(21, 'सारे ख़ज़ाने सौंप दिए', 'नाम पड़ा कुबेर', 3.2), ['Mahadev gave him all the treasures. From then he was ', {k: 'Kubera'}, '.']),
    B(22, P(22, 'महादेव के दोस्त'), ['Mahadev called him a friend and ', {k: 'came to live near him, on Kailash'}, '.']),
    B(23, P(23, 'एक दीया भी गिना', 'शिव भक्तों को सुनाइए', 2.6), ['Mahadev counted even ', {k: "a hungry thief's one lamp"}, '. Tell a Shiva devotee.']),
    {t: L[24], e: DUR + 1, pills: [['कमेंट कीजिए', L[24] + 0.2], ['सब्सक्राइब कीजिए', L[24] + 3]], cap: ['When do you light a lamp? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...NIGHT], [L[1], ...GOLD], [L[2], ...DAWN], [L[4], ...DAY], [L[5], ...STORM], [L[6], ...DUSK], [L[7], ...NIGHT], [L[9], ...DUSK], [L[11], ...NIGHT], [L[12], ...FIRE], [L[13], ...GLOOM], [L[14], ...SUN], [L[16], ...GOLD], [L[17], ...STORM], [L[18], ...DAY], [L[19], ...DUSK], [L[20], ...DAWN], [L[21], ...GOLD], [L[22], ...SEA], [L[23], ...SUN], [L[24], ...CTA]];
const Guni = (p) => <Man skin="#d9a77a" c="#7a5a9a" d="#c8b89a" {...p} />;
const Kuber = ({t = 0, ...p}) => <g transform="scale(1.18 1)"><King c="#2f8a5a" {...p} /><path d="M-52 -520 Q 0 -440 52 -520" stroke="#fbe6b4" strokeWidth="14" strokeDasharray="4 12" strokeLinecap="round" fill="none" /></g>;
const Sanctum = ({lit = 1, t, s = 1}) => <g><rect x="-40" y="-40" width="1160" height="1480" fill="#1a1020" opacity={0.75 - 0.35 * lit} /><path d="M70 1440 V 760 Q 540 260 1010 760 V 1440" fill="none" stroke="#8a5a2a" strokeWidth="44" /><path d="M70 1440 V 760 Q 540 260 1010 760 V 1440" fill="none" stroke="#d9a441" strokeWidth="6" /></g>;
const Ring = ({s = 1}) => <g transform={`scale(${s})`}><circle r="60" fill="none" stroke="#f4c542" strokeWidth="22" /><circle cy="-76" r="34" fill="#c43c3c" stroke="#fbe6b4" strokeWidth="6" /></g>;
const Dice = ({x, y, s = 1, rot = 0, n = 5}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x="-50" y="-50" width="100" height="100" rx="18" fill="#fbf2df" stroke="#7a1d12" strokeWidth="6" />{[[-24, -24], [24, 24], [0, 0], [24, -24], [-24, 24]].slice(0, n).map(([a, b]) => <circle key={a + '' + b} cx={a} cy={b} r="9" fill="#7a1d12" />)}</g>;
const Yamdoot = (p) => <g><path d="M-44 -630 Q -110 -680 -80 -750 M44 -630 Q 110 -680 80 -750" stroke="#e8dcc0" strokeWidth="22" fill="none" strokeLinecap="round" /><Royal skin="#4a4a5a" robe="#1c1a22" dhoti="#8a1c14" trim="#c43c3c" beard="dark" {...p} /><circle cx="29" cy="-595" r="7" fill="#e8582a" /><path d="M-60 -600 Q 0 -668 60 -600 L 50 -630 Q 0 -676 -50 -630Z" fill="#1c1a22" /></g>;
const Noose = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 Q 40 90 0 150" stroke="#c8a060" strokeWidth="12" fill="none" /><ellipse cy="200" rx="46" ry="56" fill="none" stroke="#c8a060" strokeWidth="12" /></g>;
const Gana = ({t = 0, ...p}) => <g><Royal skin="#b9794a" robe="#e8892f" dhoti="#e8892f" trim="#f4d35e" jata {...p} /><g transform="translate(-140 0)"><Trident s={1.4} /></g></g>;
const Guard = (p) => <g><Royal skin="#b07a52" robe="#8a2a2a" dhoti="#3a2a3a" trim="#c9a24a" beard="dark" {...p} /><path d="M-60 -596 Q -62 -668 0 -668 Q 62 -668 60 -596Z" fill="#c43c3c" stroke="#7a1d12" strokeWidth="5" /></g>;
const Smell = ({t, x, y}) => <g>{[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <path key={i} transform={`translate(${x - 300 * k} ${y - 60 * i})`} d="M0 0 q -30 -30 -60 0 q -30 30 -60 0 q -30 -30 -60 0" stroke="#fff1c8" strokeWidth="12" fill="none" strokeLinecap="round" opacity={0.9 * (1 - k)} />; })}</g>;
const Skinny = (p) => <g transform="scale(0.72 1)"><Royal skin="#c89a72" robe="#c89a72" dhoti="#e0892f" trim="#c0602d" beard jata folded={1} {...p} />{[-470, -440, -410, -380].map((y) => <path key={y} d={`M-50 ${y} Q 0 ${y + 16} 50 ${y}`} stroke="#8a5a3a" strokeWidth="6" fill="none" />)}</g>;
const LingaBig = ({x = 540, s = 1.6, glow = 0, leaves = 1}) => <g transform={`translate(${x} ${FLOOR}) scale(${s})`}><Linga glow={glow} leaves={leaves} /></g>;
const Thali = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><Plate />{[-60, 0, 60].map((d) => <circle key={d} cx={d} cy="-46" r="34" fill="#e8a23a" stroke="#a8621a" strokeWidth="5" />)}<circle cx="-30" cy="-92" r="34" fill="#f0b04a" stroke="#a8621a" strokeWidth="5" /><circle cx="32" cy="-92" r="34" fill="#f0b04a" stroke="#a8621a" strokeWidth="5" /></g>;
const scenes = [
  ({t, k}) => <g><Sanctum lit={0.6} t={t} /><LingaBig x={800} s={1.35} glow={0.6} /><At x={330 + 40 * k(0, 3)} s={1.35}><Guni arm={0.8} /></At><Thali x={680} y={890} s={0.9} /></g>,
  ({t, k}) => <g><g opacity={1 - k(1.8, 2.4)}><At x={280} s={1.1}><Guard arm={0.8} /></At><At x={680} s={1.2}><Guni folded={1} /></At></g><g opacity={k(1.9, 2.6)}><Glow r={620} /><Coins x={250} s={1.5} /><Coins x={850} s={1.5} /><At x={540} s={1.3}><Kuber /></At></g></g>,
  ({t, k}) => <g><At x={250} s={1.15}><Rishi arm={0.2} /></At><g transform="translate(410 800)"><Book /></g><g opacity={k(2.6, 3.2)}><At x={760} s={1.2} flip><Guni arm={0.7} /></At><Dice x={520} y={1060} s={1.1} rot={t * 120} /><Dice x={600} y={1210} s={0.9} rot={-t * 90} n={3} /></g></g>,
  ({t, k}) => <g><g opacity={1 - 0.0 * k(3, 3.4)}><At x={250 - 40 * k(0, 2)} s={1.1} flip><Guni arm={0.6} /></At><g transform={`translate(110 ${900}) scale(0.9)`}><path d="M-60 -60 Q -80 60 0 70 Q 80 60 60 -60 Q 40 -84 0 -84 Q -40 -84 -60 -60Z" fill="#d8a03a" stroke="#8a5a1a" strokeWidth="7" /></g></g><g opacity={k(2.6, 3.1)}><At x={570} s={1.05}><Lady folded={1} /></At><At x={900} s={1.05}><Rishi /></At><Bub x={600} y={520} text="कुछ नहीं हुआ" s={0.85} o={k(3.2, 3.6)} /></g></g>,
  ({t, k}) => <g><At x={250} s={1.15}><Rishi arm={0.9} /></At><At x={860} s={1.1} flip><Man c="#2f6a4a" d="#8a5a2a" arm={0.9} /></At><g transform={`translate(560 760) scale(${1.1 + 0.9 * k(0.8, 1.6)})`}><circle r="170" fill="url(#aura)" /><Ring /></g></g>,
  ({t, k}) => <g><g transform={`translate(250 ${FLOOR}) scale(2.3)`}><House w={230} h={260} t={t} /></g><g transform={`translate(${500 + 330 * k(0, 4)} ${-14 * Math.abs(Math.sin(t * 7))})`}><At x={0} s={1.15} rot={8}><Guni arm={0.7} /></At></g></g>,
  ({t, k}) => <g><At x={300} s={1.3}><Guni arm={0.15} /></At><Tears x={345} y={690} t={t} o={0} /><g opacity={k(2.6, 3.2)}><g transform={`translate(880 ${FLOOR}) scale(1.3)`}><Temple t={t} /></g><Smell t={t} x={760} y={860} /></g></g>,
  ({t, k}) => <g><g transform={`translate(660 ${FLOOR}) scale(2.0)`}><Temple t={t} /></g><g transform={`translate(660 ${FLOOR - 4}) scale(0.62)`}><Linga glow={1} leaves={1} /></g><At x={210} s={1.1}><Guni folded={0} /></At>{[820, 960].map((x, i) => <At key={x} x={x} s={0.62} flip><Common c={i ? '#c8783a' : '#6a9e5a'} folded={1} /></At>)}</g>,
  ({t, k}) => <g><Sanctum lit={0.15} t={t} /><LingaBig x={800} s={1.3} leaves={0} /><g transform="translate(560 1420)"><Diya t={t} s={0.8} /></g><At x={200 + 120 * k(0, 3)} s={1.25} rot={4}><Guni arm={0.5} /></At><g transform={`translate(${430 + 40 * k(0, 3)} 560)`} opacity={k(2.4, 2.9)}><Q t={t} s={1} /></g></g>,
  ({t, k}) => <g><Sanctum lit={k(2.4, 3)} t={t} /><circle cx="600" cy="1020" r="460" fill="url(#aura)" opacity={0.3 + 0.7 * k(2.4, 3)} /><At x={290} s={1.25}><Guni arm={0.8} /></At><path d={`M${600 - 40} 830 q 30 60 10 130 l 34 -8 q 14 -70 -6 -126Z`} fill="#c8b89a" stroke="#8a7a5a" strokeWidth="5" opacity={1 - k(1.8, 2.3)} /><g transform="translate(680 1330)"><Diya t={t} s={2.0 + 1.0 * k(2.4, 3)} /></g></g>,
  ({t, k}) => <g><Sanctum lit={1} t={t} /><LingaBig x={640} s={2.1} glow={k(1.6, 2.4)} /><g transform="translate(230 1400)"><Diya t={t} s={1.8} /></g></g>,
  ({t, k}) => <g><Lie x={1000} y={1370} s={0.95}><Common c="#c8783a" /><Shut skin="#d9a77a" /></Lie><g transform={`translate(0 ${-20 * Math.abs(Math.sin(t * 8))})`}><At x={360 + 60 * k(0, 2)} y={1300} s={1.1} rot={10}><Guni arm={0.8} /></At><Thali x={700} y={820} s={0.8} /></g><Bub x={730} y={490} text="पकड़ो!" spiky s={1.0} o={k(2.8, 3.1)} /></g>,
  ({t, k}) => <g><At x={220} s={1.15}><Guard arm={0.8} /></At><At x={860} s={1.15} flip><Guard arm={0.8} /></At><g opacity={1 - 0.45 * k(1.8, 2.8)}><At x={540} s={1.1}><Guni folded={1} /></At></g><Aura cx={540} cy={900} r={300} o={k(2, 2.8)} /></g>,
  ({t, k}) => <g><At x={300} s={1.35}><Yamdoot arm={0.9} /></At><Noose x={620} y={775} s={1.2} /><g opacity="0.75"><At x={850} s={1.0} flip><Guni folded={1} /></At></g></g>,
  ({t, k}) => <g><At x={160} s={0.9} o={0.7}><Yamdoot /></At><Glow x={680} r={600} /><g transform={`translate(${220 * (1 - k(0, 0.8))} 0)`}><At x={700} s={1.35} flip><Gana t={t} arm={0.9} /></At></g><Bub x={360} y={470} text="इसे हम ले जाएँगे" s={0.95} tail={1} o={k(1.2, 1.6)} /></g>,
  ({t, k}) => <g><Glow r={600} o={0.7} /><Medal id="k15a" x={270} y={680} r={210}><g transform="translate(-10 660) scale(1.15)"><Guni arm={0.1} /></g></Medal><g opacity={k(1.6, 2.1)}><Medal id="k15b" x={800} y={780} r={210}><g transform="translate(0 200) scale(1.0)"><Linga leaves={1} /></g></Medal></g><g opacity={k(3.6, 4.1)}><Medal id="k15c" x={480} y={1180} r={230}><g transform="translate(0 90)"><Diya t={t} s={2} /></g></Medal></g></g>,
  ({t, k}) => <g><Glow r={600} /><At x={330} s={1.2}><Lady folded={1} /></At><g transform="translate(760 1410)"><rect x="-150" y="-20" width="300" height="50" rx="10" fill="#8a5a2a" /><g transform="translate(0 -20)"><Diya t={t} s={2.4} /></g></g></g>,
  ({t, k}) => <g><g transform={`translate(${-120 * k(0, 2.2)} 0)`}><At x={430} s={1.3} flip><Yamdoot /></At><At x={780} s={1.15} flip><Yamdoot /></At></g></g>,
  ({t, k}) => <g><Hall c="#7a5a2a" /><At x={540} s={1.35}><King c="#8e1c14" arm={0.3} /></At><g opacity={k(1.8, 2.4)}><g transform="translate(850 620)"><Diya t={t} s={1.5} /></g></g></g>,
  ({t, k}) => <g>{[[170, 0.9, 0], [540, 1.3, 0.5], [910, 0.9, 1]].map(([x, s, d]) => <g key={x}><g transform={`translate(${x} ${FLOOR}) scale(${s * 1.25})`}><Temple t={t} /></g><g opacity={k(0.3 + d, 0.8 + d)} transform={`translate(${x} ${FLOOR - 10}) scale(${s * 1.1})`}><Diya t={t + x} s={1} /></g></g>)}</g>,
  ({t, k}) => <g><g transform="translate(0 0)"><River t={t} y={1300} /></g><Glow r={420} o={0.5} /><At x={420} s={1.35}><Skinny /></At><LingaBig x={820} s={1.1} /></g>,
  ({t, k}) => <g><Glow r={640} /><At x={270} s={1.3}><Shiva t={t} arm={0.9} /></At><Coins x={560} s={1.5} /><g opacity={k(1.2, 1.8)}><Coins x={940} s={1.3} /><At x={800} s={1.1} flip><Kuber folded={1} /></At></g><g opacity={k(3.2, 3.7)}><Tag x={790} y={560} text="कुबेर" s={1.4} /></g></g>,
  ({t, k}) => <g><g transform={`translate(540 ${FLOOR}) scale(1.7)`}><Peak x={0} y={0} s={1.0} c="#dfe8f4" /><Peak x={-180} y={0} s={0.7} c="#b8cbe0" /></g><At x={330} s={1.15}><Shiva t={t} arm={0.7} /></At><At x={760} s={1.1} flip><Kuber arm={0.7} /></At></g>,
  ({t, k}) => <g><Glow r={640} /><LingaBig x={700} s={1.7} glow={1} /><g transform="translate(250 1400)"><Diya t={t} s={3} /></g></g>,
  ({t, k}) => <g><g transform="translate(540 1420)"><Diya t={t} s={2.2} /></g></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ykuber', bubble: {line: 16, text: 'ये उसे भेजिए', y: 400}, options: ['सुबह', 'शाम', 'दोनों समय']});
const Thumb = () => (
  <Cover sky={NIGHT} title="कुबेर पहले चोर थे?" pill="धन के देवता">
    <LingaBig x={800} s={1.0} glow={0.7} /><At x={330} s={0.98}><Guni arm={0.8} /></At><Thali x={585} y={1040} s={0.8} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YKUBER" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YKUBERThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
