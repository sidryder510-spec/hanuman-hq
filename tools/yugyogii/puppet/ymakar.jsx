// YouTube recipe batch 3 long cut (yt-makardhwaj). Script: teams/yugyogii/episodes/yt-makardhwaj/lines.json (not in Valmiki; Ramayana folk tradition).
// Header from mganesh.jsx; scene props drawn for this story.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot} from './kit.jsx';
import TIMING from './ymakar.timing.json';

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
const Hanuman = ({t, swing = 0, folded = 0, lift = 0, c = '#c0502d'}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke={c} strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color={c} />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color={c} />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
    {lift > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={95} rot={-165} color={c}><Limb x={0} y={95} len={85} rot={0} color={c}><Limb x={0} y={85} len={30} w={22} rot={0} color={c} /></Limb></Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color={c}><Limb x={0} y={95} len={80} rot={-25} color={c} /></Limb>
      </g>
    ) : folded > 0.5 ? (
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




// ---------- 27 Dec - 2 Jan batch props (shared by the 14 reels; copied into each comp because only kit.jsx is staged) ----------
const Sita = (p) => <Royal skin="#e6b98f" robe="#c43c3c" dhoti="#f4d35e" crown="queen" braid {...p} />;
const Lakshman = (p) => <Royal skin="#e6b98f" robe="#d8573a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Ravana = ({heads = 1, ...p}) => (
  <g>
    {heads > 0 && [-4, -3, -2, -1, 1, 2, 3, 4, 5].map((i) => (
      <g key={i} opacity={heads} transform={`translate(${i * 64} ${-585 + Math.abs(i) * 6}) scale(0.62)`}><Face r={58} skin="#5a4a6a" tilak="#8a6a4a" mustache /></g>
    ))}
    <Royal skin="#5a4a6a" robe="#3a1a2a" dhoti="#2a1a2a" trim="#8a6a4a" crown="king" {...p} />
  </g>
);
const Crow = ({t, flap = 1}) => (
  <g>
    <ellipse cx="0" cy="0" rx="70" ry="34" fill="#16121c" />
    <circle cx="62" cy="-22" r="26" fill="#16121c" />
    <path d="M84 -24 L120 -16 L84 -10Z" fill="#3a3340" />
    <circle cx="68" cy="-28" r="5" fill="#f4d35e" />
    <path d="M-60 -6 L-120 -20 L-110 10Z" fill="#16121c" />
    <path d={`M-10 -20 Q -40 ${-90 - 30 * Math.sin(t * 8) * flap} -100 ${-70 - 20 * Math.sin(t * 8) * flap} Q -50 -30 -10 -10Z`} fill="#24202c" />
    <path d="M0 30 v 30 M20 30 v 30" stroke="#3a3340" strokeWidth="6" />
  </g>
);
const Shani = ({t, folded = 0, staff = 1, down = 0}) => (
  <g>
    <Royal skin="#33417f" robe="#2c3a78" dhoti="#1d1e3a" trim="#f4d35e" crown="king" folded={folded} />
    {down > 0 && <path d="M-44 -598 h 28 M16 -598 h 28" stroke="#1d1e3a" strokeWidth="9" strokeLinecap="round" opacity={down} />}
    {staff > 0 && <g opacity={staff} transform="translate(120 -300)"><rect x="-7" y="-330" width="14" height="460" rx="7" fill="#8a5a2a" /><circle cx="0" cy="-340" r="18" fill="#f4d35e" /></g>}
  </g>
);
const GHead = ({s = 1, grey}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="-118" cy="10" rx="78" ry="96" fill={grey ? '#9a9aa6' : '#f2b483'} stroke={grey ? '#6a6a78' : '#c9845a'} strokeWidth="5" />
    <ellipse cx="118" cy="10" rx="78" ry="96" fill={grey ? '#9a9aa6' : '#f2b483'} stroke={grey ? '#6a6a78' : '#c9845a'} strokeWidth="5" />
    <circle r="100" fill={grey ? '#a8a8b4' : '#f7c08e'} />
    <path d="M-34 50 Q -40 150 0 190 Q 40 230 70 190 Q 40 200 24 160 Q 20 110 30 50Z" fill={grey ? '#a8a8b4' : '#f7c08e'} stroke={grey ? '#6a6a78' : '#c9845a'} strokeWidth="4" />
    <path d="M44 60 L 92 96 L 54 104Z" fill="#fbf2df" />
    <circle cx="-38" cy="-6" r="11" fill="#2b1a10" /><circle cx="38" cy="-6" r="11" fill="#2b1a10" />
    {!grey && <path d="M0 -60 V -26" stroke="#c43c3c" strokeWidth="10" strokeLinecap="round" />}
    {!grey && <path d="M-70 -80 L -64 -150 L -30 -128 L 0 -180 L 30 -128 L 64 -150 L 70 -80Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="5" />}
  </g>
);
// baby on a cot; head: 'boy' | 'none' | 'ganesh'
const Baby = ({head = 'boy', glow = 0, extra = 0}) => (
  <g>
    {glow > 0 && <circle cy="-120" r="200" fill="url(#aura)" opacity={glow} />}
    <rect x="-170" y="-60" width="340" height="60" rx="14" fill="#8a5a2a" /><rect x="-150" y="0" width="20" height="60" fill="#6a4a2a" /><rect x="130" y="0" width="20" height="60" fill="#6a4a2a" />
    <ellipse cx="0" cy="-92" rx="110" ry="42" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
    <Limb x={40} y={-120} len={90} w={26} rot={150} color="#e6b98f" /><Limb x={150} y={-120} len={90} w={26} rot={-150} color="#e6b98f" />
    {extra > 0 && <g opacity={extra}><Limb x={20} y={-110} len={95} w={26} rot={105} color="#e6b98f" /><Limb x={170} y={-110} len={95} w={26} rot={-105} color="#e6b98f" /></g>}
    {head === 'boy' && <g transform="translate(110 -110) scale(0.62)"><Face r={58} skin="#e6b98f" tilak="#c43c3c" />{extra > 0 && <ellipse cy="-34" rx="12" ry="18" fill="#2b1a10" stroke="#fff" strokeWidth="5" opacity={extra} />}</g>}
    {head === 'ganesh' && <g transform="translate(118 -120) scale(0.42)"><GHead /></g>}
  </g>
);
const Parvati = (p) => <Royal skin="#e6b98f" robe="#2f8a5a" dhoti="#c43c3c" trim="#f4d35e" crown="queen" braid {...p} />;
const Vulture = ({t, flap = 1, burn = 0, c = '#6a4a3a', s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={`M-20 -10 Q -140 ${-120 - 40 * Math.sin(t * 7) * flap} -260 ${-60 - 30 * Math.sin(t * 7) * flap} Q -150 -10 -20 20Z`} fill={burn > 0.5 ? '#3a2a22' : c} stroke={burn > 0 ? '#e8582a' : '#3a2a22'} strokeWidth={4 + 6 * burn} />
    <path d={`M20 -10 Q 140 ${-120 - 40 * Math.sin(t * 7 + 0.4) * flap} 260 ${-60 - 30 * Math.sin(t * 7 + 0.4) * flap} Q 150 -10 20 20Z`} fill={burn > 0.5 ? '#3a2a22' : c} stroke={burn > 0 ? '#e8582a' : '#3a2a22'} strokeWidth={4 + 6 * burn} />
    <ellipse rx="70" ry="44" fill={c} />
    <path d="M40 -20 Q 70 -70 96 -76" stroke="#e8a08a" strokeWidth="18" fill="none" strokeLinecap="round" />
    <circle cx="100" cy="-80" r="24" fill="#e8a08a" /><circle cx="106" cy="-86" r="5" fill="#2b1a10" />
    <path d="M120 -82 L 146 -70 L 120 -66Z" fill="#f4d35e" />
    <path d="M-40 30 L-90 60 L-30 50Z" fill={c} />
    {burn > 0 && [0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <circle key={i} cx={-160 + 160 * i} cy={-90 - 120 * k} r={18 + 20 * k} fill="#5a5a5a" opacity={burn * 0.5 * (1 - k)} />; })}
  </g>
);
const Monkey = ({c = '#b07a3a', t = 0, arm = 0}) => (
  <g>
    <path d={`M-30 -120 Q -140 -110 -130 -220 Q -120 -${300 + Math.sin(t * 3) * 12} -50 -290`} stroke={c} strokeWidth="18" fill="none" strokeLinecap="round" />
    <Royal skin="#d9a77a" robe={c} dhoti="#8a5a2a" trim="#f4d35e" arm={arm} />
  </g>
);
const Bhairav = ({t = 0, fierce = 1, arm = 0, skull = 0}) => (
  <g>
    <circle cy="-420" r="300" fill="#e8582a" opacity={0.18 * fierce} />
    <Royal skin="#2e3446" robe="#1a1a24" dhoti="#8a1c14" trim="#f4d35e" jata arm={arm} />
    <path d="M-20 -548 l 6 16 l 6 -16 M8 -548 l 6 16 l 6 -16" stroke="#fff" strokeWidth="5" fill="none" opacity={fierce} />
    <circle cx="-20" cy="-600" r="7" fill="#e8582a" /><circle cx="20" cy="-600" r="7" fill="#e8582a" />
    {skull > 0 && <g opacity={skull} transform={`translate(${150 + 120 * arm} ${-380 - 90 * arm})`}><circle r="120" fill="url(#aura)" /><Skull s={1.05} /></g>}
    <g transform="translate(-150 0)"><Trident s={0.9} /></g>
  </g>
);
const Skull = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-60 0 Q -70 -90 0 -96 Q 70 -90 60 0 L 40 20 L 40 46 L -40 46 L -40 20Z" fill="#f2eee6" stroke="#8a8478" strokeWidth="5" />
    <ellipse cx="-24" cy="-20" rx="16" ry="20" fill="#2b1a10" /><ellipse cx="24" cy="-20" rx="16" ry="20" fill="#2b1a10" />
    <path d="M-4 10 L0 0 L4 10Z" fill="#2b1a10" /><path d="M-26 34 V 46 M-8 34 V 46 M10 34 V 46 M28 34 V 46" stroke="#8a8478" strokeWidth="4" />
  </g>
);
const Brahma5 = ({five = 1, ...p}) => (
  <g>
    <Royal skin="#e8b46a" robe="#e8582a" dhoti="#f4d35e" trim="#f4f1e8" beard {...p} />
    <g transform="translate(-92 -585) scale(0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(92 -585) scale(-0.72 0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    {five > 0 && <g opacity={five} transform="translate(0 -700) scale(0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>}
  </g>
);
const River = ({t, y = 1320, o = 1}) => (
  <g opacity={o}>
    <rect x="0" y={y} width="1080" height="200" fill="#2a6a9a" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + ((t * 60 + i * 300) % 1300)} ${y + 40 + i * 30} q 40 -14 80 0`} stroke="#9ad0f0" strokeWidth="6" fill="none" opacity="0.7" />)}
  </g>
);
const Ghat = ({t, lamps = 1}) => (
  <g>
    <g transform="translate(540 1080) scale(0.9)"><Temple t={t} /></g>
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={120 - i * 20} y={1180 + i * 28} width={840 + i * 40} height="28" fill={i % 2 ? '#c8a87a' : '#b8986a'} />)}
    {lamps > 0 && [180, 360, 720, 900].map((x, i) => <g key={x} transform={`translate(${x} ${1210 + (i % 2) * 40}) scale(0.45)`} opacity={lamps}><Diya t={t + i} /></g>)}
  </g>
);
const Plate = ({full = 1, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx="150" ry="44" fill="#d8b04a" stroke="#9a7a2a" strokeWidth="6" />
    {full > 0 && <g opacity={full}>{[[-70, -14, '#f4f1e8'], [0, -22, '#e8892f'], [70, -14, '#6a9e3a'], [-30, 6, '#c43c3c'], [40, 6, '#f4d35e']].map(([x, y, c], i) => <ellipse key={i} cx={x} cy={y} rx="36" ry="18" fill={c} />)}</g>}
  </g>
);
const TulsiLeaf = ({s = 1, glow = 0, name = 1}) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <circle r="160" fill="url(#aura)" opacity={glow} />}
    <path d="M0 80 Q -90 0 0 -110 Q 90 0 0 80Z" fill="#3f8a3a" stroke="#235a22" strokeWidth="6" />
    <path d="M0 80 V -100" stroke="#235a22" strokeWidth="5" />
    {name > 0 && <text y="10" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="54" fill="#f5c542" stroke="#1d1124" strokeWidth="6" paintOrder="stroke" opacity={name}>राम</text>}
  </g>
);
const Banana = ({peeled = 0, s = 1, rot = 0}) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    {peeled < 1 && <path d="M-80 -20 Q 0 60 90 -30 Q 0 30 -80 -20Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="5" opacity={1 - peeled} />}
    {peeled > 0 && <g opacity={peeled}><path d="M-60 -10 Q -20 50 0 10 Q 20 50 60 -10 Q 20 20 0 -30 Q -20 20 -60 -10Z" fill="#e8c24a" stroke="#8a6a1a" strokeWidth="5" /></g>}
  </g>
);
const Thread = ({x = 0, y = 0, s = 1, o = 1, glow = 0}) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r="120" fill="url(#aura)" opacity={glow} />}
    <path d="M-70 0 Q 0 30 70 0" stroke="#c4241a" strokeWidth="14" fill="none" strokeLinecap="round" />
    <path d="M-70 10 Q 0 40 70 10" stroke="#f4d35e" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M60 4 l 20 40 M66 8 l 34 30" stroke="#c4241a" strokeWidth="8" strokeLinecap="round" />
  </g>
);
const Wrist = ({skin = '#e6b98f', thread = 1, t = 0}) => (
  <g>
    <rect x="-300" y="-60" width="420" height="120" rx="60" fill={skin} stroke="#b08a6a" strokeWidth="5" />
    <ellipse cx="160" cy="0" rx="90" ry="76" fill={skin} stroke="#b08a6a" strokeWidth="5" />
    {[-40, -10, 20, 50].map((y) => <rect key={y} x="200" y={y - 14} width="120" height="28" rx="14" fill={skin} stroke="#b08a6a" strokeWidth="4" />)}
    {thread > 0 && <g transform="translate(-20 0) rotate(90)"><Thread s={1.3} o={thread} /></g>}
  </g>
);
const Vamana = ({big = 0, t = 0}) => (
  <g transform={`scale(${0.6 + 1.4 * big})`}>
    <Royal skin="#3a5fa8" robe="#f4c542" dhoti="#f4d35e" trim="#c43c3c" />
    <g transform="translate(-130 -560)"><path d="M0 0 V 280" stroke="#6a4a2a" strokeWidth="10" /><path d="M-110 20 Q 0 -90 110 20Z" fill="#f4f1e8" stroke="#b8986a" strokeWidth="5" /></g>
    {big > 0 && <circle cy="-400" r="380" fill="url(#aura)" opacity={big * 0.6} />}
  </g>
);
const Bali = (p) => <Royal skin="#b07a52" robe="#8a1c14" dhoti="#f4d35e" trim="#f4d35e" crown="king" beard="dark" {...p} />;
const Grain = ({x, y, o = 1}) => <ellipse cx={x} cy={y} rx="9" ry="5" fill="#fbf6e8" stroke="#c8b88a" strokeWidth="2" opacity={o} />;
const Grains = ({o = 1, n = 9, y = 1400}) => <g>{Array.from({length: n}, (_, i) => <Grain key={i} x={420 + ((i * 53) % 240)} y={y - (i * 17) % 30} o={o} />)}</g>;
const Ekadashi = ({flipped = 0, ...p}) => (
  <g transform={`rotate(${180 * flipped} 0 -380)`}>
    <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#e8892f" trim="#c43c3c" crown="queen" braid {...p} />
  </g>
);
// Jagannath trio: c = face colour; eyes are the famous round eyes
const JFace = ({c = '#1c1a22', eye = '#f4f1e8', s = 1, arms = 1, t = 0}) => (
  <g transform={`scale(${s})`}>
    <path d="M-120 0 L -110 -300 Q 0 -340 110 -300 L 120 0Z" fill={c} stroke="#f4d35e" strokeWidth="6" />
    <circle cx="-50" cy="-200" r="46" fill={eye} stroke="#c43c3c" strokeWidth="8" /><circle cx="50" cy="-200" r="46" fill={eye} stroke="#c43c3c" strokeWidth="8" />
    <circle cx="-50" cy="-200" r="16" fill="#1c1a22" /><circle cx="50" cy="-200" r="16" fill="#1c1a22" />
    <path d="M-60 -110 Q 0 -60 60 -110" stroke="#c43c3c" strokeWidth="12" fill="none" strokeLinecap="round" />
    <path d="M-30 -300 L 0 -380 L 30 -300Z" fill="#f4d35e" />
    {arms > 0 && <g opacity={arms}><rect x="-180" y="-150" width="60" height="22" rx="11" fill={c} stroke="#f4d35e" strokeWidth="4" /><rect x="120" y="-150" width="60" height="22" rx="11" fill={c} stroke="#f4d35e" strokeWidth="4" /></g>}
  </g>
);
const Trio = ({s = 1, arms = 1, t = 0}) => (
  <g>
    <g transform={`translate(270 ${FLOOR}) scale(${s * 0.9})`}><JFace c="#f2eee6" eye="#f4f1e8" arms={arms} /></g>
    <g transform={`translate(540 ${FLOOR}) scale(${s * 0.75})`}><JFace c="#f4c542" eye="#f4f1e8" arms={0} /></g>
    <g transform={`translate(810 ${FLOOR}) scale(${s})`}><JFace c="#1c1a22" eye="#f4f1e8" arms={arms} /></g>
  </g>
);
const Log = ({t, x = 540, y = 1300, glow = 0}) => (
  <g transform={`translate(${x} ${y + 10 * Math.sin(t * 2)}) rotate(${4 * Math.sin(t * 1.5)})`}>
    {glow > 0 && <ellipse rx="320" ry="120" fill="url(#aura)" opacity={glow} />}
    <rect x="-260" y="-44" width="520" height="88" rx="44" fill="#a8743a" stroke="#6a4a2a" strokeWidth="6" />
    <ellipse cx="-260" cy="0" rx="22" ry="44" fill="#c89a5a" stroke="#6a4a2a" strokeWidth="5" />
    <path d="M-180 -20 H 160 M-120 16 H 200" stroke="#6a4a2a" strokeWidth="4" />
  </g>
);
const Door = ({open = 0, label}) => (
  <g>
    <rect x="-200" y="-520" width="400" height="520" fill="#2a1a14" />
    <g transform={`translate(-200 0) scale(${1 - 0.85 * open} 1)`}><rect x="0" y="-520" width="200" height="520" fill="#8a5a2a" stroke="#4a2a14" strokeWidth="8" /><circle cx="170" cy="-260" r="12" fill="#f4d35e" /></g>
    <g transform={`translate(200 0) scale(${-(1 - 0.85 * open)} 1)`}><rect x="0" y="-520" width="200" height="520" fill="#8a5a2a" stroke="#4a2a14" strokeWidth="8" /><circle cx="170" cy="-260" r="12" fill="#f4d35e" /></g>
  </g>
);
const Chisel = ({t, o = 1}) => <g opacity={o}>{[0, 1, 2].map((i) => { const k = (t * 1.6 + i / 3) % 1; return <text key={i} x={-120 + 120 * i} y={-560 - 80 * k} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="54" fill="#f5c542" opacity={1 - k}>ठक</text>; })}</g>;
const Mountain = ({s = 1, face = 0, tears = 0, t = 0, c = '#6a7a4a'}) => (
  <g transform={`scale(${s})`}>
    <path d="M-300 0 L -150 -260 L -60 -180 L 30 -330 L 300 0Z" fill={c} stroke="#3a4a2a" strokeWidth="6" />
    <path d="M30 -330 L 80 -260 L 0 -250Z" fill="#f2eee6" />
    {[-160, 40, 160].map((x) => <circle key={x} cx={x} cy={-40} r="40" fill="#4f8a3a" />)}
    {face > 0 && <g opacity={face}><circle cx="-30" cy="-140" r="10" fill="#2b1a10" /><circle cx="40" cy="-140" r="10" fill="#2b1a10" /><path d="M-20 -90 Q 5 -110 30 -90" stroke="#2b1a10" strokeWidth="6" fill="none" /></g>}
    {tears > 0 && <Tears x={-30} y={-125} t={t} o={tears} />}
  </g>
);
const Rain = ({t, o = 1}) => <g opacity={o}>{Array.from({length: 36}, (_, i) => { const x = (i * 97) % 1080; const k = (t * 1.8 + (i * 0.37) % 1) % 1; return <path key={i} d={`M${x} ${300 + 1100 * k} l -12 40`} stroke="#9ad0f0" strokeWidth="5" opacity="0.7" />; })}</g>;
const Deer = ({t = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="0" cy="-160" rx="120" ry="60" fill="#e8b23a" stroke="#a8761a" strokeWidth="5" />
    {[[-70, 1], [-40, -1], [50, 1], [80, -1]].map(([x, d], i) => <path key={i} d={`M${x} -120 L ${x + 10 * d * Math.sin(t * 8)} 0`} stroke="#c8922a" strokeWidth="14" strokeLinecap="round" />)}
    <path d="M100 -190 Q 130 -260 150 -280" stroke="#e8b23a" strokeWidth="34" strokeLinecap="round" fill="none" />
    <circle cx="160" cy="-290" r="34" fill="#e8b23a" /><circle cx="170" cy="-298" r="6" fill="#2b1a10" />
    <path d="M150 -320 l -20 -60 m 20 60 l 30 -60" stroke="#a8761a" strokeWidth="7" strokeLinecap="round" />
    {[[-40, -170], [10, -150], [50, -180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="10" fill="#fbe6b4" />)}
  </g>
);
const Hut = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x="-180" y="-220" width="360" height="220" fill="#b8865a" stroke="#6a4a2a" strokeWidth="6" />
    <path d="M-230 -200 L 0 -380 L 230 -200Z" fill="#c8a24a" stroke="#8a6a2a" strokeWidth="6" />
    <rect x="-50" y="-140" width="100" height="140" fill="#4a2a14" />
  </g>
);
const Rekha = ({k = 1, o = 1}) => <path d={`M${540 - 380 * k} 1405 L ${540 + 380 * k} 1405`} stroke="#ffcf5a" strokeWidth="20" opacity={o} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 12px #ffb347)'}} />;
const Pearls = ({n = 14, broken = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: n}, (_, i) => { const a = Math.PI * (0.1 + 0.8 * i / (n - 1)); const gone = i < broken * n; return <circle key={i} cx={Math.cos(a) * -150} cy={Math.sin(a) * 120} r="18" fill="#fbf6ee" stroke="#c8bba8" strokeWidth="3" opacity={gone ? 0.15 : 1} />; })}
  </g>
);
const ChestGlow = ({o = 1, t = 0}) => (
  <g opacity={o} transform="translate(0 -420)">
    <circle r="150" fill="url(#aura)" />
    <rect x="-90" y="-80" width="180" height="160" rx="20" fill="#fbe6b4" stroke="#f5c542" strokeWidth="6" />
    <g transform="translate(-40 70) scale(0.22)"><Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" /></g>
    <g transform="translate(40 70) scale(0.22)"><Royal skin="#e6b98f" robe="#c43c3c" dhoti="#f4d35e" crown="queen" braid /></g>
  </g>
);
const Shishupal = ({extra = 1, arm = 0, angry = 0, t = 0}) => (
  <g>
    {extra > 0 && <g opacity={extra}><Limb x={-80} y={-470} len={90} rot={70} color="#6a2a6a"><Limb x={0} y={90} len={70} rot={-30} color="#6a2a6a" /></Limb><Limb x={80} y={-470} len={90} rot={-70 - 30 * Math.sin(t * 6) * angry} color="#6a2a6a"><Limb x={0} y={90} len={70} rot={30} color="#6a2a6a" /></Limb></g>}
    <Royal skin="#d9a77a" robe="#6a2a6a" dhoti="#3a1a3a" trim="#c9a24a" crown="king" beard="dark" arm={arm} />
    {extra > 0 && <circle cx="0" cy="-615" r="10" fill="#2b1a10" opacity={extra} />}
  </g>
);
const Count = ({x = 540, y = 760, n, o = 1}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="150" fill="#f5c542" stroke="#1d1124" strokeWidth="11" paintOrder="stroke">{n}</text>;
const Garuda = ({t, s = 1}) => <Vulture t={t} c="#e8a23a" s={s} />;
const Elephant = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="0" cy="-200" rx="220" ry="140" fill="#9a9aa6" stroke="#6a6a78" strokeWidth="6" />
    {[-150, -60, 60, 150].map((x) => <rect key={x} x={x - 30} y="-110" width="60" height="110" rx="20" fill="#9a9aa6" stroke="#6a6a78" strokeWidth="5" />)}
    <g transform="translate(220 -260) scale(0.8)"><GHead grey /></g>
  </g>
);
const Dark = ({x, y, o = 1, t = 0}) => (
  <g opacity={o} transform={`translate(${x} ${y + 8 * Math.sin(t * 2)})`}>
    <ellipse rx="150" ry="60" fill="#3a3448" /><ellipse cx="-80" cy="10" rx="80" ry="46" fill="#4a4258" /><ellipse cx="90" cy="14" rx="86" ry="44" fill="#2e2a3a" />
  </g>
);
// fallen ten-headed Ravana lying on the stage floor: feet at x, head to the left, nine more heads fanned in an arc round the main head
const RavanaLying = ({x = 900, s = 0.8, t = 0}) => (
  <g transform={`translate(${x} 1370) scale(${s})`}>
    <g transform="rotate(-90)"><Royal skin="#8a7a9a" robe="#6a2a4a" dhoti="#3a2a3a" trim="#c9a24a" crown="king" /></g>
    {Array.from({length: 9}, (_, j) => { const a = Math.PI * (0.05 + 0.9 * j / 8); return <g key={j} transform={`translate(${-585 - 150 * Math.cos(a)} ${-150 * Math.sin(a)}) scale(0.5)`}><Face r={58} skin="#8a7a9a" tilak="#c9a24a" mustache /></g>; })}
    {[0, 1, 2].map((i) => <path key={i} d={`M${-300 + i * 120} ${-90 - i * 10} l ${-60 + i * 10} -120`} stroke="#6a4a2a" strokeWidth="8" />)}
  </g>
);

// a lifted mountain resting on the raised hand (Krishna: finger; Hanuman: palm)
const MtOn = ({x, y, s = 0.6, bob = 0}) => <g transform={`translate(${x} ${y - bob})`}><ellipse cx="0" cy="6" rx={250 * s} ry={22 * s} fill="#3a2a1a" opacity="0.8" /><Mountain s={s} /></g>;
const KLift = ({x, s = 0.6, ms = 0.62, bob = 0, flip}) => (
  <g><MtOn x={x + (flip ? -1 : 1) * s * 129} y={FLOOR - s * 731} s={ms} bob={bob} /><At x={x} s={s} flip={flip}><Krishna lift={1} /></At></g>
);
const HLift = ({x, y = FLOOR, s = 0.6, ms = 0.6, bob = 0, t = 0}) => (
  <g><MtOn x={x + s * 124} y={y - s * 658} s={ms} bob={bob} /><At x={x} y={y} s={s}><Hanuman t={t} lift={1} /></At></g>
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

// Makardhwaj: a young vanara warrior, teal fish-scale lower body, fin crest, spear
const Makardhwaj = ({t, folded = 0, spear = 1, bound = 0}) => (
  <g>
    <path d={`M-30 -60 Q -110 -30 -130 -120 Q -150 -180 -100 -${170 + 10 * Math.sin(t * 3)}`} stroke="#2f8f8a" strokeWidth="26" fill="none" strokeLinecap="round" />
    <path d="M-120 -170 L -160 -210 L -110 -200Z" fill="#5ac0b0" />
    <path d="M-70 -280 Q 0 -300 70 -280 L 60 -20 Q 0 20 -60 -20Z" fill="#2f8f8a" />
    {[-230, -180, -130, -80].map((y) => <path key={y} d={`M-50 ${y} q 25 22 50 0 q 25 22 50 0`} stroke="#5ac0b0" strokeWidth="5" fill="none" />)}
    <path d="M-60 -20 L -90 10 L -20 -6Z M60 -20 L 90 10 L 20 -6Z" fill="#5ac0b0" />
    <path d="M-66 -470 Q 0 -495 66 -470 L 72 -280 L -72 -280Z" fill="#c0602d" />
    <path d="M-66 -440 L72 -310" stroke="#5ac0b0" strokeWidth="10" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-455} len={85} rot={-125} color="#c0602d"><Limb x={0} y={85} len={70} rot={-80} color="#c0602d" /></Limb>
        <Limb x={-66} y={-455} len={85} rot={-55} color="#c0602d"><Limb x={0} y={85} len={90} rot={80} color="#c0602d" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-455} len={90} rot={-20} color="#c0602d">
          <Limb x={0} y={90} len={85} rot={-60} color="#c0602d">
            {spear > 0 && <g opacity={spear}><rect x="-7" y="-200" width="14" height="460" rx="7" fill="#8a5a2a" /><path d="M0 -270 L 20 -200 L -20 -200Z" fill="#cfd6e0" stroke="#6a7a8a" strokeWidth="3" /></g>}
          </Limb>
        </Limb>
        <Limb x={-66} y={-455} len={90} rot={25} color="#c0602d"><Limb x={0} y={90} len={80} rot={-20} color="#c0602d" /></Limb>
      </g>
    )}
    <g transform="translate(0 -545)">
      <path d="M-30 -60 L -10 -110 L 10 -70 L 30 -116 L 50 -60Z" fill="#5ac0b0" stroke="#2f6a6a" strokeWidth="4" />
      <circle cx="-56" cy="-6" r="18" fill="#c0602d" />
      <circle r="60" fill="#c0602d" />
      <ellipse cx="10" cy="14" rx="42" ry="34" fill="#f0c9a0" />
      <ellipse cx="16" cy="32" rx="28" ry="18" fill="#e8b48a" />
      <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="30" cy="-2" r="6" fill="#2b1a10" />
      <path d="M6 36 q 12 6 24 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
    </g>
    {bound > 0 && <g opacity={bound}>{[-420, -330, -240].map((y) => <path key={y} d={`M-90 ${y} Q 0 ${y + 30} 90 ${y}`} stroke="#c0502d" strokeWidth="20" fill="none" strokeLinecap="round" />)}</g>}
  </g>
);
// the makara: a great sea creature (crocodile head, fish tail)
const Makara = ({t, open = 0}) => (
  <g>
    <path d={`M-260 0 Q -120 -90 80 -50 L 200 -30 Q 230 0 200 30 L 80 40 Q -120 80 -260 0Z`} fill="#2f6a8a" stroke="#1a3a5a" strokeWidth="5" />
    <path d={`M-260 0 L -360 ${-70 + 15 * Math.sin(t * 4)} L -340 0 L -360 ${70 + 15 * Math.sin(t * 4)}Z`} fill="#3a8ab0" />
    {[-180, -120, -60, 0].map((x) => <path key={x} d={`M${x} -40 q 20 20 0 40`} stroke="#5ab0d0" strokeWidth="5" fill="none" />)}
    <path d={`M80 -10 L 260 ${-30 - 40 * open} L 260 -10Z`} fill="#2f6a8a" stroke="#1a3a5a" strokeWidth="4" />
    <path d={`M80 10 L 250 ${24 + 30 * open} L 250 10Z`} fill="#2f6a8a" stroke="#1a3a5a" strokeWidth="4" />
    <circle cx="120" cy="-34" r="10" fill="#f4d35e" />
    <path d="M-60 -60 L -20 -130 L 20 -60Z" fill="#3a8ab0" />
  </g>
);
const Drop = ({o = 1, s = 1}) => (
  <g opacity={o} transform={`scale(${s})`}>
    <circle r="60" fill="url(#aura)" />
    <path d="M0 -40 Q 26 0 0 26 Q -26 0 0 -40Z" fill="#cfefff" stroke="#6ab0d0" strokeWidth="4" />
  </g>
);
const Clash = ({t, o}) => (
  <g opacity={o}>
    {Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36 + t * 90})`} d="M0 -40 L 10 -120 L -10 -120Z" fill="#fff6c8" />)}
    <circle r="40" fill="#fff6c8" />
  </g>
);
const Ahiravan = (p) => <Royal skin="#3a2a4a" robe="#5a1a2a" dhoti="#2a1a2a" trim="#c9a24a" crown="king" {...p} />;
const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [["हनुमान जी का पुत्र", -0.5], ["मकरध्वज!", 0.3]], ["Brahmachari Hanuman ", {k: "also had a son"}, "."]),
    B(1, P(1, "पिता से युद्ध?"), ["And that son stood ", {k: "to fight his own father"}, ". Why?"]),
    B(2, P(2, "वाल्मीकि में नहीं", "रामायण की लोक कथा", 2.4), ["Not in the Valmiki Ramayana; ", {k: "it is from Ramayana folk tales"}, "."]),
    B(3, P(3, "लंका दहन के बाद"), ["After burning Lanka, Hanuman ", {k: "cooled his tail in the sea"}, "."]),
    B(4, P(4, "पसीने की बूँद"), ["Tired, ", {k: "a drop of his sweat"}, " fell into the sea."]),
    B(5, P(5, "मकर ने निगला"), ["And a great makara, a crocodile-like sea creature, ", {k: "swallowed it"}, "."]),
    B(6, P(6, "मकरध्वज"), ["From it a mighty boy was born: ", {k: "Makardhwaj"}, "."]),
    B(7, P(7, "पाताल का द्वार"), ["Ahiravan, king of Patala, raised him and ", {k: "made him guard his gate"}, "."]),
    B(8, P(8, "राम लक्ष्मण उठाए"), ["One night in the war, Ahiravan ", {k: "carried off Rama and Lakshmana"}, " as they slept."]),
    B(9, P(9, "विभीषण का रूप"), ["It is said he entered the camp ", {k: "in Vibhishana's form"}, "."]),
    B(10, P(10, "बलि की तैयारी"), ["It is said he meant to ", {k: "offer them to the Devi"}, "."]),
    B(11, P(11, "पाताल तक"), ["Hanuman ", {k: "followed them down to Patala"}, "."]),
    B(12, P(12, "द्वार पर योद्धा"), ["But at the gate ", {k: "stood a mighty warrior"}, "."]),
    B(13, P(13, "हनुमान का पुत्र"), ["He called out: ", {k: "I am Makardhwaj, son of Hanuman"}, ". Stop."]),
    B(14, P(14, "ये उसे भेजिए", "हर मंगलवार", 1.8), [{k: "Send this"}, " to a Hanuman devotee who remembers Bajrangbali every Tuesday."]),
    B(15, P(15, "मैं तो ब्रह्मचारी"), ["Hanuman was stunned: I am Hanuman, ", {k: "but I am a brahmachari"}, "."]),
    B(16, P(16, "ध्यान में दिखा"), ["In meditation he saw ", {k: "the whole story of that drop"}, "."]),
    B(17, P(17, "अपना पुत्र"), ["The warrior before him ", {k: "was truly his own son"}, ", never seen before."]),
    B(18, P(18, "चरण छुए"), ["Makardhwaj ", {k: "touched his father's feet"}, "."]),
    B(19, P(19, "स्वामी का द्वार"), ["But said: my master gave me ", {k: "this gate to guard"}, "."]),
    B(20, P(20, "युद्ध के बिना नहीं"), ["Father or anyone, ", {k: "no one enters without a fight"}, "."]),
    B(21, P(21, "पिता प्रसन्न"), ["Hanuman was ", {k: "quietly pleased by his son's loyalty"}, "."]),
    B(22, P(22, "पिता पुत्र युद्ध"), ["Then father and son ", {k: "fought fiercely"}, "."]),
    B(23, P(23, "पूँछ में बाँधा"), ["At last Hanuman ", {k: "bound Makardhwaj in his tail"}, "."]),
    B(24, P(24, "अहिरावण का अंत"), ["He ended Ahiravan and ", {k: "freed Rama and Lakshmana"}, "."]),
    B(25, P(25, "राम का आशीर्वाद"), ["Rama saw the bound Makardhwaj, ", {k: "had him freed and blessed him"}, "."]),
    B(26, P(26, "कर्तव्य", "हर भक्त को भेजिए", 1.6), ["Before duty, ", {k: "even a father makes way"}, ". Send this to every devotee."]),
    {t: L[27], e: DUR + 1, pills: [["कमेंट कीजिए", L[27] + 0.2], ["सब्सक्राइब कीजिए", L[27] + 4.4]], cap: ["Was Makardhwaj right? ", {k: "Comment 1 or 2"}, " and subscribe."]},
  ];
};
const SKY = (L) => [[0, ...GOLD], [L[2], ...DAWN], [L[3], ...FIRE], [L[4], ...SEA], [L[7], ...GLOOM], [L[8], ...NIGHT], [L[11], ...GLOOM], [L[14], ...GOLD], [L[15], ...GLOOM], [L[16], ...GOLD], [L[18], ...GLOOM], [L[22], ...FIRE], [L[24], ...GLOOM], [L[25], ...GOLD], [L[27], ...CTA]];
const Tent = () => <g><path d="M-260 0 L 0 -380 L 260 0Z" fill="#c8a878" stroke="#7a5a3a" strokeWidth="8" /><path d="M-60 0 L 0 -130 L 60 0Z" fill="#3a2a1a" /></g>;
const MK = ({x, s = 0.75, flip, t, ...p}) => <g transform={`translate(${x} ${FLOOR}) scale(${flip ? -s : s} ${s})`}><Makardhwaj t={t} {...p} /></g>;
const PGate = ({x = 540, s = 1.3, k = 0}) => <g transform={`translate(${x} ${FLOOR}) scale(${s})`}><Gate k={k} /></g>;
const Bind = ({x, t, o = 1}) => <g opacity={o}><path d={`M${x - 120} 1340 Q ${x} ${1300 + 10 * Math.sin(t * 3)} ${x + 120} 1340 M${x - 120} 1460 Q ${x} ${1420 + 10 * Math.sin(t * 3)} ${x + 120} 1460`} stroke="#c0502d" strokeWidth="22" fill="none" strokeLinecap="round" /></g>;
const scenes = [
  ({t, k}) => <g><Aura cx={540} cy={1100} r={460} o={0.8} /><At x={330} s={0.6}><Hanuman t={t} folded={1} /></At><MK x={760} s={0.72} t={t} folded={1} spear={0} flip /></g>,
  ({t, k}) => <g><At x={300} s={0.6}><Hanuman t={t} swing={0.6} /></At><MK x={780} s={0.72} t={t} flip /><g transform="translate(540 1000)"><Clash t={t} o={k(0.4, 0.9)} /></g></g>,
  ({t, k}) => <g><Scroll y={900} a="वाल्मीकि रामायण में नहीं" b="रामायण की लोक कथा" o={k(0, 0.5)} /></g>,
  ({t, k}) => <g><Sea t={t} y={FLOOR - 100} /><At x={540} y={FLOOR - 40} s={0.6}><Hanuman t={t} folded={1} /></At></g>,
  ({t, k}) => <g><Sea t={t} y={FLOOR - 100} /><g transform={`translate(560 ${700 + 560 * k(0.2, 2)})`}><Drop s={1.2} o={1 - k(2, 2.6)} /></g><At x={340} y={FLOOR - 40} s={0.5}><Hanuman t={t} folded={1} /></At></g>,
  ({t, k}) => <g><Sea t={t} y={FLOOR - 100} /><g transform={`translate(540 ${FLOOR - 90})`}><Makara t={t} open={1 - k(0.6, 1.4)} /></g><g transform={`translate(560 ${900 + 300 * k(0, 0.8)})`}><Drop o={1 - k(0.6, 1)} /></g></g>,
  ({t, k}) => <g><Sea t={t} y={FLOOR - 40} /><Aura cx={540} cy={1200} r={400} o={k(0, 0.8)} /><MK x={540} s={0.4 + 0.35 * k(0, 1.5)} t={t} folded={1} spear={0} /></g>,
  ({t, k}) => <g><PGate x={560} s={1.4} /><At x={220} s={0.56}><Ahiravan arm={0.6} /></At><MK x={820} s={0.62} t={t} flip /></g>,
  ({t, k}) => <g><Moon x={860} y={440} r={44} /><At x={300 + 200 * k(0, 3)} s={0.6}><Ahiravan /></At><g opacity={0.8}><At x={620 + 200 * k(0, 3)} s={0.4} rot={-80}><Ram /></At><At x={760 + 200 * k(0, 3)} s={0.4} rot={-80}><Lakshman /></At></g></g>,
  ({t, k}) => <g><Moon x={860} y={440} r={44} /><g transform={`translate(760 ${FLOOR}) scale(0.9)`}><Tent /></g><At x={300} s={0.58}><Ahiravan /></At><g opacity={k(0.4, 1.4)}><At x={300} s={0.58}><King c="#2f6a2a" /></At></g></g>,
  ({t, k}) => <g><g transform={`translate(760 ${FLOOR - 20}) scale(1.0)`}><Agni t={t} /></g><At x={300} s={0.6}><Ahiravan arm={0.8} /></At></g>,
  ({t, k}) => <g><g transform={`translate(540 ${600 + 760 * k(0, 2.4)})`}><g transform="scale(0.5)"><Hanuman t={t} folded={1} /></g></g><Dark x={540} y={1500} o={0.4} t={t} /></g>,
  ({t, k}) => <g><PGate x={600} s={1.4} /><MK x={600} s={0.7} t={t} /><At x={200} s={0.52}><Hanuman t={t} /></At></g>,
  ({t, k}) => <g><MK x={720} s={0.75} t={t} flip /><At x={280} s={0.56}><Hanuman t={t} /></At><Bub x={720} y={560} text="मैं हनुमान का पुत्र!" s={0.75} o={k(0.2, 0.7)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1000} r={460} o={0.9} /><At x={540} s={0.62}><Hanuman t={t} folded={1} /></At></g>,
  ({t, k}) => <g><MK x={760} s={0.72} t={t} flip /><At x={300} s={0.58}><Hanuman t={t} /></At><Bub x={300} y={560} text="मैं तो ब्रह्मचारी!" s={0.75} o={k(0.2, 0.7)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1050} r={420} o={0.8} /><At x={540} s={0.6}><Hanuman t={t} folded={1} /></At><g transform="translate(540 620)"><Drop s={0.9} o={k(0.4, 1)} /></g></g>,
  ({t, k}) => <g><Aura cx={720} cy={1050} r={380} o={0.8} /><At x={300} s={0.56}><Hanuman t={t} folded={1} /></At><MK x={720} s={0.72} t={t} flip /></g>,
  ({t, k}) => <g><At x={360} s={0.58}><Hanuman t={t} folded={1} /></At><MK x={680} s={0.62} t={t} folded={1} spear={0} flip /></g>,
  ({t, k}) => <g><PGate x={700} s={1.3} /><MK x={700} s={0.7} t={t} flip /><At x={260} s={0.56}><Hanuman t={t} folded={1} /></At><Bub x={700} y={560} text="स्वामी का द्वार" s={0.75} o={k(0.3, 0.8)} /></g>,
  ({t, k}) => <g><MK x={720} s={0.75} t={t} flip /><At x={280} s={0.56}><Hanuman t={t} /></At><Bub x={720} y={560} text="युद्ध के बिना नहीं" spiky s={0.75} o={k(0.3, 0.8)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1000} r={400} o={0.7} /><At x={540} s={0.62}><Hanuman t={t} folded={1} /></At><Bub x={560} y={560} text="धन्य पुत्र" s={0.75} o={k(0.4, 0.9)} /></g>,
  ({t, k}) => <g><At x={300 + 30 * Math.sin(t * 4)} s={0.6}><Hanuman t={t} swing={0.5 + 0.5 * Math.sin(t * 5)} /></At><MK x={780 - 30 * Math.sin(t * 4)} s={0.72} t={t} flip /><g transform="translate(545 1000)"><Clash t={t} o={0.6 + 0.4 * Math.sin(t * 6)} /></g></g>,
  ({t, k}) => <g><At x={300} s={0.58}><Hanuman t={t} /></At><MK x={720} s={0.7} t={t} spear={0} flip /><Bind x={720} t={t} o={k(0.3, 1)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1050} r={460} o={0.8} /><At x={300} s={0.56}><Ram folded={1} /></At><At x={520} s={0.54}><Lakshman folded={1} /></At><At x={800} s={0.56} flip><Hanuman t={t} folded={1} /></At></g>,
  ({t, k}) => <g><Aura cx={540} cy={1050} r={460} o={0.8} /><At x={300} s={0.58}><Ram arm={0.7} /></At><MK x={720} s={0.7} t={t} spear={0} folded={1} flip /><Bind x={720} t={t} o={1 - k(0.8, 1.6)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1100} r={500} o={0.9} /><At x={340} s={0.58}><Hanuman t={t} folded={1} /></At><MK x={720} s={0.68} t={t} flip /><Lbl y={600} text="कर्तव्य" c="#f5c542" o={k(0.2, 0.7)} /></g>,
  ({t, k}) => <g><MK x={540} s={0.7} t={t} /></g>,
];
const OPTS = ["सही किया", "गलत किया"]; const SHARE = 14;

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ymakar', bubble: {line: 14, text: 'ये उसे भेजिए', y: 400}, options: ["सही किया", "गलत किया"]});

const Thumb = () => (
  <Cover sky={GOLD} title="हनुमान जी का पुत्र?" pill="मकरध्वज">
    <g><Aura cx={540} cy={1100} r={460} o={0.8} /><At x={330} s={0.6}><Hanuman t={0.3} folded={1} /></At><MK x={760} s={0.72} t={0.3} folded={1} spear={0} flip /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YMAKAR" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YMAKARThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
