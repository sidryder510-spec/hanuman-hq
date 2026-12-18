// "माँ लक्ष्मी की बड़ी बहन कौन हैं?" — YouTube long cut (Panchmukhi follow-up, Sid "Render them" 18 Dec 2026). Puppet-stage format.
// Script: teams/yugyogii/episodes/long-jyeshtha-alakshmi/lines.json. Sources: see that file. Built from /gen comps spec; only kit.jsx is staged.
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, ease, ramp, vis, makeRemake, Cover, Shadow, Aura, Halo, Royal, Rishi, Medal, Lotus, Limb, Face, Stitch, Brahma, Book, Cal, Q, Sea, Temple, Agni, House, Tick, Cross, Cloud, Peak, Common, Lady, Yudhi, Krishna, Arrow, Mala, Leaf, Steps, Devotee, SunGod, Indra, Bow, Gate, Coconut, Chariot} from './kit.jsx';
import TIMING from './ljyeshtha.timing.json';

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


// ---------- Jyeshtha story props ----------
const Jyeshtha = (p) => <Royal skin="#8a7a80" robe="#5a1a22" dhoti="#3a1418" trim="#9a9aa8" crown="veil" braid {...p} />;
const Dark = ({x, y, o = 1, t = 0}) => (
  <g opacity={o} transform={`translate(${x} ${y + 8 * Math.sin(t * 2)})`}>
    <ellipse rx="150" ry="60" fill="#3a3448" /><ellipse cx="-80" cy="10" rx="80" ry="46" fill="#4a4258" /><ellipse cx="90" cy="14" rx="86" ry="44" fill="#2e2a3a" />
  </g>
);
const Soop = ({t, beat = 1}) => (
  <g>
    <path d="M-150 -60 L 150 -60 L 110 70 L -110 70Z" fill="#d9b07a" stroke="#8a5a2a" strokeWidth="7" />
    {[-90, -45, 0, 45, 90].map((x) => <path key={x} d={`M${x} -60 L ${x * 0.75} 70`} stroke="#a8803a" strokeWidth="4" />)}
    <g transform={`rotate(${beat * 25 * Math.sin(t * 12)} 160 -90)`}><rect x="150" y="-200" width="14" height="150" rx="6" fill="#6a4a2a" /></g>
    {beat > 0 && [0, 1].map((i) => <path key={i} d={`M${170 + i * 40} -130 q 20 20 0 40`} stroke="#fff" strokeWidth="6" fill="none" opacity={0.6 * Math.abs(Math.sin(t * 12))} />)}
  </g>
);
const Conch = ({t, waves = 1}) => (
  <g>
    <path d="M-80 20 Q -110 -60 -20 -70 Q 70 -70 90 -10 Q 60 10 90 30 Q 20 60 -80 20Z" fill="#fbf2df" stroke="#c8a87a" strokeWidth="6" />
    <path d="M-40 -40 Q 10 -50 40 -20" stroke="#c8a87a" strokeWidth="5" fill="none" />
    {waves > 0 && [0, 1, 2].map((i) => { const k = (t * 1.2 + i / 3) % 1; return <path key={i} d={`M${110 + 80 * k} -60 q 40 50 0 100`} stroke="#f5c542" strokeWidth="7" fill="none" opacity={waves * (1 - k)} />; })}
  </g>
);
const Serpent = ({t}) => (
  <path d={`M60 900 Q 300 ${860 + 30 * Math.sin(t * 3)} 540 900 T 1020 900`} stroke="#3a7a4a" strokeWidth="26" fill="none" strokeLinecap="round" />
);
const Quarrel = ({t, o = 1, a = 'झगड़ा!', b = 'झूठ!'}) => (
  <g opacity={o}>
    <At x={300} s={0.52}><Common c="#a8282a" arm={0.8 + 0.2 * Math.sin(t * 8)} /></At>
    <At x={780} s={0.52} flip><Common c="#2a5aa8" arm={0.8 + 0.2 * Math.sin(t * 8 + 1)} /></At>
    <Bub x={360} y={660} text={a} spiky tail={1} s={0.8} />
    <Bub x={740} y={760} text={b} spiky s={0.8} />
  </g>
);

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  return [
    {t: -0.3, e: nx(0), pills: [["लक्ष्मी जी की", -0.5], ["बड़ी बहन?", 1.4]], cap: ["Who is ", {k: "Lakshmi's elder sister"}, "?"]},
    {t: L[1], e: nx(1), pills: [["घर से बाहर", L[1] + 0.2], ["किस घर में?", L[1] + 1.8]], cap: ["Why is she ", {k: "sent out"}, ", and which home does she live in?"]},
    {t: L[2], e: nx(2), pills: [["लिंग पुराण", L[2] + 0.2], ["पद्म पुराण", L[2] + 1.8]], cap: ["This story is in the ", {k: "Linga and Padma Puranas"}, "."]},
    {t: L[3], e: nx(3), pills: [["समुद्र मंथन", L[3] + 0.2]], cap: ["Devas and asuras were ", {k: "churning the ocean"}, "."]},
    {t: L[4], e: nx(4), pills: [["विष", L[4] + 0.2], ["महादेव ने पिया", L[4] + 1.8]], cap: ["First came ", {k: "poison"}, ", which Mahadev drank."]},
    {t: L[5], e: nx(5), pills: [["लाल वस्त्र", L[5] + 0.2]], cap: ["Then a goddess rose from the sea, ", {k: "dressed in red"}, "."]},
    {t: L[6], e: nx(6), pills: [["ज्येष्ठा = बड़ी", L[6] + 0.2], ["अलक्ष्मी", L[6] + 1.8]], cap: ["She was named ", {k: "Jyeshtha"}, ", the elder, and later ", {k: "Alakshmi"}, "."]},
    {t: L[7], e: nx(7), pills: [["माँ लक्ष्मी", L[7] + 0.2], ["विष्णु जी का वरण", L[7] + 1.8]], cap: ["Lakshmi also rose, and ", {k: "chose Vishnu"}, "."]},
    {t: L[8], e: nx(8), pills: [["कहाँ रहूँ?", L[8] + 0.2]], cap: ["Jyeshtha asked the devas: ", {k: "where shall I live?"}]},
    {t: L[9], e: nx(9), pills: [["दुःसह ऋषि", L[9] + 0.2]], cap: ["By the Linga Purana, she married ", {k: "sage Dussaha"}, "."]},
    {t: L[10], e: nx(10), pills: [["पूजा सहन नहीं", L[10] + 0.2]], cap: ["But the sage saw she ", {k: "could not bear"}, " worship or auspicious sounds."]},
    {t: L[11], e: nx(11), pills: [["शंख बजता", L[11] + 0.2], ["दूर भागतीं", L[11] + 1.8]], cap: ["Wherever ", {k: "a conch sounded"}, ", she ran away."]},
    {t: L[12], e: nx(12), pills: [["इन्हें कहाँ रखूँ?", L[12] + 0.2]], cap: ["The sage asked Vishnu: ", {k: "where should I keep her?"}]},
    {t: L[13], e: nx(13), pills: [["जहाँ शुभ न हो", L[13] + 0.2]], cap: ["Vishnu said: only where ", {k: "nothing auspicious"}, " is."]},
    {t: L[14], e: nx(14), pills: [["रोज़ झगड़ा", L[14] + 0.2]], cap: ["A home where family members ", {k: "quarrel every day"}, "."]},
    {t: L[15], e: nx(15), pills: [["कठोर बोल", L[15] + 0.2]], cap: ["Where ", {k: "harsh and false words"}, " are spoken."]},
    {t: L[16], e: nx(16), pills: [["भूखे बच्चे", L[16] + 0.2]], cap: ["Where elders eat and ", {k: "leave children hungry"}, "."]},
    {t: L[17], e: nx(17), pills: [["दरिद्रता का वास", L[17] + 0.2]], cap: ["There Jyeshtha will live, that is, ", {k: "poverty"}, "."]},
    {t: L[18], e: nx(18), pills: [["पद्म पुराण", L[18] + 0.2]], cap: ["The ", {k: "Padma Purana"}, " says the same: homes of quarrels and harsh speech."]},
    {t: L[19], e: nx(19), pills: [["स्त्रियों का अर्पण", L[19] + 0.2]], cap: ["The Linga Purana adds: pleased by ", {k: "women's offerings"}, ", she keeps away."]},
    {t: L[20], e: nx(20), pills: [["सूप बजाना", L[20] + 0.2], ["लोक परंपरा", L[20] + 1.8]], cap: ["So on Diwali morning, women in many homes ", {k: "beat the soop"}, ". A folk custom."]},
    {t: L[21], e: nx(21), pills: [["पैसा नहीं", L[21] + 0.2], ["व्यवहार", L[21] + 1.8]], cap: ["In this story, poverty is decided ", {k: "not by money, but by behaviour"}, "."]},
    {t: L[22], e: nx(22), pills: [["पहले झगड़ा बाहर", L[22] + 0.2]], cap: ["Before inviting Lakshmi, ", {k: "send quarrels out"}, " of the home."]},
    {t: L[23], e: nx(23), pills: [["हमारी सीख", L[23] + 0.2], ["शांति से जाती है", L[23] + 1.8]], cap: ["Our lesson: poverty comes with quarrels and ", {k: "leaves with peace"}, "."]},
    {t: L[24], e: nx(24), pills: [["कमेंट कीजिए", L[24] + 0.2], ["सूप बजाते हैं?", L[24] + 1.8]], cap: ["Does your home ", {k: "beat the soop"}, "? Comment."]},
    {t: L[25], e: nx(25), pills: [["सब्सक्राइब कीजिए", L[25] + 0.2]], cap: ["For untold stories every day, ", {k: "subscribe to YugYogii"}, "."]},
    {t: L[26], e: DUR + 1, pills: [["जय माँ लक्ष्मी", L[26] + 0.2], ["सब्सक्राइब कीजिए", L[26] + 1.8]], cap: [{k: "Jai Maa Lakshmi"}, "."]},
  ];
};

const SEA = ['#0e2a4a', '#2a5a8a', '#6aa0c8'];
const GLOOM = ['#1a1424', '#3a2a3a', '#5a4a58'];
const DAWN = ['#3a2a5a', '#8a5a8a', '#e8a07a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const CTA = ['#241a52', '#5a4598', '#a88bd6'];
const SKY = (L) => [[0, ...GLOOM], [L[2], ...DAWN], [L[3], ...SEA], [L[8], ...DAY], [L[10], ...GLOOM], [L[12], ...DAY], [L[14], ...GLOOM], [L[18], ...DAWN], [L[21], ...DAY], [L[22], ...GOLD], [L[25], ...CTA]];

const scenes = [
  // 0 माँ लक्ष्मी की बड़ी बहन कौन हैं?
  ({t, k}) => (
    <g>
      <Aura cx={760} cy={1150} r={380} o={0.8} />
      <At x={300} s={0.58}><Jyeshtha /></At>
      <Dark x={300} y={760} t={t} o={k(0.4, 1)} />
      <At x={760} s={0.58} flip><Lakshmi t={t} /></At>
      <g transform="translate(540 820)"><Q t={t} s={0.5} /></g>
    </g>
  ),
  // 1 और उन्हें घर से बाहर क्यों भेजा जाता है? वो किस घर में रहती 
  ({t, k}) => (
    <g>
      <g transform={`translate(700 ${FLOOR})`}><House w={300} h={300} /></g>
      <At x={560 - 300 * k(0.2, 1.8)} s={0.5} flip><Jyeshtha /></At>
      <g transform="translate(700 640)"><Q t={t} s={0.5} /></g>
    </g>
  ),
  // 2 ये कथा लिंग पुराण और पद्म पुराण में मिलती है।
  ({t, k}) => (
    <g>
      <Scroll y={900} a="लिंग पुराण" b="पद्म पुराण" o={k(0, 0.5)} />
    </g>
  ),
  // 3 देवता और असुर, समुद्र मंथन कर रहे थे।
  ({t, k}) => (
    <g>
      <Peak x={540} y={1000} s={0.9} />
      <Serpent t={t} />
      <Sea t={t} y={1050} />
      <Tag y={700} text="समुद्र मंथन" bg="#2a5a8a" o={k(0.3, 0.8)} />
    </g>
  ),
  // 4 सबसे पहले विष निकला, जिसे महादेव ने पी लिया।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1100} r={420} o={0.7} />
      <At x={540} s={0.64}><Shiva t={t} arm={0.7} /></At>
      <circle cx="600" cy="960" r={40} fill="#2f8a5a" opacity={1 - k(0.6, 1.8)} />
      <Tag y={720} text="विष" bg="#2f6a2a" o={k(0.2, 0.7)} />
    </g>
  ),
  // 5 फिर सागर से एक देवी प्रकट हुईं, लाल वस्त्रों में।
  ({t, k}) => (
    <g>
      <g transform={`translate(0 ${300 * (1 - k(0, 1.6))})`}><At x={540} s={0.6}><Jyeshtha /></At></g>
      <Sea t={t} y={1240} />
      <Tag y={720} text="लाल वस्त्र" bg="#5a1a22" o={k(1.2, 1.7)} />
    </g>
  ),
  // 6 उनका नाम पड़ा ज्येष्ठा, यानी बड़ी। और आगे चलकर, अलक्ष्मी।
  ({t, k}) => (
    <g>
      <At x={540} s={0.64}><Jyeshtha /></At>
      <Dark x={540} y={720} t={t} o={k(1.2, 1.8)} />
      <Tag y={500} text="ज्येष्ठा = बड़ी" bg="#5a1a22" o={k(0.2, 0.7)} />
      <Lbl y={590} text="अलक्ष्मी" c="#f5c542" o={k(1.2, 1.7)} />
    </g>
  ),
  // 7 मंथन से माँ लक्ष्मी भी प्रकट हुईं, और उन्होंने विष्णु जी का 
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1100} r={460} o={0.85} />
      <At x={340} s={0.6}><Lakshmi t={t} arm={0.6} /></At>
      <At x={760} s={0.62} flip><Vishnu t={t} /></At>
      <Tag y={720} text="वरण" bg="#a8282a" o={k(0.8, 1.3)} />
    </g>
  ),
  // 8 ज्येष्ठा ने देवताओं से पूछा, मैं क्या करूँ, कहाँ रहूँ?
  ({t, k}) => (
    <g>
      <At x={420} s={0.6}><Jyeshtha arm={0.6} /></At>
      <Bub x={460} y={640} text="कहाँ रहूँ?" o={k(0.3, 0.8)} />
      {[0, 1].map((i) => <At key={i} x={780 + i * 130} s={0.42} flip><Indra /></At>)}
    </g>
  ),
  // 9 लिंग पुराण के अनुसार, उनका विवाह दुःसह नाम के ऋषि से हुआ।
  ({t, k}) => (
    <g>
      <At x={330} s={0.6}><Rishi /></At>
      <At x={740} s={0.58} flip><Jyeshtha /></At>
      <Tag y={720} text="दुःसह ऋषि" bg="#c0602d" o={k(0.4, 0.9)} />
    </g>
  ),
  // 10 पर ऋषि ने देखा, ज्येष्ठा से शुभ ध्वनि, पूजा, और मंगल दृश्य स
  ({t, k}) => (
    <g>
      <At x={330} s={0.6}><Rishi folded={1} /></At>
      <g transform={`translate(330 ${FLOOR - 470})`}><Diya t={t} s={0.8} /></g>
      <At x={760 + 80 * k(0.4, 1.4)} s={0.56}><Jyeshtha folded={0.6} /></At>
      <g transform="translate(760 820)"><Cross o={k(0.8, 1.3)} /></g>
    </g>
  ),
  // 11 जहाँ शंख बजता, वहाँ से वो दूर भागतीं।
  ({t, k}) => (
    <g>
      <g transform="translate(300 900) scale(1.3)"><Conch t={t} /></g>
      <At x={760 + 160 * k(0.3, 1.6)} s={0.54}><Jyeshtha arm={0.9} /></At>
    </g>
  ),
  // 12 ऋषि विष्णु जी के पास गए, और पूछा, इन्हें कहाँ रखूँ?
  ({t, k}) => (
    <g>
      <At x={330} s={0.6}><Rishi arm={0.5} /></At>
      <At x={760} s={0.62} flip><Vishnu t={t} /></At>
      <Bub x={340} y={620} text="इन्हें कहाँ रखूँ?" tail={1} o={k(0.3, 0.8)} />
    </g>
  ),
  // 13 विष्णु जी ने कहा, इन्हें केवल वहीं ले जाइए, जहाँ शुभ कुछ न ह
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1100} r={420} o={0.8} />
      <At x={540} s={0.64}><Vishnu t={t} arm={0.5} /></At>
      <Bub x={560} y={620} text="जहाँ शुभ कुछ न हो" s={0.9} o={k(0.3, 0.8)} />
    </g>
  ),
  // 14 जिस घर में परिवार के लोग रोज़ आपस में झगड़ें।
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR}) scale(1.6)`} opacity={0.5}><House w={300} h={260} /></g>
      <Quarrel t={t} o={k(0, 0.5)} />
    </g>
  ),
  // 15 जहाँ कठोर और झूठे बोल बोले जाएँ।
  ({t, k}) => (<g><Quarrel t={t} a="कठोर बोल" b="झूठ!" o={k(0, 0.5)} /></g>),
  // 16 और जहाँ बड़े, बच्चों को भूखा छोड़कर खुद खा लें।
  ({t, k}) => (
    <g>
      <At x={330} s={0.6}><Common c="#a8282a" arm={0.7} /></At>
      <At x={760} s={0.38} flip><Common c="#6a9e5a" /></At>
      <Tears x={742} y={FLOOR - 225} t={t} o={k(0.5, 1)} />
      <Tag x={760} y={760} text="भूखे बच्चे" bg="#5a3a5a" o={k(0.6, 1.1)} />
    </g>
  ),
  // 17 वहीं ज्येष्ठा का वास होगा। यानी दरिद्रता का।
  ({t, k}) => (
    <g>
      <g transform={`translate(700 ${FLOOR})`}><House w={300} h={300} /></g>
      <Dark x={700} y={720} t={t} o={k(0.2, 0.8)} />
      <At x={360} s={0.56}><Jyeshtha /></At>
      <Tag x={360} y={790} text="दरिद्रता" bg="#3a3448" o={k(0.8, 1.3)} />
    </g>
  ),
  // 18 पद्म पुराण भी यही कहता है, कि वे झगड़े और कठोर वाणी वाले घरो
  ({t, k}) => (<g><Scroll y={900} a="पद्म पुराण" b="झगड़े वाले घर" o={k(0, 0.5)} /></g>),
  // 19 लिंग पुराण ये भी कहता है, कि स्त्रियों के अर्पण से वे संतुष्
  ({t, k}) => (
    <g>
      <g transform={`translate(780 ${FLOOR})`}><House w={300} h={300} /></g>
      <At x={560} s={0.56} flip><Lady folded={1} /></At>
      <At x={200 - 60 * k(0.8, 2)} s={0.5}><Jyeshtha /></At>
      <Tag x={330} y={760} text="घर से दूर" bg="#5a1a22" o={k(1, 1.5)} />
    </g>
  ),
  // 20 शायद इसीलिए, कई घरों में दीपावली की सुबह, घर की स्त्रियाँ सू
  ({t, k}) => (
    <g>
      <At x={620} s={0.6} flip><Lady arm={0.8} /></At>
      <g transform="translate(470 1060) scale(0.8)"><Soop t={t} /></g>
      <At x={240 - 200 * k(0.6, 2.4)} s={0.48} flip><Jyeshtha /></At>
      <Tag y={720} text="लोक परंपरा" bg="#3a2a6a" o={k(1.2, 1.7)} />
    </g>
  ),
  // 21 सोचिए, इस कथा में दरिद्रता का पता, पैसे से नहीं, घर के व्यवह
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR})`}><House w={320} h={300} /></g>
      <Tag x={540} y={720} text="पैसा नहीं" bg="#5a3a5a" o={k(0.3, 0.8)} />
      <Tag x={540} y={860} text="घर का व्यवहार" bg="#a8282a" o={k(1.2, 1.7)} />
    </g>
  ),
  // 22 यानी लक्ष्मी जी को बुलाने से पहले, घर से झगड़ा और कठोर बोल ब
  ({t, k}) => (
    <g>
      <Aura cx={700} cy={1150} r={420} o={k(0.4, 1)} />
      <g transform={`translate(700 ${FLOOR})`}><House w={300} h={300} /></g>
      <At x={330 + 200 * k(0.6, 2)} s={0.56}><Lakshmi t={t} /></At>
      <Lbl y={720} text="शांति" s={1.2} c="#f5c542" o={k(1, 1.5)} />
    </g>
  ),
  // 23 हमारी सीख: दरिद्रता झगड़े से घर में आती है, और शांति से जाती
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1100} r={460} o={0.85} />
      <g transform={`translate(540 ${FLOOR})`}><House w={320} h={300} /></g>
      <At x={300} s={0.5}><Common c="#a8282a" folded={1} /></At>
      <At x={780} s={0.5} flip><Common c="#2a5aa8" folded={1} /></At>
      <Lbl y={720} text="झगड़ा → दरिद्रता" s={0.8} o={k(0.3, 0.8)} />
      <Lbl y={820} text="शांति → लक्ष्मी" s={0.8} c="#f5c542" o={k(1.3, 1.8)} />
    </g>
  ),
  // 24 आपके घर में सूप बजाने की परंपरा है? कमेंट में लिखिए।
  ({t, k}) => (
    <g>
      <g transform="translate(540 1150) scale(1.3)"><Soop t={t} beat={k(0.4, 0.8)} /></g>
      <g transform="translate(540 760)"><Q t={t} s={0.55} /></g>
    </g>
  ),
  // 25 ऐसी अनसुनी कथाएँ रोज़ सुनने के लिए, YugYogii को सब्सक्राइब क
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={520} o={0.9} />
      <At x={540} s={0.66}><Lakshmi t={t} /></At>
      <g transform="translate(540 590)"><Halo r={110} t={t} o={0.9} /></g>
    </g>
  ),
  // 26 जय माँ लक्ष्मी।
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={1000} r={520} o={0.9} />
      <At x={540} s={0.66}><Lakshmi t={t} /></At>
      <g transform="translate(540 590)"><Halo r={110} t={t} o={0.9} /></g>
    </g>
  ),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'ljyeshtha', options: ["हाँ, हर दीपावली", "पहले होती थी", "हमारे यहाँ नहीं"]});

const Thumb = () => (
  <Cover sky={GLOOM} title="लक्ष्मी की बड़ी बहन?" pill="दरिद्रता का रहस्य">
    <Aura cx={760} cy={1150} r={380} o={0.9} />
    <At x={300} y={FLOOR} s={0.6}><Jyeshtha /></At>
    <Dark x={300} y={760} />
    <At x={760} y={FLOOR} s={0.6} flip><Lakshmi t={0.2} /></At>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="LJYESHTHA" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="LJYESHTHAThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
