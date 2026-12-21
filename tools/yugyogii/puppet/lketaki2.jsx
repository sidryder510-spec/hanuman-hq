// Re-cut of lketaki.jsx for episode long-ketaki-shiv-v2 (made by recut_comp.py from recut.json).
// "शिव जी पर केतकी क्यों नहीं चढ़ती?" — YouTube long cut (Panchmukhi follow-up, Sid "Render them" 18 Dec 2026). Puppet-stage format.
// Script: teams/yugyogii/episodes/long-ketaki-shiv/lines.json. Sources: see that file. Built from /gen comps spec; only kit.jsx is staged.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot} from './kit.jsx';
import TIMING from './lketaki2.timing.json';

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


// ---------- Ketaki story props ----------
const Ketaki = ({s = 1, glow = 0, face = 1, sad = 0, t = 0}) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <circle cy="-70" r="150" fill="url(#aura)" opacity={glow} />}
    <path d="M0 0 V 90" stroke="#5a8a3a" strokeWidth="10" />
    <path d="M0 60 Q 40 30 70 40 Q 40 50 0 75Z" fill="#6a9e4a" />
    {[-56, -28, 0, 28, 56].map((a, i) => <path key={i} transform={`rotate(${a})`} d="M0 0 Q -24 -80 0 -170 Q 24 -80 0 0Z" fill={i % 2 ? '#f6eec0' : '#ece0a0'} stroke="#c9b25a" strokeWidth="3" />)}
    <path d="M0 0 Q -10 -50 0 -110 Q 10 -50 0 0Z" fill="#f4c542" />
    {face > 0 && <g transform="translate(0 -40)" opacity={face}>
      <circle cx="-16" cy="-8" r="6" fill="#2b1a10" /><circle cx="16" cy="-8" r="6" fill="#2b1a10" />
      <path d={sad > 0.5 ? 'M-14 22 q 14 -12 28 0' : 'M-14 14 q 14 12 28 0'} stroke="#5a2a1a" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>}
    {sad > 0 && <Tears x={-16} y={-34} t={t} o={sad} />}
  </g>
);
// the endless pillar of fire; top above the frame, bottom under the floor
const Pillar = ({t, x = 540, w = 170, o = 1}) => (
  <g opacity={o}>
    <ellipse cx={x} cy={800} rx={w * 2.2} ry={900} fill="url(#aura)" />
    {Array.from({length: 16}, (_, i) => {
      const y = -80 + i * 100;
      const f = 18 * Math.sin(t * 9 + i * 1.7);
      return <g key={i}>
        <path d={`M${x - w / 2} ${y} Q ${x - w / 2 - 60 - f} ${y + 40} ${x - w / 2} ${y + 100}Z`} fill="#e8582a" />
        <path d={`M${x + w / 2} ${y} Q ${x + w / 2 + 60 + f} ${y + 50} ${x + w / 2} ${y + 100}Z`} fill="#e8582a" />
      </g>;
    })}
    <rect x={x - w / 2} y={-100} width={w} height={1700} fill="#f7b733" />
    <rect x={x - w * 0.27} y={-100} width={w * 0.54} height={1700} fill="#fff1a8" opacity={0.85 + 0.15 * Math.sin(t * 7)} />
  </g>
);
const Swan = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={`M-10 -10 Q -130 ${-110 - 40 * Math.sin(t * 8)} -190 ${-40 - 30 * Math.sin(t * 8)} Q -100 -20 -10 14Z`} fill="#e8eef4" stroke="#b8c4d0" strokeWidth="3" />
    <ellipse cx="0" cy="0" rx="100" ry="46" fill="#fff" stroke="#c8d0d8" strokeWidth="3" />
    <path d="M78 -12 Q 120 -60 98 -126" stroke="#fff" strokeWidth="28" fill="none" strokeLinecap="round" />
    <circle cx="100" cy="-130" r="24" fill="#fff" />
    <path d="M118 -132 L 152 -122 L 118 -114Z" fill="#f4a23a" />
    <circle cx="106" cy="-136" r="4" fill="#2b1a10" />
  </g>
);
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
// scales: left and right weights (0..1 tilt) for the lesson
const Scales = ({tilt = 0, L: left, R: right}) => (
  <g>
    <path d="M0 0 V -360" stroke="#b8860b" strokeWidth="16" />
    <path d="M-120 20 H 120" stroke="#8a5a2a" strokeWidth="18" strokeLinecap="round" />
    <g transform={`translate(0 -360) rotate(${tilt * 12})`}>
      <path d="M-260 0 H 260" stroke="#b8860b" strokeWidth="14" strokeLinecap="round" />
      {[-260, 260].map((x, i) => (
        <g key={x} transform={`translate(${x} 0) rotate(${-tilt * 12})`}>
          <path d="M0 0 L -90 170 M0 0 L 90 170" stroke="#b8860b" strokeWidth="4" />
          <path d="M-110 170 Q 0 230 110 170Z" fill="#d4a020" />
          <g transform="translate(0 160)">{i ? right : left}</g>
        </g>
      ))}
    </g>
  </g>
);
const Thali = ({t}) => (
  <g>
    <ellipse rx="230" ry="70" fill="#d8d8e0" stroke="#9a9aa8" strokeWidth="6" />
    <ellipse rx="196" ry="54" fill="#e8e8ee" />
    {[-120, -40, 40, 120].map((x, i) => <g key={x} transform={`translate(${x} -10)`}>
      {i === 0 && [-30, 0, 30].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 Q -16 -36 0 -64 Q 16 -36 0 0Z" fill="#4f9a45" />)}
      {i === 1 && <g><path d="M0 0 L -30 -60 L 30 -60Z" fill="#f2eee6" stroke="#c8c0b0" strokeWidth="3" /><circle cy="-60" r="18" fill="#fff" /></g>}
      {i === 2 && <g><path d="M-30 0 Q -30 -60 0 -70 Q 30 -60 30 0Z" fill="#7ec8f0" /><ellipse cy="-60" rx="22" ry="8" fill="#fff" /></g>}
      {i === 3 && [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.26) * 22} cy={-30 + Math.sin(j * 1.26) * 22} r="16" fill="#e8892f" />)}
    </g>)}
    <g transform="translate(0 -40)"><Diya t={t} s={0.7} /></g>
  </g>
);

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  return [
    {t: -0.3, e: nx(0), pills: [["केतकी क्यों नहीं?", -0.5], ["शिव पूजा का नियम", 1.4]], cap: ["Why is the ", {k: "ketaki flower"}, " never offered to Shiva?"]},
    {t: L[1], e: nx(1), pills: [["ब्रह्मा जी के मंदिर", L[1] + 0.2], ["इतने कम क्यों?", L[1] + 1.8]], cap: ["And why does one flower explain ", {k: "so few Brahma temples"}, "?"]},
    {t: L[2], e: nx(2), pills: [["शिव पुराण", L[2] + 0.2], ["विद्येश्वर संहिता", L[2] + 1.8]], cap: ["The story is in the ", {k: "Shiva Purana, Vidyeshvara Samhita"}, "."]},
    {t: L[3], e: nx(3), pills: [["सृष्टि का आरंभ", L[3] + 0.2], ["बहस", L[3] + 1.8]], cap: ["At the dawn of creation, ", {k: "Brahma and Vishnu argued"}, "."]},
    {t: L[4], e: nx(4), pills: [["ब्रह्मा: मैं रचता हूँ", L[4] + 0.2]], cap: ["Brahma: I create the world, so ", {k: "I am greater"}, "."]},
    {t: L[5], e: nx(5), pills: [["विष्णु: मैं पालता हूँ", L[5] + 0.2]], cap: ["Vishnu: I sustain the world, ", {k: "I am greater"}, "."]},
    {t: L[6], e: nx(6), pills: [["अस्त्र उठे", L[6] + 0.2]], cap: ["The quarrel grew until ", {k: "both raised their weapons"}, "."]},
    {t: L[7], e: nx(7), pills: [["अग्नि स्तंभ", L[7] + 0.2], ["न आदि, न अंत", L[7] + 1.8]], cap: ["A vast pillar of fire rose between them, ", {k: "no beginning, no end"}, "."]},
    {t: L[8], e: nx(8), pills: [["जो छोर खोजे", L[8] + 0.2], ["वही बड़ा", L[8] + 1.8]], cap: ["Whoever ", {k: "finds its end first"}, " will be called greater."]},
    {t: L[9], e: nx(9), pills: [["विष्णु: वराह ↓", L[9] + 0.2], ["ब्रह्मा: हंस ↑", L[9] + 1.8]], cap: ["Vishnu went down ", {k: "as a boar"}, "; Brahma flew up ", {k: "as a swan"}, "."]},
    {t: L[10], e: nx(10), pills: [["युगों तक खोज", L[10] + 0.2]], cap: ["They searched for ages; ", {k: "no one found the end"}, "."]},
    {t: L[11], e: nx(11), pills: [["विष्णु: सच", L[11] + 0.2]], cap: ["Vishnu returned and ", {k: "told the truth"}, ": I found no end."]},
    {t: L[12], e: nx(12), pills: [["गिरता केतकी फूल", L[12] + 0.2]], cap: ["High above, Brahma saw ", {k: "a ketaki flower falling"}, "."]},
    {t: L[13], e: nx(13), pills: [["गवाही देना", L[13] + 0.2]], cap: ["He told it: ", {k: "bear witness"}, " that I saw the top."]},
    {t: L[14], e: nx(14), pills: [["केतकी मान गई", L[14] + 0.2], ["झूठ", L[14] + 1.8]], cap: ["Ketaki agreed. Brahma said: ", {k: "I have seen the end"}, "."]},
    {t: L[15], e: nx(15), pills: [["महादेव प्रकट", L[15] + 0.2]], cap: ["In that moment, ", {k: "Mahadev himself"}, " came out of the pillar."]},
    {t: L[16], e: nx(16), pills: [["झूठ पकड़ा गया", L[16] + 0.2], ["न मंदिर, न उत्सव", L[16] + 1.8]], cap: ["The lie was caught. To Brahma: ", {k: "no separate worship, no temples, no festivals"}, "."]},
    {t: L[17], e: nx(17), pills: [["छोटा झूठ?", L[17] + 0.2]], cap: ["Think a small lie is fine? ", {k: "Send this to them"}, "."]},
    {t: L[18], e: nx(18), pills: [["केतकी पूजा से बाहर", L[18] + 0.2]], cap: ["To ketaki: for false witness, ", {k: "I will not accept you in my worship"}, "."]},
    {t: L[19], e: nx(19), pills: [["क्षमा", L[19] + 0.2], ["मंडप की सजावट", L[19] + 1.8]], cap: ["Ketaki wept for forgiveness; it may stay ", {k: "in the decoration of his canopy"}, "."]},
    {t: L[20], e: nx(20), pills: [["सच का सम्मान", L[20] + 0.2]], cap: ["Truthful Vishnu was given ", {k: "honour equal to Shiva"}, "."]},
    {t: L[21], e: nx(21), pills: [["आज भी नियम", L[21] + 0.2]], cap: ["That is why, even today, ", {k: "ketaki is not offered on the Shivling"}, "."]},
    {t: L[22], e: nx(22), pills: [["ब्रह्मा जी के मंदिर", L[22] + 0.2], ["गिने-चुने", L[22] + 1.8]], cap: ["And across India, ", {k: "Brahma temples are very few"}, "."]},
    {t: L[23], e: nx(23), pills: [["गवाह भी दोषी", L[23] + 0.2]], cap: ["Not only the liar, ", {k: "the false witness is just as guilty"}, "."]},
    {t: L[24], e: nx(24), pills: [["ये उसे भेजिए", L[24] + 0.2]], cap: ["Send this to someone who ", {k: "offers flowers to Shiva every Monday"}, "."]},
    {t: L[25], e: nx(25), pills: [["कमेंट कीजिए", L[25] + 0.2]], cap: ["Which flower do you offer to Shiva? ", {k: "Comment below"}, "."]},
    {t: L[26], e: nx(26), pills: [["ॐ नमः शिवाय", L[26] + 0.2], ["सब्सक्राइब कीजिए", L[26] + 1.8]], cap: [{k: "Om Namah Shivaya"}, "."]},
  ];
};

const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const COSMIC = ['#0e0a24', '#2a1a4a', '#5a3a7a'];
const FIRE = ['#2a0e1a', '#7a2a2a', '#d0703a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SKY = (L) => [[0, ...FIRE], [L[2], ...DUSK], [L[3], ...COSMIC], [L[7], ...FIRE], [L[15], ...GOLD], [L[21], ...DUSK], [L[23], ...DAY], [L[25], ...CTA]];

const scenes = [
  // 0 शिव जी पर केतकी का फूल क्यों नहीं चढ़ता?
  ({t, k}) => (
    <g>
      <g transform={`translate(420 ${FLOOR}) scale(1.15)`}><Linga glow={0.7} leaves={1} /></g>
      <g transform={`translate(${900 - 260 * k(0, 1.2)} ${720 + 160 * k(0, 1.2)}) rotate(${20 - 30 * k(0, 1.2)})`}><Ketaki s={1.1} sad={k(1.4, 2)} t={t} /></g>
      <g transform="translate(700 1000)"><Cross o={k(1.2, 1.7)} /></g>
    </g>
  ),
  // 1 और इसी एक फूल के कारण, ब्रह्मा जी के मंदिर इतने कम क्यों हैं
  ({t, k}) => (
    <g>
      <At x={300} s={0.72}><Brahma4 t={t} /></At>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${640 + i * 160} ${FLOOR}) scale(0.45)`} opacity={i === 0 ? 1 : 1 - k(0.6 + i * 0.4, 1.2 + i * 0.4)}><Temple t={t} /></g>)}
      <Num x={640} y={760} n="1" o={k(2, 2.5)} />
      <g transform="translate(860 760)"><Q t={t} s={0.6} /></g>
    </g>
  ),
  // 2 ये कथा शिव पुराण की विद्येश्वर संहिता में आती है।
  ({t, k}) => (<g><Scroll y={900} a="शिव पुराण" b="विद्येश्वर संहिता" o={k(0, 0.6)} /></g>),
  // 3 सृष्टि के आरंभ में, ब्रह्मा जी और विष्णु जी में बहस छिड़ गई।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={900} r={420} o={0.4} />
      <At x={290} s={0.72}><Brahma4 t={t} arm={0.6} /></At>
      <At x={790} s={0.72} flip><Vishnu t={t} arm={0.6} /></At>
      <Bub x={300} y={560} text="मैं बड़ा" o={k(0.2, 0.7)} tail={1} />
      <Bub x={780} y={560} text="नहीं, मैं" o={k(1.2, 1.7)} tail={-1} />
    </g>
  ),
  // 4 ब्रह्मा जी बोले, मैं सृष्टि रचता हूँ, इसलिए बड़ा मैं हूँ।
  ({t, k}) => (
    <g>
      <At x={380} s={0.82}><Brahma4 t={t} arm={0.7 * k(0, 0.8)} /></At>
      <g transform="translate(800 980)" opacity={k(0.4, 1)}><Lotus s={1.2} /></g>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={700 + i * 50} cy={760 - 40 * Math.sin(i + t * 2)} r={12} fill="#fff6c8" opacity={k(0.6 + i * 0.2, 1 + i * 0.2)} />)}
      <Bub x={760} y={560} text="रचता मैं हूँ" o={k(0.8, 1.3)} tail={-1} />
    </g>
  ),
  // 5 विष्णु जी बोले, मैं सृष्टि का पालन करता हूँ, बड़ा मैं हूँ।
  ({t, k}) => (
    <g>
      <At x={700} s={0.82} flip><Vishnu t={t} arm={0.7 * k(0, 0.8)} /></At>
      <g transform="translate(300 900)" opacity={k(0.4, 1)}><SunGod t={t} r={70} glow={0.6} /></g>
      <Bub x={330} y={560} text="पालता मैं हूँ" o={k(0.8, 1.3)} tail={1} />
    </g>
  ),
  // 6 बहस इतनी बढ़ी, कि दोनों के अस्त्र उठ गए।
  ({t, k}) => (
    <g>
      <At x={290} s={0.72}><Brahma4 t={t} arm={1} /></At>
      <At x={790} s={0.72} flip><Vishnu t={t} arm={1} chakra={0} /></At>
      <g transform={`translate(${650 - 40 * k(0, 1.5)} 760)`}><Chakra t={t} r={60 * (0.6 + 0.4 * k(0, 1.2))} /></g>
      <g transform={`translate(${420 + 40 * k(0, 1.5)} 760) rotate(-30)`}><path d="M0 -130 V 130" stroke="#f7b733" strokeWidth="16" strokeLinecap="round" /><path d="M0 -170 L -24 -120 L 24 -120Z" fill="#fff1a8" /><circle r="90" fill="url(#aura)" /></g>
      <path d={`M520 640 L 560 700 L 510 740 L 560 820`} stroke="#fff6c8" strokeWidth="8" fill="none" opacity={k(1, 1.4) * (0.6 + 0.4 * Math.sin(t * 20))} />
    </g>
  ),
  // 7 तभी दोनों के बीच, आग का एक विशाल स्तंभ प्रकट हुआ, जिसका न आद
  ({t, k}) => (
    <g>
      <Pillar t={t} o={k(0, 1.2)} />
      <At x={230} s={0.62} rot={-6 * k(0, 1)}><Brahma4 t={t} arm={0.3} /></At>
      <At x={850} s={0.62} flip rot={-6 * k(0, 1)}><Vishnu t={t} chakra={0.6} /></At>
      <g transform="translate(540 640)" opacity={k(1.6, 2.2)}><Q t={t} s={0.55} /></g>
    </g>
  ),
  // 8 तय हुआ, जो इस स्तंभ का छोर पहले खोज लेगा, वही बड़ा माना जाएग
  ({t, k}) => (
    <g>
      <Pillar t={t} />
      <g transform="translate(540 480)" opacity={k(0.3, 0.8)}><path d="M0 0 V -260" stroke="#fff" strokeWidth="10" strokeDasharray="20 16" /><path d="M0 -300 L -30 -250 L 30 -250Z" fill="#fff" /></g>
      <g transform="translate(540 1220)" opacity={k(0.3, 0.8)}><path d="M0 0 V 160" stroke="#fff" strokeWidth="10" strokeDasharray="20 16" /></g>
      <At x={250} s={0.6}><Brahma4 t={t} arm={0.6} /></At>
      <At x={840} s={0.6} flip><Vishnu t={t} arm={0.6} /></At>
      <Lbl x={250} y={560} text="ऊपर?" o={k(1, 1.5)} /><Lbl x={840} y={560} text="नीचे?" o={k(1.6, 2.1)} />
    </g>
  ),
  // 9 विष्णु जी वराह बनकर नीचे की ओर गए, और ब्रह्मा जी हंस बनकर ऊप
  ({t, k}) => (
    <g>
      <Pillar t={t} />
      <g transform={`translate(${720 + 20 * Math.sin(t * 3)} ${880 - 300 * k(0, 3)})`}><Swan t={t} s={0.7} /><g transform="translate(-10 -40) scale(0.32)"><Brahma4 t={t} folded={1} /></g></g>
      <g transform={`translate(${330 + 20 * Math.sin(t * 3)} ${1000 + 300 * k(0, 3)}) rotate(70)`}><Varaha t={t} s={0.7} /></g>
    </g>
  ),
  // 10 युगों तक दोनों खोजते रहे, पर किसी को छोर नहीं मिला।
  ({t, k}) => (
    <g>
      <Pillar t={t} />
      <g transform={`translate(760 ${560 + 30 * Math.sin(t * 2)})`}><Swan t={t} s={0.55} /><g transform="translate(-10 -30) scale(0.25)"><Brahma4 t={t} folded={1} /></g></g>
      <g transform={`translate(320 ${1180 + 20 * Math.sin(t * 2)}) rotate(20)`}><Varaha t={t} s={0.55} /></g>
      <Lbl x={760} y={430} text="युगों तक..." o={k(0.3, 0.9)} />
      <g transform="translate(320 940)"><Cross o={k(1.4, 1.9)} /></g><g transform="translate(860 720)"><Cross o={k(1.8, 2.3)} /></g>
    </g>
  ),
  // 11 विष्णु जी लौटे, और सीधा सच कह दिया, मुझे अंत नहीं मिला।
  ({t, k}) => (
    <g>
      <Pillar t={t} o={0.6} />
      <At x={760} s={0.8} flip><Vishnu t={t} folded={1} /></At>
      <Bub x={360} y={600} text="अंत नहीं मिला" o={k(0.8, 1.3)} tail={1} />
      <g transform="translate(560 1000)"><Tick o={k(1.6, 2)} /></g>
    </g>
  ),
  // 12 ऊपर, ब्रह्मा जी को एक केतकी का फूल नीचे गिरता दिखा।
  ({t, k}) => (
    <g>
      <Pillar t={t} x={300} w={140} o={0.8} />
      <g transform={`translate(760 ${600 + 20 * Math.sin(t * 2)})`}><Swan t={t} s={0.7} /><g transform="translate(-10 -40) scale(0.32)"><Brahma4 t={t} arm={0.5} /></g></g>
      <g transform={`translate(${620 + 30 * Math.sin(t * 2)} ${420 + 520 * k(0, 3)}) rotate(${40 * Math.sin(t * 1.5)})`}><Ketaki s={0.8} t={t} /></g>
    </g>
  ),
  // 13 ब्रह्मा जी ने उससे कहा, तुम गवाही देना, कि मैंने स्तंभ का ऊप
  ({t, k}) => (
    <g>
      <At x={330} s={0.8}><Brahma4 t={t} arm={0.6} /></At>
      <g transform={`translate(760 ${1020 + 10 * Math.sin(t * 3)})`}><Ketaki s={1.2} t={t} /></g>
      <Bub x={620} y={560} text="गवाही देना" o={k(0.6, 1.1)} tail={-1} />
      <Lbl x={760} y={1300} text="झूठी गवाही" s={0.8} c="#f5c542" o={k(2.4, 2.9)} />
    </g>
  ),
  // 14 केतकी मान गई। दोनों लौटे, और ब्रह्मा जी ने कहा, मैंने अंत दे
  ({t, k}) => (
    <g>
      <Pillar t={t} o={0.5} />
      <At x={260} s={0.72}><Brahma4 t={t} arm={0.8} /></At>
      <g transform={`translate(470 ${1100 + 8 * Math.sin(t * 3)})`}><Ketaki s={0.8} t={t} /></g>
      <At x={830} s={0.72} flip><Vishnu t={t} folded={1} /></At>
      <Bub x={300} y={560} text="मैंने अंत देखा" o={k(1.6, 2.1)} tail={1} />
    </g>
  ),
  // 15 उसी पल, स्तंभ से स्वयं महादेव प्रकट हुए।
  ({t, k}) => (
    <g>
      <Pillar t={t} o={1 - 0.5 * k(0.4, 1.6)} />
      <Aura cx={540} cy={900} r={520} o={k(0, 1.2)} />
      <g transform={`translate(540 ${FLOOR}) scale(${0.5 + 0.3 * k(0, 1.6)})`} opacity={k(0, 1)}><Shadow><Shiva t={t} arm={0.6} /></Shadow></g>
      <g transform="translate(540 975)"><Halo r={150} t={t} o={k(0.8, 1.6)} /></g>
    </g>
  ),
  // 16 झूठ पकड़ा गया। महादेव ने ब्रह्मा जी से कहा, अब से तुम्हारी अ
  ({t, k}) => (
    <g>
      <Aura cx={720} cy={900} r={420} o={0.8} />
      <At x={720} s={0.82} flip><Shiva t={t} arm={0.9} /></At>
      <At x={260} s={0.66} rot={8 * k(0, 1)}><Brahma4 t={t} folded={1} /></At>
      <g transform={`translate(420 ${FLOOR}) scale(0.32)`} opacity={0.9}><Temple t={t} /></g>
      <g transform="translate(420 1180)"><Cross o={k(1.4, 1.9)} /></g>
      <g transform={`translate(560 ${FLOOR - 20})`}><Diya t={t} s={0.6} /></g>
      <g transform="translate(560 1260)"><Cross o={k(2.8, 3.3)} /></g>
    </g>
  ),
  // 16 झूठ पकड़ा गया। महादेव ने ब्रह्मा जी से कहा, अब से तुम्हारी अ
  ({t, k}) => (
    <g>
      <Aura cx={720} cy={900} r={420} o={0.8} />
      <At x={720} s={0.82} flip><Shiva t={t} arm={0.9} /></At>
      <At x={260} s={0.66} rot={8 * k(0, 1)}><Brahma4 t={t} folded={1} /></At>
      <g transform={`translate(420 ${FLOOR}) scale(0.32)`} opacity={0.9}><Temple t={t} /></g>
      <g transform="translate(420 1180)"><Cross o={k(1.4, 1.9)} /></g>
      <g transform={`translate(560 ${FLOOR - 20})`}><Diya t={t} s={0.6} /></g>
      <g transform="translate(560 1260)"><Cross o={k(2.8, 3.3)} /></g>
    </g>
  ),
  // 17 फिर केतकी से कहा, झूठी गवाही के कारण, मैं तुम्हें अपनी पूजा 
  ({t, k}) => (
    <g>
      <Aura cx={720} cy={900} r={420} o={0.8} />
      <At x={720} s={0.82} flip><Shiva t={t} arm={0.9} /></At>
      <g transform={`translate(330 ${1040 + 6 * Math.sin(t * 3)})`}><Ketaki s={1.25} sad={k(0.6, 1.4)} t={t} /></g>
      <g transform={`translate(330 ${FLOOR - 10}) scale(0.55)`}><Linga /></g>
      <g transform="translate(330 1250)"><Cross o={k(1.6, 2.1)} /></g>
    </g>
  ),
  // 18 केतकी ने रोकर क्षमा माँगी। तब शिव जी ने इतना कहा, मेरे मंडप 
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={800} r={420} o={0.7} />
      <path d="M200 700 Q 540 520 880 700" stroke="#b8860b" strokeWidth="14" fill="none" />
      <path d="M220 700 V 1440 M860 700 V 1440" stroke="#b8860b" strokeWidth="18" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${260 + i * 93} ${700 - 70 * Math.sin((i / 6) * Math.PI)}) rotate(180) scale(0.4)`} opacity={k(1.4 + i * 0.15, 1.8 + i * 0.15)}><Ketaki face={0} /></g>)}
      <g transform={`translate(540 ${FLOOR}) scale(0.9)`}><Linga leaves={1} glow={0.5} /></g>
      <g transform={`translate(860 ${1150})`}><Ketaki s={0.7} sad={1 - k(1, 2)} t={t} /></g>
    </g>
  ),
  // 19 और सच बोलने वाले विष्णु जी को, शिव जी ने अपने समान सम्मान दि
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={900} r={480} o={0.9} />
      <At x={360} s={0.78}><Shiva t={t} arm={0.5} /></At>
      <At x={720} s={0.78} flip><Vishnu t={t} folded={1} /></At>
      <g transform="translate(720 640)"><Halo r={110} t={t} o={k(0.8, 1.6)} /></g>
      <Lbl x={540} y={520} text="समान सम्मान" o={k(1.2, 1.8)} c="#f5c542" />
    </g>
  ),
  // 20 यही कारण माना जाता है, कि आज भी शिवलिंग पर केतकी नहीं चढ़ाई 
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR}) scale(1.15)`}><Linga leaves={1} glow={0.6} /></g>
      <g transform="translate(820 900) rotate(15)"><Ketaki s={0.8} face={0} /></g>
      <g transform="translate(820 760)"><Cross o={k(0.6, 1.1)} /></g>
      <Lbl y={560} text="आज भी" o={k(0.2, 0.7)} />
    </g>
  ),
  // 21 और पूरे भारत में ब्रह्मा जी के मंदिर, गिने-चुने ही मिलते हैं
  ({t, k}) => (
    <g>
      <g transform="translate(540 1000)" opacity={0.9}>
        <path d="M-60 -360 Q 120 -380 180 -240 Q 260 -120 160 40 Q 60 220 -40 300 Q -120 140 -200 60 Q -300 -60 -220 -200 Q -160 -340 -60 -360Z" fill="#c9a24a" stroke="#8a6a2a" strokeWidth="6" opacity="0.8" />
        {[[-80, -120], [40, 60], [-20, 180]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(0.14)`} opacity={k(0.6 + i * 0.5, 1 + i * 0.5)}><Temple t={t} /></g>)}
      </g>
      <Lbl y={560} text="गिने-चुने मंदिर" o={k(1.8, 2.3)} c="#f5c542" />
    </g>
  ),
  // 23 हमारी सीख: झूठ बोलने वाला ही नहीं, झूठ की गवाही देने वाला भी
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR})`}><Scales tilt={0.5 * (1 - k(0.6, 2))} L={<g transform="translate(0 -10) scale(0.24)"><Brahma4 t={t} folded={1} /></g>} R={<g transform="translate(0 -10) scale(0.5)"><Ketaki face={0} /></g>} /></g>
      <Lbl x={290} y={700} text="झूठ" s={0.9} o={k(0.8, 1.3)} />
      <Lbl x={800} y={700} text="गवाही" s={0.9} o={k(1.4, 1.9)} />
      <Lbl y={540} text="दोनों दोषी" c="#f5c542" o={k(2.4, 2.9)} />
    </g>
  ),
  // 23 हमारी सीख: झूठ बोलने वाला ही नहीं, झूठ की गवाही देने वाला भी
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR})`}><Scales tilt={0.5 * (1 - k(0.6, 2))} L={<g transform="translate(0 -10) scale(0.24)"><Brahma4 t={t} folded={1} /></g>} R={<g transform="translate(0 -10) scale(0.5)"><Ketaki face={0} /></g>} /></g>
      <Lbl x={290} y={700} text="झूठ" s={0.9} o={k(0.8, 1.3)} />
      <Lbl x={800} y={700} text="गवाही" s={0.9} o={k(1.4, 1.9)} />
      <Lbl y={540} text="दोनों दोषी" c="#f5c542" o={k(2.4, 2.9)} />
    </g>
  ),
  // 24 आप शिव जी को कौन सा फूल चढ़ाते हैं? कमेंट में लिखिए।
  ({t, k}) => (
    <g>
      <g transform={`translate(540 1250) scale(1.2)`}><Thali t={t} /></g>
    </g>
  ),
  // 24 आप शिव जी को कौन सा फूल चढ़ाते हैं? कमेंट में लिखिए।
  ({t, k}) => (
    <g>
      <g transform={`translate(540 1250) scale(1.2)`}><Thali t={t} /></g>
    </g>
  ),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'lketaki2', bubble: {line: 17, text: 'ये उसे भेजिए', y: 400}, optionsLine: 25, options: ["बेलपत्र", "धतूरा", "जल और दूध", "फूल"]});

const Thumb = () => (
  <Cover sky={FIRE} title="केतकी क्यों नहीं?" pill="शिव पुराण की कथा">
    <Pillar t={0.4} x={700} w={150} />
    <g transform={`translate(420 ${FLOOR - 20}) scale(1.1)`}><Linga leaves={1} glow={0.8} /></g>
    <g transform="translate(830 1000) rotate(14) scale(1.25)"><Ketaki sad={1} t={0.3} /></g>
    <g transform="translate(830 820)"><Cross /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="LKETAKI2" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="LKETAKI2Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
