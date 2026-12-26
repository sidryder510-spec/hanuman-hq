// YouTube cut yt-nandi (15 Jan 2027, day before Mattu Pongal). Script: teams/yugyogii/episodes/yt-nandi/lines.json (लोक कथा of South India). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Shadow, Aura, Halo, Cal, Royal, Lady, Q, SunGod, Medal, Peak, Agni, makeRemake, Cover} from './kit.jsx';
import TIMING from './ynandi.timing.json';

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
const Shiva = ({t = 0, folded = 0, arm = 0, blue = 1}) => (
  <g>
    <Royal skin="#a9c2e0" robe="#8a5a32" dhoti="#8a5a32" trim="#f4d35e" jata folded={folded} arm={arm} />
    <g transform="translate(-32 -735)"><Crescent s={0.55} /></g>
    <path d="M-36 -522 Q 0 -508 36 -522" stroke="#2a3fa8" strokeWidth="14" strokeLinecap="round" fill="none" opacity={blue} />
    <path d={`M-64 -505 Q 0 -462 64 -505 Q 80 ${-520 + 6 * Math.sin(t * 5)} 92 -536`} stroke="#2f8a5a" strokeWidth="11" fill="none" strokeLinecap="round" />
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
const SEA = ['#0e2a4a', '#2a5a8a', '#6aa0c8'];
const GLOOM = ['#1a1424', '#3a2a3a', '#5a4a58'];
const DAWN = ['#3a2a5a', '#8a5a8a', '#e8a07a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SUN = ['#c8481a', '#f09040', '#fbe0a0'];
const DUSK = ['#3a1a4a', '#a04a5a', '#f0a060'];
const FIRE = ['#3a0e0e', '#8a2a14', '#e8682a'];
const Hair = ({c = '#2b1a10', long}) => <g transform="translate(0 -585)">{long && <path d="M-50 -20 Q -84 40 -62 110 L -30 60Z" fill={c} />}<path d="M-60 8 Q -70 -70 0 -72 Q 52 -72 56 -26 Q 22 -48 -8 -36 Q -40 -22 -42 16Z" fill={c} /></g>;
const Man = ({skin = '#d9a77a', c = '#7a5a9a', d = '#f4f1e8', trim = '#f4d35e', hair = '#2b1a10', ...p}) => <g><Royal skin={skin} robe={c} dhoti={d} trim={trim} {...p} /><Hair c={hair} /></g>;
const Laugh = () => <path transform="translate(38 -566)" d="M-16 -4 Q 0 26 18 -8Z" fill="#7a1d12" stroke="#fff" strokeWidth="3" />;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Zoom = ({k = 0, from = 1, to = 1.12, x = 540, y = 1000, children}) => { const s = from + (to - from) * k; return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>; };
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['रोज़ खाना क्यों खाते हैं?', -0.5], ['लोक कथा: नंदी की ग़लती', 0.3]], ['We eat every day because ', {k: 'Nandi made a mistake'}, '.']),
    B(1, P(1, 'महीने में एक ही बार!'), ["Mahadev's message was: ", {k: 'eat just once a month'}, '.']),
    B(2, P(2, 'दक्षिण भारत की लोक कथा'), ['A folk tale told in South India at Pongal. One day ', {k: 'Mahadev called Nandi'}, '.']),
    B(3, P(3, 'रोज़ तेल से नहाएँ', 'महीने में एक बार खाएँ', 2.8), ['Tell people: an oil bath every day, ', {k: 'a meal once a month'}, '.']),
    B(4, P(4, 'संदेश छोटा सा था'), ['It was a short message. Nandi ', {k: 'nodded and set off'}, '.']),
    B(5, P(5, 'महादेव का संदेश!'), ['In the village everyone came running. ', {k: 'A message from Mahadev!'}]),
    B(6, P(6, 'रोज़ खाओ', 'महीने में एक बार नहाओ', 2.6), ['Nandi said: ', {k: 'eat every day'}, ', and take an oil bath once a month.']),
    B(7, P(7, 'बात उलट गई!'), ['It came out backwards, but ', {k: 'people loved it'}, '. Stoves were lit, rice went on.']),
    B(8, P(8, 'सवाल कौन पूछे?'), ['Who would ', {k: 'question an order like that'}, '?']),
    B(9, P(9, 'क्या कह आए?'), ['Nandi returned happily to Kailash. Mahadev asked: ', {k: 'what did you tell them'}, '?']),
    B(10, P(10, 'जो कहा, सुना दिया'), ['Nandi ', {k: 'repeated what he had said'}, '.']),
    B(11, P(11, 'इतना अनाज कौन उगाएगा?'), ["Mahadev was upset. Now they'll all eat daily. ", {k: 'Who will grow all that grain'}, '?']),
    B(12, P(12, '12 बार पकना था', 'अब 365 बार', 2), ['It was to be cooked twelve times a year. ', {k: 'Now, 365 times'}, '.']),
    B(13, P(13, 'नंदी चुप'), ['Nandi went quiet. ', {k: 'Now he saw what he had said'}, '.']),
    B(14, P(14, 'जाओ, हल खींचो'), ["Your mistake, so your labour. ", {k: "Go and pull the farmers' plough"}, '.']),
    B(15, P(15, 'तभी से बैल खेत में'), ['The tale says that since then ', {k: 'the bull has ploughed the fields'}, '.']),
    B(16, P(16, 'ये उन्हें भेजिए', 'जिनकी आज भी खेती है', 1.8), ['Someone in the village who still farms? ', {k: 'Send them this'}, '.']),
    B(17, P(17, 'हर रोटी के पीछे एक बैल'), ['Tractors are recent. Before that, ', {k: 'behind every roti walked a bull'}, '.']),
    B(18, P(18, 'मट्टू पोंगल', '16 जनवरी 2027', 2), ['So Tamil Nadu keeps Mattu Pongal the day after Pongal, ', {k: 'this time on 16 January'}, '. Mattu means cattle.']),
    B(19, P(19, 'उस दिन बैल की छुट्टी'), ['The bull gets a day off: ', {k: 'bathed, horns painted, garlands and bells'}, '.']),
    B(20, P(20, 'पोंगल की खिचड़ी उसे भी'), ['Then he is fed pongal too, and ', {k: 'led around the village'}, '.']),
    B(21, P(21, 'एक दिन की माफ़ी'), ['For one day a year, ', {k: "Nandi's punishment is forgiven"}, '.']),
    B(22, P(22, 'पेट हमारा भरा', 'आज खाने पर सुनाइए', 2.4), ['The mistake was his, ', {k: 'the full stomachs are ours'}, '. Tell this over dinner.']),
    {t: L[23], e: DUR + 1, pills: [['कमेंट कीजिए', L[23] + 0.2], ['सब्सक्राइब कीजिए', L[23] + 3]], cap: ['Did Nandi deserve a punishment? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...GOLD], [L[1], ...DUSK], [L[2], ...SEA], [L[4], ...DAWN], [L[5], ...DAY], [L[7], ...SUN], [L[9], ...SEA], [L[11], ...FIRE], [L[12], ...DUSK], [L[13], ...GLOOM], [L[14], ...DUSK], [L[15], ...DAWN], [L[16], ...GOLD], [L[17], ...DAY], [L[18], ...SUN], [L[19], ...DAY], [L[20], ...GOLD], [L[22], ...SUN], [L[23], ...CTA]];
// Nandi facing right, hooves at the floor, about 560 tall. deco = painted horns, garland, bells; sad lowers the head
const Bull = ({t = 0, s = 1, deco = 0, sad = 0, walk = 0, nod = 0, talk = 0, happy = 0}) => <g transform={`scale(${s})`}>
  <path d={`M-250 -330 Q -330 -280 ${-310 + 16 * Math.sin(t * 3)} -120`} stroke="#d8cfc0" strokeWidth="18" fill="none" strokeLinecap="round" /><path d={`M${-310 + 16 * Math.sin(t * 3)} -130 q -26 40 0 70 q 26 -30 0 -70Z`} fill="#3a3038" />
  {[[-200, 1], [-140, -1], [110, 1], [170, -1]].map(([x, d]) => <g key={x} transform={`translate(${x} -190) rotate(${12 * d * Math.sin(t * 5) * walk})`}><path d="M0 0 V 160" stroke={d > 0 ? '#e6ddd0' : '#f6f0e6'} strokeWidth="54" strokeLinecap="round" /><path d="M-28 158 h 56 v 32 h -56Z" fill="#3a3038" /></g>)}
  <path d="M-260 -300 Q -270 -400 -120 -400 Q -30 -410 20 -440 Q 60 -530 130 -450 Q 220 -430 220 -300 Q 220 -180 60 -170 Q -100 -160 -200 -180 Q -260 -210 -260 -300Z" fill="#f6f0e6" stroke="#b8a890" strokeWidth="8" />
  <path d="M150 -300 Q 190 -190 170 -130 Q 230 -200 236 -320Z" fill="#e6ddd0" />
  <path d="M-200 -404 Q -60 -340 40 -420 L 60 -250 Q -60 -200 -190 -250Z" fill="#c43c3c" stroke="#f4d35e" strokeWidth="10" /><circle cx="-70" cy="-310" r="34" fill="#f4d35e" /><circle cx="-70" cy="-310" r="16" fill="#c43c3c" />
  {deco > 0 && <g opacity={deco}><path d="M96 -470 Q 120 -230 250 -330" stroke="#e8892f" strokeWidth="34" strokeDasharray="4 28" strokeLinecap="round" fill="none" /><path d="M96 -470 Q 120 -230 250 -330" stroke="#f4d35e" strokeWidth="26" strokeDasharray="4 28" strokeDashoffset="15" strokeLinecap="round" fill="none" /><circle cx="176" cy="-262" r="30" fill="#f4c542" stroke="#8a6a1a" strokeWidth="6" /><path d="M160 -246 h 32" stroke="#8a6a1a" strokeWidth="6" /></g>}
  <g transform={`translate(210 -430) rotate(${26 * sad + 8 * Math.sin(t * 7) * nod})`}>
    <path d="M-10 -70 Q -70 -170 10 -230 Q 0 -150 44 -96Z M74 -96 Q 130 -160 100 -236 Q 170 -170 116 -70Z" fill={deco > 0.5 ? '#2f8a5a' : '#8a7a68'} stroke="#3a3038" strokeWidth="7" />{deco > 0.5 && <g><circle cx="8" cy="-226" r="15" fill="#f4d35e" /><circle cx="102" cy="-232" r="15" fill="#f4d35e" /></g>}
    <path d="M-30 -60 Q -120 -70 -130 -20 Q -80 0 -26 -20Z" fill="#e6ddd0" stroke="#b8a890" strokeWidth="7" />
    <path d="M-40 -70 Q 40 -130 120 -76 Q 150 -20 140 60 Q 130 130 70 134 Q 6 130 -10 60 Q -40 10 -40 -70Z" fill="#f6f0e6" stroke="#b8a890" strokeWidth="8" /><path d="M10 74 Q 70 40 138 70 Q 134 130 72 134 Q 14 130 10 74Z" fill="#d8b0a0" /><circle cx="48" cy="86" r="8" fill="#5a3a30" /><circle cx="104" cy="84" r="8" fill="#5a3a30" />
    {talk > 0 ? <path d={`M40 108 Q 76 ${116 + 26 * Math.abs(Math.sin(t * 9))} 112 106`} fill="#7a1d12" stroke="#5a3a30" strokeWidth="6" /> : <path d={sad > 0.5 ? 'M48 118 Q 76 100 104 116' : 'M44 106 Q 76 130 110 104'} stroke="#5a3a30" strokeWidth="7" fill="none" strokeLinecap="round" />}
    <circle cx="16" cy="-12" r="16" fill="#1c1218" /><circle cx="22" cy="-18" r="5" fill="#fff" /><circle cx="92" cy="-12" r="16" fill="#1c1218" /><circle cx="98" cy="-18" r="5" fill="#fff" />{sad > 0.5 && <path d="M-6 -46 L 30 -36 M116 -46 L 80 -36" stroke="#5a3a30" strokeWidth="7" strokeLinecap="round" />}
    <path d="M54 -86 V -34 M38 -66 H 70 M38 -52 H 70" stroke="#c43c3c" strokeWidth="8" strokeLinecap="round" />
  </g>
</g>;
const Bl = ({x, y = FLOOR, flip, s = 1, ...p}) => <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}><Shadow><Bull s={s} {...p} /></Shadow></g>;
const Kailash = () => <g transform={`translate(540 ${FLOOR}) scale(1.8)`}><Peak x={-190} y={0} s={0.8} c="#9ab4d0" /><Peak x={130} y={0} s={1.0} c="#dfe8f4" /></g>;
const Pot = ({x, y, s = 1, t = 0, boil = 1, fire = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{fire > 0 && <g transform="translate(0 40) scale(0.55)"><Agni t={t} /></g>}<path d="M-100 -150 Q -150 -40 -80 10 H 80 Q 150 -40 100 -150Z" fill="#b8602a" stroke="#5a2a10" strokeWidth="9" /><path d="M-116 -150 H 116 V -176 H -116Z" fill="#d07a3a" stroke="#5a2a10" strokeWidth="8" />{boil > 0 && <g>{[-70, -24, 24, 70].map((a, i) => <circle key={a} cx={a} cy={-184 - 12 * Math.abs(Math.sin(t * 5 + i))} r="34" fill="#fdf8ea" stroke="#d8cfae" strokeWidth="4" />)}{[-50, 40].map((a, i) => <path key={a} d={`M${a} -240 q 22 -34 0 -66 q -22 -34 0 -66`} stroke="#fff" strokeWidth="10" fill="none" opacity={0.4 + 0.3 * Math.sin(t * 4 + i)} strokeLinecap="round" />)}</g>}<path d="M-96 -90 Q 0 -60 96 -90" stroke="#f4d35e" strokeWidth="10" fill="none" /></g>;
const Tho = ({x, y, s = 1, eaten = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx="210" ry="60" fill="#d8d8e0" stroke="#8a8a98" strokeWidth="8" /><ellipse rx="170" ry="42" fill="#eef0f4" /><g opacity={1 - eaten}><path d="M-60 6 Q -50 -70 0 -74 Q 50 -70 60 6Z" fill="#fdf8ea" stroke="#d8cfae" strokeWidth="4" /><ellipse cx="-110" cy="0" rx="44" ry="18" fill="#e8a23a" /><ellipse cx="108" cy="0" rx="44" ry="18" fill="#5a9a3a" /></g></g>;
const Vill = ({c, hair = '#2b1a10', lady, laugh, ...p}) => lady ? <g><Lady robe={c} {...p} />{laugh && <Laugh />}</g> : <g><Man c={c} hair={hair} {...p} />{laugh && <Laugh />}</g>;
const Oil = ({x, y, s = 1, t = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`}><g transform="rotate(-40)"><path d="M-60 -70 Q -80 60 0 70 Q 80 60 60 -70Z" fill="#c9862a" stroke="#6a3e10" strokeWidth="8" /><ellipse cy="-70" rx="62" ry="16" fill="#8a5a1a" /></g>{[0, 1, 2].map((i) => { const k = (t * 1.2 + i / 3) % 1; return <path key={i} transform={`translate(-78 ${10 + 150 * k})`} d="M0 -22 Q 16 6 0 18 Q -16 6 0 -22Z" fill="#f4c542" opacity={1 - k} />; })}</g>;
const Field = ({y = 1240, t = 0}) => <g><rect x="0" y={y} width="1080" height={1440 - y} fill="#8a5a34" />{Array.from({length: 6}, (_, i) => <path key={i} d={`M-20 ${y + 26 + i * 32} Q 270 ${y + 12 + i * 32} 540 ${y + 26 + i * 32} T 1100 ${y + 22 + i * 32}`} stroke="#5e3a1e" strokeWidth="10" fill="none" />)}</g>;
const Plough = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M320 -300 L -40 -90" stroke="#8a5a2a" strokeWidth="24" strokeLinecap="round" /><path d="M-40 -90 L 40 60 L -10 80 L -90 -60Z" fill="#6a4a2a" stroke="#3a2410" strokeWidth="7" /><path d="M40 60 L 100 80 L -10 80Z" fill="#aeb6c4" stroke="#4a525e" strokeWidth="6" /><path d="M-60 -90 L -130 -330 L -170 -320" stroke="#8a5a2a" strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
const Farmer = (p) => <g><Man skin="#a8704a" c="#f4f1e8" d="#e8e0d0" trim="#c43c3c" {...p} /><path d="M-64 -618 Q -70 -684 0 -690 Q 70 -684 66 -618 Q 0 -640 -64 -618Z" fill="#c8481a" stroke="#7a2a10" strokeWidth="5" /></g>;
const Tractor = ({x, y, s = 1, t = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 -90 H 210 V -190 H 60 L 20 -330 H -120Z" fill="#c4312a" stroke="#6a1610" strokeWidth="9" /><path d="M-96 -200 V -306 H 2 L 34 -200Z" fill="#cfe4f0" stroke="#6a1610" strokeWidth="6" /><path d="M150 -190 V -290" stroke="#3a3038" strokeWidth="16" /><circle cx="-60" cy="-96" r="96" fill="#2e2a30" /><circle cx="-60" cy="-96" r="46" fill="#f4d35e" /><circle cx="170" cy="-58" r="58" fill="#2e2a30" /><circle cx="170" cy="-58" r="26" fill="#f4d35e" /></g>;
const Kolam = ({x = 540, y = 1400, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.26})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 Q -60 -110 0 -200 Q 60 -110 0 0Z" fill="none" stroke="#fff" strokeWidth="12" />)}<circle r="36" fill="#e8582a" /></g>;
const Cane = ({x, s = 1}) => <g transform={`translate(${x} ${FLOOR}) scale(${s})`}>{[-26, 26].map((a) => <g key={a} transform={`rotate(${a / 5})`}><path d={`M${a} 0 V -760`} stroke="#8a5a8a" strokeWidth="26" />{[-120, -260, -400, -540, -680].map((y) => <path key={y} d={`M${a - 15} ${y} h 30`} stroke="#5a3a5a" strokeWidth="7" />)}{[-60, -20, 20, 60].map((r) => <path key={r} transform={`translate(${a} -750) rotate(${r})`} d="M0 0 Q 30 -130 0 -240 Q -20 -120 0 0Z" fill="#5a9a3a" />)}</g>)}</g>;
const Big = ({x, y, n, s = 1, o = 1, c = '#f5c542'}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={150 * s} fill={c} stroke="#1d1124" strokeWidth={12 * s} paintOrder="stroke">{n}</text>;
const scenes = [
  ({t, k}) => <g><Glow r={640} /><Bl x={480} s={1.45} t={t} sad={k(1.6, 2.2)} /><Tho x={830} y={1400} s={0.95} /></g>,
  ({t, k}) => <g><g transform="translate(540 760) scale(2.4)"><Cal top="महीना" num="1" /></g><g opacity={k(1.4, 1.9)}><Tho x={540} y={1330} s={1.35} /></g></g>,
  ({t, k}) => <g><Kailash /><At x={300} s={1.3}><Shiva t={t} arm={0.7} /></At><g opacity={k(2.6, 3.2)}><Bl x={820} s={0.85} t={t} flip walk={1 - k(3, 4)} /></g></g>,
  ({t, k}) => <g><At x={250} s={1.2}><Shiva t={t} arm={0.6} /></At><g opacity={k(1.6, 2.1)}><Medal id="n3a" x={760} y={690} r={215}><Oil x={20} y={10} s={1.35} t={t} /></Medal><Tag x={760} y={960} text="रोज़" s={1.2} bg="#2f6a2a" /></g><g opacity={k(3.4, 3.9)}><Medal id="n3b" x={760} y={1210} r={170}><Tho x={0} y={40} s={0.7} /></Medal><Tag x={760} y={1400} text="महीने में 1 बार" s={0.85} /></g></g>,
  ({t, k}) => <g><Kailash /><g transform={`translate(${170 * k(1.8, 4)} 0)`}><Bl x={430} s={1.35} t={t} nod={1 - k(1.4, 2)} walk={k(1.8, 2.2)} /></g></g>,
  ({t, k}) => <g>{[[150, 1.4], [930, 1.5]].map(([x, s]) => <g key={x} transform={`translate(${x} ${FLOOR}) scale(${s})`}><Hut s={0.9} /></g>)}<Bl x={650} s={1.0} t={t} flip />{[[90, '#c8573a', 0], [260, '#3a6a9a', 1], [930, '#6a9e5a', 0]].map(([x, c, l], i) => <At key={x} x={x + (i < 2 ? -90 : 90) * (1 - k(0, 1.2))} s={0.85} y={FLOOR - 12 * Math.abs(Math.sin(t * 7 + i))} flip={i > 1}><Vill c={c} lady={l} arm={0.8} laugh /></At>)}</g>,
  ({t, k}) => <g><Bl x={420} s={1.4} t={t} talk={1} /><g opacity={k(1.6, 2)}><Bub x={560} y={490} text="रोज़ खाओ!" spiky s={1.05} /></g></g>,
  ({t, k}) => <g><Pot x={540} y={1360} s={1.35} t={t} />{[[170, '#c8573a', 0], [900, '#8a3a7a', 1]].map(([x, c, l], i) => <At key={x} x={x} s={1.05} y={FLOOR - 18 * Math.abs(Math.sin(t * 5 + i))} flip={i > 0}><Vill c={c} lady={l} arm={0.9} laugh /></At>)}<Bub x={540} y={560} text="वाह!" spiky s={0.95} o={k(1.8, 2.1)} /></g>,
  ({t, k}) => <g>{[[200, '#c8573a'], [540, '#3a6a9a'], [880, '#6a9e5a']].map(([x, c], i) => <At key={x} x={x} s={1.05} flip={i > 1}><Vill c={c} laugh arm={0.1} /></At>)}{[[200, 1410], [540, 1420], [880, 1410]].map(([x, y]) => <Tho key={x} x={x} y={y - 330} s={0.62} />)}</g>,
  ({t, k}) => <g><Kailash /><g transform={`translate(${-160 * (1 - k(0, 1.8))} 0)`}><Bl x={330} s={0.95} t={t} walk={1 - k(1.6, 2)} /></g><At x={830} s={1.25} flip><Shiva t={t} arm={0.4} /></At><Bub x={680} y={490} text="क्या कह आए?" s={1.0} tail={1} o={k(2.6, 3)} /></g>,
  ({t, k}) => <g><Zoom k={k(0, 2)} to={1.06}><Bl x={400} s={1.45} t={t} talk={1} /></Zoom></g>,
  ({t, k}) => <g><Shake t={t} a={5 * (1 - k(1.6, 2.4))}><g transform={`translate(350 ${FLOOR + 300}) scale(1.8)`}><Shiva t={t} arm={0.2} /><path d="M8 -616 L 42 -604" stroke="#1c2a4a" strokeWidth="9" strokeLinecap="round" /></g></Shake><g opacity={k(2.6, 3.2)}>{[0, 1, 2, 3, 4].map((i) => <Tho key={i} x={820} y={1340 - i * 120} s={0.85} />)}</g></g>,
  ({t, k}) => <g><g opacity={1 - 0.75 * k(1.8, 2.2)}><Big x={540} y={760} n="12 बार" s={1.4} c="#fff" /></g><g opacity={k(1.9, 2.3)}><Big x={540} y={1060} n="365 बार!" s={1.65} /><Pot x={540} y={1400} s={0.8} t={t} fire={0} /></g></g>,
  ({t, k}) => <g><g transform="translate(0 0)"><Bl x={400} s={1.5} t={t} sad={1} /></g></g>,
  ({t, k}) => <g><At x={230} s={1.2}><Shiva t={t} arm={1} /></At><Bl x={820} s={0.95} t={t} flip sad={1} /><g opacity={k(3, 3.6)}><Medal id="n14" x={690} y={680} r={180}><g transform="translate(-30 60) scale(0.62)"><Plough x={0} y={0} /></g></Medal></g></g>,
  ({t, k}) => <g><g transform="translate(820 640)"><SunGod t={t} r={80} /></g><Field t={t} /><g transform={`translate(${60 * k(0, 3.4)} 0)`}><g transform="translate(0 0)"><Bl x={680} y={1330} s={1.0} t={t} walk={1} /></g><Plough x={300} y={1330} s={0.95} /><At x={130} y={1340} s={0.98}><Farmer arm={0.4} /></At></g></g>,
  ({t, k}) => <g><Glow r={600} /><Field y={1330} t={t} /><At x={330} y={1360} s={1.2}><Farmer arm={0.8} /></At>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${600 + i * 70} 1360)`}><path d={`M0 0 Q ${8 * Math.sin(t * 2 + i)} -140 ${20 + 8 * Math.sin(t * 2 + i)} -280`} stroke="#c9a23a" strokeWidth="10" fill="none" />{[0, 1, 2, 3, 4].map((j) => <ellipse key={j} cx={(j % 2 ? 26 : 6) + 6 * Math.sin(t * 2 + i)} cy={-280 + j * 22} rx="9" ry="17" fill="#f4c542" />)}</g>)}</g>,
  ({t, k}) => <g><g opacity={1 - k(1.6, 2.1)}><Tractor x={500} y={1430} s={1.9} t={t} /></g><g opacity={k(1.7, 2.3)}><g transform="translate(540 860)"><circle r="330" fill="#e8c07a" stroke="#a8743a" strokeWidth="14" />{[[-120, -80, 40], [90, -140, 30], [150, 70, 46], [-60, 130, 36], [-180, 60, 26], [20, 10, 30]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#b8803e" opacity="0.6" />)}</g><Bl x={500} s={0.85} t={t} walk={1} /></g></g>,
  ({t, k}) => <g><Cane x={110} s={1.05} /><Cane x={970} s={1.05} /><Kolam x={540} y={1410} s={1.6} /><g opacity={1 - k(5.4, 5.8)}><Pot x={540} y={1350} s={1.5} t={t} /></g><g opacity={k(5.4, 5.9)}><Bl x={500} s={1.0} t={t} deco={1} /></g></g>,
  ({t, k}) => <g><Bl x={390} s={1.25} t={t} deco={k(2.6, 3.4)} />{k(2.6, 3) < 1 && <g opacity={1 - k(2.6, 3)}>{Array.from({length: 14}, (_, i) => { const q = (t * 1.2 + i / 14) % 1; return <path key={i} transform={`translate(${140 + (i * 53) % 600} ${640 + 420 * q})`} d="M0 -22 Q 16 6 0 18 Q -16 6 0 -22Z" fill="#7ec8f0" opacity={1 - 0.6 * q} />; })}</g>}<At x={985} s={0.95} flip><Farmer arm={0.15} /></At></g>,
  ({t, k}) => { const m = k(2.6, 3.2); return <g><g opacity={1 - m}><Bl x={360} s={1.25} t={t} deco={1} sad={0.45} /><Tho x={830} y={1230} s={0.8} /><At x={980} s={0.98} flip><Vill c="#c43c3c" lady arm={0.6} /></At></g><g opacity={m}>{[[160, 1.3], [900, 1.4]].map(([x, s]) => <g key={x} transform={`translate(${x} ${FLOOR}) scale(${s})`}><Hut s={0.9} /></g>)}<g transform={`translate(${-60 + 140 * k(2.8, 5)} 0)`}><Bl x={470} s={1.05} t={t} deco={1} walk={1} /><At x={850} s={0.9}><Farmer arm={0.5} /></At></g></g></g>; },
  ({t, k}) => <g><Glow r={660} /><g transform="translate(500 940)"><Halo r={470} t={t} o={0.6} /></g><Bl x={450} s={1.4} t={t} deco={1} /></g>,
  ({t, k}) => <g><Glow r={600} /><Bl x={290} s={0.9} t={t} deco={0} />{[[790, '#3a6a9a', 0], [960, '#c8573a', 1]].map(([x, c, l]) => <At key={x} x={x} s={0.95} flip><Vill c={c} lady={l} laugh /></At>)}<Tho x={790} y={1400} s={1.05} /></g>,
  ({t, k}) => <g><Bl x={500} s={0.78} t={t} /></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ynandi', bubble: {line: 16, text: 'ये उन्हें भेजिए', y: 400}, options: ['हाँ', 'नहीं', 'पता नहीं']});
const Thumb = () => (
  <Cover sky={DUSK} title="रोज़ खाना क्यों?" pill="नंदी की ग़लती">
    <Bl x={410} s={1.05} t={0.4} sad={0.8} /><Tho x={800} y={1390} s={0.85} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YNANDI" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YNANDIThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
