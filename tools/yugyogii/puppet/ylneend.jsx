// YouTube cut yt-lakshman-neend (6 Jan 2027). Script: teams/yugyogii/episodes/yt-lakshman-neend/lines.json (लोक कथा). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Shadow, Aura, Halo, Royal, Yudhi, Indra, Rishi, Lady, Bow, Q, Medal, Arrow, House, makeRemake, Cover} from './kit.jsx';
import TIMING from './ylneend.timing.json';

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
const Crescent = ({s = 1}) => <path transform={`scale(${s})`} d="M10 -40 A40 40 0 1 0 10 40 A30 30 0 1 1 10 -40Z" fill="#fdf3c8" />;
const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Diya = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cy="-60" rx="60" ry="90" fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-80 * (1 + 0.06 * Math.sin(t * 10))} Q 24 -28 0 -14 Q -24 -28 0 ${-80 * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" />
    <path d="M-70 -20 Q 0 44 70 -20Z" fill="#b5652a" /><path d="M-70 -20 H 70" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);
const Num = ({x = 540, y, n, s = 1, o = 1}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={170 * s} fill="#f5c542" stroke="#1d1124" strokeWidth={11 * s} paintOrder="stroke">{n}</text>;
const Sita = (p) => <Royal skin="#e6b98f" robe="#c43c3c" dhoti="#f4d35e" crown="queen" braid {...p} />;
const Lakshman = (p) => <Royal skin="#e6b98f" robe="#d8573a" dhoti="#f4f1e8" crown="prince" {...p} />;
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
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SUN = ['#c8481a', '#f09040', '#fbe0a0'];
const DUSK = ['#3a1a4a', '#a04a5a', '#f0a060'];
const FIRE = ['#3a0e0e', '#8a2a14', '#e8682a'];
const NIGHT = ['#0c0c24', '#1e2050', '#3a3a7a'];
const Shut = ({skin = '#e6b98f'}) => <g transform="translate(26 -594)"><ellipse rx="17" ry="11" fill={skin} /><path d="M-13 2 q 13 9 26 0" stroke="#2b1a10" strokeWidth="5" fill="none" strokeLinecap="round" /></g>;
const Laugh = () => <path transform="translate(38 -566)" d="M-16 -4 Q 0 26 18 -8Z" fill="#7a1d12" stroke="#fff" strokeWidth="3" />;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Zzz = ({x, y, t, o = 1}) => <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 0.45 + i / 3) % 1; return <text key={i} x={x + 70 * k + 14 * Math.sin(t * 2 + i)} y={y - 170 * k} fontFamily="Poppins" fontWeight="800" fontSize={44 + 40 * k} fill="#e8e0ff" opacity={1 - k}>z</text>; })}</g>;
const Bed = ({w = 760, c = '#8a2a4a'}) => <g><rect x={-w / 2} y="-120" width={w} height="70" rx="22" fill={c} stroke="#5a1a2a" strokeWidth="5" /><rect x={-w / 2} y="-60" width={w} height="26" fill="#c9a24a" /><rect x={-w / 2 + 10} y="-34" width="34" height="34" fill="#8a5a2a" /><rect x={w / 2 - 44} y="-34" width="34" height="34" fill="#8a5a2a" /><rect x={-w / 2 + 16} y="-164" width="150" height="54" rx="26" fill="#f4e6d0" stroke="#c8a87a" strokeWidth="4" /></g>;
const Lie = ({x, y, s = 0.9, down, o = 1, children}) => <g opacity={o} transform={`translate(${x} ${y}) rotate(-90) scale(${down ? -s : s} ${s})`}>{children}</g>;
const Hall = ({c = '#7a3a4a', gold = '#d9a441'}) => <g>{[70, 1010].map((x) => <g key={x}><rect x={x - 46} y="420" width="92" height="1020" fill={c} stroke="#00000033" strokeWidth="4" /><rect x={x - 64} y="400" width="128" height="50" rx="10" fill={gold} /><rect x={x - 64} y="1396" width="128" height="44" rx="8" fill={gold} />{[600, 900, 1200].map((y) => <rect key={y} x={x - 46} y={y} width="92" height="20" fill={gold} opacity="0.8" />)}</g>)}<path d="M24 420 Q 540 250 1056 420" stroke={gold} strokeWidth="26" fill="none" /></g>;
const Woods = ({s = 1, o = 1, c = ['#2f5a34', '#3f6a3a', '#4a7a42']}) => <g opacity={o}>{[[60, 1.5, 0], [1010, 1.6, 1], [250, 1.05, 2], [850, 1.0, 1]].map(([x, k, i]) => <g key={x} transform={`translate(${x} ${FLOOR}) scale(${k * s})`}><rect x="-24" y="-460" width="48" height="460" fill="#5a3e24" /><circle cx="0" cy="-540" r="160" fill={c[i]} /><circle cx="-100" cy="-450" r="100" fill={c[(i + 1) % 3]} /><circle cx="100" cy="-460" r="105" fill={c[(i + 2) % 3]} /></g>)}</g>;
const Zoom = ({k = 0, from = 1, to = 1.12, x = 540, y = 1000, children}) => { const s = from + (to - from) * k; return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>; };
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['14 साल एक रात भी नहीं सोए', -0.5], ['लोक कथा', 0.3]], ['For fourteen years, Lakshmana did not ', {k: 'sleep a single night'}, '.']),
    B(1, P(1, 'उनकी नींद सोईं उर्मिला'), ['His share of sleep was slept in Ayodhya by ', {k: 'his wife, Urmila'}, '.']),
    B(2, P(2, 'वनवास की पहली रात'), ['The first night of exile: ', {k: 'Rama and Sita slept on leaves'}, '.']),
    B(3, P(3, 'लोक कथा', 'निद्रा देवी आईं', 2.6), ['Lakshmana stayed awake. A folk tale says ', {k: 'the goddess of sleep'}, ' came to him.']),
    B(4, P(4, 'मुझसे कोई नहीं बचा'), ['"Sleep now, Lakshmana. ', {k: 'No one has ever escaped me'}, '."']),
    B(5, P(5, '14 साल छोड़ दीजिए', 'रखवाली कौन करेगा?', 4), ['"Spare me for fourteen years. If I sleep, ', {k: 'who will guard them'}, '?"']),
    B(6, P(6, 'नींद किसी को लेनी होगी'), ['She agreed: "But ', {k: 'someone else must take your sleep'}, '."']),
    B(7, P(7, 'उर्मिला'), ['Lakshmana gave one name: ', {k: 'Urmila'}, '.']),
    B(8, P(8, 'उसी रात, अयोध्या'), ['That very night in Ayodhya, ', {k: 'Urmila was awake too'}, '.']),
    B(9, P(9, 'उनकी नींद मुझे दे दीजिए'), ['She heard it all and said: ', {k: 'then give me his sleep'}, '.']),
    B(10, P(10, 'उर्मिला सोती रहीं'), ['She lay down. Lamps were lit and went out, and ', {k: 'she slept on'}, '.']),
    B(11, P(11, 'लक्ष्मण पहरा देते रहे'), ['In the forest, every night, ', {k: 'Lakshmana kept watch'}, ' outside the hut.']),
    B(12, P(12, 'ये उसे भेजिए', 'जो सबके बाद सोता है', 1.8), ['Someone at home sleeps only after everyone else? ', {k: 'Send them this'}, '.']),
    B(13, P(13, 'सामने था मेघनाद', 'इंद्र को बाँधने वाला', 3), ['Then war in Lanka, against Meghnad, ', {k: 'who had once tied up Indra'}, '.']),
    B(14, P(14, 'जो 14 साल न सोया हो'), ['The tale says only one who had ', {k: 'not slept for 14 years'}, ' could kill him.']),
    B(15, P(15, 'ऐसा आदमी कहाँ?'), ['Meghnad was not worried. ', {k: 'Where would you find such a man'}, '?']),
    B(16, P(16, 'वो सामने खड़ा था', 'मेघनाद गिर पड़ा', 4), ['He was standing right there. After three days, ', {k: "Lakshmana's arrow felled him"}, '.']),
    B(17, P(17, 'राम का राजतिलक'), ['After fourteen years they came home: ', {k: "the day of Rama's coronation"}, '.']),
    B(18, P(18, 'लक्ष्मण हँस पड़े'), ['In the full court, ', {k: 'Lakshmana suddenly laughed'}, '. Everyone stared.']),
    B(19, P(19, 'अब मेरी बारी'), ['Before him stood the goddess of sleep: ', {k: "14 years are up. Now it's my turn"}, '.']),
    B(20, P(20, 'लक्ष्मण सोए', 'उर्मिला जागीं', 2.2), ['His eyes closed, and at that very moment ', {k: "Urmila's opened"}, '.']),
    B(21, P(21, 'राजतिलक उर्मिला ने देखा'), ['On the day everyone waited for, Lakshmana slept. ', {k: 'Urmila saw the coronation'}, '.']),
    B(22, P(22, 'एक जागा, एक सोई', 'अपनों को सुनाइए', 2.6), ['He stayed awake for Rama, ', {k: 'she slept for him'}, '. Tell this to your own.']),
    {t: L[23], e: DUR + 1, pills: [['कमेंट कीजिए', L[23] + 0.2], ['सब्सक्राइब कीजिए', L[23] + 3]], cap: ['Whose sacrifice was greater? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...NIGHT], [L[1], ...DUSK], [L[2], ...NIGHT], [L[7], ...CTA], [L[8], ...DUSK], [L[11], ...NIGHT], [L[12], ...GOLD], [L[13], ...FIRE], [L[14], ...GLOOM], [L[15], ...FIRE], [L[17], ...SUN], [L[18], ...GOLD], [L[19], ...CTA], [L[20], ...DUSK], [L[21], ...SUN], [L[22], ...DAWN], [L[23], ...CTA]];
const LSKIN = '#e6b98f';
const Lak = ({bow = 1, laugh, shut, ...p}) => <g>{bow > 0 && <Bow x={p.folded ? -120 : 236} y={p.folded ? -400 : -495} s={1.25} />}<Lakshman {...p} />{laugh && <Laugh />}{shut > 0 && <g opacity={shut}><Shut skin={LSKIN} /></g>}</g>;
const Urm = ({shut, ...p}) => <g><Royal skin={LSKIN} robe="#d8578a" dhoti="#f4d35e" trim="#c43c3c" crown="queen" braid {...p} />{shut > 0 && <g opacity={shut}><Shut skin={LSKIN} /></g>}</g>;
const Nidra = ({t, ...p}) => <g><circle cy="-420" r="430" fill="url(#aura)" /><g transform="translate(0 -600)" opacity="0.9"><Crescent s={3.4} /></g><Royal skin="#b9a8e8" robe="#4a3a9a" dhoti="#2e2570" trim="#e8e0ff" crown="queen" braid {...p} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-70 + (i * 47) % 150} cy={-470 + (i * 71) % 300} r="6" fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />)}</g>;
const Leaves = ({x = 540, w = 760}) => <g>{Array.from({length: 22}, (_, i) => <path key={i} transform={`translate(${x - w / 2 + (i * w) / 21} ${1424 - (i % 3) * 12}) rotate(${70 + (i * 37) % 60})`} d="M0 40 Q -30 0 0 -46 Q 30 0 0 40Z" fill={['#4f8a3a', '#6a9e3a', '#3f6a3a'][i % 3]} />)}</g>;
const Megh = (p) => <Royal skin="#7a6a5a" robe="#2f6a4a" dhoti="#1e2a24" trim="#f4d35e" crown="king" beard="dark" {...p} />;
const SleepU = ({t, y = 1310, s = 1.0, x = 170, shut = 1}) => <g><g transform={`translate(540 1440) scale(1.25)`}><Bed w={800} /></g><Lie x={x + 730 * s} y={y - 30} s={s}><Urm shut={shut} /></Lie></g>;
const Throne = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-170 0 V -620 Q 0 -760 170 -620 V 0Z" fill="#c9862a" stroke="#7a4a12" strokeWidth="8" /><path d="M-130 0 V -590 Q 0 -700 130 -590 V 0Z" fill="#8e1c14" /></g>;
const Parasol = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V 420" stroke="#c9a24a" strokeWidth="14" /><path d="M-210 20 Q 0 -190 210 20Z" fill="#f4f1e8" stroke="#c43c3c" strokeWidth="10" /></g>;
const scenes = [
  ({t, k}) => <g><g transform="translate(860 560)"><Moon r={90} /></g><Woods o={0.75} /><Zoom k={k(0, 4)}><At x={520} s={1.35}><Lak arm={1} /></At></Zoom></g>,
  ({t, k}) => <g><Hall c="#6a3a6a" /><SleepU t={t} s={1.05} x={150} /><Zzz x={330} y={1130} t={t} o={k(0.3, 0.8)} /><g opacity={k(2.2, 2.7)}><Tag x={560} y={800} text="उर्मिला" s={1.5} /></g></g>,
  ({t, k}) => <g><g transform="translate(200 580)"><Moon r={70} /></g><Woods /><g transform="translate(0 -205)"><Leaves w={960} /></g><Leaves w={960} /><Lie x={900} y={1150} s={0.92}><Ram /><Shut skin="#4f93b8" /></Lie><Lie x={940} y={1348} s={0.92}><Sita /><Shut skin={LSKIN} /></Lie><Zzz x={330} y={980} t={t} /></g>,
  ({t, k}) => <g><Woods o={0.6} /><At x={290} s={1.2}><Lak arm={0.6} /></At><g opacity={k(2.6, 3.4)} transform={`translate(0 ${-60 * (1 - k(2.6, 3.6))})`}><At x={790} s={1.25} flip><Nidra t={t} /></At></g></g>,
  ({t, k}) => <g><Zoom k={k(0, 5)} to={1.06}><At x={660} s={1.2} flip><Nidra t={t} arm={0.7} /></At></Zoom><Bub x={390} y={460} text="सो जाओ, लक्ष्मण" s={1.05} tail={1} o={k(0.6, 1)} /></g>,
  ({t, k}) => <g><At x={810} s={1.05} flip><Nidra t={t} /></At><At x={330} s={1.3}><Lak folded={1} /></At><Num x={560} y={620} n="14" s={1.5} o={k(1.4, 1.9)} /></g>,
  ({t, k}) => <g><At x={700} s={1.3} flip><Nidra t={t} arm={0.9} /></At><g opacity={k(2, 2.6)}><circle cx="270" cy="1000" r="190" fill="#1d1124" opacity="0.6" stroke="#e8e0ff" strokeWidth="6" strokeDasharray="14 14" /><g transform="translate(270 1070)"><Q t={t} s={1.3} /></g></g></g>,
  ({t, k}) => <g><Glow r={560} /><At x={250} s={0.95}><Lak folded={1} bow={0} /></At><g opacity={k(0.9, 1.5)}><Medal id="um7" x={690} y={900} r={300}><g transform="translate(0 760) scale(1.35)"><Urm /></g></Medal><Lbl x={690} y={560} text="उर्मिला" s={1.4} c="#f5c542" /></g></g>,
  ({t, k}) => <g><Hall c="#6a3a6a" /><g transform="translate(540 640)"><Diya t={t} s={1.1} /></g><At x={330} s={1.2}><Urm /></At><g opacity={k(0.2, 1)}><At x={780} s={1.2} flip><Nidra t={t} /></At></g></g>,
  ({t, k}) => <g><Hall c="#6a3a6a" /><Zoom k={k(0, 4)} to={1.06}><At x={500} s={1.22}><Urm folded={1} /></At></Zoom><Bub x={620} y={455} text="नींद मुझे दे दीजिए" s={1.05} o={k(1.2, 1.6)} /></g>,
  ({t, k}) => <g><Hall c="#6a3a6a" /><SleepU t={t} s={1.05} x={150} /><Zzz x={330} y={1100} t={t} />{[230, 540, 850].map((x, i) => <g key={x} transform={`translate(${x} 760)`}><Diya t={Math.sin(t * 1.6 + i * 2) > 0 ? t : 0} s={1.2} />{Math.sin(t * 1.6 + i * 2) <= 0 && <rect x="-60" y="-190" width="120" height="166" fill="#1d1124" opacity="0.65" rx="50" />}</g>)}</g>,
  ({t, k}) => <g><g transform={`translate(${200 + 700 * k(0, 5)} ${620 - 120 * Math.sin(3.14 * k(0, 5))})`}><Moon r={70} /></g><g transform={`translate(300 ${FLOOR}) scale(1.5)`}><Hut /></g><At x={670} s={1.25}><Lak arm={0.8} /></At></g>,
  ({t, k}) => <g><Glow r={600} /><g transform={`translate(300 ${FLOOR}) scale(2.2)`}><House w={230} h={260} t={t} /></g><At x={780} s={1.15}><Lady folded={1} /></At><g transform="translate(560 1420)"><Diya t={t} s={1.1} /></g></g>,
  ({t, k}) => <g><Shake t={t} a={3}><At x={690} s={1.35} flip><Megh arm={0.9} /></At></Shake><g opacity={k(2.6, 3.2)}><At x={230} s={0.95}><Indra folded={1} /></At>{[1110, 1190, 1270].map((y) => <path key={y} d={`M150 ${y} Q 230 ${y + 34} 310 ${y}`} stroke="#c8a060" strokeWidth="18" fill="none" strokeLinecap="round" />)}</g></g>,
  ({t, k}) => <g><g transform="translate(540 700)"><Moon r={150} /></g><Num x={540} y={760} n="14 साल" s={1.3} o={k(0.8, 1.2)} /><g opacity={k(1.8, 2.3)}><At x={480} s={0.85}><Lak arm={1} /></At></g></g>,
  ({t, k}) => <g><At x={600} s={1.22}><Megh arm={0.4} /><Laugh /></At><Bub x={330} y={460} text="मिलेगा कहाँ?" s={1.1} tail={1} o={k(1, 1.4)} /></g>,
  ({t, k}) => { const f = k(4, 5); const a = k(3, 3.9); return <g><At x={260} s={1.25}><Lak arm={1} /></At><g transform={`translate(840 ${FLOOR}) rotate(${80 * f}) scale(-1.15 1.15)`}><Megh arm={0.6} /></g>{a > 0.01 && f < 0.95 && <Arrow x1={560 + 160 * a - 60} y1={820} x2={600 + 190 * a} y2={820} />}</g>; },
  ({t, k}) => <g>{[180, 900].map((x) => <g key={x} transform={`translate(${x} ${FLOOR}) scale(1.6)`}><House w={230} h={260} palace t={t} /></g>)}<Glow y={1000} r={560} /><g transform={`translate(540 ${FLOOR - 10}) scale(1.3)`}><Throne /></g><Parasol x={540} y={520} s={0.9} /><At x={540} s={1.1}><Ram /></At></g>,
  ({t, k}) => <g><Hall /><At x={880} s={0.8} flip><Rishi /></At><At x={180} s={0.8}><Yudhi /></At><Zoom k={k(0.6, 1.4)} to={1.08}><At x={520} s={1.15}><Lak bow={0} laugh /></At></Zoom><Bub x={780} y={520} text="हा हा हा!" spiky s={0.9} o={k(1, 1.3)} /></g>,
  ({t, k}) => <g><At x={250} s={1.1}><Lak bow={0} folded={1} /></At><At x={760} s={1.4} flip><Nidra t={t} arm={0.8} /></At><Bub x={400} y={470} text="अब मेरी बारी" s={1.1} tail={1} o={k(2.6, 3)} /></g>,
  ({t, k}) => <g><Medal id="l20" x={285} y={900} r={228}><g transform="translate(-20 860) scale(1.6)"><Lak bow={0} shut={k(0.4, 1.4)} /></g></Medal><Medal id="u20" x={795} y={900} r={228}><g transform="translate(-20 860) scale(1.6)"><Urm shut={1 - k(2.2, 3)} /></g></Medal><Zzz x={360} y={690} t={t} o={k(1.2, 1.8)} /><g opacity={k(2.4, 3)}><g transform="translate(795 900)"><Halo r={246} t={t} /></g></g></g>,
  ({t, k}) => <g><Hall /><g transform={`translate(650 ${FLOOR - 10}) scale(1.05)`}><Throne /></g><At x={650} s={0.92}><Ram /></At><At x={930} s={1.1} flip><Urm folded={1} /></At><Lie x={500} y={1385} s={0.62}><Lak bow={0} shut={1} /></Lie><Zzz x={150} y={1240} t={t} /></g>,
  ({t, k}) => <g><Glow r={600} /><At x={300} s={1.25}><Lak arm={0.4} /></At><At x={780} s={1.25} flip><Urm folded={1} /></At></g>,
  ({t, k}) => <g><At x={250} s={0.62}><Lak bow={0} /></At><At x={830} s={0.62} flip><Urm /></At></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ylneend', bubble: {line: 12, text: 'ये उसे भेजिए', y: 400}, options: ['लक्ष्मण का', 'उर्मिला का', 'दोनों का']});
const Thumb = () => (
  <Cover sky={NIGHT} title="14 साल नहीं सोए?" pill="लक्ष्मण और निद्रा देवी">
    <At x={330} s={1.0}><Lak arm={0.6} /></At><At x={770} s={1.0} flip><Nidra t={0.4} /></At>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YLNEEND" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YLNEENDThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
