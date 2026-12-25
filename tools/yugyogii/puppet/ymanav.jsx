// YouTube recipe batch 3 long cut (yt-manav-varaha). Script: teams/yugyogii/episodes/yt-manav-varaha/lines.json (Bhagavata Purana 3.12-13).
// Header from mganesh.jsx; scene props drawn for this story.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot, Manu} from './kit.jsx';
import TIMING from './ymanav.timing.json';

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

const BEATS = (L, DUR) => {
  const {P, B} = BH(L, DUR);
  return [
    B(0, [["पहला इंसान", -0.5], ["पर धरती नहीं!", 0.3]], ["When the first human came, ", {k: "there was no earth to live on"}, "."]),
    B(1, P(1, "पानी के नीचे"), ["It lay ", {k: "under the waters"}, ". How did it rise?"]),
    B(2, P(2, "भागवत पुराण", "तीसरा स्कंध", 2.0), ["This is in the ", {k: "Bhagavata Purana, Canto 3"}, "."]),
    B(3, P(3, "चार कुमार"), ["At the start of creation, Brahma first made ", {k: "the four Kumaras"}, "."]),
    B(4, P(4, "संसार नहीं"), ["They said: we will not make a family; ", {k: "we will only meditate"}, "."]),
    B(5, P(5, "रुद्र प्रकट"), ["Brahma grew angry; from between his brows ", {k: "Rudra appeared"}, "."]),
    B(6, P(6, "दो रूप"), ["Then, in meditation, ", {k: "two forms appeared from his body"}, "."]),
    B(7, P(7, "मनु और शतरूपा"), ["The man, ", {k: "Svayambhuva Manu"}, "; the woman, Shatarupa."]),
    B(8, P(8, "संसार बसाओ"), ["Brahma said: ", {k: "fill the world with your children"}, "."]),
    B(9, P(9, "मनु से मानव"), ["In Sanskrit, Manu's children are ", {k: "manava"}, ": all of us."]),
    B(10, P(10, "एक प्रश्न"), ["But Manu ", {k: "joined his hands and asked"}, "."]),
    B(11, P(11, "रहेंगे कहाँ?"), ["Where will my children live? ", {k: "The earth is under the flood"}, "."]),
    B(12, P(12, "ब्रह्मा सोच में"), ["Brahma wondered: ", {k: "how will so vast an earth rise"}, "?"]),
    B(13, P(13, "ये उसे भेजिए", "इंसान कहाँ से?", 1.8), [{k: "Send this"}, " to someone who asks where humans came from."]),
    B(14, P(14, "नन्हा वराह"), ["From Brahma's nostril came ", {k: "a tiny boar, a varaha"}, "."]),
    B(15, P(15, "अंगूठे जितना"), ["No bigger ", {k: "than a thumb"}, "."]),
    B(16, P(16, "पर्वत जितना!"), ["It grew as big as an elephant, ", {k: "then as a mountain"}, "."]),
    B(17, P(17, "वराह अवतार"), ["Brahma knew: this is ", {k: "Lord Vishnu as Varaha"}, "."]),
    B(18, P(18, "गर्जना"), ["Varaha roared and ", {k: "leapt into the flood"}, "."]),
    B(19, P(19, "धरती मिली"), ["Deep below, ", {k: "he found the sunken earth"}, "."]),
    B(20, P(20, "दाँतों पर धरती"), ["On his tusks he ", {k: "lifted the earth above the waters"}, "."]),
    B(21, P(21, "स्तुति"), ["The sages ", {k: "sang his praise"}, "."]),
    B(22, P(22, "संसार बसा"), ["The earth settled, and ", {k: "Manu and Shatarupa built the world"}, "."]),
    B(23, P(23, "भगवान के दाँतों पर"), ["The ground we stand on ", {k: "was lifted by God himself"}, "."]),
    B(24, P(24, "एक परिवार", "अपनों को भेजिए", 1.6), ["We are all Manu's children, ", {k: "one family"}, ". Send this to your people."]),
    {t: L[25], e: DUR + 1, pills: [["कमेंट कीजिए", L[25] + 0.2], ["सब्सक्राइब कीजिए", L[25] + 4.4]], cap: ["Did you know manava comes from Manu? ", {k: "Comment 1, 2 or 3"}, " and subscribe."]},
  ];
};
const SKY = (L) => [[0, ...SEA], [L[2], ...DAWN], [L[3], ...GOLD], [L[5], ...FIRE], [L[6], ...GOLD], [L[10], ...DAY], [L[11], ...SEA], [L[13], ...GOLD], [L[14], ...DAWN], [L[18], ...SEA], [L[21], ...GOLD], [L[25], ...CTA]];
const Shatarupa = (p) => <Royal skin="#e6b98f" robe="#e8892f" dhoti="#f4f1e8" trim="#f4d35e" crown="queen" braid {...p} />;
const Kumar = ({c = '#e0892f', ...p}) => <Royal skin="#e6b98f" robe={c} dhoti={c} trim="#f4d35e" jata {...p} />;
const Varaha = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <Limb x={-70} y={20} len={70} w={28} rot={10 + 12 * Math.sin(t * 8)} color="#5a4a5a" />
    <Limb x={60} y={20} len={70} w={28} rot={-10 - 12 * Math.sin(t * 8)} color="#5a4a5a" />
    <ellipse cx="0" cy="0" rx="120" ry="62" fill="#6a5a6a" />
    <Stitch d="M-100 0 L 90 0" />
    <g transform="translate(118 -30)">
      <path d="M-30 -50 L -50 -92 L -6 -60Z" fill="#5a4a5a" />
      <circle r="58" fill="#7a6a7a" />
      <rect x="30" y="-6" width="52" height="40" rx="18" fill="#9a8a9a" />
      <path d="M44 34 Q 40 64 20 66" stroke="#fdf3e0" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="12" cy="-20" r="6" fill="#2b1a10" />
      <path d="M-34 -48 L-28 -84 L-10 -70 L0 -96 L10 -70 L28 -84 L34 -48Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="3" />
    </g>
  </g>
);
const Earth = ({x = 540, y = 1300, r = 150, o = 1, t = 0}) => <g transform={`translate(${x} ${y}) rotate(${t * 10})`} opacity={o}><circle r={r} fill="#3a7ab0" stroke="#2a5a8a" strokeWidth="6" /><path d={`M${-r * 0.6} ${-r * 0.3} q ${r * 0.3} ${-r * 0.4} ${r * 0.6} 0 q ${r * 0.2} ${r * 0.4} ${-r * 0.2} ${r * 0.5} q ${-r * 0.3} ${r * 0.1} ${-r * 0.4} ${-r * 0.5}Z M${r * 0.2} ${r * 0.2} q ${r * 0.3} ${-r * 0.2} ${r * 0.5} ${r * 0.1} q 0 ${r * 0.3} ${-r * 0.4} ${r * 0.3}Z`} fill="#5a9a4a" /></g>;
const Flood = ({t, y = 1100, o = 1}) => <Sea t={t} y={y} o={o} />;
const BrahmaLotus = ({x = 540, s = 0.6}) => <g><g transform={`translate(${x} ${FLOOR - 10}) scale(${s * 2})`}><Lotus s={1} /></g><At x={x} y={FLOOR - 60} s={s}><Brahma4 folded={1} /></At></g>;
const Kumars = ({s = 0.34}) => <g>{['#e0892f', '#c8a050', '#d8573a', '#e8b04a'].map((c, i) => <At key={c} x={180 + i * 240} s={s}><Kumar c={c} folded={1} /></At>)}</g>;
const scenes = [
  ({t, k}) => <g><Flood t={t} y={1050} /><Earth y={1330} r={170} t={t} o={0.55} /><At x={540} y={1060} s={0.5}><Manu folded={1} /></At></g>,
  ({t, k}) => <g><Flood t={t} y={900} /><Earth y={1260 + 40 * k(0, 2)} r={190} t={t} o={0.6} /><g transform="translate(540 640)"><Q t={t} s={0.5} /></g></g>,
  ({t, k}) => <g><Scroll y={900} a="भागवत पुराण" b="तीसरा स्कंध" o={k(0, 0.5)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={900} r={400} o={0.7} /><g transform="translate(0 -420)"><BrahmaLotus s={0.42} /></g><Kumars /></g>,
  ({t, k}) => <g><Kumars s={0.38} /><Bub x={540} y={720} text="बस ध्यान" s={0.8} o={k(0.3, 0.8)} /></g>,
  ({t, k}) => <g><At x={300} s={0.56}><Brahma4 arm={0.7} /></At><Aura cx={760} cy={1050} r={320} o={k(0, 0.8)} /><g opacity={k(0.3, 1.2)}><At x={760} s={0.58} flip><Shiva t={t} /></At></g></g>,
  ({t, k}) => <g><Aura cx={540} cy={1000} r={460} o={0.9} /><BrahmaLotus s={0.5} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1050} r={460} o={k(0, 1)} /><At x={360} s={0.6}><Manu folded={1} /></At><At x={720} s={0.58} flip><Shatarupa folded={1} /></At></g>,
  ({t, k}) => <g><At x={240} s={0.52}><Brahma4 arm={0.8} /></At><At x={560} s={0.54}><Manu folded={1} /></At><At x={820} s={0.52} flip><Shatarupa folded={1} /></At></g>,
  ({t, k}) => <g><Aura cx={540} cy={1100} r={500} o={0.8} /><At x={420} s={0.56}><Manu /></At><At x={680} s={0.54} flip><Shatarupa /></At><Lbl y={600} text="मनु → मानव" c="#f5c542" o={k(0.3, 0.8)} /></g>,
  ({t, k}) => <g><At x={300} s={0.58}><Brahma4 /></At><At x={760} s={0.6} flip><Manu folded={1} /></At></g>,
  ({t, k}) => <g><Flood t={t} y={1150} /><At x={540} y={1150} s={0.5}><Manu arm={0.8} /></At><Bub x={540} y={560} text="रहेंगे कहाँ?" s={0.85} o={k(0.3, 0.8)} /></g>,
  ({t, k}) => <g><Flood t={t} y={1200} /><At x={540} y={1200} s={0.5}><Brahma4 folded={1} /></At><g transform="translate(800 700)"><Q t={t} s={0.45} /></g></g>,
  ({t, k}) => <g><Aura cx={540} cy={1000} r={460} o={0.9} /><Earth y={1000} r={200} t={t} /></g>,
  ({t, k}) => <g><At x={360} s={0.62}><Brahma4 folded={1} /></At><g transform={`translate(${500 + 120 * k(0, 1.6)} ${760 + 200 * k(0, 1.6)})`}><Varaha t={t} s={0.25} /></g></g>,
  ({t, k}) => <g><Aura cx={540} cy={1200} r={260} o={0.8} /><g transform="translate(540 1300)"><Varaha t={t} s={0.3} /></g><Lbl y={900} text="अंगूठे जितना" s={0.8} c="#f5c542" o={k(0.3, 0.8)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1100} r={460} o={0.8} /><g transform={`translate(${520} ${1350 - 160 * k(0, 3)})`}><Varaha t={t} s={0.4 + 1.6 * k(0, 3)} /></g></g>,
  ({t, k}) => <g><Aura cx={600} cy={1050} r={480} o={0.9} /><g transform="translate(540 1200)"><Varaha t={t} s={2.0} /></g><At x={170} s={0.4}><Brahma4 folded={1} /></At></g>,
  ({t, k}) => <g><Flood t={t} y={1250} /><g transform={`translate(${520} ${1050 + 500 * k(1, 2.6)}) rotate(${50 * k(1, 2.6)})`}><Varaha t={t} s={1.7} /></g><Bub x={540} y={520} text="गर्जना!" spiky s={0.8} o={k(0, 0.6) * (1 - k(1.5, 2))} /></g>,
  ({t, k}) => <g><Flood t={t} y={500} /><Earth y={1420} r={190} t={t} /><g transform={`translate(${300 + 100 * k(0, 2)} ${1150}) rotate(30)`}><Varaha t={t} s={1.3} /></g></g>,
  ({t, k}) => <g><Flood t={t} y={1350} /><g transform={`translate(0 ${400 - 400 * k(0, 3)})`}><g transform="translate(480 1150)"><Varaha t={t} s={1.6} /></g><Earth x={720} y={950} r={170} t={t} /></g></g>,
  ({t, k}) => <g><Aura cx={540} cy={1000} r={480} o={0.9} /><g transform="translate(480 1150)"><Varaha t={t} s={1.4} /></g><Earth x={690} y={980} r={150} t={t} /><At x={130} s={0.36}><Rishi folded={1} /></At><At x={950} s={0.36} flip><Rishi folded={1} /></At></g>,
  ({t, k}) => <g><Aura cx={540} cy={1100} r={480} o={0.8} /><At x={400} s={0.58}><Manu /></At><At x={680} s={0.56} flip><Shatarupa /></At><g transform="translate(860 1420) scale(0.8)"><House /></g></g>,
  ({t, k}) => <g><Aura cx={540} cy={1000} r={500} o={0.9} /><Earth y={960} r={220} t={t} /><Lbl y={560} text="भगवान के दाँतों पर" s={0.85} c="#f5c542" o={k(0.3, 0.8)} /></g>,
  ({t, k}) => <g><Aura cx={540} cy={1100} r={520} o={0.9} /><At x={200} s={0.44}><Manu /></At><At x={380} s={0.44}><Shatarupa /></At><At x={560} s={0.42}><Common c="#2a5aa8" /></At><At x={740} s={0.42}><Lady /></At><At x={910} s={0.4} flip><Common c="#2f6a2a" /></At><Lbl y={600} text="एक परिवार" c="#f5c542" o={k(0.2, 0.7)} /></g>,
  ({t, k}) => <g><Earth y={1250} r={180} t={t} /></g>,
];
const OPTS = ["हाँ", "नहीं", "आज पता चला"]; const SHARE = 13;

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ymanav', bubble: {line: 13, text: 'ये उसे भेजिए', y: 400}, options: ["हाँ", "नहीं", "आज पता चला"]});

const Thumb = () => (
  <Cover sky={SEA} title="पहला इंसान" pill="धरती कहाँ थी?">
    <g><Flood t={0.3} y={1050} /><Earth y={1330} r={170} t={0.3} o={0.55} /><At x={540} y={1060} s={0.5}><Manu folded={1} /></At></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YMANAV" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YMANAVThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
