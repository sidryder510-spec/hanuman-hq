// Re-cut of lramnaam.jsx for episode long-ramnaam-baan-v2 (made by recut_comp.py from recut.json).
// "श्रीराम का बाण राम नाम से क्यों हारा?" — YouTube long cut (Panchmukhi follow-up, Sid "Render them" 18 Dec 2026). Puppet-stage format.
// Script: teams/yugyogii/episodes/long-ramnaam-baan/lines.json. Sources: see that file. Built from /gen comps spec; only kit.jsx is staged.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot} from './kit.jsx';
import TIMING from './lramnaam2.timing.json';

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


// ---------- Ram naam story props ----------
const Kashi = (p) => <King c="#6a3a8a" {...p} />;
const Vishwa = (p) => <Rishi {...p} />;
// glowing name shield around (x, y); arrows stop at its edge
const Shield = ({x, y = 1150, r = 230, t, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r * 1.4} fill="url(#aura)" />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#f5c542" strokeWidth={8 + 3 * Math.sin(t * 5)} strokeDasharray="30 18" transform={`rotate(${t * 20} ${x} ${y})`} />
    <text x={x} y={y - r - 24} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="64" fill="#f5c542" stroke="#1d1124" strokeWidth="9" paintOrder="stroke">राम</text>
  </g>
);
// arrows from the left that fly in and freeze at the shield edge
const Halted = ({n = 1, x0 = 260, x1 = 610, y = 960, p = 1}) => (
  <g>{Array.from({length: n}, (_, i) => { const q = Math.max(0, Math.min(1, p * n - i)); const xe = x0 + (x1 - x0) * q; return q > 0 ? <Arrow key={i} x1={xe - 150} y1={y + i * 70} x2={xe} y2={y + i * 70} /> : null; })}</g>
);
const Chant = ({t, o = 1}) => (
  <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <text key={i} x={540 + (i - 1) * 220} y={900 - 260 * k} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="58" fill="#f5c542" stroke="#1d1124" strokeWidth="8" paintOrder="stroke" opacity={Math.sin(k * 3.14)}>राम</text>; })}</g>
);
const Throne = ({x = 540}) => (
  <g transform={`translate(${x} ${FLOOR})`}>
    <rect x="-150" y="-360" width="300" height="360" rx="30" fill="#a8282a" stroke="#f4d35e" strokeWidth="8" />
    <path d="M-170 -360 Q 0 -460 170 -360Z" fill="#f4d35e" />
  </g>
);

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  return [
    {t: -0.3, e: nx(0), pills: [["राम का बाण", -0.5], ["राम नाम से हारा?", 1.4]], cap: ["Why did ", {k: "Shri Ram's arrow"}, " lose to Ram's name?"]},
    {t: L[1], e: nx(1), pills: [["हनुमान जी", L[1] + 0.2], ["प्रभु के सामने?", L[1] + 1.8]], cap: ["And why did Hanuman stand ", {k: "before his own Lord"}, "?"]},
    {t: L[2], e: nx(2), pills: [["लोक कथा", L[2] + 0.2], ["रूप बदलते हैं", L[2] + 1.8]], cap: ["A ", {k: "folk tale"}, ", not in Valmiki; its tellings vary by place."]},
    {t: L[3], e: nx(3), pills: [["अयोध्या के राजा", L[3] + 0.2]], cap: ["Shri Ram had become ", {k: "king of Ayodhya"}, "."]},
    {t: L[4], e: nx(4), pills: [["काशी के राजा", L[4] + 0.2]], cap: ["One day ", {k: "a king of Kashi"}, " came to the court."]},
    {t: L[5], e: nx(5), pills: [["विश्वामित्र", L[5] + 0.2], ["अस्त्र विद्या के गुरु", L[5] + 1.8]], cap: ["Sage ", {k: "Vishwamitra"}, " sat there too, the guru who taught Ram his weapons."]},
    {t: L[6], e: nx(6), pills: [["अपमान", L[6] + 0.2]], cap: ["But the king of Kashi ", {k: "insulted Vishwamitra"}, "."]},
    {t: L[7], e: nx(7), pills: [["उसे दंड दो", L[7] + 0.2]], cap: ["Angry, the sage told Ram: ", {k: "punish this king"}, "."]},
    {t: L[8], e: nx(8), pills: [["गुरु की आज्ञा", L[8] + 0.2], ["प्रण", L[8] + 1.8]], cap: ["Ram could never refuse his guru. ", {k: "He took a vow"}, "."]},
    {t: L[9], e: nx(9), pills: [["राजा काँप गए", L[9] + 0.2]], cap: ["The king trembled. ", {k: "Who escapes Ram's arrow?"}]},
    {t: L[10], e: nx(10), pills: [["ताड़का", L[10] + 0.2], ["रावण", L[10] + 1.8]], cap: ["The same arrow that ended ", {k: "Tadaka and Ravana"}, "."]},
    {t: L[11], e: nx(11), pills: [["हनुमान जी की शरण", L[11] + 0.2]], cap: ["He fled straight to ", {k: "Hanuman for refuge"}, "."]},
    {t: L[12], e: nx(12), pills: [["धर्मसंकट", L[12] + 0.2]], cap: ["A ", {k: "dilemma"}, ": his Lord's vow, or the one who sought refuge."]},
    {t: L[13], e: nx(13), pills: [["राम नाम जपते रहिए", L[13] + 0.2]], cap: ["Hanuman said: do not fear. ", {k: "Keep chanting Ram's name"}, ", never stop."]},
    {t: L[14], e: nx(14), pills: [["राम राम राम", L[14] + 0.2]], cap: ["The king closed his eyes and chanted: ", {k: "Ram, Ram, Ram"}, "."]},
    {t: L[15], e: nx(15), pills: [["रुकना नहीं", L[15] + 0.2]], cap: ["His only support now: ", {k: "keep chanting"}, ", not a moment's pause."]},
    {t: L[16], e: nx(16), pills: [["बाण ठहर गया", L[16] + 0.2]], cap: ["Ram released an arrow. It reached the king, and ", {k: "stopped"}, "."]},
    {t: L[17], e: nx(17), pills: [["राम नाम वाले को भेजिए", L[17] + 0.2]], cap: ["Send this to someone who ", {k: "chants Ram's name daily"}, "."]},
    {t: L[18], e: nx(18), pills: [["दूसरा", L[18] + 0.2], ["तीसरा बाण", L[18] + 1.8]], cap: ["A second, a third. ", {k: "Not one could touch"}, " the king."]},
    {t: L[19], e: nx(19), pills: [["नाम ने बाण रोका", L[19] + 0.2]], cap: ["His own name had ", {k: "stopped his own arrow"}, "."]},
    {t: L[20], e: nx(20), pills: [["राम से बड़ा", L[20] + 0.2], ["राम का नाम", L[20] + 1.8]], cap: ["The king was saved: ", {k: "Ram's name is greater"}, " than Ram."]},
    {t: L[21], e: nx(21), pills: [["नाम पर भरोसा", L[21] + 0.2]], cap: ["Hanuman did not oppose his Lord. He ", {k: "trusted his Lord's name"}, "."]},
    {t: L[22], e: nx(22), pills: [["नाम = कवच", L[22] + 0.2]], cap: ["A name taken with a true heart is ", {k: "the strongest shield"}, "."]},
    {t: L[23], e: nx(23), pills: [["ये उसे भेजिए", L[23] + 0.2]], cap: ["Send this to someone who ", {k: "trusts Ram's name in hard times"}, "."]},
    {t: L[24], e: nx(24), pills: [["कमेंट कीजिए", L[24] + 0.2], ["कितनी बार?", L[24] + 1.8]], cap: ["How many times a day do you ", {k: "take Ram's name"}, "? Comment."]},
    {t: L[25], e: nx(25), pills: [["जय श्री राम", L[25] + 0.2], ["सब्सक्राइब कीजिए", L[25] + 1.8]], cap: [{k: "Jai Shri Ram"}, "."]},
  ];
};

const COURT = ['#4a2a2a', '#a8604a', '#f0c08a'];
const STORM = ['#1a1424', '#4a2a3a', '#8a4a3a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const DUSK = ['#3a2244', '#a8504a', '#f0a05a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SKY = (L) => [[0, ...STORM], [L[2], ...DUSK], [L[3], ...COURT], [L[9], ...STORM], [L[11], ...DUSK], [L[16], ...STORM], [L[20], ...GOLD], [L[24], ...DAY], [L[25], ...CTA]];

const scenes = [
  // 0 श्रीराम का बाण, राम नाम से क्यों हारा?
  ({t, k}) => (
    <g>
      <At x={180} s={0.56}><Ram arm={0.8} /><Bow /></At>
      <Shield x={800} r={200} t={t} o={k(0.3, 0.9)} />
      <At x={800} s={0.5} flip><Kashi folded={1} /></At>
      <Halted n={1} x1={560} p={k(0, 0.8)} />
      <g transform="translate(540 700)"><Q t={t} s={0.5} /></g>
    </g>
  ),
  // 1 और उस दिन हनुमान जी, अपने ही प्रभु के सामने क्यों खड़े हुए?
  ({t, k}) => (
    <g>
      <At x={170} s={0.54}><Ram arm={0.5} /><Bow /></At>
      <At x={560} s={0.6}><Hanuman t={t} folded={1} /></At>
      <At x={900} s={0.46} flip><Kashi folded={1} /></At>
      <g transform="translate(560 640)"><Q t={t} s={0.45} /></g>
    </g>
  ),
  // 2 ये रामायण से जुड़ी एक लोक कथा है, वाल्मीकि रामायण में नहीं। 
  ({t, k}) => (
    <g>
      <Scroll y={900} a="लोक कथा" b="रूप बदल जाते हैं" o={k(0, 0.5)} />
    </g>
  ),
  // 3 श्रीराम अयोध्या के राजा बन चुके थे।
  ({t, k}) => (
    <g>
      <Throne x={540} />
      <At x={540} y={FLOOR - 40} s={0.6}><Ram /></At>
      <g transform="translate(540 1010)"><Halo r={90} t={t} o={0.8} /></g>
      <Tag y={720} text="अयोध्या" bg="#a8282a" o={k(0.4, 0.9)} />
    </g>
  ),
  // 4 एक दिन काशी के एक राजा, सभा में आए।
  ({t, k}) => (
    <g>
      <Throne x={260} />
      <At x={260} y={FLOOR - 40} s={0.52}><Ram /></At>
      <At x={980 - 200 * k(0, 1.4)} s={0.56} flip><Kashi /></At>
      <Tag x={760} y={720} text="काशी के राजा" bg="#6a3a8a" o={k(0.8, 1.3)} />
    </g>
  ),
  // 5 वहीं ऋषि विश्वामित्र भी बैठे थे, वही गुरु, जिन्होंने श्रीराम
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1150} r={380} o={0.7} />
      <At x={540} s={0.64}><Vishwa folded={1} /></At>
      <Tag y={620} text="विश्वामित्र" bg="#c0602d" o={k(0.2, 0.7)} />
      <Lbl y={720} text="अस्त्र विद्या के गुरु" s={0.8} c="#f5c542" o={k(1.4, 1.9)} />
    </g>
  ),
  // 6 पर काशी के राजा से, विश्वामित्र का अपमान हो गया।
  ({t, k}) => (
    <g>
      <At x={300} s={0.62}><Vishwa arm={0.8 * k(0.6, 1)} /></At>
      <At x={760} s={0.56} flip><Kashi arm={0.4} /></At>
      <Bub x={400} y={640} text="अपमान!" spiky tail={1} o={k(0.6, 1.1)} />
    </g>
  ),
  // 7 विश्वामित्र क्रोधित हुए, और श्रीराम से बोले, इस राजा को दंड 
  ({t, k}) => (
    <g>
      <At x={300} s={0.62}><Vishwa arm={0.9} /></At>
      <At x={760} s={0.58} flip><Ram folded={1} /></At>
      <Bub x={320} y={600} text="उसे दंड दो" tail={1} o={k(0.3, 0.8)} />
    </g>
  ),
  // 8 गुरु की आज्ञा, श्रीराम कभी टाल नहीं सकते थे। उन्होंने प्रण ल
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1100} r={420} o={0.7} />
      <At x={540} s={0.66}><Ram arm={0.8} /><Bow /></At>
      <Tag y={720} text="प्रण" s={1.2} bg="#a8282a" o={k(0.6, 1.1)} />
    </g>
  ),
  // 9 ये सुनकर काशी के राजा काँप गए। श्रीराम के बाण से कौन बच सकता
  ({t, k}) => (
    <g>
      <At x={540 + 8 * Math.sin(t * 30)} s={0.62}><Kashi folded={0.6} /></At>
      <g transform="translate(540 680)"><Q t={t} s={0.55} /></g>
    </g>
  ),
  // 10 वही बाण, जिसने ताड़का से लेकर रावण तक का अंत किया था।
  ({t, k}) => (
    <g>
      <Arrow x1={140} y1={900} x2={140 + 800 * k(0, 1.2)} y2={900} />
      <Tag x={330} y={1150} text="ताड़का" bg="#5a3a5a" o={k(0.6, 1.1)} />
      <Tag x={750} y={1150} text="रावण" bg="#8e1c14" o={k(1.4, 1.9)} />
    </g>
  ),
  // 11 वे भागे, और सीधे हनुमान जी की शरण में पहुँचे।
  ({t, k}) => (
    <g>
      <At x={300} s={0.62}><Hanuman t={t} /></At>
      <At x={980 - 300 * k(0, 1.4)} s={0.54} flip><Kashi folded={k(1.2, 1.8)} /></At>
      <Tag x={700} y={720} text="शरण" bg="#c0502d" o={k(1.2, 1.7)} />
    </g>
  ),
  // 12 हनुमान जी के सामने बड़ा धर्मसंकट था। एक तरफ प्रभु का प्रण, द
  ({t, k}) => (
    <g>
      <At x={540} s={0.62}><Hanuman t={t} folded={1} /></At>
      <Tag x={280} y={760} text="प्रभु का प्रण" s={0.8} bg="#a8282a" o={k(0.3, 0.8)} />
      <Tag x={800} y={760} text="शरणागत" s={0.8} bg="#6a3a8a" o={k(1.3, 1.8)} />
    </g>
  ),
  // 13 हनुमान जी बोले, डरिए मत। बस एक काम कीजिए, राम नाम जपते रहिए,
  ({t, k}) => (
    <g>
      <At x={320} s={0.64}><Hanuman t={t} /></At>
      <At x={760} s={0.54} flip><Kashi folded={1} /></At>
      <Bub x={360} y={600} text="राम नाम जपते रहिए" s={0.85} tail={1} o={k(0.4, 0.9)} />
    </g>
  ),
  // 14 राजा ने आँखें बंद कीं, और जपने लगे, राम, राम, राम।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1150} r={380} o={0.7} />
      <At x={540} s={0.62}><Kashi folded={1} /></At>
      <Chant t={t} o={k(0.4, 1)} />
    </g>
  ),
  // 15 अब राजा का एक ही सहारा था, जपते रहना। एक पल भी न रुकना।
  ({t, k}) => (
    <g>
      <g transform="translate(540 1000) scale(0.9)"><Mala count={Math.floor(36 * k(0, 2.5))} /></g>
      <Lbl y={1010} text="राम" s={1.2} c="#f5c542" />
      <Tag y={1330} text="एक पल न रुकना" bg="#8e1c14" o={k(1, 1.5)} />
    </g>
  ),
  // 16 श्रीराम ने बाण चलाया। पर बाण राजा तक पहुँचकर, ठहर गया।
  ({t, k}) => (
    <g>
      <At x={180} s={0.56}><Ram arm={0.8} /><Bow /></At>
      <Shield x={800} r={200} t={t} />
      <At x={800} s={0.5} flip><Kashi folded={1} /></At>
      <Halted n={1} x1={560} p={k(0, 0.9)} />
    </g>
  ),
  // 16 श्रीराम ने बाण चलाया। पर बाण राजा तक पहुँचकर, ठहर गया।
  ({t, k}) => (
    <g>
      <At x={180} s={0.56}><Ram arm={0.8} /><Bow /></At>
      <Shield x={800} r={200} t={t} />
      <At x={800} s={0.5} flip><Kashi folded={1} /></At>
      <Halted n={1} x1={560} p={k(0, 0.9)} />
    </g>
  ),
  // 17 दूसरा बाण, तीसरा बाण। राम नाम के आगे, एक भी बाण राजा को छू न
  ({t, k}) => (
    <g>
      <At x={180} s={0.56}><Ram arm={0.8} /><Bow /></At>
      <Shield x={800} r={200} t={t} />
      <At x={800} s={0.5} flip><Kashi folded={1} /></At>
      <Halted n={3} x1={560} y={880} p={k(0, 2.2)} />
    </g>
  ),
  // 18 अपने ही नाम ने, अपने ही बाण को रोक दिया था।
  ({t, k}) => (
    <g>
      <At x={260} s={0.6}><Ram folded={k(0.4, 1.2)} /></At>
      <Shield x={780} r={200} t={t} />
      <At x={780} s={0.5} flip><Kashi folded={1} /></At>
      <Tag y={720} text="नाम ने बाण रोका" s={0.9} bg="#3a2a6a" o={k(0.6, 1.1)} />
    </g>
  ),
  // 19 अंत में राजा बच गए। और सबने माना, राम से भी बड़ा है राम का न
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1150} r={420} o={0.8} />
      <At x={540} s={0.62}><Kashi arm={0.5} /></At>
      <g transform="translate(540 760)"><Tick o={k(0.2, 0.7)} /></g>
      <Lbl y={640} text="राम से बड़ा राम का नाम" s={0.85} c="#f5c542" o={k(1, 1.5)} />
    </g>
  ),
  // 21 और हनुमान जी ने उस दिन, प्रभु का विरोध नहीं किया। प्रभु के न
  ({t, k}) => (
    <g>
      <Aura cx={300} cy={1100} r={380} o={0.8} />
      <At x={300} s={0.6}><Ram /></At>
      <g transform="translate(300 1020)"><Halo r={90} t={t} o={0.8} /></g>
      <At x={760} s={0.6} flip><Hanuman t={t} folded={1} /></At>
      <Lbl y={720} text="नाम पर भरोसा" c="#f5c542" o={k(0.8, 1.3)} />
    </g>
  ),
  // 22 हमारी सीख: सच्चे मन से लिया गया नाम, सबसे बड़ा कवच है।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1100} r={460} o={0.8} />
      <At x={540} s={0.62}><Kashi /></At>
      <Shield x={540} y={1150} r={300} t={t} o={k(0.6, 1.2)} />
      <Tag y={690} text="सबसे बड़ा कवच" bg="#a8282a" o={k(1.2, 1.7)} />
    </g>
  ),
  // 22 हमारी सीख: सच्चे मन से लिया गया नाम, सबसे बड़ा कवच है।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1100} r={460} o={0.8} />
      <At x={540} s={0.62}><Kashi /></At>
      <Shield x={540} y={1150} r={300} t={t} o={k(0.6, 1.2)} />
      <Tag y={690} text="सबसे बड़ा कवच" bg="#a8282a" o={k(1.2, 1.7)} />
    </g>
  ),
  // 23 आप दिन में कितनी बार राम नाम लेते हैं? कमेंट में लिखिए।
  ({t, k}) => (
    <g>
      <g transform="translate(540 1050) scale(0.9)"><Mala count={Math.floor(36 * k(0, 2))} /></g>
      <Num y={1100} n={Math.floor(108 * k(0, 2))} s={0.55} />
      <g transform="translate(540 720)"><Q t={t} s={0.5} /></g>
    </g>
  ),
  // 23 आप दिन में कितनी बार राम नाम लेते हैं? कमेंट में लिखिए।
  ({t, k}) => (
    <g>
      <g transform="translate(540 1050) scale(0.9)"><Mala count={Math.floor(36 * k(0, 2))} /></g>
      <Num y={1100} n={Math.floor(108 * k(0, 2))} s={0.55} />
      <g transform="translate(540 720)"><Q t={t} s={0.5} /></g>
    </g>
  ),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'lramnaam2', bubble: {line: 17, text: 'ये उसे भेजिए', y: 400}, optionsLine: 24, options: ["रोज़ 108 बार", "दिन में कुछ बार", "अभी नहीं"]});

const Thumb = () => (
  <Cover sky={STORM} title="राम से बड़ा कौन?" pill="राम नाम की कथा">
    <At x={200} y={FLOOR} s={0.55}><Ram arm={0.8} /><Bow /></At>
    <Shield x={800} y={1180} r={200} t={0} />
    <At x={800} y={FLOOR} s={0.5} flip><Kashi folded={1} /></At>
    <Arrow x1={380} y1={960} x2={560} y2={960} />
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="LRAMNAAM2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="LRAMNAAM2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
