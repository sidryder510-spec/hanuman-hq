// Re-cut of msank.jsx for episode morning-sankashti-v2 (made by recut_comp.py from recut.json).
// "व्रत चाँद पर क्यों?" — morning reel, Sat 26 Dec 2026 07:30 IST (Sankashti Chaturthi). Puppet-stage format.
// Source: Shiva Purana, Rudra Samhita, Kumara Khanda ch. 18 (18.35 Ganesha born on Krishna paksha Chaturthi at moonrise; 18.36 first
// watch of the night; 18.37-41 Shiva: keep his vow on Chaturthi, dawn bath, fast, worship at night; 18.44 101 durva; 18.46 arghya;
// 18.47 sweet food without salt). Moon-arghya is said as परंपरा. Script: teams/yugyogii/episodes/morning-sankashti/lines.json.
// Morning props are kept in this file (only kit.jsx is staged).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Branch, Mala, Leaf, Steps, Devotee, SunGod, Indra} from './kit.jsx';
import TIMING from './msank2.timing.json';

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
    b(0, [['व्रत चाँद पर क्यों?', 0], ['संकष्टी का राज़', 1.6]], ['Why does the Sankashti fast ', {k: 'end only at moonrise'}, '?']),
    b(1, [['गणेश जन्म का समय', 0.6]], ['The answer is in ', {k: 'the hour Ganesha was born'}, '.']),
    b(2, [['आज संकष्टी चतुर्थी', 0.2], ['शिव पुराण', 2]], ['Today is ', {k: 'Sankashti Chaturthi'}, '. Shiva Purana, Rudra Samhita.']),
    b(3, [['कृष्ण पक्ष चतुर्थी', 0.8]], ['Shiva says Ganesha was born on ', {k: 'the fourth day of the waning moon'}, '.']),
    b(4, [['चंद्रोदय', 0.4], ['रात का पहला पहर', 2]], ['Just as ', {k: 'the moon was rising'}, ', in the first watch of the night.']),
    b(5, [['गणेश भक्त को भेजिए', 0.2]], ['Send this story to ', {k: 'every Ganesha devotee'}, '.']),
    b(6, [['शिव जी का वचन', 0.4], ['इस दिन व्रत', 2]], ['So Shiva said: ', {k: 'keep Ganesha\'s fast on this Chaturthi'}, '.']),
    b(7, [['सुबह स्नान', 0.2], ['दिन भर उपवास', 1.2], ['रात को पूजा', 2.2]], ['Bath at dawn, fast all day, ', {k: 'worship at night'}, '.']),
    b(8, [['101 दूर्वा', 0.4]], ['In the puja, ', {k: '101 blades of durva grass'}, '.']),
    b(9, [['फिर अर्घ्य', 0.2], ['परंपरा: चाँद को अर्घ्य', 1.8]], ['Then arghya. By tradition, ', {k: 'the fast ends with arghya to the moon'}, '.']),
    b(10, [['मीठा, बिना नमक', 0.6]], ['And the meal: ', {k: 'sweet, without salt'}, '.']),
    b(11, [['अपने शहर का', 0.2], ['चंद्रोदय देखें', 1.4]], ['Tonight, ', {k: 'check your own city\'s moonrise time'}, '.']),
    b(12, [['ये उसे भेजिए', 0.2]], ['Send this to someone ', {k: 'fasting today'}, '.']),
    b(13, [['कमेंट कीजिए', 0], ['1 या 2', 1.4]], ['Are you keeping the fast today? Comment ', {k: '1 or 2'}, '.']),
    b(14, [['ॐ गं गणपतये नमः', 0], ['फ़ॉलो कीजिए', 0.8]], [{k: 'Om Gam Ganapataye Namah'}, '. Follow for more.']),
  ];
};

const SKY = (L) => [[0, ...NIGHT], [L[2], ...GOLD], [L[3], ...COSMOS], [L[6], ...DAWN], [L[7], ...NOON], [L[8], ...NIGHT], [L[10], ...DAWN], [L[11], ...NIGHT], [L[13], ...GOLD]];
const OPT = ['हाँ', 'नहीं'];
const sc = (x, s, flip) => `translate(${x} ${FLOOR}) scale(${flip ? -s : s} ${s})`;
const Parvati = (p) => <Lady robe="#2a8a5a" dhoti="#2a8a5a" {...p} />;
const Lota = ({t, pour}) => (
  <g><path d="M-40 0 Q -60 -60 -30 -90 H 30 Q 60 -60 40 0Z" fill="#c9a24a" stroke="#8a6a20" strokeWidth="5" />
    {pour > 0 && <path d={`M30 -80 Q 90 -60 ${100 + 4 * Math.sin(t * 9)} 40`} stroke="#8ac4ec" strokeWidth="10" fill="none" opacity={pour} />}</g>
);
const Clock = ({h}) => <g><circle r="80" fill="#fff7e6" stroke="#c9a24a" strokeWidth="7" /><path d={`M0 0 L ${50 * Math.sin(h / 6 * Math.PI)} ${-50 * Math.cos(h / 6 * Math.PI)}`} stroke="#2b1a10" strokeWidth="9" strokeLinecap="round" /><path d="M0 0 V -62" stroke="#2b1a10" strokeWidth="6" /><circle r="9" fill="#2b1a10" /></g>;

const scenes = [
  // 0 hook: a devotee waits for the moon
  ({t, k}) => (
    <g>
      <g transform={`translate(780 ${980 - 260 * k(0.4, 3)})`}><Moon r={70} /></g>
      <g transform={sc(380, 0.68)}><Shadow><Lady t={t} folded={1} /></Shadow></g>
      <g transform="translate(600 1260) scale(0.6)"><Thali /></g>
    </g>
  ),
  // 1 the hour of Ganesha's birth
  ({t, k}) => (<g><Aura cx={540} cy={900} r={340} o={k(0, 1)} /><g transform="translate(540 900) scale(1.3)"><Ganesha /></g><g transform="translate(820 620)"><Clock h={8 + t} /></g></g>),
  // 2 date + source
  ({t, k}) => (
    <g>
      <g transform="translate(320 900)" opacity={k(0, 0.6)}><Cal top="संकष्टी" num="26" /></g>
      <g transform="translate(760 960) scale(0.8)" opacity={k(1.6, 2.2)}><Book glow={1} /></g>
      <Lbl x={760} y={1200} text="शिव पुराण" o={k(1.8, 2.4)} />
    </g>
  ),
  // 3 Shiva tells: Krishna paksha chaturthi
  ({t, k}) => (
    <g>
      <g transform={sc(380, 0.68)}><Shadow><Shiva t={t} arm={0.5} /></Shadow></g>
      <g transform="translate(780 820)" opacity={k(0.6, 1.2)}><Crescent s={2.2} /></g>
      <Lbl x={780} y={1060} text="चतुर्थी" s={1.4} o={k(1, 1.6)} />
    </g>
  ),
  // 4 moonrise, first watch; Parvati sees baby Ganesha
  ({t, k}) => (
    <g>
      <g transform={`translate(800 ${1000 - 340 * k(0, 2.4)})`}><Moon r={66} /></g>
      <g transform={sc(320, 0.62)}><Shadow><Parvati t={t} folded={1} /></Shadow></g>
      <g opacity={k(1.6, 2.4)}><Aura cx={600} cy={1180} r={200} /><g transform="translate(600 1200) scale(0.7)"><Ganesha /></g></g>
    </g>
  ),
  // 4 moonrise, first watch; Parvati sees baby Ganesha
  ({t, k}) => (
    <g>
      <g transform={`translate(800 ${1000 - 340 * k(0, 2.4)})`}><Moon r={66} /></g>
      <g transform={sc(320, 0.62)}><Shadow><Parvati t={t} folded={1} /></Shadow></g>
      <g opacity={k(1.6, 2.4)}><Aura cx={600} cy={1180} r={200} /><g transform="translate(600 1200) scale(0.7)"><Ganesha /></g></g>
    </g>
  ),
  // 5 Shiva: keep the fast on this day
  ({t, k}) => (
    <g>
      <g transform={sc(320, 0.66)}><Shadow><Shiva t={t} arm={0.6} /></Shadow></g>
      <g transform={sc(760, 0.62, true)}><Shadow><Parvati t={t} folded={1} /></Shadow></g>
      <g transform="translate(540 700)" opacity={k(1.6, 2.2)}><Cal top="व्रत" num="4" /></g>
    </g>
  ),
  // 6 bath at dawn, fast all day, worship at night
  ({t, k}) => (
    <g>
      <Icon id="ms-1" x={230} y={880} r={110} label="सुबह स्नान" o={k(0, 0.5)}><g transform="translate(0 20)"><Lota t={t} pour={1} /></g></Icon>
      <Icon id="ms-2" x={540} y={880} r={110} label="उपवास" o={k(1, 1.5)}><g transform="scale(0.6)"><Thali /></g><g transform="scale(0.8)"><Cross /></g></Icon>
      <Icon id="ms-3" x={850} y={880} r={110} label="रात को पूजा" o={k(2, 2.5)}><Diya t={t} s={0.8} /></Icon>
    </g>
  ),
  // 7 101 durva
  ({t, k}) => (
    <g>
      <g transform="translate(540 820) scale(0.9)"><Ganesha /></g>
      <g transform="translate(540 1380)"><Durva s={1.4 + 0.4 * k(0.2, 1.6)} n={15} /></g>
      <Lbl x={820} y={1180} text="101" s={2} c="#f5c542" o={k(0.6, 1.2)} />
    </g>
  ),
  // 8 arghya to the moon (tradition)
  ({t, k}) => (
    <g>
      <g transform="translate(820 620)"><Moon r={70} /></g>
      <g transform={sc(380, 0.68)}><Shadow><Lady t={t} arm={0.9} /></Shadow></g>
      <g transform="translate(560 1110)"><Lota t={t} pour={k(0.4, 1)} /></g>
    </g>
  ),
  // 9 sweet food without salt
  ({t, k}) => (
    <g>
      {[-1, 0, 1].map((i) => <g key={i} transform={`translate(${540 + i * 170} 1060) scale(1.2)`} opacity={k(0.2 + 0.3 * (i + 1), 0.6 + 0.3 * (i + 1))}><Modak /></g>)}
      <g transform="translate(540 1230)" opacity={k(1.4, 2)}><rect x="-110" y="-50" width="220" height="100" rx="20" fill="#f4f1e8" /><text x={0} y={16} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={50} fill="#2b1a10">नमक</text><g transform="translate(110 -50)"><Cross /></g></g>
    </g>
  ),
  // 10 check your city's moonrise
  ({t, k}) => (
    <g>
      <g transform={`translate(780 ${960 - 220 * k(0, 2.4)})`}><Moon r={66} /></g>
      <g transform="translate(300 900)"><Clock h={8.7} /></g>
      <Peak x={540} y={1440} s={0.6} c="#2a2450" />
    </g>
  ),
  // 10 check your city's moonrise
  ({t, k}) => (
    <g>
      <g transform={`translate(780 ${960 - 220 * k(0, 2.4)})`}><Moon r={66} /></g>
      <g transform="translate(300 900)"><Clock h={8.7} /></g>
      <Peak x={540} y={1440} s={0.6} c="#2a2450" />
    </g>
  ),
  // 11 CTA
  ({t, k}) => (<g><Opts opts={OPT} k={k(0.5, 1.6)} /><g transform="translate(540 1200) scale(1)"><Ganesha /></g></g>),
  // 12 mantra
  ({t}) => (<g><Opts opts={OPT} /><Aura cx={540} cy={1200} r={280} /><g transform="translate(540 1200) scale(1.1)"><Ganesha /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'msank2', bubble: {line: 5, text: 'ये उसे भेजिए', y: 400}});

const Thumb = () => (
  <Cover sky={NIGHT} title="व्रत चाँद पर क्यों?" pill="आज संकष्टी">
    <g transform="translate(800 820)"><Moon r={70} /></g>
    <Aura cx={480} cy={1080} r={280} />
    <g transform="translate(480 1080) scale(1.2)"><Ganesha /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="MSANK2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="MSANK2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
