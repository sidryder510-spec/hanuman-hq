// Corrected copy of ybhairav.jsx for episode yt-bhairav-v2 (27 Dec 2026: Brahma was not killed; that line changed;
// after the Reviewer's 7/10 also: front face, the sin as a woman, close-ups in 15-16, the skull falls from the hand, shorter ending).
// "काल भैरव के हाथ से ब्रह्मा जी की खोपड़ी क्यों चिपक गई?" — YouTube recipe upload (long cut, ~2:20), proposed Mon 28 Dec 07:30 IST.
// Script: teams/yugyogii/episodes/yt-bhairav/lines.json (Shiva Purana, Shatarudra Samhita). Props copied from mbhairav.jsx (same look).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot} from './kit.jsx';
import TIMING from './ybhairav2.timing.json';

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
    {extra > 0 && <g opacity={extra}><Limb x={40} y={-120} len={90} w={26} rot={150} color="#e6b98f" /><Limb x={150} y={-120} len={90} w={26} rot={-150} color="#e6b98f" /></g>}
    {head === 'boy' && <g transform="translate(110 -110) scale(0.62)"><Face r={58} skin="#e6b98f" tilak="#c43c3c" />{extra > 0 && <ellipse cy="-32" rx="9" ry="14" fill="#2b1a10" opacity={extra} />}</g>}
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
    <g transform="translate(0 -585)">
      <path d="M-50 -14 q -16 10 -1 20" fill="#2e3446" /><circle r="57" fill="#2e3446" />
      <path d="M0 -46 Q 11 -34 0 -20 Q -11 -34 0 -46Z" fill="#e8582a" />
      <ellipse cx="-22" cy="-8" rx="13" ry="9" fill="#fff" /><ellipse cx="22" cy="-8" rx="13" ry="9" fill="#fff" />
      <circle cx="-21" cy="-7" r="6" fill="#c8321a" /><circle cx="21" cy="-7" r="6" fill="#c8321a" />
      <path d={`M-38 ${-20 - 5 * fierce} L -9 ${-21 + 6 * fierce} M38 ${-20 - 5 * fierce} L 9 ${-21 + 6 * fierce}`} stroke="#0c0f18" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 16 Q -16 8 -34 22 M0 16 Q 16 8 34 22" stroke="#0c0f18" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-15 32 Q 0 37 15 32" stroke="#7a2a22" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M-16 32 l 5 13 l 5 -12 M6 33 l 5 12 l 5 -13" stroke="#fff" strokeWidth="4" fill="none" opacity={fierce} />
    </g>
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
// front, two sides, one behind = 4; the fifth on top comes off as `five` goes 1 -> 0
const Brahma5 = ({five = 1, ...p}) => (
  <g>
    <g transform="translate(-4 -664) scale(0.84)"><Face r={58} skin="#dca560" tilak="#c43c3c" ear={false} /></g>
    <Royal skin="#e8b46a" robe="#e8582a" dhoti="#f4d35e" trim="#f4f1e8" beard {...p} />
    <g transform="translate(-92 -585) scale(0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    <g transform="translate(92 -585) scale(-0.72 0.72)"><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>
    {five > 0 && <g opacity={Math.min(1, five * 3)} transform={`translate(${-110 * (1 - five)} ${-768 + 330 * (1 - five) ** 2}) rotate(${-80 * (1 - five)}) scale(0.72)`}><Face r={58} skin="#e8b46a" tilak="#c43c3c" /></g>}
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
    <g transform="translate(540 1182) scale(0.9)"><Temple t={t} /></g>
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


const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  const P = (i, a, b, bt = 1.8) => [[a, L[i] + 0.2]].concat(b ? [[b, L[i] + bt]] : []);
  const B = (i, pills, cap) => ({t: i ? L[i] : -0.3, e: nx(i), pills, cap});
  return [
    B(0, [["भैरव के हाथ में", -0.5], ["खोपड़ी चिपकी!", 0.3]], ["A skull ", {k: "stuck to Kaal Bhairav’s hand"}, "."]),
    B(1, P(1, "छूटी सिर्फ़ काशी में"), ["It came off ", {k: "only in Kashi"}, ". Why?"]),
    B(2, P(2, "शिव पुराण", "शतरुद्र संहिता", 1.4), ["This is in the ", {k: "Shiva Purana"}, ", Shatarudra Samhita."]),
    B(3, P(3, "ब्रह्मा के 5 सिर"), ["Back then Brahma had ", {k: "five heads, not four"}, "."]),
    B(4, P(4, "सबसे बड़ा कौन?"), ["Gods and sages asked: ", {k: "who is the greatest"}, "?"]),
    B(5, P(5, "मैं बड़ा!"), ["Brahma said: I create the world, ", {k: "so I am the greatest"}, "."]),
    B(6, P(6, "चारों वेद", "सबसे बड़े महादेव"), ["The four Vedas said: ", {k: "Mahadev is the greatest"}, "."]),
    B(7, P(7, "पाँचवाँ सिर हँसा"), ["Hearing this, ", {k: "Brahma’s fifth head laughed"}, "."]),
    B(8, P(8, "अहंकार", "महादेव का अपमान"), ["In pride, the fifth head ", {k: "insulted Mahadev"}, "."]),
    B(9, P(9, "शिव का क्रोध"), ["From Shiva’s anger ", {k: "a fearsome form appeared"}, "."]),
    B(10, P(10, "काल भैरव", "", 0), ["Dark body, burning eyes, a trident: ", {k: "Kaal Bhairav"}, "."]),
    B(11, P(11, "पाँचवाँ सिर कटा", "", 0), ["With his nail, Bhairav ", {k: "cut off the fifth head"}, "."]),
    B(12, P(12, "अहंकार टूटा", "क्षमा"), ["Brahma’s pride broke; ", {k: "he begged Mahadev’s forgiveness"}, "."]),
    B(13, P(13, "कपाल चिपका!"), ["Then something strange: ", {k: "the skull stuck to Bhairav’s hand"}, "."]),
    B(14, P(14, "ब्रह्महत्या", "पीछे पड़ी", 1.6), ["The sin of brahmahatya ", {k: "followed him as a woman"}, "."]),
    B(15, P(15, "छोड़ना चाहा", "नहीं छूटा"), ["He tried to let go; ", {k: "it would not leave his palm"}, "."]),
    B(16, P(16, "एक पल में सिर काटा", "कपाल नहीं छूटा", 3.6), ["He cut off a head in a moment, yet ", {k: "could not free his own hand"}, "."]),
    B(17, P(17, "शिव भक्त को भेजिए"), [{k: "Send this"}, " to every Shiva devotee."]),
    B(18, P(18, "भिक्षु भैरव", "कपाल = भिक्षापात्र", 2.2), ["Bhairav wandered as a monk, ", {k: "the skull his begging bowl"}, "."]),
    B(19, P(19, "स्वर्ग, पाताल, तीर्थ"), ["Heaven, the underworld, pilgrimages: ", {k: "the skull stayed"}, "."]),
    B(20, P(20, "पीछे पीछे"), ["The sin ", {k: "followed him everywhere"}, "."]),
    B(21, P(21, "काशी"), ["At last he reached ", {k: "Kashi, Mahadev’s city"}, "."]),
    B(22, P(22, "ब्रह्महत्या रुकी"), ["As he stepped into Kashi, ", {k: "the sin stopped behind"}, "."]),
    B(23, P(23, "कपाल गिरा!"), ["And the skull ", {k: "fell from his hand by itself"}, "."]),
    B(24, P(24, "बोझ उतरा"), ["Years of burden, ", {k: "gone in a moment"}, "."]),
    B(25, P(25, "कपाल मोचन तीर्थ"), ["Where it fell is ", {k: "Kapal Mochan tirtha"}, " today."]),
    B(26, P(26, "काशी के कोतवाल", "", 0), ["Mahadev made him ", {k: "the guardian of Kashi"}, "; people call him its kotwal."]),
    B(27, P(27, "भैरव दर्शन"), ["It is believed a Kashi visit is ", {k: "not complete without Bhairav’s darshan"}, "."]),
    B(28, P(28, "अहंकार झुकता है", "अपनों को भेजिए", 2.6), ["The head of pride bows one day. ", {k: "Send this to your people"}, "."]),
    {t: L[29], e: DUR + 1, pills: [["कमेंट कीजिए", L[29] + 0.2], ["सब्सक्राइब कीजिए", L[29] + 3.4]], cap: ["Have you had Bhairav’s darshan in Kashi? ", {k: "Comment and subscribe"}, "."]},
  ];
};

const DAWN = ['#3a2a5a', '#8a5a8a', '#e8a07a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const DUSK = ['#3a1a4a', '#a04a5a', '#f0a060'];
const FIRE = ['#3a0e0e', '#8a2a14', '#e8682a'];
const NIGHT = ['#0c0c24', '#1e2050', '#3a3a7a'];
const GLOOM = ['#1a1424', '#3a2a3a', '#5a4a58'];
const SKY = (L) => [[0, ...GLOOM], [L[2], ...DAWN], [L[3], ...GOLD], [L[7], ...DUSK], [L[9], ...FIRE], [L[12], ...GOLD], [L[13], ...GLOOM],
  [L[17], ...GOLD], [L[18], ...NIGHT], [L[21], ...DAWN], [L[23], ...GOLD], [L[26], ...DAY], [L[28], ...GOLD], [L[29], ...CTA]];

// Brahmahatya as a woman (Shatarudra Samhita 8.63): dark veil, red eyes, reaching towards him, smoke at her feet
const Sin = ({x, t, o = 1, s = 0.56}) => (
  <g opacity={o}>
    <Aura cx={x} cy={1140} r={260} o={0.35} />
    <At x={x + 14 * Math.sin(t)} y={FLOOR - 24 + 8 * Math.sin(t * 2)} s={s}>
      <Royal skin="#6a5f82" robe="#46395e" dhoti="#46395e" trim="#8a7aa8" arm={0.8} braid />
      <g transform="translate(0 -585)">
        <path d="M-66 60 Q -76 -100 0 -106 Q 74 -100 58 -16 Q 40 -56 4 -56 Q -30 -50 -30 60 L -44 220 L -92 220Z" fill="#241a38" stroke="#8a7aa8" strokeWidth="4" />
        <circle cx="29" cy="-10" r="8" fill="#ff5a3a" />
      </g>
    </At>
    <Dark x={x} y={FLOOR - 40} t={t} o={0.9} />
  </g>
);
const Fallen = ({x}) => <g transform={`translate(${x} ${FLOOR - 30}) rotate(35)`}><Skull s={0.63} /></g>;
const scenes = [
  // 0 fact on screen: the skull stuck to Bhairav's hand
  ({t, k}) => <g><At x={500} s={0.93}><Bhairav t={t} skull={1} arm={0.6} /></At><Tag y={540} text="खोपड़ी?" bg="#3a3448" o={k(0, 0.3)} /></g>,
  // 1 only in Kashi. why?
  ({t, k}) => <g><Ghat t={t} /><River t={t} /><g transform="translate(840 820)"><Q t={t} s={0.9} /></g></g>,
  // 2 source
  ({t, k}) => <g><Scroll y={900} a="शिव पुराण" b="शतरुद्र संहिता" o={k(0, 0.5)} /></g>,
  // 3 five heads
  ({t, k}) => <g><Aura cx={540} cy={1100} r={420} o={0.7} /><At x={540} s={0.62}><Brahma5 /></At><Num y={560} n="5" o={k(0.3, 0.8)} /></g>,
  // 4 who is the greatest?
  ({t, k}) => (
    <g><At x={220} s={0.5}><Rishi /></At><At x={540} s={0.56}><Brahma5 /></At><At x={860} s={0.5} flip><Rishi /></At><g transform="translate(540 640)"><Q t={t} s={0.45} /></g></g>
  ),
  // 5 Brahma: I am the greatest
  ({t, k}) => <g><At x={540} s={0.62}><Brahma5 arm={0.7} /></At><Bub x={560} y={560} text="मैं बड़ा!" spiky s={0.8} o={k(0.6, 1.1)} /></g>,
  // 6 the four Vedas: Mahadev
  ({t, k}) => (
    <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${210 + i * 220} ${760 + 20 * Math.sin(t * 2 + i)}) scale(0.38)`} opacity={k(0.2 + i * 0.25, 0.6 + i * 0.25)}><Book glow={1} /></g>)}
      <At x={540} s={0.56}><Shiva t={t} /></At><Tag y={560} text="महादेव" bg="#2a3fa8" o={k(2.2, 2.7)} /></g>
  ),
  // 7 the fifth head laughed
  ({t, k}) => <g><At x={540} s={0.62}><Brahma5 /></At><Bub x={700} y={600} text="हा हा!" tail={-1} s={0.75} o={k(1.2, 1.6)} /></g>,
  // 8 the insult
  ({t, k}) => <g><At x={330} s={0.6}><Brahma5 arm={0.7} /></At><Bub x={360} y={560} text="मैं बड़ा!" spiky tail={1} s={0.8} o={k(0.2, 0.7)} /><At x={780} s={0.56} flip><Shiva t={t} /></At></g>,
  // 9 a fearsome form rises from Shiva's anger
  ({t, k}) => <g><g transform="translate(540 1440)"><Agni t={t} s={1.6} /></g><g transform={`translate(0 ${200 * (1 - k(0.4, 2.4))})`}><At x={540} s={0.64}><Bhairav t={t} /></At></g></g>,
  // 10 Kaal Bhairav
  ({t, k}) => <g><Aura cx={540} cy={1100} r={460} o={0.6} /><At x={540} s={0.66}><Bhairav t={t} arm={0.4} /></At><Lbl y={560} text="काल भैरव" c="#f5c542" o={k(2.6, 3.1)} /></g>,
  // 11 the fifth head cut off
  ({t, k}) => <g><At x={320} s={0.58}><Brahma5 five={1 - k(3.4, 4.2)} /></At><At x={690} s={0.6} flip><Bhairav t={t} arm={k(2.6, 3.2)} /></At><path d="M560 1090 Q 470 960 270 1010" stroke="#fff6c8" strokeWidth="14" fill="none" strokeLinecap="round" opacity={k(3.2, 3.4) * (1 - k(3.6, 4))} /></g>,
  // 12 Brahma begs forgiveness
  ({t, k}) => <g><At x={320} s={0.58} rot={10 * k(1, 2)}><Brahma5 five={0} pray={k(0.6, 1)} /></At><At x={760} s={0.56} flip><Shiva t={t} /></At></g>,
  // 13 the skull sticks
  ({t, k}) => <g><At x={540} s={0.64}><Bhairav t={t} skull={k(1.8, 2.2)} arm={0.5} fierce={0.6} /></At><Tag y={540} text="चिपक गया!" bg="#3a3448" o={k(2.4, 2.9)} /></g>,
  // 14 the sin follows as a woman
  ({t, k}) => <g><At x={640} s={0.64}><Bhairav t={t} skull={1} arm={0.5} fierce={0.5} /></At><Sin x={260} t={t} o={k(0.8, 1.6)} /></g>,
  // 15 he shakes it; it won't come off
  ({t, k}) => <g><g transform={`translate(${14 * Math.sin(t * 16) * k(0.4, 1)} 0)`}><At x={330} s={1.15}><Bhairav t={t} skull={1} arm={0.5 + 0.3 * Math.sin(t * 8)} fierce={0.6} /></At></g><g transform="translate(830 720)"><Cross o={k(2.4, 2.8)} /></g></g>,
  // 16 cut a head in a moment, yet...
  ({t, k}) => (
    <g><g opacity={1 - k(2.8, 3.4)}><At x={540} s={0.6}><Brahma5 five={1 - k(1, 1.6)} /></At></g><g opacity={k(2.8, 3.4)}><At x={350} y={FLOOR + 300} s={1.6}><Bhairav t={t} skull={1} arm={0.5} fierce={0.2} /></At></g></g>
  ),
  // 17 mid share ask (bubble from makeRemake)
  ({t, k}) => <g><Aura cx={540} cy={1000} r={480} o={0.9} /><At x={540} s={0.6}><Shiva t={t} folded={1} /></At></g>,
  // 18 a monk with the skull as begging bowl
  ({t, k}) => <g><Peak x={240} y={FLOOR} s={0.7} c="#3a3448" /><At x={360 + 300 * k(0, 4.5)} s={0.52}><Bhairav t={t} skull={1} arm={0.5} fierce={0.2} /></At></g>,
  // 19 heaven, underworld, pilgrimages
  ({t, k}) => (
    <g><Peak x={240} y={FLOOR} s={0.7} c="#3a3448" /><Peak x={860} y={FLOOR} s={0.6} c="#3a3448" /><g transform={`translate(${-200 + 1400 * ((t * 0.12) % 1)} 0)`}><At x={0} s={0.5}><Bhairav t={t} skull={1} arm={0.5} fierce={0.4} /></At></g><Tag y={640} text="तीनों लोक" bg="#3a3448" o={k(0.2, 0.7)} /></g>
  ),
  // 20 the sin follows everywhere
  ({t, k}) => <g><At x={680 + 40 * Math.sin(t)} s={0.52}><Bhairav t={t} skull={1} arm={0.5} fierce={0.3} /></At><Sin x={300 + 40 * Math.sin(t)} t={t} /></g>,
  // 21 at last, Kashi
  ({t, k}) => <g><Ghat t={t} /><At x={140 + 160 * k(0, 2.5)} s={0.48}><Bhairav t={t} skull={1} arm={0.5} fierce={0.3} /></At></g>,
  // 22 the sin stops behind
  ({t, k}) => <g><g transform="translate(270 0)"><Ghat t={t} /></g><At x={520 + 140 * k(0, 1.8)} s={0.5}><Bhairav t={t} skull={1} arm={0.5} fierce={0.3} /></At><Sin x={130} t={t} /></g>,
  // 23 the skull falls
  ({t, k}) => { const f = k(1.5, 2.3) ** 2, b = k(2.3, 2.6) * (1 - k(2.6, 2.9)); return <g><Ghat t={t} /><At x={500} s={0.6}><Bhairav t={t} arm={0.5} fierce={0.3} /></At><g transform={`translate(${626 + 50 * f} ${FLOOR - 255 + 225 * f - 40 * b}) rotate(${35 * f})`}><Skull s={0.63} /></g></g>; },
  // 24 the burden gone
  ({t, k}) => <g><Aura cx={540} cy={1100} r={460} o={k(0, 1)} /><Ghat t={t} /><At x={540} s={0.52}><Bhairav t={t} folded={1} fierce={0} /></At><Fallen x={760} /></g>,
  // 25 Kapal Mochan tirtha
  ({t, k}) => <g><Ghat t={t} /><At x={300} s={0.5}><Bhairav t={t} fierce={0.3} /></At><Fallen x={720} /><Tag x={720} y={760} text="कपाल मोचन" bg="#8e1c14" o={k(1.2, 1.7)} /></g>,
  // 26 guardian of Kashi, its kotwal
  ({t, k}) => <g><Ghat t={t} lamps={1} /><At x={540} s={0.6}><Bhairav t={t} arm={0.4} fierce={0.5} /></At><Tag y={560} text="काशी के कोतवाल" bg="#3a3448" o={k(3.6, 4.1)} /></g>,
  // 27 no Kashi visit complete without his darshan
  ({t, k}) => <g><Ghat t={t} /><At x={320} s={0.46}><Devotee robe="#5a8e4a" dhoti="#f4f1e8" /></At><At x={720} s={0.56}><Bhairav t={t} fierce={0.3} /></At></g>,
  // 28 lesson + share ask over the final picture
  ({t, k}) => <g><Aura cx={540} cy={1050} r={460} o={0.8} /><At x={520} s={0.66} rot={12 * k(0.3, 1.6)}><Brahma5 five={0} pray={1} /></At></g>,
  // 29 comment question
  ({t, k}) => <g><Ghat t={t} /><River t={t} /></g>,
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ybhairav2', bubble: {line: 17, text: 'ये कथा भेजिए', y: 400}, options: ["हाँ", "जाना है"]});

const Thumb = () => (
  <Cover sky={GLOOM} title="खोपड़ी हाथ में क्यों?" pill="काशी का कोतवाल">
    <g transform="translate(520 1440) scale(1.5) translate(-540 -1440)"><g><At x={540} y={FLOOR} s={0.62}><Bhairav t={0.2} skull={1} arm={0.6} /></At></g></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="YBHAIRAV2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="YBHAIRAV2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
