// Re-cut of matri.jsx for episode morning-atri-tridev-v2 (made by recut_comp.py from recut.json).
// "एक बुलाया, तीन आए?" — morning reel, Tue 22 Dec 2026 07:30 IST (a day before Datta Jayanti). Puppet-stage format.
// Source: Bhagavata Purana 4.1.17-33 (Atri's tapas on one leg for a hundred years; he prays to the Lord of the world for a son
// like Him; Brahma, Vishnu and Shiva appear; "as you resolved, so it will be": three sons from their parts, Soma from Brahma,
// Dattatreya from Vishnu, Durvasa from Shiva; mother Anasuya).
// Script: teams/yugyogii/episodes/morning-atri-tridev/lines.json. Morning props are kept in this file (only kit.jsx is staged).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Branch, Mala, Leaf, Steps, Devotee, SunGod, Indra} from './kit.jsx';
import TIMING from './matri2.timing.json';

// ---------- morning-reel props (shared by the 7 morning comps of 20-26 Dec; kept per file, the workflow copies only kit.jsx + this comp) ----------
const Lbl = ({x = 540, y, text, s = 1, o = 1, c = '#fff'}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={56 * s} fill={c} stroke="#1d1124" strokeWidth={9 * s} paintOrder="stroke">{text}</text>;
const Moon = ({x = 0, y = 0, r = 56, o = 1}) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r * 2.2} fill="url(#aura)" opacity="0.7" /><circle r={r} fill="#fdf3c8" /><circle cx={r * 0.35} cy={-r * 0.2} r={r * 0.22} fill="#e8dcae" /><circle cx={-r * 0.3} cy={r * 0.3} r={r * 0.14} fill="#e8dcae" /></g>;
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
// Shiva: ash-blue skin, jata with crescent, a green serpent at the neck; blue = the blue line on the throat (0..1)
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
    {chakra > 0 && <g transform="translate(170 -470)" opacity={chakra}><Chakra t={t} r={36} /></g>}
  </g>
);
const King = (p) => <Royal skin="#e6b98f" robe="#f4c542" dhoti="#2a5aa8" trim="#c43c3c" crown="king" {...p} />;
const Elder = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#f4f1e8" trim="#c9a24a" beard {...p} />;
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
const Ganesha = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="-118" cy="10" rx="78" ry="96" fill="#f2b483" stroke="#c9845a" strokeWidth="5" />
    <ellipse cx="118" cy="10" rx="78" ry="96" fill="#f2b483" stroke="#c9845a" strokeWidth="5" />
    <circle r="100" fill="#f7c08e" />
    <path d="M-34 50 Q -40 150 0 190 Q 40 230 70 190 Q 40 200 24 160 Q 20 110 30 50Z" fill="#f7c08e" stroke="#c9845a" strokeWidth="4" />
    <path d="M44 60 L 92 96 L 54 104Z" fill="#fbf2df" />
    <circle cx="-38" cy="-6" r="11" fill="#2b1a10" /><circle cx="38" cy="-6" r="11" fill="#2b1a10" />
    <path d="M0 -60 V -26" stroke="#c43c3c" strokeWidth="10" strokeLinecap="round" />
    <path d="M-70 -80 L -64 -150 L -30 -128 L 0 -180 L 30 -128 L 64 -150 L 70 -80Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="5" />
  </g>
);
const Diya = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cy="-60" rx="60" ry="90" fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-80 * (1 + 0.06 * Math.sin(t * 10))} Q 24 -28 0 -14 Q -24 -28 0 ${-80 * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" />
    <path d="M-70 -20 Q 0 44 70 -20Z" fill="#b5652a" /><path d="M-70 -20 H 70" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);
const Thali = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx="190" ry="70" fill="#d8d8e0" stroke="#9a9aa8" strokeWidth="6" />
    <ellipse rx="160" ry="54" fill="#e8e8ee" />
    <ellipse cx="-80" cy="-8" rx="44" ry="18" fill="#f4c542" /><ellipse cx="0" cy="-16" rx="44" ry="18" fill="#c43c3c" /><ellipse cx="80" cy="-8" rx="44" ry="18" fill="#6a9e5a" />
    <ellipse cx="-10" cy="24" rx="70" ry="20" fill="#fbf2df" />
    <circle cx="70" cy="26" r="20" fill="#e0a85a" />
  </g>
);
const Modak = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-50 0 Q -56 -50 0 -96 Q 56 -50 50 0Z" fill="#fbe6b4" stroke="#c9a24a" strokeWidth="4" />
    {[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x} 0 Q ${x * 0.6} -50 0 -92`} stroke="#d9b47a" strokeWidth="3" fill="none" />)}
  </g>
);
const Durva = ({s = 1, n = 9}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: n}, (_, i) => <path key={i} d={`M0 0 Q ${(i - (n - 1) / 2) * 14} -90 ${(i - (n - 1) / 2) * 30} -170`} stroke={i % 2 ? '#4f9a45' : '#3a7a34'} strokeWidth="7" fill="none" strokeLinecap="round" />)}
    <path d="M-24 -10 H 24" stroke="#c43c3c" strokeWidth="10" strokeLinecap="round" />
  </g>
);
const Snake = ({t, s = 1, c = '#2f8a5a'}) => (
  <g transform={`scale(${s})`}>
    <path d={`M-120 0 Q -80 ${-30 + 10 * Math.sin(t * 6)} -40 0 Q 0 ${30 - 10 * Math.sin(t * 6)} 40 0 Q 80 -30 110 -50`} stroke={c} strokeWidth="22" fill="none" strokeLinecap="round" />
    <ellipse cx="118" cy="-56" rx="24" ry="16" fill={c} /><circle cx="124" cy="-60" r="4" fill="#fff" />
  </g>
);
const Scorpion = ({s = 1}) => (
  <g transform={`scale(${s})`} fill="#5a3a2a" stroke="#5a3a2a">
    <ellipse rx="44" ry="20" />
    <path d="M40 0 Q 90 -10 90 -60 Q 90 -90 66 -84" strokeWidth="12" fill="none" strokeLinecap="round" />
    <path d="M-40 -6 L -80 -30 M-40 6 L -80 30" strokeWidth="10" strokeLinecap="round" />
    {[-20, 0, 20].map((x) => <path key={x} d={`M${x} 16 L ${x - 10} 40 M${x} -16 L ${x - 10} -40`} strokeWidth="6" />)}
  </g>
);
const Cow = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <Limb x={-70} y={-90} len={90} w={24} rot={3} color="#f4f1e8" /><Limb x={70} y={-90} len={90} w={24} rot={-3} color="#f4f1e8" />
    <ellipse cy="-130" rx="130" ry="66" fill="#f4f1e8" stroke="#cfc8bb" strokeWidth="4" />
    <ellipse cx="-30" cy="-140" rx="30" ry="20" fill="#c89a5a" />
    <g transform="translate(140 -170)"><ellipse rx="46" ry="38" fill="#f4f1e8" stroke="#cfc8bb" strokeWidth="4" /><path d="M-20 -30 Q -30 -70 -6 -76 M20 -30 Q 30 -70 6 -76" stroke="#c9a24a" strokeWidth="9" fill="none" /><circle cx="14" cy="-4" r="6" fill="#2b1a10" /><ellipse cx="30" cy="20" rx="18" ry="12" fill="#e8b4a8" /></g>
  </g>
);
const Kritya = ({t, s = 1, o = 1}) => (
  <g transform={`scale(${s})`} opacity={o}>
    <circle cy="-200" r="230" fill="#e8582a" opacity="0.18" />
    <path d={`M-110 0 Q -150 -200 ${-40 + 12 * Math.sin(t * 7)} -420 Q 0 -360 30 -460 Q 70 -320 ${120 + 10 * Math.sin(t * 6)} -380 Q 160 -160 110 0Z`} fill="#3a0f1a" />
    <circle cx="-26" cy="-300" r="14" fill="#ff5a2a" /><circle cx="30" cy="-300" r="14" fill="#ff5a2a" />
    <path d="M-30 -250 Q 0 -230 30 -250" stroke="#ff5a2a" strokeWidth="6" fill="none" />
  </g>
);
const Cup = ({s = 1, c = '#3a8fd6'}) => (
  <g transform={`scale(${s})`}><path d="M-40 -50 L 40 -50 L 28 0 L -28 0Z" fill="#c9a24a" stroke="#8a6a2a" strokeWidth="4" /><ellipse cy="-50" rx="40" ry="10" fill={c} /></g>
);
const Web = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke="#e8e8f0" strokeWidth="3" fill="none" opacity="0.9">
    {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0 V -120" />)}
    {[40, 75, 110].map((r) => <polygon key={r} points={Array.from({length: 8}, (_, i) => `${Math.sin((i * Math.PI) / 4) * r},${-Math.cos((i * Math.PI) / 4) * r}`).join(' ')} />)}
    <circle r="14" fill="#2b1a10" stroke="none" />
  </g>
);
const Bee = ({t, x, y}) => (
  <g transform={`translate(${x + 20 * Math.sin(t * 3)} ${y + 12 * Math.sin(t * 5)})`}>
    <ellipse cx="-10" cy="-26" rx="22" ry="14" fill="#e8f4ff" opacity="0.8" /><ellipse cx="12" cy="-26" rx="22" ry="14" fill="#e8f4ff" opacity="0.8" />
    <ellipse rx="34" ry="22" fill="#f4c542" /><path d="M-10 -20 V 20 M8 -20 V 20" stroke="#2b1a10" strokeWidth="8" /><circle cx="32" cy="-4" r="10" fill="#2b1a10" />
  </g>
);
// numbered answer cards drawn on stage (so they stay up through the closing mantra line)
const Opts = ({opts, k = 1, y = 640}) => (
  <g>{opts.map((o, i) => {
    const s = Math.min(1, Math.max(0, k * 2 - i * 0.6));
    return (
      <g key={i} transform={`translate(${540 + (1 - s) * 80} ${y + i * 132})`} opacity={s}>
        <rect x="-390" y="-52" width="780" height="104" rx="28" fill="#fff7e6" stroke="#c9a24a" strokeWidth="5" />
        <circle cx="-326" cy="0" r="38" fill="#a3241a" />
        <text x="-326" y="17" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="48" fill="#fff">{i + 1}</text>
        <text x="-264" y="19" fontFamily="Poppins" fontWeight="800" fontSize="54" fill="#2b1a10">{o}</text>
      </g>
    );
  })}</g>
);
// a labelled medallion with any art inside
const Tag = ({id, x, y, r = 78, label, children, o = 1, ring}) => (
  <g opacity={o}><Medal id={id} x={x} y={y} r={r} ring={ring}>{children}</Medal><Lbl x={x} y={y + r + 52} text={label} s={0.72} /></g>
);
const DAWN = ['#e39a55', '#f4c77e', '#fbe6b4'];
const COSMOS = ['#120c2a', '#2a1f52', '#5a4598'];
const ROSE = ['#6a2a4a', '#b8587a', '#f2a6b8'];
const NOON = ['#3a8ad0', '#8ac4ec', '#d8eef8'];
const NIGHT = ['#0c0a22', '#1c1840', '#3a3270'];
const EMBER = ['#3a0f1a', '#8a2a2a', '#e8582a'];
const GOLD = ['#e39a2a', '#f4c542', '#fbe6b4'];
const Pigeon = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx="80" ry="50" fill="#9aa4b4" /><path d="M-60 -10 L -130 -40 L -120 10Z" fill="#7a8494" />
    <path d="M-20 -30 Q 20 -70 50 -20" fill="#7a8494" />
    <circle cx="70" cy="-40" r="30" fill="#8a94a4" /><circle cx="80" cy="-46" r="5" fill="#2b1a10" />
    <path d="M98 -40 L 118 -34 L 98 -28Z" fill="#e8892f" /><path d="M10 48 V 70 M30 48 V 70" stroke="#e8892f" strokeWidth="6" />
  </g>
);
const Fish = ({s = 1, c = '#e8892f'}) => (
  <g transform={`scale(${s})`}><ellipse rx="70" ry="34" fill={c} /><path d="M-60 0 L -110 -34 L -110 34Z" fill={c} /><circle cx="40" cy="-8" r="7" fill="#2b1a10" /></g>
);
const Zzz = ({t, x, y}) => (
  <g>{[0, 1, 2].map((i) => {
    const k = (t * 0.6 + i / 3) % 1;
    return <text key={i} x={x + 40 * k + i * 10} y={y - 120 * k} fontFamily="Poppins" fontWeight="800" fontSize={40 + 24 * k} fill="#fff" opacity={1 - k}>z</text>;
  })}</g>
);
const Sun = ({r = 70}) => <g><circle r={r * 1.9} fill="url(#aura)" /><circle r={r} fill="#f7b733" /></g>;
const Elephant = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cy="-40" rx="90" ry="60" fill="#8a8a96" /><circle cx="80" cy="-70" r="44" fill="#8a8a96" />
    <path d="M110 -60 Q 140 0 120 40" stroke="#8a8a96" strokeWidth="22" fill="none" strokeLinecap="round" />
    <ellipse cx="60" cy="-70" rx="26" ry="34" fill="#7a7a86" /><circle cx="92" cy="-80" r="5" fill="#2b1a10" />
    {[-60, -20, 20, 60].map((x) => <rect key={x} x={x - 12} y="0" width="24" height="40" fill="#8a8a96" />)}
  </g>
);
// one-line icon in a medal, for lists of teachers
const Icon = ({id, x, y, r = 72, label, o = 1, children}) => <Tag id={id} x={x} y={y} r={r} label={label} o={o}>{children}</Tag>;
// head-and-shoulders crop of a standing figure inside a medal of radius r
const Bust = ({r, children}) => { const s = r / 140; return <g transform={`translate(0 ${s * 585 - r * 0.1}) scale(${s})`}>{children}</g>; };

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const b = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills: pills.map(([p, d]) => [p, (i ? L[i] : -0.5) + d]), cap});
  return [
    b(0, [['एक बुलाया, तीन आए?', 0], ['अत्रि ऋषि की कथा', 1.6]], ['A rishi called one God. ', {k: 'Why did three come'}, '?']),
    b(1, [['कल की जयंती', 0.8]], ['And ', {k: 'tomorrow\'s jayanti'}, ' comes from those three.']),
    b(2, [['कल दत्त जयंती', 0.2], ['भागवत पुराण 4', 2]], ['Tomorrow is ', {k: 'Dattatreya Jayanti'}, '. Bhagavata Purana, book four.']),
    b(3, [['100 साल', 0.6], ['एक पैर पर तप', 1.8]], ['Rishi Atri did tapas ', {k: 'on one leg for a hundred years'}, '.']),
    b(4, [['"आप जैसा पुत्र"', 1.6]], ['He prayed: Lord of the world, ', {k: 'give me a son like you'}, '.']),
    b(5, [['ब्रह्मा, विष्णु, महेश', 1.2]], ['Then ', {k: 'Brahma, Vishnu and Shiva'}, ' all appeared before him.']),
    b(6, [['"मैंने एक को पुकारा"', 0.8]], ['Atri was amazed: ', {k: 'I called one, how are all three here'}, '?']),
    b(7, [['जैसा संकल्प, वैसा', 0.8], ['3 पुत्र होंगे', 3.4]], ['They smiled: as you resolved, so it will be. ', {k: 'Three sons from our parts'}, '.']),
    b(8, [['कल जयंती से पहले', 0.2], ['घर के बड़ों को भेजिए', 1.4]], ['Before tomorrow\'s jayanti, ', {k: 'send this to the elders at home'}, '.']),
    b(9, [['ब्रह्मा → चंद्रमा', 0.2], ['शिव → दुर्वासा', 2]], ['From Brahma, the Moon. ', {k: 'From Shiva, Durvasa'}, '.']),
    b(10, [['विष्णु → दत्तात्रेय', 0.4], ['माता अनसूया', 2.4]], ['From Vishnu, ', {k: 'Dattatreya'}, '. Their mother was Sati Anasuya.']),
    b(11, [['पुकार एक तक', 0.4]], ['The three look different, but ', {k: 'a call reaches the One'}, '.']),
    b(12, [['पुकार एक तक', -0.5], ['ये कथा उसे भेजिए', 0.2]], ['Send this to someone who ', {k: 'follows Datta Guru'}, '.']),
    b(13, [['कमेंट कीजिए', 0], ['1 हाँ / 2 नहीं', 1.2]], ['Is Datta Jayanti kept in your home? Comment ', {k: '1 or 2'}, '.']),
    b(14, [['श्री गुरुदेव दत्त', 0], ['फ़ॉलो कीजिए', 0.8]], [{k: 'Shri Gurudev Datta'}, '. Follow for more.']),
  ];
};

const SKY = (L) => [[0, ...COSMOS], [L[2], ...GOLD], [L[3], ...DAWN], [L[5], ...COSMOS], [L[9], ...NIGHT], [L[10], ...GOLD], [L[11], ...DAWN], [L[13], ...GOLD]];
const OPT = ['हाँ', 'नहीं'];
const sc = (x, s, flip) => `translate(${x} ${FLOOR}) scale(${flip ? -s : s} ${s})`;
const Atri = (p) => <Elder {...p} />;
const Datta = ({t, ...p}) => (
  <g>
    <g transform="translate(0 -585)"><Halo r={110} t={t} o={0.9} /></g>
    <Rishi t={t} {...p} />
  </g>
);
// three medals: Brahma, Vishnu, Shiva
const Three = ({t, y = 700, r = 110, o = [1, 1, 1], gap = 290}) => (
  <g>
    <Tag id="ma-b" x={540 - gap} y={y} r={r} label="ब्रह्मा" o={o[0]}><Bust r={r}><Brahma t={t} /></Bust></Tag>
    <Tag id="ma-v" x={540} y={y} r={r} label="विष्णु" o={o[1]}><Bust r={r}><Vishnu t={t} chakra={0} /></Bust></Tag>
    <Tag id="ma-s" x={540 + gap} y={y} r={r} label="महेश" o={o[2]}><Bust r={r}><Shiva t={t} /></Bust></Tag>
  </g>
);

const scenes = [
  // 0 hook: called one, three came
  ({t, k}) => (
    <g>
      <Three t={t} y={660} r={100} o={[k(0.25, 0.5), k(0, 0.25), k(0.5, 0.75)]} />
      <g transform={sc(540, 0.62)}><Shadow><Atri t={t} folded={1} /></Shadow></g>
      <Lbl x={540} y={960} text="1 → 3 ?" o={k(0.6, 1)} />
    </g>
  ),
  // 1 tomorrow's jayanti
  ({t, k}) => (
    <g>
      <Three t={t} y={700} r={90} />
      <g transform="translate(540 1150)" opacity={k(0.4, 1)}><Cal top="कल" num="23" /></g>
    </g>
  ),
  // 2 date + source
  ({t, k}) => (
    <g>
      <g transform="translate(360 880)" opacity={k(0, 0.6)}><Cal top="दत्त जयंती" num="23" /></g>
      <g transform="translate(730 960) scale(0.7)" opacity={k(1.6, 2.2)}><Book glow={1} /></g>
      <Lbl x={730} y={1200} text="भागवत 4" o={k(1.8, 2.4)} />
    </g>
  ),
  // 3 a hundred years on one leg
  ({t, k}) => (
    <g>
      <Peak x={540} y={1300} s={1.1} c="#6a4a6a" />
      <g transform={sc(540, 0.7)}><Shadow><Atri t={t} folded={1} /></Shadow></g>
      <g transform="translate(860 760)" opacity={k(0.4, 1)}><Cal top="साल" num={String(Math.round(100 * k(0.4, 2.4)))} /></g>
    </g>
  ),
  // 4 prayer: a son like you
  ({t, k}) => (
    <g>
      <path d={`M540 300 L 380 ${1440} L 700 1440Z`} fill="#fff6c8" opacity={0.18 * k(0.4, 2)} />
      <Aura cx={540} cy={1000} r={360} o={k(0.6, 2)} />
      <g transform={sc(540, 0.7)}><Shadow><Atri t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 5 all three appear
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={520} o={k(0, 1.4)} />
      <g transform={`translate(230 1420) scale(0.58)`} opacity={k(0.6, 1.2)}><Brahma t={t} /></g>
      <g transform={sc(540, 0.6)} opacity={k(1.1, 1.7)}><Shadow><Vishnu t={t} arm={0.6} /></Shadow></g>
      <g transform={sc(860, 0.6, true)} opacity={k(1.6, 2.2)}><Shadow><Shiva t={t} /></Shadow></g>
    </g>
  ),
  // 6 Atri amazed
  ({t, k}) => (
    <g>
      <Three t={t} y={720} r={95} gap={230} />
      <g transform={sc(540, 0.6)}><Shadow><Atri t={t} arm={0.8} /></Shadow></g>
      <g transform="translate(860 1080)"><Q t={t} s={0.6} /></g>
    </g>
  ),
  // 7 they smile: three sons from our parts
  ({t, k}) => (
    <g>
      <Three t={t} y={700} r={100} />
      {[-290, 0, 290].map((dx, i) => <g key={dx} transform={`translate(${540 + dx} 1060) scale(0.8)`} opacity={k(1.6 + i * 0.4, 2.2 + i * 0.4)}><Leaf n={i + 1} /></g>)}
    </g>
  ),
  // new 8: mid-story share ask: the three smile over Atri
  ({t, k}) => (
    <g>
      <Three t={t} y={660} r={100} />
      <g transform={sc(540, 0.62)}><Shadow><Atri t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 8 Moon from Brahma, Durvasa from Shiva
  ({t, k}) => (
    <g>
      <Tag id="ma-b2" x={260} y={660} r={100} label="ब्रह्मा"><Bust r={100}><Brahma t={t} /></Bust></Tag>
      <Arrow x1={260} y1={820} x2={260} y2={980} o={k(0.2, 0.8)} />
      <g transform="translate(260 1120)" opacity={k(0.6, 1.2)}><Moon r={70} /></g>
      <Tag id="ma-s2" x={820} y={660} r={100} label="शिव"><Bust r={100}><Shiva t={t} /></Bust></Tag>
      <Arrow x1={820} y1={820} x2={820} y2={980} o={k(1.8, 2.4)} />
      <Tag id="ma-du" x={820} y={1120} r={90} label="दुर्वासा" o={k(2.2, 2.8)}><Bust r={90}><Rishi t={t} /></Bust></Tag>
    </g>
  ),
  // 9 Dattatreya from Vishnu; mother Anasuya
  ({t, k}) => (
    <g>
      <Tag id="ma-v2" x={540} y={620} r={95} label="विष्णु"><Bust r={95}><Vishnu t={t} chakra={0} /></Bust></Tag>
      <Arrow x1={540} y1={770} x2={540} y2={880} o={k(0.2, 0.8)} />
      <g transform={sc(540, 0.56)} opacity={k(0.6, 1.2)}><Shadow><Datta t={t} folded={1} /></Shadow></g>
      <g transform={sc(830, 0.56, true)} opacity={k(2.2, 2.8)}><Shadow><Lady t={t} /></Shadow></g>
      <Lbl x={830} y={1500} text="अनसूया" s={0.8} o={k(2.4, 3)} />
    </g>
  ),
  // 10 lesson: three forms, one call
  ({t, k}) => (
    <g>
      <Three t={t} y={660} r={95} />
      {[-290, 0, 290].map((dx) => <Branch key={dx} x1={540 + dx} y1={830} x2={540} y2={1080} o={k(0.8, 1.8)} />)}
      <g transform="translate(540 1220)"><Diya t={t} s={1.2} /></g>
    </g>
  ),
  // new 12: end share ask, over the lesson picture (three forms, one diya)
  ({t, k}) => (
    <g>
      <Three t={t} y={660} r={95} />
      {[-290, 0, 290].map((dx) => <Branch key={dx} x1={540 + dx} y1={830} x2={540} y2={1080} />)}
      <g transform="translate(540 1220)"><Diya t={t} s={1.2} /></g>
    </g>
  ),
  // 11 CTA
  ({t, k}) => (<g><Opts opts={OPT} k={k(0.5, 1.6)} /><g transform={sc(540, 0.58)}><Datta t={t} folded={1} /></g></g>),
  // 12 mantra
  ({t}) => (<g><Opts opts={OPT} /><g transform={sc(540, 0.58)}><Datta t={t} folded={1} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'matri2', bubble: {line: 8, text: 'ये कथा भेजिए', y: 400}});

const Thumb = () => (
  <Cover sky={COSMOS} title="एक बुलाया, तीन आए?" pill="कल दत्त जयंती">
    <Aura cx={540} cy={1150} r={500} />
    <Three t={0} y={1000} r={120} gap={300} />
    <g transform={sc(540, 0.36)}><Atri t={0} folded={1} /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="MATRI2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="MATRI2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
