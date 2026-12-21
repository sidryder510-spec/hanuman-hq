// Re-cut of ludupi.jsx for episode long-udupi-mungfali-v2 (made by recut_comp.py from recut.json).
// "महाभारत में दोनों सेनाओं का खाना किसने बनाया?" — YouTube long cut (Panchmukhi follow-up, Sid "Render them" 18 Dec 2026). Puppet-stage format.
// Script: teams/yugyogii/episodes/long-udupi-mungfali/lines.json. Sources: see that file. Built from /gen comps spec; only kit.jsx is staged.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot} from './kit.jsx';
import TIMING from './ludupi2.timing.json';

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


// ---------- Udupi story props ----------
const Cauldron = ({t, s = 1, fill = 1}) => (
  <g transform={`scale(${s})`}>
    <Agni t={t} s={0.9} />
    <path d="M-170 -150 Q -180 40 0 50 Q 180 40 170 -150Z" fill="#5a3a2a" stroke="#2a1a10" strokeWidth="8" />
    <ellipse cy="-150" rx="175" ry="34" fill="#3a2418" />
    <ellipse cy={-150 + 26 * (1 - fill)} rx={160} ry={24} fill="#f2d07a" opacity={fill > 0.05 ? 1 : 0} />
    {[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <path key={i} d={`M${-60 + i * 60} -170 q -20 -40 0 -80 q 20 -40 0 -80`} transform={`translate(0 ${-120 * k})`} stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" opacity={0.5 * (1 - k)} />; })}
  </g>
);
const Flag = ({x, y = FLOOR, c = '#2a5aa8', t = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <rect x="-6" y="-560" width="12" height="560" fill="#6a4a2a" />
    <path d={`M6 -560 Q 90 ${-540 + 14 * Math.sin(t * 4)} 170 -520 Q 90 ${-490 + 14 * Math.sin(t * 4 + 1)} 6 -470Z`} fill={c} stroke="#f4d35e" strokeWidth="4" />
  </g>
);
const Tent = ({x, y = FLOOR, s = 1, c = '#e8d6b0'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200 0 L 0 -260 L 200 0Z" fill={c} stroke="#8a6a3a" strokeWidth="6" />
    <path d="M-40 0 L 0 -150 L 40 0Z" fill="#3a2418" />
    <rect x="-4" y="-300" width="8" height="50" fill="#6a4a2a" /><path d="M4 -300 L 50 -285 L 4 -270Z" fill="#f4d35e" />
  </g>
);
const Nut = ({s = 1, open = 0, rot = 0}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-34 -14 Q -40 -30 -18 -30 Q 0 -22 18 -30 Q 40 -30 34 -14 Q 40 6 18 10 Q 0 4 -18 10 Q -40 6 -34 -14Z" fill="#d9a46a" stroke="#8a5a2a" strokeWidth="3" />
    {open > 0 && <g opacity={open}><circle cx="-14" cy="-10" r="9" fill="#c0502d" /><circle cx="14" cy="-10" r="9" fill="#c0502d" /></g>}
  </g>
);
const Bowl = ({t, n = 7}) => (
  <g>
    <path d="M-120 0 Q -110 70 0 74 Q 110 70 120 0Z" fill="#a0602a" stroke="#5a3418" strokeWidth="5" />
    {Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${-80 + (i % 4) * 54} ${-6 - Math.floor(i / 4) * 26})`}><Nut s={0.8} rot={i * 37} /></g>)}
  </g>
);
const Shells = ({n, o = 1}) => (
  <g opacity={o}>{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${(i % 6) * 90 - 225} ${Math.floor(i / 6) * 70})`}><Nut s={1.1} rot={i * 23} open={1} /></g>)}</g>
);
const Banana = ({t}) => (
  <g>
    <path d="M-330 0 Q -320 -110 0 -120 Q 320 -110 340 0 Q 320 110 0 120 Q -320 110 -330 0Z" fill="#3f8a3a" stroke="#2a5a26" strokeWidth="6" />
    <path d="M-320 0 H 330" stroke="#6ab04f" strokeWidth="6" />
    <ellipse cx="-140" cy="-10" rx="90" ry="50" fill="#f4f1e8" />
    <circle cx="40" cy="-40" r="44" fill="#e8a43a" /><circle cx="150" cy="-20" r="40" fill="#c0502d" />
    <path d="M10 40 Q 90 0 180 50 Q 90 70 10 40Z" fill="#f2d07a" />
    <circle cx="-240" cy="30" r="22" fill="#d9a46a" /><circle cx="250" cy="40" r="26" fill="#7a9e3a" />
  </g>
);
const Army = ({x, c, n = 4, o = 1, s = 0.34, flip}) => (
  <g opacity={o}>{Array.from({length: n}, (_, i) => <At key={i} x={x + (flip ? -1 : 1) * i * 70} y={FLOOR - (i % 2) * 30} s={s} flip={flip}><Common c={c} /></At>)}</g>
);

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  return [
    {t: -0.3, e: nx(0), pills: [["दोनों सेनाओं का खाना", -0.5], ["कौन बनाता?", 1.4]], cap: ["Who ", {k: "cooked for both armies"}, " in the Mahabharata?"]},
    {t: L[1], e: nx(1), pills: [["18 दिन", L[1] + 0.2], ["0 बर्बाद", L[1] + 1.8]], cap: ["18 days, lakhs of warriors, and ", {k: "not one grain"}, " wasted. Why?"]},
    {t: L[2], e: nx(2), pills: [["लोक कथा", L[2] + 0.2], ["नाम अलग अलग", L[2] + 1.8]], cap: ["A ", {k: "folk tale"}, "; the king's name differs from telling to telling."]},
    {t: L[3], e: nx(3), pills: [["कुरुक्षेत्र", L[3] + 0.2]], cap: ["At ", {k: "Kurukshetra"}, ", the war was being prepared."]},
    {t: L[4], e: nx(4), pills: [["पांडव", L[4] + 0.2], ["कौरव", L[4] + 1.8]], cap: ["Kings from every land, some with the ", {k: "Pandavas"}, ", some with the ", {k: "Kauravas"}, "."]},
    {t: L[5], e: nx(5), pills: [["उडुपी के राजा", L[5] + 0.2]], cap: ["Then from the south came ", {k: "a king of Udupi"}, " with his army."]},
    {t: L[6], e: nx(6), pills: [["किसी पक्ष से नहीं", L[6] + 0.2]], cap: ["He said: I cannot watch brother fight brother. ", {k: "I will fight for no side"}, "."]},
    {t: L[7], e: nx(7), pills: [["आप क्या करेंगे?", L[7] + 0.2]], cap: ["Krishna asked: ", {k: "then what will you do here?"}]},
    {t: L[8], e: nx(8), pills: [["दोनों सेनाओं का भोजन", L[8] + 0.2]], cap: ["Who will feed such armies? ", {k: "I will cook for both"}, "."]},
    {t: L[9], e: nx(9), pills: [["सबसे बड़ी सेवा", L[9] + 0.2]], cap: ["Krishna smiled: this is ", {k: "the greatest service"}, "."]},
    {t: L[10], e: nx(10), pills: [["युद्ध शुरू", L[10] + 0.2]], cap: ["The war began. ", {k: "Thousands fell"}, " every day."]},
    {t: L[11], e: nx(11), pills: [["न कम, न बचा", L[11] + 0.2]], cap: ["Yet each evening, food was ", {k: "never short, not a grain left"}, "."]},
    {t: L[12], e: nx(12), pills: [["कोई भूखा नहीं", L[12] + 0.2]], cap: ["No soldier of either side ", {k: "slept hungry"}, "."]},
    {t: L[13], e: nx(13), pills: [["कल कितने?", L[13] + 0.2]], cap: ["Everyone wondered: how does he know ", {k: "how many will remain tomorrow?"}]},
    {t: L[14], e: nx(14), pills: [["आपको कैसे पता?", L[14] + 0.2]], cap: ["After the war, ", {k: "Yudhishthira asked"}, " the king this."]},
    {t: L[15], e: nx(15), pills: [["श्रेय श्रीकृष्ण को", L[15] + 0.2]], cap: ["The king said: the credit is not mine, ", {k: "it is Krishna's"}, "."]},
    {t: L[16], e: nx(16), pills: [["उबली मूंगफली", L[16] + 0.2]], cap: ["Every night, ", {k: "boiled peanuts"}, " were kept in Krishna's tent."]},
    {t: L[17], e: nx(17), pills: [["छिलके गिने", L[17] + 0.2]], cap: ["However many he ate, ", {k: "the shells were counted"}, " at dawn."]},
    {t: L[18], e: nx(18), pills: [["= हज़ार योद्धा", L[18] + 0.2]], cap: ["Each peanut meant ", {k: "a thousand warriors"}, " would fall that day."]},
    {t: L[19], e: nx(19), pills: [["ये उसे भेजिए", L[19] + 0.2]], cap: ["Send this to someone who ", {k: "loves to cook and feed others"}, "."]},
    {t: L[20], e: nx(20), pills: [["उतना कम भोजन", L[20] + 0.2]], cap: ["And the king ", {k: "cooked that much less"}, "."]},
    {t: L[21], e: nx(21), pills: [["जानते सब", L[21] + 0.2], ["बोलते नहीं", L[21] + 1.8]], cap: ["Krishna knew the whole reckoning of the war, ", {k: "yet said nothing"}, "."]},
    {t: L[22], e: nx(22), pills: [["ये मान्यता है", L[22] + 0.2]], cap: ["So it is said Udupi's cooks ", {k: "trace their tradition"}, " to this service."]},
    {t: L[23], e: nx(23), pills: [["उडुपी", L[23] + 0.2]], cap: ["Even today, Udupi is ", {k: "known across India for its food"}, "."]},
    {t: L[24], e: nx(24), pills: [["सेवा भी बड़ी", L[24] + 0.2]], cap: ["The one who knows most ", {k: "speaks least"}, ". Service can be as great as war."]},
    {t: L[25], e: nx(25), pills: [["ये उसे भेजिए", L[25] + 0.2]], cap: ["Send this to someone who ", {k: "quietly serves everyone"}, "."]},
    {t: L[26], e: nx(26), pills: [["कमेंट कीजिए", L[26] + 0.2], ["उडुपी का खाना?", L[26] + 1.8]], cap: ["Have you ever eaten ", {k: "Udupi food"}, "? Comment."]},
    {t: L[27], e: nx(27), pills: [["जय श्री कृष्ण", L[27] + 0.2], ["सब्सक्राइब कीजिए", L[27] + 1.8]], cap: [{k: "Jai Shri Krishna"}, "."]},
  ];
};

const DUSK = ['#3a2244', '#a8504a', '#f0a05a'];
const NIGHT = ['#0a0c24', '#1c2448', '#3a3a6a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const WAR = ['#3a1a1a', '#8a3a2a', '#e08a4a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SKY = (L) => [[0, ...DUSK], [L[3], ...DAY], [L[10], ...WAR], [L[13], ...DUSK], [L[16], ...NIGHT], [L[22], ...GOLD], [L[26], ...CTA]];

const scenes = [
  // 0 महाभारत में दोनों सेनाओं का खाना कौन बनाता था?
  ({t, k}) => (
    <g>
      <Flag x={160} c="#2a5aa8" t={t} /><Flag x={920} c="#a8282a" t={t} flip />
      <Aura cx={540} cy={1200} r={360} o={0.7} />
      <g transform={`translate(540 ${FLOOR - 20})`}><Cauldron t={t} s={1.05} /></g>
      <g transform="translate(540 760)"><Q t={t} s={0.55} /></g>
    </g>
  ),
  // 1 18 दिन, लाखों योद्धा, और एक दाना भी बर्बाद क्यों नहीं हुआ?
  ({t, k}) => (
    <g>
      <g transform="translate(330 900) scale(1.3)"><Cal top="युद्ध" num="18" /></g>
      <Lbl x={330} y={1180} text="दिन" s={0.9} />
      <g transform="translate(760 1000) scale(0.55)" opacity={k(0.6, 1.1)}><Banana t={t} /></g>
      <Tag x={760} y={1180} text="0 बर्बाद" bg="#2f6a2a" o={k(1, 1.5)} />
    </g>
  ),
  // 2 ये एक लोक कथा है, जो पीढ़ियों से सुनाई जाती है। इसमें राजा क
  ({t, k}) => (
    <g>
      <Scroll y={900} a="लोक कथा" b="नाम अलग अलग" o={k(0, 0.5)} />
    </g>
  ),
  // 3 कुरुक्षेत्र में युद्ध की तैयारी चल रही थी।
  ({t, k}) => (
    <g>
      <Tent x={230} s={0.7} c="#c8d8f0" /><Tent x={850} s={0.7} c="#f0c8c8" />
      <Flag x={330} c="#2a5aa8" t={t} /><Flag x={750} c="#a8282a" t={t} flip />
      <Lbl y={760} text="कुरुक्षेत्र" c="#f5c542" o={k(0.3, 0.8)} />
    </g>
  ),
  // 4 देश देश के राजा, कोई पांडवों के साथ, कोई कौरवों के साथ।
  ({t, k}) => (
    <g>
      <Flag x={110} c="#2a5aa8" t={t} /><Flag x={970} c="#a8282a" t={t} flip />
      {[0, 1].map((i) => <At key={i} x={240 + i * 150} s={0.42} o={k(i * 0.4, 0.4 + i * 0.4)}><King c="#2a5aa8" /></At>)}
      {[0, 1].map((i) => <At key={i} x={840 - i * 150} s={0.42} flip o={k(0.8 + i * 0.4, 1.2 + i * 0.4)}><King c="#a8282a" /></At>)}
    </g>
  ),
  // 5 तभी दक्षिण से, उडुपी के एक राजा अपनी सेना लेकर पहुँचे।
  ({t, k}) => (
    <g>
      <At x={280} s={0.6}><Krishna arm={0.3} /></At>
      <At x={960 - 260 * k(0, 1.4)} s={0.6} flip><King c="#2f8a5a" /></At>
      <Tag x={720} y={760} text="उडुपी के राजा" bg="#2f6a2a" o={k(1, 1.5)} />
    </g>
  ),
  // 6 पर उन्होंने श्रीकृष्ण से कहा, मैं भाई को भाई से लड़ते नहीं द
  ({t, k}) => (
    <g>
      <Flag x={130} c="#2a5aa8" t={t} /><Flag x={950} c="#a8282a" t={t} flip />
      <At x={540} s={0.62}><King c="#2f8a5a" folded={1} /></At>
      <g transform="translate(540 760) scale(0.9)"><Bow x={0} y={0} /></g>
      <g transform="translate(540 760)"><Cross o={k(0.6, 1.1)} /></g>
    </g>
  ),
  // 7 श्रीकृष्ण ने पूछा, तो आप यहाँ क्या करेंगे?
  ({t, k}) => (
    <g>
      <At x={300} s={0.6}><Krishna arm={0.5} /></At>
      <At x={740} s={0.6} flip><King c="#2f8a5a" /></At>
      <Bub x={330} y={620} text="आप क्या करेंगे?" tail={1} o={k(0.2, 0.7)} />
    </g>
  ),
  // 8 राजा बोले, इतनी बड़ी सेनाएँ हैं, इन्हें भोजन कौन देगा? मैं द
  ({t, k}) => (
    <g>
      <At x={280} s={0.58}><Krishna /></At>
      <At x={720} s={0.58} flip><King c="#2f8a5a" arm={0.6} /></At>
      <Bub x={720} y={600} text="मैं भोजन बनाऊँगा" s={0.9} o={k(0.3, 0.8)} />
      <g transform={`translate(500 ${FLOOR + 30})`} opacity={k(1, 1.6)}><Cauldron t={t} s={0.55} /></g>
    </g>
  ),
  // 9 श्रीकृष्ण मुस्कुराए, और बोले, यही सबसे बड़ी सेवा है।
  ({t, k}) => (
    <g>
      <Aura cx={320} cy={1100} r={360} o={0.8} />
      <At x={320} s={0.62}><Krishna arm={0.4} /></At>
      <At x={760} s={0.58} flip><King c="#2f8a5a" folded={1} /></At>
      <Bub x={330} y={600} text="सबसे बड़ी सेवा" tail={1} o={k(0.3, 0.8)} />
    </g>
  ),
  // 10 युद्ध शुरू हुआ। हर दिन हज़ारों योद्धा वीरगति पाते।
  ({t, k}) => (
    <g>
      <Army x={110} c="#2a5aa8" n={4} />
      <Army x={970} c="#a8282a" n={4} flip />
      {[0, 1, 2].map((i) => { const p = ((t * 0.7 + i / 3) % 1); return <Arrow key={i} x1={300 + 480 * p} y1={900 + i * 60 - 200 * Math.sin(p * 3.14)} x2={360 + 480 * p} y2={890 + i * 60 - 200 * Math.sin(p * 3.14)} />; })}
    </g>
  ),
  // 11 पर शाम को, खाना न कम पड़ता, न एक दाना बचता।
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR - 20})`}><Cauldron t={t} s={0.9} fill={1 - 0.6 * k(0, 2.5)} /></g>
      <Tag x={290} y={760} text="न कम" bg="#2f6a2a" o={k(0.4, 0.9)} />
      <Tag x={790} y={760} text="न बचा" bg="#8e1c14" o={k(1, 1.5)} />
    </g>
  ),
  // 12 न कौरवों का कोई सैनिक भूखा सोया, न पांडवों का।
  ({t, k}) => (
    <g>
      <Army x={120} c="#2a5aa8" n={3} s={0.38} />
      <Army x={960} c="#a8282a" n={3} s={0.38} flip />
      <g transform="translate(540 1330) scale(0.75)"><Banana t={t} /></g>
      <g transform="translate(540 760)"><Tick o={k(0.6, 1.1)} /></g>
    </g>
  ),
  // 13 दिन बीतते गए, और सब हैरान थे। आखिर ये राजा कैसे जानते हैं, क
  ({t, k}) => (
    <g>
      {[0, 1, 2].map((i) => <At key={i} x={260 + i * 280} s={0.48} flip={i === 2}><Common c={['#2a5aa8', '#6a9e5a', '#a8282a'][i]} /></At>)}
      <g transform="translate(540 720)"><Q t={t} s={0.6} /></g>
      <Lbl y={880} text="कल कितने?" c="#f5c542" o={k(1, 1.5)} />
    </g>
  ),
  // 14 युद्ध के बाद, युधिष्ठिर ने राजा से यही पूछा।
  ({t, k}) => (
    <g>
      <At x={300} s={0.62}><Yudhi arm={0.5} /></At>
      <At x={760} s={0.6} flip><King c="#2f8a5a" /></At>
      <Bub x={330} y={600} text="आपको कैसे पता?" tail={1} o={k(0.2, 0.7)} />
    </g>
  ),
  // 15 राजा ने कहा, इसका श्रेय मुझे नहीं, श्रीकृष्ण को जाता है।
  ({t, k}) => (
    <g>
      <Aura cx={320} cy={1100} r={340} o={k(0.4, 1)} />
      <At x={320} s={0.62}><Krishna /></At>
      <At x={760} s={0.6} flip><King c="#2f8a5a" arm={0.8} /></At>
      <Bub x={760} y={620} text="श्रेय श्रीकृष्ण को" s={0.85} o={k(0.3, 0.8)} />
    </g>
  ),
  // 16 हर रात, श्रीकृष्ण के शिविर में उबली मूंगफली रखी जाती थी।
  ({t, k}) => (
    <g>
      <Moon x={860} y={620} r={60} />
      <Tent x={330} s={0.95} c="#f4e0a8" />
      <At x={590} s={0.55} flip><Krishna folded={0.3} /></At>
      <g transform={`translate(800 ${FLOOR - 20})`} opacity={k(0.3, 0.8)}><Bowl t={t} /></g>
      <Lbl x={800} y={FLOOR - 330} text="उबली मूंगफली" s={0.7} c="#f5c542" o={k(0.8, 1.3)} />
    </g>
  ),
  // 17 श्रीकृष्ण जितनी मूंगफली खाते, सुबह उनके छिलके गिने जाते।
  ({t, k}) => (
    <g>
      <g transform="translate(540 960)"><Shells n={Math.min(18, Math.floor(1 + 17 * k(0, 2.2)))} /></g>
      <At x={860} s={0.48} flip><King c="#2f8a5a" arm={0.5} /></At>
      <Num y={780} n={Math.min(18, Math.floor(1 + 17 * k(0, 2.2)))} s={0.9} />
    </g>
  ),
  // 18 जितनी मूंगफली, उस दिन उतने हज़ार योद्धा वीरगति पाते।
  ({t, k}) => (
    <g>
      <g transform="translate(300 960)"><Nut s={2.2} open={1} /></g>
      <Lbl x={540} y={980} text="=" s={1.6} />
      <Num x={790} y={1000} n="1000" s={0.7} o={k(0.3, 0.8)} />
      <Army x={420} c="#7a7a8a" n={4} s={0.3} o={0.6 * k(0.8, 1.4)} />
      <Lbl x={790} y={1120} text="योद्धा" c="#f5c542" o={k(1, 1.5)} />
    </g>
  ),
  // 18 जितनी मूंगफली, उस दिन उतने हज़ार योद्धा वीरगति पाते।
  ({t, k}) => (
    <g>
      <g transform="translate(300 960)"><Nut s={2.2} open={1} /></g>
      <Lbl x={540} y={980} text="=" s={1.6} />
      <Num x={790} y={1000} n="1000" s={0.7} o={k(0.3, 0.8)} />
      <Army x={420} c="#7a7a8a" n={4} s={0.3} o={0.6 * k(0.8, 1.4)} />
      <Lbl x={790} y={1120} text="योद्धा" c="#f5c542" o={k(1, 1.5)} />
    </g>
  ),
  // 19 और राजा, उतने हज़ार लोगों का भोजन कम बना देते।
  ({t, k}) => (
    <g>
      <g transform={`translate(400 ${FLOOR - 20})`}><Cauldron t={t} s={0.8 - 0.2 * k(0.4, 1.6)} fill={0.8 - 0.4 * k(0.4, 1.6)} /></g>
      <At x={800} s={0.56} flip><King c="#2f8a5a" arm={0.4} /></At>
      <Tag x={420} y={760} text="उतना कम भोजन" s={0.9} o={k(1, 1.5)} />
    </g>
  ),
  // 20 यानी युद्ध का पूरा हिसाब, श्रीकृष्ण जानते थे, पर बोलते कुछ न
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1080} r={460} o={0.85} />
      <At x={540} s={0.68}><Krishna folded={1} /></At>
      <g transform="translate(540 590)"><Halo r={110} t={t} o={0.85} /></g>
      <Tag y={390} text="जानते सब, बोलते कुछ नहीं" s={0.8} bg="#3a2a6a" o={k(0.8, 1.3)} />
    </g>
  ),
  // 21 इसीलिए कहते हैं, उडुपी के रसोइयों की परंपरा इसी सेवा से जुड़
  ({t, k}) => (
    <g>
      <g transform={`translate(780 ${FLOOR}) scale(0.7)`}><Temple t={t} /></g>
      <g transform={`translate(330 ${FLOOR - 20})`}><Cauldron t={t} s={0.7} /></g>
      <Tag y={760} text="ये मान्यता है" bg="#3a2a6a" o={k(0.6, 1.1)} />
    </g>
  ),
  // 22 और आज भी उडुपी का नाम, अपने भोजन के लिए पूरे देश में जाना जा
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1150} r={460} o={0.8} />
      <g transform="translate(540 1220)"><Banana t={t} /></g>
      <Tag y={820} text="उडुपी" s={1.3} bg="#2f6a2a" o={k(0.3, 0.8)} />
    </g>
  ),
  // 23 हमारी सीख: जो सब जानता है, वो सबसे कम बोलता है। और सेवा भी, 
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1050} r={460} o={0.8} />
      <At x={540} s={0.66}><Krishna arm={0.3} /></At>
      <Lbl y={720} text="सबसे कम बोलता है" s={0.9} c="#f5c542" o={k(1.2, 1.7)} />
    </g>
  ),
  // 23 हमारी सीख: जो सब जानता है, वो सबसे कम बोलता है। और सेवा भी, 
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1050} r={460} o={0.8} />
      <At x={540} s={0.66}><Krishna arm={0.3} /></At>
      <Lbl y={720} text="सबसे कम बोलता है" s={0.9} c="#f5c542" o={k(1.2, 1.7)} />
    </g>
  ),
  // 24 आपने कभी उडुपी का खाना खाया है? कमेंट में लिखिए।
  ({t, k}) => (
    <g>
      <g transform="translate(540 1240)"><Banana t={t} /></g>
      <g transform="translate(540 880)"><Q t={t} s={0.55} /></g>
    </g>
  ),
  // 26 जय श्री कृष्ण।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={520} o={0.9} />
      <At x={540} s={0.66}><Krishna arm={0.6} /></At>
      <g transform="translate(540 590)"><Halo r={110} t={t} o={0.9} /></g>
    </g>
  ),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ludupi2', bubble: {line: 19, text: 'ये उसे भेजिए', y: 400}, options: ["हाँ, उडुपी जाकर", "हाँ, उडुपी होटल में", "अभी नहीं"]});

const Thumb = () => (
  <Cover sky={DUSK} title="18 दिन का भोजन?" pill="उडुपी का रहस्य">
    <Aura cx={540} cy={1150} r={420} o={0.9} />
    <Flag x={170} c="#2a5aa8" t={0} /><Flag x={910} c="#a8282a" t={0} flip />
    <g transform={`translate(540 ${FLOOR - 20})`}><Cauldron t={0.4} s={1.1} /></g>
    <g transform="translate(800 980)"><Q t={0} s={0.7} /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="LUDUPI2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="LUDUPI2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
