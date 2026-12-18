// "महादेव का नाम 'रुद्र' क्यों पड़ा?" — YouTube long cut (Panchmukhi follow-up, Sid "Render them" 18 Dec 2026). Puppet-stage format.
// Script: teams/yugyogii/episodes/long-rudra-naam/lines.json. Sources: see that file. Built from /gen comps spec; only kit.jsx is staged.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot} from './kit.jsx';
import TIMING from './lrudra.timing.json';

// ---------- shared follow-up props (kept per file: the workflow stages only kit.jsx and this comp) ----------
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
// Shiva: ash-blue skin, jata with crescent, a serpent at the neck; blue = the blue line on the throat (0..1)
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
// standing four-faced Brahma (three faces show)
const Brahma4 = (p) => (
  <g>
    <Royal skin="#e8b46a" robe="#e8582a" dhoti="#f4d35e" trim="#f4f1e8" beard {...p} />
    <g transform="translate(-92 -585) scale(0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(92 -585) scale(-0.72 0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(0 -690)"><path d="M-40 0 L-30 -50 L0 -70 L30 -50 L40 0Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /></g>
  </g>
);
const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const King = ({c = '#2a5aa8', ...p}) => <Royal skin="#e6b98f" robe="#f4c542" dhoti={c} trim="#c43c3c" crown="king" {...p} />;
const Hanuman = ({t, swing = 0, folded = 0, c = '#c0502d'}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke={c} strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color={c} />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color={c} />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
    {folded > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={90} rot={-125} color={c}><Limb x={0} y={90} len={75} rot={-80} color={c} /></Limb>
        <Limb x={-70} y={-455} len={90} rot={-55} color={c}><Limb x={0} y={90} len={95} rot={80} color={c} /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={70} y={-455} len={95} rot={-30 - 110 * swing} color={c}>
          <Limb x={0} y={95} len={85} rot={-30} color={c}>
            <g transform="translate(0 95)">
              <rect x="-9" y="-10" width="18" height="150" rx="8" fill="#b8860b" />
              <circle cx="0" cy="170" r="52" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />
              <circle cx="0" cy="170" r="18" fill="#c43c3c" />
            </g>
          </Limb>
        </Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color={c}><Limb x={0} y={95} len={80} rot={-25} color={c} /></Limb>
      </g>
    )}
    <g transform="translate(0 -545)">
      <circle cx="-62" cy="-6" r="20" fill={c} />
      <circle r="66" fill={c} />
      <ellipse cx="10" cy="16" rx="46" ry="38" fill="#f0c9a0" />
      <ellipse cx="18" cy="36" rx="32" ry="20" fill="#e8b48a" />
      <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="32" cy="-2" r="6" fill="#2b1a10" />
      <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
      <path d="M-50 -40 L-30 -96 L-10 -60 L10 -110 L30 -60 L50 -96 L62 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <path d="M16 -56 v 26" stroke="#c43c3c" strokeWidth="7" strokeLinecap="round" />
    </g>
  </g>
);
const Diya = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cy="-60" rx="60" ry="90" fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-80 * (1 + 0.06 * Math.sin(t * 10))} Q 24 -28 0 -14 Q -24 -28 0 ${-80 * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" />
    <path d="M-70 -20 Q 0 44 70 -20Z" fill="#b5652a" /><path d="M-70 -20 H 70" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);
// Shivling with tripundra; leaves = bel leaves on top (0..1)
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
// a tear stream from an eye at (x, y)
const Tears = ({x, y, t, o = 1}) => (
  <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 1.4 + i / 3) % 1; return <path key={i} transform={`translate(${x} ${y + 120 * k})`} d="M0 -14 Q 10 0 0 8 Q -10 0 0 -14Z" fill="#7ec8f0" opacity={1 - k} />; })}</g>
);
const Num = ({x = 540, y, n, s = 1, o = 1}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={170 * s} fill="#f5c542" stroke="#1d1124" strokeWidth={11 * s} paintOrder="stroke">{n}</text>;
const Scroll = ({x = 540, y = 820, a, b, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <g transform="translate(0 40) scale(1.4)"><Book glow={0.6} /></g>
    <Lbl x={0} y={-170} text={a} s={1.05} />
    {b && <Lbl x={0} y={-90} text={b} s={0.8} c="#f5c542" />}
  </g>
);


// ---------- Rudra story props ----------
// the neel-lohit child: blue skin, red robe; small figure
const Child = ({t, cry = 1, ...p}) => (
  <g>
    <Royal skin="#4f6fb8" robe="#c43c3c" dhoti="#8e1c14" trim="#f4d35e" {...p} />
    {cry > 0 && <g><Tears x={-22} y={-585} t={t} o={cry} /><Tears x={22} y={-585} t={t + 0.3} o={cry} /></g>}
  </g>
);
const NAMES = ['रुद्र', 'भव', 'शर्व', 'ईशान', 'पशुपति', 'भीम', 'उग्र', 'महादेव'];
// eight names on a ring around (cx, cy); name i shows from on(i)
const NameRing = ({cx = 540, cy = 1000, R = 330, t, on = () => 1}) => (
  <g>{NAMES.map((n, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 4 + t * 0.12;
    return <Tag key={n} x={cx + R * Math.cos(a)} y={cy + R * 0.82 * Math.sin(a)} text={n} s={0.72} o={on(i)} />;
  })}</g>
);
// numbered grid for the comment line
const NameGrid = ({o = 1}) => (
  <g opacity={o}>{NAMES.map((n, i) => (
    <g key={n} transform={`translate(${310 + (i % 2) * 460} ${640 + Math.floor(i / 2) * 150})`}>
      <rect x="-200" y="-56" width="400" height="104" rx="52" fill="#fff7e6" stroke="#7a1d12" strokeWidth="6" />
      <text x="-150" y="18" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="54" fill="#c0602d">{i + 1}</text>
      <text x="30" y="18" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="54" fill="#2b1a10">{n}</text>
    </g>
  ))}</g>
);
// eight forms: water, earth, fire, air, sky, sun, moon, yajna
const Form = ({i, t}) => [
  <SunGod key="su" t={t} r={60} glow={0.4} />,
  <g key="w"><path d="M-70 10 Q -35 -20 0 10 T 70 10" stroke="#7ec8f0" strokeWidth="14" fill="none" /><path d="M-70 40 Q -35 10 0 40 T 70 40" stroke="#4f93b8" strokeWidth="14" fill="none" /></g>,
  <Peak key="e" x={0} y={50} s={0.5} c="#7a5a3a" />,
  <g key="a">{[0, 1, 2].map((j) => <path key={j} d={`M-70 ${-30 + j * 30} Q 0 ${-60 + j * 30 + 15 * Math.sin(t * 3 + j)} 70 ${-30 + j * 30}`} stroke="#e8eef4" strokeWidth="10" fill="none" strokeLinecap="round" />)}</g>,
  <g key="f" transform="translate(0 40)"><Agni t={t} s={0.55} /></g>,
  <g key="s">{[[-40, -20], [30, -40], [0, 20], [50, 30], [-50, 40]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r={8 + 3 * Math.sin(t * 4 + j)} fill="#fdf3c8" />)}</g>,
  <g key="y" transform="translate(0 40)"><path d="M-70 0 L 70 0 L 50 40 L -50 40Z" fill="#8a5a2a" /><g transform="translate(0 -5)"><Agni t={t} s={0.4} /></g></g>,
  <Moon key="m" r={52} />,
][i];
const FORM_NAMES = ['सूर्य', 'जल', 'पृथ्वी', 'वायु', 'अग्नि', 'आकाश', 'यज्ञ', 'चंद्रमा'];
const Ashta = ({t, on = () => 1, names = 0}) => (
  <g>{FORM_NAMES.map((n, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 4;
    const x = 540 + 360 * Math.cos(a), y = 960 + 330 * Math.sin(a);
    return <g key={n} opacity={on(i)} transform={`translate(${x} ${y})`}>
      <circle r="92" fill="#241a3a" stroke="#f5c542" strokeWidth="5" opacity="0.85" />
      <Form i={i} t={t} />
      {names > 0 && <Lbl x={0} y={132} text={n} s={0.62} o={names} />}
    </g>;
  })}</g>
);

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  return [
    {t: -0.3, e: nx(0), pills: [["पहला नाम रुद्र?", -0.5], ["क्यों पड़ा", 1.4]], cap: ["Why was Mahadev's first name ", {k: "Rudra"}, "?"]},
    {t: L[1], e: nx(1), pills: [["प्रकट होते ही", L[1] + 0.2], ["रोए क्यों?", L[1] + 1.8]], cap: ["And why did he ", {k: "cry"}, " the moment he appeared?"]},
    {t: L[2], e: nx(2), pills: [["विष्णु पुराण", L[2] + 0.2], ["शिव पुराण: स्वयंभू", L[2] + 1.8]], cap: ["This is from the ", {k: "Vishnu Purana"}, "; the Shiva Purana calls him ", {k: "self-born"}, "."]},
    {t: L[3], e: nx(3), pills: [["आज की कथा", L[3] + 0.2], ["अंत में आपकी राय", L[3] + 1.8]], cap: ["Today the Vishnu Purana's story, and ", {k: "your view"}, " at the end."]},
    {t: L[4], e: nx(4), pills: [["कल्प का आरंभ", L[4] + 0.2]], cap: ["At the start of the kalpa, ", {k: "Brahma was creating"}, " the world."]},
    {t: L[5], e: nx(5), pills: [["मेरे जैसा पुत्र", L[5] + 0.2]], cap: ["He prayed for ", {k: "a son like himself"}, "."]},
    {t: L[6], e: nx(6), pills: [["नील-लोहित बालक", L[6] + 0.2]], cap: ["Before him appeared a ", {k: "blue-red child"}, "."]},
    {t: L[7], e: nx(7), pills: [["रोता, दौड़ता बालक", L[7] + 0.2]], cap: ["The child was ", {k: "crying softly"}, ", running here and there."]},
    {t: L[8], e: nx(8), pills: [["नीललोहित", L[8] + 0.2]], cap: ["Blue and red: so one of Shiva's names is ", {k: "Neelalohita"}, "."]},
    {t: L[9], e: nx(9), pills: [["क्यों रोते हो?", L[9] + 0.2]], cap: ["Brahma asked: son, ", {k: "why do you cry?"}]},
    {t: L[10], e: nx(10), pills: [["मुझे नाम दीजिए", L[10] + 0.2]], cap: ["He gave no reason, only said: ", {k: "give me a name"}, "."]},
    {t: L[11], e: nx(11), pills: [["रुद्र = रोया", L[11] + 0.2]], cap: ["You cried, so your name will be ", {k: "Rudra"}, ". Now be calm."]},
    {t: L[12], e: nx(12), pills: [["रुद् = रोना", L[12] + 0.2]], cap: ["In Sanskrit, ", {k: "'rud' means to cry"}, ". That is how Rudra came to be."]},
    {t: L[13], e: nx(13), pills: [["सात बार और", L[13] + 0.2]], cap: ["But the child was not calmed; he cried ", {k: "seven more times"}, "."]},
    {t: L[14], e: nx(14), pills: [["हर बार नया नाम", L[14] + 0.2]], cap: ["And each time, Brahma gave him ", {k: "a new name"}, "."]},
    {t: L[15], e: nx(15), pills: [["8 नाम", L[15] + 0.2]], cap: ["Bhava, Sharva, Ishana, Pashupati, Bhima, Ugra, and the eighth, ", {k: "Mahadev"}, "."]},
    {t: L[16], e: nx(16), pills: [["सृष्टि में स्थान", L[16] + 0.2]], cap: ["Then every name was given ", {k: "a place in creation"}, "."]},
    {t: L[17], e: nx(17), pills: [["रुद्र: सूर्य", L[17] + 0.2], ["भव: जल", L[17] + 1.8]], cap: ["Rudra the ", {k: "sun"}, ", Bhava ", {k: "water"}, ", Sharva ", {k: "earth"}, ", Ishana ", {k: "air"}, "."]},
    {t: L[18], e: nx(18), pills: [["पशुपति: अग्नि", L[18] + 0.2], ["महादेव: चंद्रमा", L[18] + 1.8]], cap: ["Pashupati ", {k: "fire"}, ", Bhima ", {k: "sky"}, ", Ugra the ", {k: "yajna priest"}, ", Mahadev the ", {k: "moon"}, "."]},
    {t: L[19], e: nx(19), pills: [["पत्नी और पुत्र", L[19] + 0.2]], cap: ["Each form was also given ", {k: "a wife and a son"}, "."]},
    {t: L[20], e: nx(20), pills: [["अष्टमूर्ति", L[20] + 0.2]], cap: ["So Mahadev is called ", {k: "Ashtamurti"}, ", living in all creation in eight forms."]},
    {t: L[21], e: nx(21), pills: [["सब में शिव", L[21] + 0.2]], cap: ["Water, earth, fire, air, sky, sun, moon, yajna: ", {k: "nowhere without Shiva"}, "."]},
    {t: L[22], e: nx(22), pills: [["सूर्य को जल", L[22] + 0.2]], cap: ["The sun you offer water to each morning is, in this story, ", {k: "a form of Shiva"}, "."]},
    {t: L[23], e: nx(23), pills: [["हमारी सीख", L[23] + 0.2], ["पहले सुनिए", L[23] + 1.8]], cap: ["Our lesson: behind every tear is a need. ", {k: "Listen first"}, ", then explain."]},
    {t: L[24], e: nx(24), pills: [["आपकी राय", L[24] + 0.2], ["कमेंट कीजिए", L[24] + 1.8]], cap: ["Your view: was Mahadev born, or ", {k: "self-born"}, "? Comment below."]},
    {t: L[25], e: nx(25), pills: [["प्रिय नाम?", L[25] + 0.2]], cap: ["And which of the eight names is ", {k: "dearest to you"}, "?"]},
    {t: L[26], e: nx(26), pills: [["सब्सक्राइब कीजिए", L[26] + 0.2]], cap: ["For untold stories every day, ", {k: "subscribe to YugYogii"}, "."]},
    {t: L[27], e: DUR + 1, pills: [["हर हर महादेव", L[27] + 0.2], ["सब्सक्राइब कीजिए", L[27] + 1.8]], cap: [{k: "Har Har Mahadev"}, "."]},
  ];
};

const DAWN = ['#3a2a5a', '#8a5a8a', '#e8a07a'];
const COSMIC = ['#0e0a24', '#2a1a4a', '#5a3a7a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SKY = (L) => [[0, ...COSMIC], [L[4], ...DAWN], [L[16], ...COSMIC], [L[22], ...GOLD], [L[23], ...DAY], [L[24], ...CTA]];

const scenes = [
  // 0 महादेव का पहला नाम 'रुद्र' क्यों पड़ा?
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1150} r={380} o={0.8} />
      <At x={540} s={0.6}><Child t={t} /></At>
      <Tag x={540} y={820} text="रुद्र" s={1.2} o={k(0.8, 1.3)} />
      <g transform="translate(820 820)"><Q t={t} s={0.5} /></g>
    </g>
  ),
  // 1 और प्रकट होते ही, वे रोए क्यों?
  ({t, k}) => (
    <g>
      <At x={300} s={0.7}><Brahma4 t={t} arm={0.4} /></At>
      <At x={760} s={0.5} flip><Child t={t} /></At>
      <g transform="translate(760 900)"><Q t={t} s={0.55} /></g>
    </g>
  ),
  // 2 ये कथा विष्णु पुराण में मिलती है। शिव पुराण में महादेव स्वयं
  ({t, k}) => (
    <g>
      <Scroll y={860} a="विष्णु पुराण" b="नीललोहित बालक" o={k(0, 0.5)} />
      <Tag y={1260} text="शिव पुराण: स्वयंभू" s={0.85} bg="#3a2a6a" o={k(1.4, 1.9)} />
    </g>
  ),
  // 3 तो आज विष्णु पुराण की कथा, और अंत में आपकी राय।
  ({t, k}) => (
    <g>
      <g transform="translate(320 1020) scale(0.8)"><Book glow={0.5} /></g>
      <g transform="translate(760 1020) scale(0.8)"><Book glow={0.5} /></g>
      <Lbl x={320} y={860} text="विष्णु पुराण" s={0.7} />
      <Lbl x={760} y={860} text="शिव पुराण" s={0.7} />
      <g transform="translate(540 1260)"><Q t={t} s={0.5} /></g>
      <Lbl y={1400} text="आपकी राय" c="#f5c542" o={k(1, 1.5)} />
    </g>
  ),
  // 4 कल्प के आरंभ में, ब्रह्मा जी सृष्टि रच रहे थे।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={420} o={0.6} />
      <g transform={`translate(540 ${FLOOR - 40})`}><Lotus s={1.6} /></g>
      <At x={540} y={FLOOR - 70} s={0.72}><Brahma4 t={t} folded={1} /></At>
      <Bub x={780} y={600} text="सृष्टि" s={0.85} o={k(0.8, 1.3)} />
    </g>
  ),
  // 5 उन्होंने ध्यान किया, कि मुझे अपने जैसा एक पुत्र मिले।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={420} o={0.6} />
      <g transform={`translate(540 ${FLOOR - 40})`}><Lotus s={1.6} /></g>
      <At x={540} y={FLOOR - 70} s={0.72}><Brahma4 t={t} folded={1} /></At>
      <Bub x={780} y={600} text="मेरे जैसा पुत्र" s={0.85} o={k(0.8, 1.3)} />
    </g>
  ),
  // 6 तभी उनके सामने, नील-लोहित वर्ण का एक बालक प्रकट हुआ।
  ({t, k}) => (
    <g>
      <At x={260} s={0.62}><Brahma4 t={t} arm={0.5 * k(0, 1)} /></At>
      <Aura cx={720} cy={1150} r={360 * k(0, 0.8)} o={1} />
      <g opacity={k(0.3, 1)}><At x={720} s={0.5 * (0.7 + 0.3 * k(0.3, 1.2))}><Child t={t} cry={k(1, 1.6)} /></At></g>
      <Lbl x={720} y={760} text="नील-लोहित" s={0.8} c="#f5c542" o={k(1.4, 1.9)} />
    </g>
  ),
  // 7 वो बालक धीमे स्वर में रो रहा था, और इधर उधर दौड़ रहा था।
  ({t, k}) => (
    <g>
      <At x={200} s={0.58}><Brahma4 t={t} /></At>
      <At x={660 + 170 * Math.sin(t * 1.6)} s={0.5} flip={Math.cos(t * 1.6) < 0}><Child t={t} /></At>
    </g>
  ),
  // 8 नीला भी, और लाल भी। इसीलिए शिव का एक नाम नीललोहित भी है।
  ({t, k}) => (
    <g>
      <At x={540} s={0.66}><Child t={t} cry={0.4} /></At>
      <Tag x={330} y={760} text="नीला" bg="#3a5aa8" o={k(0.2, 0.7)} />
      <Tag x={750} y={760} text="लाल" bg="#a8282a" o={k(0.8, 1.3)} />
      <Lbl y={1560} text="नीललोहित" c="#f5c542" o={k(1.8, 2.3)} />
    </g>
  ),
  // 9 ब्रह्मा जी ने पूछा, पुत्र, क्यों रोते हो?
  ({t, k}) => (
    <g>
      <At x={300} s={0.7}><Brahma4 t={t} arm={0.6} /></At>
      <At x={760} s={0.5} flip><Child t={t} /></At>
      <Bub x={330} y={600} text="क्यों रोते हो?" o={k(0.2, 0.7)} tail={1} />
    </g>
  ),
  // 10 बालक ने कोई कारण नहीं बताया। बस इतना कहा, मुझे नाम दीजिए।
  ({t, k}) => (
    <g>
      <At x={300} s={0.7}><Brahma4 t={t} /></At>
      <At x={760} s={0.5} flip><Child t={t} /></At>
      <Bub x={720} y={720} text="मुझे नाम दीजिए" s={0.85} o={k(0.4, 0.9)} tail={1} />
    </g>
  ),
  // 11 ब्रह्मा जी बोले, तुम रोए हो, इसलिए तुम्हारा नाम रुद्र होगा। 
  ({t, k}) => (
    <g>
      <At x={300} s={0.7}><Brahma4 t={t} arm={0.8} /></At>
      <At x={760} s={0.5} flip><Child t={t} cry={1 - k(1.6, 2.6)} /></At>
      <Tag x={760} y={880} text="रुद्र" s={1.3} o={k(0.6, 1.1)} />
      <Bub x={330} y={600} text="अब शांत हो जाओ" s={0.8} o={k(2.2, 2.7)} tail={1} />
    </g>
  ),
  // 12 संस्कृत में 'रुद्' का अर्थ है रोना। यहीं से नाम बना, रुद्र।
  ({t, k}) => (
    <g>
      <Lbl y={820} text="रुद् = रोना" s={1.4} c="#f5c542" o={k(0.2, 0.7)} />
      <Lbl y={1000} text="↓" s={1.2} o={k(1.2, 1.6)} />
      <Tag y={1180} text="रुद्र" s={1.4} o={k(1.6, 2.1)} />
      <At x={860} s={0.38}><Child t={t} /></At>
    </g>
  ),
  // 13 पर बालक शांत नहीं हुआ। वो सात बार और रोया।
  ({t, k}) => {
    const n = 1 + Math.min(6, Math.floor(7 * k(0.3)));
    return (
      <g>
        <At x={540} s={0.6}><Child t={t} /></At>
        <Num x={540} y={820} n={`${n}`} s={1.1} />
        <Lbl y={900} text="बार और" s={0.7} />
      </g>
    );
  },
  // 14 और हर बार, ब्रह्मा जी ने उसे एक नया नाम दिया।
  ({t, k}) => (
    <g>
      <At x={280} s={0.66}><Brahma4 t={t} arm={0.5 + 0.3 * Math.sin(t * 3)} /></At>
      <At x={760} s={0.5} flip><Child t={t} /></At>
      <Tag x={760} y={860} text="+ नया नाम" s={0.9} o={k(0.4, 0.9)} />
    </g>
  ),
  // 15 भव, शर्व, ईशान, पशुपति, भीम, उग्र, और आठवाँ नाम, महादेव।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1150} r={420} o={0.7} />
      <At x={540} s={0.5}><Child t={t} cry={0.6} /></At>
      <NameRing cy={1050} R={360} t={t} on={(i) => (i === 0 ? 1 : k(0.15 + 0.62 * (i - 1), 0.5 + 0.62 * (i - 1)))} />
    </g>
  ),
  // 16 फिर हर नाम को, सृष्टि में एक स्थान मिला।
  ({t, k}) => (
    <g>
      <NameRing cy={960} R={380} t={t} />
      <g transform="translate(540 960)"><Halo r={120} t={t} o={k(0.6, 1.4)} /></g>
      <Lbl y={985} text="सृष्टि में स्थान" s={0.8} c="#f5c542" o={k(0.8, 1.3)} />
    </g>
  ),
  // 17 रुद्र को सूर्य, भव को जल, शर्व को पृथ्वी, ईशान को वायु।
  ({t, k}) => (
    <g>
      <Ashta t={t} on={(i) => (i < 0 ? 0.25 : i < 4 ? k(0.2 + (i - 0) * 0.9, 0.6 + (i - 0) * 0.9) : 0)} names={1} />
      <At x={540} y={1200} s={0.4}><Shiva t={t} folded={1} /></At>
    </g>
  ),
  // 18 पशुपति को अग्नि, भीम को आकाश, उग्र को यज्ञ करने वाला ब्राह्म
  ({t, k}) => (
    <g>
      <Ashta t={t} on={(i) => (i < 4 ? 0.25 : i < 8 ? k(0.2 + (i - 4) * 0.9, 0.6 + (i - 4) * 0.9) : 0)} names={1} />
      <At x={540} y={1200} s={0.4}><Shiva t={t} folded={1} /></At>
    </g>
  ),
  // 19 कथा आगे बताती है, कि हर रूप को एक पत्नी और एक पुत्र भी मिला।
  ({t, k}) => (
    <g>
      <At x={300} s={0.6}><Shiva t={t} /></At>
      <At x={560} s={0.56} flip><Lady t={t} /></At>
      <At x={790} s={0.36}><Child t={t} cry={0} /></At>
      <Lbl y={760} text="× 8" s={1.4} c="#f5c542" o={k(1, 1.5)} />
    </g>
  ),
  // 20 इसीलिए महादेव को अष्टमूर्ति भी कहा जाता है, आठ रूपों में पूर
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={960} r={500} o={0.8} />
      <Ashta t={t} on={() => 1} />
      <At x={540} y={1200} s={0.46}><Shiva t={t} arm={0.4} /></At>
      <Tag y={1470} text="अष्टमूर्ति" s={1.1} o={k(0.6, 1.1)} />
    </g>
  ),
  // 21 जल, पृथ्वी, अग्नि, वायु, आकाश, सूर्य, चंद्रमा, और यज्ञ। ऐसा 
  ({t, k}) => (
    <g>
      <Ashta t={t} on={(i) => k(0.1 + i * 0.5, 0.4 + i * 0.5)} names={1} />
      <Lbl y={985} text="शिव" s={1.3} c="#f5c542" o={k(4.3, 4.8)} />
    </g>
  ),
  // 22 जिस सूर्य को आप सुबह जल देते हैं, इस कथा में वो भी शिव का एक
  ({t, k}) => (
    <g>
      <g transform="translate(720 820)"><SunGod t={t} r={110} glow={0.9} /></g>
      <At x={330} s={0.72}><Devotee t={t} arm={1} /></At>
      {[0, 1, 2, 3, 4].map((i) => { const q = (t * 1.5 + i / 5) % 1; return <circle key={i} cx={420 + 60 * q} cy={980 + 260 * q} r="9" fill="#7ec8f0" opacity={1 - q} />; })}
      <Lbl x={720} y={1060} text="शिव का रूप" s={0.75} c="#f5c542" o={k(1.6, 2.1)} />
    </g>
  ),
  // 23 हमारी सीख: हर आँसू के पीछे एक माँग होती है। पहले उसे सुनिए, 
  ({t, k}) => (
    <g>
      <At x={380} s={0.72} rot={-6}><Common t={t} folded={1} /></At>
      <At x={700} s={0.45} flip><Child t={t} cry={1 - k(1.2, 2.2)} /></At>
      <Bub x={620} y={760} text="सुनो" s={0.8} o={k(0.4, 0.9)} tail={-1} />
      <Lbl y={600} text="पहले सुनिए" c="#f5c542" o={k(1.4, 1.9)} />
    </g>
  ),
  // 24 अब आपकी राय: महादेव जन्मे थे, या स्वयंभू हैं? कमेंट में लिखि
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={420} o={0.6} />
      <At x={540} s={0.6}><Shiva t={t} folded={1} /></At>
      <g transform="translate(540 700)"><Q t={t} s={0.6} /></g>
    </g>
  ),
  // 25 और इन आठ नामों में से आपका प्रिय नाम कौन सा है?
  ({t, k}) => (<g><NameGrid o={k(0, 0.5)} /></g>),
  // 26 ऐसी अनसुनी कथाएँ रोज़ सुनने के लिए, YugYogii को सब्सक्राइब क
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={520} o={0.9} />
      <At x={540} s={0.66}><Shiva t={t} arm={0.6} /></At>
      <g transform="translate(540 595)"><Halo r={110} t={t} o={0.9} /></g>
    </g>
  ),
  // 27 हर हर महादेव।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={520} o={0.9} />
      <At x={540} s={0.66}><Shiva t={t} arm={0.6} /></At>
      <g transform="translate(540 595)"><Halo r={110} t={t} o={0.9} /></g>
    </g>
  ),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'lrudra', options: ["स्वयंभू हैं", "ब्रह्मा जी से प्रकट हुए", "दोनों कथाएँ सही"]});

const Thumb = () => (
  <Cover sky={COSMIC} title="रुद्र नाम क्यों?" pill="महादेव के 8 नाम">
    <Aura cx={540} cy={1180} r={420} o={0.9} />
    <At x={540} y={FLOOR} s={0.62}><Child t={0.3} /></At>
    <NameRing cy={1120} R={360} t={0} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="LRUDRA" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="LRUDRAThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
