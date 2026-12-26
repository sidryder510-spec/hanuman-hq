// YouTube cut yt-gilhari (8 Jan 2027). Script: teams/yugyogii/episodes/yt-gilhari/lines.json (लोक कथा; the squirrels are also in Tirumalai 27). Large figures, one scene per line.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {W, FPS, H, FLOOR, Shadow, Aura, Halo, Royal, Rishi, Q, Medal, Sea, House, makeRemake, Cover} from './kit.jsx';
import TIMING from './ygilhari.timing.json';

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
const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const BH = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const P = (i, a, b, bt = 1.8) => [[a, L[i] + 0.2]].concat(b ? [[b, L[i] + bt]] : []);
  const B = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills, cap});
  return {P, B};
};
const DAWN = ['#3a2a5a', '#8a5a8a', '#e8a07a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SUN = ['#c8481a', '#f09040', '#fbe0a0'];
const DUSK = ['#3a1a4a', '#a04a5a', '#f0a060'];
const STORM = ['#2a2e3a', '#4a5260', '#7a8290'];
const Tree = ({x = 880, s = 1}) => <g transform={`translate(${x} ${FLOOR}) scale(${s})`}><rect x="-22" y="-420" width="44" height="420" fill="#6a4a2a" /><circle cx="0" cy="-470" r="150" fill="#3f6a3a" /><circle cx="-90" cy="-400" r="90" fill="#4a7a42" /><circle cx="90" cy="-410" r="95" fill="#4a7a42" /></g>;
const Hair = ({c = '#2b1a10', long}) => <g transform="translate(0 -585)">{long && <path d="M-50 -20 Q -84 40 -62 110 L -30 60Z" fill={c} />}<path d="M-60 8 Q -70 -70 0 -72 Q 52 -72 56 -26 Q 22 -48 -8 -36 Q -40 -22 -42 16Z" fill={c} /></g>;
const Man = ({skin = '#d9a77a', c = '#7a5a9a', d = '#f4f1e8', trim = '#f4d35e', hair = '#2b1a10', ...p}) => <g><Royal skin={skin} robe={c} dhoti={d} trim={trim} {...p} /><Hair c={hair} /></g>;
const Shut = ({skin = '#e6b98f'}) => <g transform="translate(26 -594)"><ellipse rx="17" ry="11" fill={skin} /><path d="M-13 2 q 13 9 26 0" stroke="#2b1a10" strokeWidth="5" fill="none" strokeLinecap="round" /></g>;
const Laugh = () => <path transform="translate(38 -566)" d="M-16 -4 Q 0 26 18 -8Z" fill="#7a1d12" stroke="#fff" strokeWidth="3" />;
const Glow = ({x = 540, y = 900, r = 420, o = 0.8}) => <Aura cx={x} cy={y} r={r} o={o} />;
const Zoom = ({k = 0, from = 1, to = 1.12, x = 540, y = 1000, children}) => { const s = from + (to - from) * k; return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>; };
const Shake = ({t, a = 6, children}) => <g transform={`translate(${a * Math.sin(t * 31)} ${a * 0.6 * Math.cos(t * 27)})`}>{children}</g>;

// story
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [['श्रीराम की उँगलियों के निशान', -0.5], ['लोक कथा', 0.3]], ["They say a squirrel's stripes are ", {k: "the marks of Rama's fingers"}, '.']),
    B(1, P(1, 'समुद्र पर पुल'), ['A bridge to Lanka was rising over the sea. The vanaras ', {k: 'carried whole mountains'}, '.']),
    B(2, P(2, 'एक छोटी सी गिलहरी'), ['And between their feet ran ', {k: 'one tiny squirrel'}, '.']),
    B(3, P(3, 'भीगती, लोटती, झाड़ती'), ['She wet herself, rolled in sand, and ', {k: 'shook it off between the rocks'}, '.']),
    B(4, P(4, 'फिर पानी, फिर रेत'), ['Water, sand, bridge, again and again. ', {k: 'Sand on her whiskers'}, '.']),
    B(5, P(5, 'लोक कथा', 'तमिल संत ने भी गाया', 2.2), ['A folk tale. A Tamil saint, about 1,000 years ago, ', {k: 'also sang of such squirrels'}, '.']),
    B(6, P(6, 'तू यहाँ क्या कर रही है?'), ['One vanara saw her and laughed: ', {k: 'what are you doing here'}, '?']),
    B(7, P(7, 'पुल बना रही हूँ'), ['The squirrel said: ', {k: "I'm building the bridge"}, '.']),
    B(8, P(8, 'सब हँसने लगे'), ['Now they all laughed. Move, ', {k: "you'll come under a rock"}, '.']),
    B(9, P(9, 'जितना उठता है, उतना'), ["She stayed. I can't lift a mountain. ", {k: 'I bring what I can'}, '.']),
    B(10, P(10, 'दूर उछाल दिया'), ['One vanara lost his temper, picked her up and ', {k: 'flung her away'}, '.']),
    B(11, P(11, 'श्रीराम की हथेली पर'), ['And she landed straight in ', {k: "Rama's palm"}, '.']),
    B(12, P(12, 'डर से काँप रही थी'), ['She was trembling, ', {k: 'sand still stuck to her back'}, '.']),
    B(13, P(13, 'सीने से लगा लिया'), ['Rama ', {k: 'held her to his chest'}, '.']),
    B(14, P(14, 'दरारें किसने भरीं?'), ['He told the vanaras: look closely. ', {k: 'Who filled the gaps'}, ' between these rocks?']),
    B(15, P(15, 'हर दरार में रेत'), ['They bent down. ', {k: 'There was sand in every gap'}, '.']),
    B(16, P(16, 'पहाड़ वानरों के', 'जोड़ गिलहरी का', 2.0), ['The vanaras laid the mountains, but ', {k: "her sand held them together"}, '.']),
    B(17, P(17, 'ये उसे भेजिए', 'जिसका काम दिखता नहीं', 2.0), ['Someone whose work nobody notices? ', {k: 'Send them this story'}, '.']),
    B(18, P(18, 'नज़र नहीं उठी'), ['The vanara who threw her ', {k: 'could not look up'}, '.']),
    B(19, P(19, 'थक गई?', 'नहीं!', 2.4), ['Rama asked: tired? She quickly ', {k: 'shook her head, no'}, '.']),
    B(20, P(20, 'तीन उँगलियाँ फेरीं'), ['With great love, Rama ', {k: 'ran three fingers down her back'}, '.']),
    B(21, P(21, 'वहाँ धारियाँ बन गईं'), ['And where his fingers went, ', {k: 'stripes appeared'}, '.']),
    B(22, P(22, 'राम का प्यार पीठ पर'), ["They say every squirrel since then ", {k: "carries Rama's love on its back"}, '.']),
    B(23, P(23, 'रेत भी उतनी ही काम आई', 'बच्चों को सुनाइए', 2.6), ['The sand mattered ', {k: 'as much as the mountains'}, '. Tell the children.']),
    {t: L[24], e: DUR + 1, pills: [['कमेंट कीजिए', L[24] + 0.2], ['सब्सक्राइब कीजिए', L[24] + 3]], cap: ['Where did you hear this story? ', {k: 'Comment 1, 2 or 3'}, ', follow and subscribe.']},
  ];
};
const SKY = (L) => [[0, ...SUN], [L[1], ...DAY], [L[4], ...GOLD], [L[5], ...DAWN], [L[6], ...DAY], [L[8], ...DUSK], [L[10], ...STORM], [L[11], ...SUN], [L[14], ...DAY], [L[16], ...GOLD], [L[18], ...DUSK], [L[19], ...SUN], [L[22], ...DAWN], [L[23], ...GOLD], [L[24], ...CTA]];
const RS = '#4f93b8', RSD = '#35708f', FUR = '#a8703c';
// squirrel facing right, feet at (0,0), about 330 tall with the tail; stripes 0..1, sand 0..1, wet 0..1
const Gil = ({t = 0, s = 1, stripes = 0, sand = 0, wet = 0, run = 0, no = 0, sad = 0}) => (
  <g transform={`scale(${s})`}>
    <path d={`M-90 -40 Q -230 ${-60 + 10 * Math.sin(t * 5)} -220 -210 Q -210 -350 -110 -340 Q -40 -330 -70 -260 Q -120 -270 -120 -200 Q -120 -110 -40 -100Z`} fill="#8a5a2e" stroke="#5e3a1a" strokeWidth="6" />
    <path d="M-180 -110 Q -200 -230 -120 -300" stroke="#c89a62" strokeWidth="16" fill="none" strokeLinecap="round" />
    {[[-60, 1], [50, -1]].map(([x, d]) => <path key={x} d={`M${x} -40 q ${20 * d * Math.sin(t * 16) * run} 20 ${26 * d * Math.sin(t * 16) * run + 6} 40 h 26`} stroke="#8a5a2e" strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    <path d="M-110 -70 Q -110 -170 10 -170 Q 110 -170 110 -90 Q 110 -24 0 -24 Q -110 -24 -110 -70Z" fill={FUR} stroke="#5e3a1a" strokeWidth="6" />
    <path d="M-60 -36 Q 0 -16 70 -40 Q 40 -70 0 -66 Q -40 -64 -60 -36Z" fill="#ecd2a8" />
    {stripes > 0 && <g opacity={stripes}>{[0, 1, 2].map((i) => <path key={i} d={`M${-96 + i * 4} ${-104 - i * 21} Q -10 ${-140 - i * 16} ${84 - i * 8} ${-112 - i * 17}`} stroke="#fff3d8" strokeWidth="11" fill="none" strokeLinecap="round" />)}</g>}
    {sand > 0 && <g opacity={sand}>{Array.from({length: 26}, (_, i) => <circle key={i} cx={-88 + (i * i * 37 + i * 61) % 178} cy={-148 + (i * i * 23 + i * 17) % 92} r={5 + (i % 3)} fill="#f0d488" stroke="#b8924a" strokeWidth="1.5" />)}</g>}
    <g transform={`translate(${100 + 10 * Math.sin(t * 14) * no} ${-180 + 14 * sad})`}>
      <path d="M-40 -46 L -34 -108 L 0 -62Z M10 -62 L 34 -108 L 44 -46Z" fill={FUR} stroke="#5e3a1a" strokeWidth="6" strokeLinejoin="round" />
      <ellipse rx="66" ry="58" fill={FUR} stroke="#5e3a1a" strokeWidth="6" /><ellipse cx="34" cy="20" rx="42" ry="28" fill="#ecd2a8" />
      <circle cx="16" cy="-12" r="14" fill="#1c1218" /><circle cx="21" cy="-17" r="5" fill="#fff" /><circle cx="74" cy="8" r="9" fill="#3a1a14" />
      <path d="M52 26 q 12 10 22 0" stroke="#5e3a1a" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M56 14 l 52 -10 M56 20 l 54 6" stroke="#5e3a1a" strokeWidth="3" />
    </g>
    <path d="M70 -110 q 40 10 48 36" stroke="#8a5a2e" strokeWidth="22" fill="none" strokeLinecap="round" />
    {wet > 0 && <g opacity={wet}>{[0, 1, 2, 3].map((i) => { const k = (t * 1.6 + i / 4) % 1; return <path key={i} transform={`translate(${-190 + i * 80} ${-100 + 110 * k})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" opacity={1 - k} />; })}</g>}
  </g>
);
const G = ({x, y = FLOOR, flip, rot = 0, ...p}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`}><Gil {...p} /></g>;
const Vanar = ({c = '#a8683a', t = 0, laugh, shut, ...p}) => <g>
  <path d={`M-40 -200 Q -170 -180 -160 -330 Q -154 ${-420 + 14 * Math.sin(t * 3)} -80 -400`} stroke={c} strokeWidth="24" fill="none" strokeLinecap="round" />
  <Royal skin="#e8b98a" robe={c} dhoti="#e0892f" trim="#f4d35e" {...p} />
  <path d="M-58 -536 Q -92 -590 -66 -640 Q -34 -676 10 -664 Q 52 -654 58 -618 Q 24 -636 -2 -622 Q -26 -606 -26 -570 Q -30 -540 -58 -536Z" fill={c} /><circle cx="-46" cy="-586" r="20" fill={c} /><circle cx="-46" cy="-586" r="11" fill="#e8b98a" />
  {laugh && <Laugh />}{shut && <Shut skin="#e8b98a" />}
</g>;
const Hill = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-250 0 L -190 -150 L -90 -240 L 0 -190 L 90 -270 L 200 -130 L 250 0 Q 0 50 -250 0Z" fill="#7a6a58" stroke="#4a3e32" strokeWidth="8" /><path d="M-190 -150 L -90 -240 L 0 -190 L 90 -270 L 200 -130 Q 100 -160 40 -130 Q -60 -170 -190 -150Z" fill="#5f8a3e" /></g>;
const VLift = ({x, s = 1, t, c, bob = 0, hs = 0.8}) => <g><g transform={`translate(${x + s * 110} ${FLOOR - s * 742 - bob})`}><Hill s={hs} /></g><At x={x} s={s}><Vanar t={t} c={c} lift={1} /></At></g>;
// the bridge: big rocks with sand in the gaps (0..1)
const Rocks = ({y = 1240, sand = 0, h = 200}) => <g>
  <rect x="0" y={y + 14} width="1080" height={h - 14} fill="#2a4a62" />
  {sand > 0 && <rect x="0" y={y + 10} width="1080" height={h - 10} fill="#e8c878" opacity={sand} />}
  {[[-40, 250], [226, 220], [462, 260], [738, 210], [964, 220]].map(([x, w], i) => <path key={i} d={`M${x + 16} ${y + h} L ${x} ${y + 60} L ${x + 34} ${y + (i % 2) * 14} L ${x + w - 50} ${y + 4} L ${x + w - 4} ${y + 50} L ${x + w - 22} ${y + h}Z`} fill={['#8a8078', '#9a8f84', '#7e756e'][i % 3]} stroke="#4a443e" strokeWidth="7" strokeLinejoin="round" />)}
</g>;
const SandFall = ({x, y, t, o = 1, h = 200}) => <g opacity={o}>{Array.from({length: 18}, (_, i) => { const k = (t * 1.3 + i / 18) % 1; return <circle key={i} cx={x + 50 * Math.sin(i * 2.3)} cy={y + h * k} r="8" fill="#f0d488" opacity={1 - 0.6 * k} />; })}</g>;
const Sandy = ({y = 1330}) => <g><path d={`M0 ${y + 30} Q 270 ${y - 30} 540 ${y + 14} T 1080 ${y} V 1440 H 0Z`} fill="#e8c878" />{Array.from({length: 24}, (_, i) => <circle key={i} cx={(i * 137) % 1080} cy={y + 40 + (i * 23) % 60} r="5" fill="#c8a050" />)}</g>;
// Rama's open palm from the left, cupping what sits at (0,0)
const Palm = ({x = 560, y = 1130, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-760 150 Q -420 60 -270 60 L -230 170 Q -430 210 -760 330Z" fill="#e8c24a" stroke="#b8862f" strokeWidth="8" /><path d="M-280 50 Q -160 0 0 10 Q 190 20 300 -40 Q 350 -60 356 -20 Q 350 40 240 100 Q 300 110 280 150 Q 230 190 60 190 Q -140 200 -260 160Z" fill={RS} stroke={RSD} strokeWidth="8" strokeLinejoin="round" /><path d="M240 100 Q 160 120 90 116 M230 146 Q 150 160 80 152" stroke={RSD} strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M-250 40 Q -210 -60 -150 -70 Q -110 -66 -130 -20 Q -150 10 -160 20Z" fill={RS} stroke={RSD} strokeWidth="8" /><rect x="-300" y="44" width="40" height="126" rx="16" fill="#f4d35e" stroke="#b8862f" strokeWidth="6" /></g>;
// three fingers coming from the top right
const Fingers = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M130 -160 L 420 -470 L 640 -300 L 330 -40Z" fill={RS} stroke={RSD} strokeWidth="8" strokeLinejoin="round" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 62} ${-i * 6}) rotate(38)`}><rect x="-24" y="-250" width="50" height="250" rx="25" fill={RS} stroke={RSD} strokeWidth="7" /><path d="M-10 -12 q 11 10 22 0 v -22 h -22Z" fill="#bfe0f0" /></g>)}</g>;
const RamB = ({arm = 0, ...p}) => <Ram arm={arm} {...p} />;
const scenes = [
  ({t, k}) => <g><Glow y={1080} r={640} /><G x={480} y={1430} s={2.05} t={t} stripes={0.25 + 0.75 * k(0, 1.4)} /><g opacity={1 - k(1.6, 2.6)}><Fingers x={440 + 90 * k(0, 1.6)} y={1130} s={0.9} /></g></g>,
  ({t, k}) => <g><Sea t={t} y={1160} /><Rocks y={1270} h={170} /><VLift x={250 + 60 * k(0, 5)} s={0.95} t={t} bob={8 * Math.sin(t * 5)} /><VLift x={720 + 60 * k(0, 5)} s={0.82} t={t} c="#8a5a3a" bob={8 * Math.sin(t * 5 + 2)} hs={0.7} /></g>,
  ({t, k}) => <g><Sandy /><g transform="translate(0 0)">{[[120, '#a8683a'], [820, '#8a5a3a']].map(([x, c]) => <g key={x}><rect x={x} y="380" width="92" height="1030" rx="40" fill={c} /><rect x={x + 150} y="380" width="92" height="1030" rx="40" fill={c} /><path d={`M${x - 20} 1420 h 150 M${x + 130} 1420 h 150`} stroke={c} strokeWidth="60" strokeLinecap="round" /><path d={`M${x - 40} 360 h 320 l 40 300 h -400Z`} fill="#e0892f" /><path d={`M${x - 78} 640 h 396 l 4 34 h -404Z`} fill="#f4d35e" />{[0, 150].map((d) => <path key={d} d={`M${x + 20 + d} 780 q 26 16 52 0 M${x + 10 + d} 900 v 340`} stroke="#00000033" strokeWidth="7" fill="none" strokeLinecap="round" />)}{[-12, 24, 60, 138, 174, 210].map((d) => <path key={d} d={`M${x + d + 20} 1444 v -22`} stroke="#5e3a1a" strokeWidth="6" />)}</g>)}</g><G x={250 + 460 * k(0, 3.5)} y={1430 - 14 * Math.abs(Math.sin(t * 9))} s={0.95} t={t} run={1} sand={0.7} /></g>,
  ({t, k}) => { const a = k(1.2, 1.5), b = k(2.8, 3.1); return <g><g opacity={1 - a}><Sea t={t} y={1240} /><G x={540} y={1330} s={1.7} t={t} wet={1} /></g><g opacity={a * (1 - b)}><Sandy y={1280} /><G x={540} y={1370} s={1.7} t={t} rot={18 * Math.sin(t * 7)} sand={1} /></g><g opacity={b}><Rocks y={1180} h={260} sand={0.5} /><Shake t={t} a={10}><G x={520} y={1190} s={1.6} t={t} sand={0.7} /></Shake><SandFall x={450} y={1170} t={t} h={150} /></g></g>; },
  ({t, k}) => <g><Sandy /><Zoom k={k(0, 4)} y={1200}><G x={440} y={1430} s={2.3} t={t} sand={0.9} wet={1} /></Zoom></g>,
  ({t, k}) => <g><At x={330} s={1.25}><Rishi folded={1} /></At><Glow x={760} y={1000} r={360} /><Medal id="g5" x={770} y={930} r={230}><g transform="translate(10 160)"><Gil t={t} s={1.05} sand={0.8} /></g></Medal><Tag x={770} y={600} text="1000 साल पहले" s={0.95} o={k(1.6, 2.1)} /></g>,
  ({t, k}) => <g><Rocks y={1300} h={140} /><At x={330} y={1310} s={1.2}><Vanar t={t} laugh arm={0.7} /></At><G x={800} y={1310} s={0.8} t={t} flip sand={0.7} /><Bub x={690} y={480} text="तू यहाँ क्या कर रही है?" s={0.85} o={k(1.8, 2.2)} /></g>,
  ({t, k}) => <g><Rocks y={1300} h={140} /><G x={470} y={1310} s={2.1} t={t} sand={0.8} /><Bub x={520} y={500} text="पुल बना रही हूँ" s={1.15} o={k(0.5, 0.9)} /></g>,
  ({t, k}) => <g><Rocks y={1300} h={140} /><At x={190} y={1310} s={1.0}><Vanar t={t} laugh /></At><At x={900} y={1310} s={1.05} flip><Vanar t={t} c="#8a5a3a" laugh arm={0.7} /></At><G x={540} y={1310} s={0.7} t={t} sand={0.7} sad={1} /><Bub x={320} y={500} text="हा हा!" spiky s={0.8} o={k(0.2, 0.5)} /><Bub x={750} y={470} text="हट जा!" spiky s={0.85} o={k(2.2, 2.5)} /></g>,
  ({t, k}) => <g><g transform="translate(790 1300) scale(1.5)"><Hill /></g><Rocks y={1300} h={140} /><G x={400} y={1310} s={1.7} t={t} sand={1} /><SandFall x={550} y={1150} t={t} h={140} o={k(2.6, 3)} /></g>,
  ({t, k}) => { const f = k(1.8, 3.6); return <g><Rocks y={1300} h={140} /><At x={280} y={1310} s={1.25}><Vanar t={t} arm={1} /></At><G x={620 + 330 * f} y={800 - 300 * Math.sin(2.6 * f)} s={0.85 - 0.35 * f} t={t} rot={520 * f} sand={0.8} /></g>; },
  ({t, k}) => <g><Glow r={620} /><Palm x={580} y={1190} s={1.25} /><G x={590} y={1215 - 520 * (1 - k(0.2, 1.2))} s={1.35} t={t} sand={0.8} rot={200 * (1 - k(0.2, 1.2))} /></g>,
  ({t, k}) => <g><Glow r={520} o={0.6} /><Palm x={580} y={1250} s={1.35} /><Shake t={t} a={7}><G x={560} y={1275} s={1.8} t={t} sand={1} sad={1} /></Shake></g>,
  ({t, k}) => <g><Glow r={640} /><g transform={`translate(480 ${FLOOR + 420}) scale(1.95)`}><Ram folded={1} /></g><G x={600} y={1190} s={1.0} t={t} sand={0.8} flip /></g>,
  ({t, k}) => <g><Rocks y={1290} h={150} sand={1} /><At x={270} y={1300} s={1.15}><Ram arm={0.9} /></At><G x={500} y={722} s={0.5} t={t} /><At x={690} y={1300} s={0.9} flip><Vanar t={t} /></At><At x={930} y={1300} s={0.9} flip><Vanar t={t} c="#8a5a3a" /></At></g>,
  ({t, k}) => <g><Zoom k={k(0, 2.5)} to={1.15} y={1100}><Rocks y={900} h={540} sand={k(0.3, 1.2)} /></Zoom><g transform="translate(760 520) rotate(160) scale(0.8)" /><At x={250} y={910} s={0.62} rot={16}><Vanar t={t} arm={0.4} /></At><At x={840} y={910} s={0.62} flip rot={-16}><Vanar t={t} c="#8a5a3a" arm={0.4} /></At></g>,
  ({t, k}) => <g><g transform="translate(220 1080) scale(1.0)"><Hill /></g><g transform="translate(850 1080) scale(1.0)"><Hill /></g><Rocks y={1080} h={360} sand={k(1.6, 2.4)} /><g opacity={k(1.6, 2.2)}><G x={520} y={1090} s={1.15} t={t} sand={0.8} /></g></g>,
  ({t, k}) => <g><Glow r={600} /><g transform={`translate(270 ${FLOOR}) scale(2.0)`}><House w={230} h={260} t={t} /></g><At x={740} s={1.2}><Man c="#3a6a9a" arm={0.3} /></At><path d="M905 1430 V 860" stroke="#8a5a2a" strokeWidth="18" /><path d="M860 1430 L 950 1430 L 930 1290 L 880 1290Z" fill="#e8c878" stroke="#a8803a" strokeWidth="6" /></g>,
  ({t, k}) => <g><Rocks y={1300} h={140} /><At x={540} y={1310} s={1.25} rot={3}><Vanar t={t} shut folded={0} /></At></g>,
  ({t, k}) => <g><Glow r={520} o={0.6} /><g transform={`translate(260 ${FLOOR + 160}) scale(1.6)`}><Ram arm={0.95} /></g><G x={740} y={835} s={1.0} t={t} sand={0.6} flip no={k(2.4, 2.7)} /><Bub x={760} y={450} text="नहीं!" spiky s={0.8} o={k(2.4, 2.8)} /></g>,
  ({t, k}) => <g><Glow r={640} /><Palm x={560} y={1290} s={1.3} /><G x={500} y={1310} s={1.75} t={t} stripes={0} /><Fingers x={360 + 200 * k(0.6, 3)} y={1070} s={0.95} /></g>,
  ({t, k}) => <g><Glow r={680} /><Palm x={560} y={1290} s={1.3} /><G x={500} y={1310} s={1.9} t={t} stripes={k(0.4, 1.8)} /><g transform="translate(500 1080)"><Halo r={430} t={t} o={0.5 * k(1, 2)} /></g></g>,
  ({t, k}) => <g><g transform={`translate(120 0)`}><Tree x={760} s={1.7} /></g><G x={250 + 60 * k(0, 4)} s={1.25} t={t} stripes={1} run={1} /><G x={720} s={0.95} t={t + 1} stripes={1} flip /></g>,
  ({t, k}) => <g><Rocks y={1200} h={240} sand={1} /><G x={330} y={1210} s={1.45} t={t} stripes={1} /><g transform="translate(810 1200) scale(1.0)"><Hill /></g></g>,
  ({t, k}) => <g><G x={540} s={1.35} t={t} stripes={1} /></g>,
];
const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ygilhari', bubble: {line: 17, text: 'ये उसे भेजिए', y: 400}, options: ['दादी-नानी से', 'किताब से', 'आज यहीं से']});
const Thumb = () => (
  <Cover sky={SUN} title="ये 3 धारियाँ किसकी?" pill="गिलहरी और श्रीराम">
    <Glow y={1120} r={560} /><G x={520} y={1430} s={1.65} t={0.4} stripes={1} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YGILHARI" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YGILHARIThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
