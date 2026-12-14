// "भीम और बूढ़े वानर की पूँछ" — first reel of the 14 Dec traction plan (Hanuman: untold stories, long arm of the length test, ~95 s).
// No part number up front (plan, 14 Dec): numbering is off this reel; the end card only says follow.
// Source: Mahabharata, Vana Parva (Ganguly tr.) sections 145 (the lotus, Gandhamadana, the plantain wood, the monkey across the path),
// 146 (give passage or see my prowess; leap over me; the Supreme Soul in all; move my tail; both arms, sweat; "I am Hanuman"), 150 (embrace, Arjuna's flag).
// Script: teams/yugyogii/episodes/hanuman-bhima/lines.json. Beat times: hbhima.timing.json. Hanuman puppet copied from h05p.jsx.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Mala, Stitch} from './kit.jsx';
import TIMING from './hbhima.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['एक पूँछ, और भीम हार गए?', -0.5], ['महाभारत · वन पर्व', 0.8]], cap: ['Why could Bhima not move ', {k: 'an old monkey’s tail'}, '?']},
  {t: L[1], e: nx(1), pills: [['वन पर्व 145', L[1]], ['हज़ार पंखुड़ियों वाला कमल', L[1] + 2.4]], cap: ['Mahabharata: Draupadi saw a divine lotus, ', {k: 'a thousand petals'}, ', bright as the sun.']},
  {t: L[2], e: nx(2), pills: [['द्रौपदी', L[2]], ['ऐसे और कमल ले आइए', L[2] + 0.8]], cap: ['She asked Bhima: ', {k: '“Bring me more of these.”'}]},
  {t: L[3], e: nx(3), pills: [['गंधमादन पर्वत', L[3]], ['केले का विशाल वन', L[3] + 2.2]], cap: ['Bhima climbed Gandhamadana into ', {k: 'a vast plantain forest'}, '.']},
  {t: L[4], e: nx(4), pills: [['संकरा रास्ता', L[4]], ['पूँछ, जैसे ध्वज', L[4] + 2.0]], cap: ['A monkey lay across the narrow path, ', {k: 'tail raised like a banner'}, '.']},
  {t: L[5], e: nx(5), pills: [['बादल जैसी गर्जना', L[5]], ['मुझे क्यों जगाया?', L[5] + 3.6]], cap: ['Bhima roared like thunder. The monkey asked, ', {k: '“Why wake me?”'}]},
  {t: L[6], e: nx(6), pills: [['रास्ता दो', L[6]], ['या मेरा बल देखो', L[6] + 1.2]], cap: ['“Give me way, ', {k: 'or see my strength'}, '.”']},
  {t: L[7], e: nx(7), pills: [['बुढ़ापा', L[7]], ['मुझे लाँघ जाओ', L[7] + 3.4]], cap: ['“I am too old to rise. ', {k: 'Leap over me'}, '.”']},
  {t: L[8], e: nx(8), pills: [['वन पर्व 146', L[8]], ['हर प्राणी में परमात्मा', L[8] + 0.9]], cap: ['“The Supreme Soul is in every being. ', {k: 'I will not leap over you'}, '.”']},
  {t: L[9], e: nx(9), pills: [['तो पूँछ हटा दो', L[9]]], cap: ['“Then kindly ', {k: 'move my tail'}, ' and go.”']},
  {t: L[10], e: nx(10), pills: [['बाएँ हाथ से', L[10]], ['हिली तक नहीं', L[10] + 2.8]], cap: ['With a smile, his left hand took the tail. ', {k: 'It did not move'}, '.']},
  {t: L[11], e: nx(11), pills: [['दोनों हाथ, पूरा ज़ोर', L[11]], ['पसीने से भीगे', L[11] + 2.6]], cap: ['Both arms, all his might, soaked in sweat. ', {k: 'The tail stayed down'}, '.']},
  {t: L[12], e: nx(12), pills: [['हाथ जोड़े', L[12]], ['आप कौन हैं?', L[12] + 2.6]], cap: ['Bhima bowed, joined his hands: ', {k: '“Who are you?”'}]},
  {t: L[13], e: nx(13), pills: [['मैं हनुमान हूँ', L[13]]], cap: [{k: '“I am Hanuman.”'}]},
  {t: L[14], e: nx(14), pills: [['वन पर्व 150', L[14]], ['दोनों पवन पुत्र', L[14] + 0.6]], cap: ['Both were sons of the Wind. ', {k: 'Hanuman embraced Bhima'}, ' as a brother,']},
  {t: L[15], e: nx(15), pills: [['अर्जुन के रथ की ध्वजा', L[15]], ['गर्जना से शत्रु काँपेंगे', L[15] + 4.6]], cap: ['promising: “I will sit on ', {k: 'Arjuna’s flag'}, ', and my roar will break your foes’ courage.”']},
  {t: L[16], e: nx(16), pills: [['हमारी सीख', L[16]], ['घमंड हो, तो पूँछ भी पहाड़', L[16] + 2.4]], cap: ['Our lesson: with pride in strength, ', {k: 'even a tail becomes a mountain'}, '.']},
  {t: L[17], e: nx(17), pills: [['कमेंट कीजिए', L[17]]], cap: ['Comment ', {k: 'Jai Bajrangbali'}, '.']},
  {t: L[18], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[18]], ['फ़ॉलो कीजिए', L[18] + 0.8]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#6a7a3a', '#c8a050', '#f4dca0'], // forest afternoon, the hook
  [L[1], '#3a6a8a', '#8fc0d8', '#f2e6c8'], // the lotus by the water
  [L[3], '#4a6a3a', '#9ab060', '#f0e0a8'], // Gandhamadana, plantain wood
  [L[5], '#3a3a5a', '#7a6a8a', '#d8b08a'], // the roar
  [L[8], '#4a6a3a', '#9ab060', '#f0e0a8'],
  [L[11], '#5a3a2a', '#b0603a', '#f0b070'], // straining
  [L[12], '#3b2348', '#7a3f5a', '#e0a06a'],
  [L[13], '#e3742f', '#f4b25e', '#fde2a0'], // Hanuman revealed
  [L[15], '#1e3a6b', '#4f7fc0', '#b8d6f2'], // Arjuna's flag in open sky
  [L[16], '#3b2348', '#7a3f5a', '#e0a06a'],
  [L[17], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[18], '#241a52', '#5a4598', '#a88bd6'],
];

// ---------- characters ----------
const Hanuman = ({t, folded = 0}) => (
  <g>
    <path d={`M-40 -120 Q -170 -110 -160 -240 Q -150 -${330 + Math.sin(t * 3) * 15} -60 -320`} stroke="#c0502d" strokeWidth="24" fill="none" strokeLinecap="round" />
    <Limb x={-28} y={-190} len={190} w={36} rot={6} color="#c0502d" />
    <Limb x={28} y={-190} len={190} w={36} rot={-6} color="#c0502d" />
    <path d="M-80 -260 L80 -260 L90 -170 L-90 -170Z" fill="#e8892f" />
    <Stitch d="M-70 -250 L-80 -180 M70 -250 L80 -180" />
    <path d="M-70 -470 Q 0 -495 70 -470 L 80 -260 L -80 -260Z" fill="#d0613a" />
    <path d="M-70 -440 L80 -300" stroke="#f4d35e" strokeWidth="12" />
    {folded > 0.5 ? (
      <g>
        <Limb x={70} y={-455} len={90} rot={-125} color="#c0502d"><Limb x={0} y={90} len={75} rot={-80} color="#c0502d" /></Limb>
        <Limb x={-70} y={-455} len={90} rot={-55} color="#c0502d"><Limb x={0} y={90} len={95} rot={80} color="#c0502d" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={70} y={-455} len={95} rot={-30} color="#c0502d">
          <Limb x={0} y={95} len={85} rot={-30} color="#c0502d">
            <g transform="translate(0 95)">
              <rect x="-9" y="-10" width="18" height="150" rx="8" fill="#b8860b" />
              <circle cx="0" cy="170" r="52" fill="#f4c542" stroke="#b8860b" strokeWidth="6" />
              <circle cx="0" cy="170" r="18" fill="#c43c3c" />
            </g>
          </Limb>
        </Limb>
        <Limb x={-70} y={-455} len={95} rot={35} color="#c0502d"><Limb x={0} y={95} len={80} rot={-25} color="#c0502d" /></Limb>
      </g>
    )}
    <g transform="translate(0 -545)">
      <circle cx="-62" cy="-6" r="20" fill="#c0502d" />
      <circle r="66" fill="#c0502d" />
      <ellipse cx="10" cy="16" rx="46" ry="38" fill="#f0c9a0" />
      <ellipse cx="18" cy="36" rx="32" ry="20" fill="#e8b48a" />
      <circle cx="0" cy="-2" r="6" fill="#2b1a10" /><circle cx="32" cy="-2" r="6" fill="#2b1a10" />
      <path d="M8 40 q 14 8 28 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
      <path d="M-50 -40 L-30 -96 L-10 -60 L10 -110 L30 -60 L50 -96 L62 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <path d="M16 -56 v 26" stroke="#c43c3c" strokeWidth="7" strokeLinecap="round" />
    </g>
  </g>
);
// Bhima puppet: broad, dark-skinned, prince crown, mustache, mace in the right hand (Mahabharata, Vana Parva 145-150)
const Bhima = ({t, a1 = 25, f1 = -20, a2 = 25, f2 = -15, mace = 1, folded = 0, roar = 0, sweat = 0, bow = 0}) => {
  const skin = '#8a5a3a', robe = '#7a2f2f', dhoti = '#e8b23a';
  return (
    <g transform={`rotate(${-10 * bow} 0 -200)`}>
      <Limb x={-30} y={-190} len={190} w={38} rot={2} color={dhoti} />
      <Limb x={30} y={-190} len={190} w={38} rot={-2} color={dhoti} />
      <path d="M-96 -320 L96 -320 L112 -150 L-112 -150Z" fill={dhoti} />
      <path d="M-112 -170 L112 -170 L112 -150 L-112 -150Z" fill="#7a2f2f" />
      <Stitch d="M-84 -310 L-100 -170 M84 -310 L100 -170" />
      <path d="M-84 -520 Q 0 -550 84 -520 L 96 -320 L -96 -320Z" fill={robe} />
      <path d="M-80 -480 L94 -360" stroke="#f4d35e" strokeWidth="12" />
      {folded > 0.5 ? (
        <g>
          <Limb x={80} y={-505} len={90} w={32} rot={-125} color={skin}><Limb x={0} y={90} len={75} w={30} rot={-80} color={skin} /></Limb>
          <Limb x={-80} y={-505} len={90} w={32} rot={-55} color={skin}><Limb x={0} y={90} len={95} w={30} rot={80} color={skin} /></Limb>
        </g>
      ) : (
        <g>
          <Limb x={-80} y={-505} len={110} w={32} rot={a2} color={skin}><Limb x={0} y={110} len={100} w={30} rot={f2} color={skin} /></Limb>
          <Limb x={80} y={-505} len={110} w={32} rot={a1} color={skin}>
            <Limb x={0} y={110} len={100} w={30} rot={f1} color={skin}>
              {mace > 0 && (
                <g transform="translate(0 100)" opacity={mace}>
                  <rect x="-10" y="-20" width="20" height="170" rx="9" fill="#8a5a2a" />
                  <circle cx="0" cy="175" r="62" fill="#c9a24a" stroke="#7a5a1a" strokeWidth="7" />
                  <path d="M-44 175 H44 M0 131 V219" stroke="#7a5a1a" strokeWidth="6" />
                </g>
              )}
            </Limb>
          </Limb>
        </g>
      )}
      <g transform="translate(0 -610)">
        <Face r={64} skin={skin} mustache smile={!roar} />
        {roar > 0 && <ellipse cx={40} cy={30} rx={14} ry={10 + 8 * roar} fill="#3a1a10" />}
        <path d="M-48 -40 L-44 -90 L-20 -76 L0 -118 L20 -76 L44 -90 L48 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
        <circle cx="0" cy="-74" r="10" fill="#c43c3c" />
        {sweat > 0 && [0, 1, 2].map((i) => {
          const k = (t * 1.3 + i / 3) % 1;
          return <path key={i} transform={`translate(${-60 + i * 50} ${-40 + 110 * k})`} d="M0 0 q 10 16 0 24 q -10 -8 0 -24Z" fill="#9fd6f2" opacity={sweat * (1 - k)} />;
        })}
      </g>
    </g>
  );
};

// Draupadi: dark complexion (Krishnaa), pink-red sari, queen's crown and braid
const Draupadi = ({t, arm = 0}) => {
  const skin = '#9a6448', robe = '#b0306a', dhoti = '#d85a8a', trim = '#f4d35e';
  return (
    <g>
      <path d="M-40 -600 Q -120 -520 -90 -330" stroke="#1c1218" strokeWidth="26" fill="none" strokeLinecap="round" />
      <Limb x={-24} y={-190} len={190} w={32} rot={0} color={dhoti} />
      <Limb x={24} y={-190} len={190} w={32} rot={0} color={dhoti} />
      <path d="M-82 -320 L82 -320 L104 -40 L-104 -40Z" fill={dhoti} />
      <path d="M-104 -60 L104 -60 L104 -40 L-104 -40Z" fill={trim} />
      <path d="M-66 -510 Q 0 -535 66 -510 L 82 -320 L -82 -320Z" fill={robe} />
      <path d="M-66 -510 L82 -320" stroke={trim} strokeWidth="14" />
      <Limb x={66} y={-495} len={90} rot={-40 - 60 * arm + Math.sin(t * 2) * 3} color={skin}><Limb x={0} y={90} len={80} rot={-40 + 20 * arm} color={skin} /></Limb>
      <Limb x={-66} y={-495} len={90} rot={25} color={skin}><Limb x={0} y={90} len={80} rot={-20} color={skin} /></Limb>
      <g transform="translate(0 -585)">
        <Face r={56} skin={skin} />
        <path d="M-52 -30 Q -50 -96 0 -100 Q 50 -96 52 -30Z" fill="#1c1218" />
        <path d="M-26 -62 L0 -92 L26 -62Z" fill="#f4d35e" />
        <circle cx="0" cy="-66" r="6" fill="#c43c3c" />
      </g>
    </g>
  );
};

// the old monkey lying across the path: grey head, half-shut eyes, tail raised like a banner
// local origin on the floor; head at the left (x -170), tail rises at the right (x 220 -> 320 -420)
const OldMonkey = ({t, eye = 0, wag = 0, glow = 0, held = 0}) => {
  const w = wag * Math.sin(t * 4) * 12;
  const tail = `M200 -70 C 330 -110 ${290 + w} -260 ${310 + w} -400 Q ${322 + w} -470 ${266 + w} -478 Q ${236 + w} -470 ${252 + w} -444`;
  return (
    <g>
      {glow > 0 && <Aura cx={60} cy={-150} r={360} o={glow} />}
      <path d={tail} stroke="#a0603a" strokeWidth="30" fill="none" strokeLinecap="round" />
      <path d={tail} stroke="#c07a4a" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.7" />
      {held > 0 && <circle cx={306} cy={-370} r={40} fill="#fff6c8" opacity={0.35 * held} />}
      <ellipse cx="40" cy="-70" rx="190" ry="70" fill="#a0603a" />
      <path d="M-120 -40 Q 40 -150 200 -50" stroke="#c07a4a" strokeWidth="10" fill="none" opacity="0.6" />
      <Limb x={150} y={-40} len={90} w={28} rot={-80} color="#a0603a" />
      <Limb x={-60} y={-60} len={110} w={28} rot={70} color="#a0603a" />
      <g transform="translate(-200 -100)">
        <circle cx="10" cy="-20" r="20" fill="#9a8a7e" />
        <circle r="64" fill="#9a8a7e" />
        <ellipse cx="-12" cy="16" rx="44" ry="36" fill="#e8d8c4" />
        <ellipse cx="-20" cy="34" rx="30" ry="18" fill="#d8c0a4" />
        <path d="M-50 -28 q 14 -12 28 0 M-6 -28 q 14 -12 28 0" stroke="#f2eee6" strokeWidth="8" fill="none" strokeLinecap="round" />
        {eye > 0.5
          ? <g><ellipse cx="-34" cy="-6" rx="7" ry="4" fill="#2b1a10" /><ellipse cx="6" cy="-6" rx="7" ry="4" fill="#2b1a10" /></g>
          : <path d="M-42 -6 h 16 M-2 -6 h 16" stroke="#2b1a10" strokeWidth="5" strokeLinecap="round" />}
        <path d="M-30 40 q 10 5 20 0" stroke="#2b1a10" strokeWidth="4" fill="none" />
        <path d="M-60 40 Q -20 90 20 46" fill="#f2eee6" opacity="0.9" />
      </g>
    </g>
  );
};

const BigLotus = ({t, o = 1, s = 1}) => (
  <g opacity={o} transform={`scale(${s})`}>
    <circle r={210 + 10 * Math.sin(t * 2)} fill="url(#aura)" />
    {[0, 1, 2].map((ring) => Array.from({length: 12}, (_, i) => (
      <path key={ring + '-' + i} transform={`rotate(${i * 30 + ring * 10}) scale(${1 - ring * 0.25})`} d="M0 0 C -30 -40 -24 -90 0 -120 C 24 -90 30 -40 0 0Z"
        fill={['#f2a7b8', '#f7c6d2', '#fde2a0'][ring]} stroke="#c2577a" strokeWidth="2.5" />
    )))}
    <circle r="30" fill="#f4d35e" />
  </g>
);

const Banana = ({x, s = 1, t}) => (
  <g transform={`translate(${x} ${FLOOR}) scale(${s})`}>
    <path d="M-16 0 L-10 -360 L10 -360 L16 0Z" fill="#7a8a3a" />
    {[-60, -20, 25, 65, 110].map((a, i) => (
      <path key={i} transform={`translate(0 -350) rotate(${a + Math.sin(t * 1.2 + i) * 3})`} d="M0 0 C 40 -40 60 -160 20 -240 C 0 -160 -10 -60 0 0Z" fill={i % 2 ? '#3f8a3a' : '#57a84a'} />
    ))}
  </g>
);

const Peak = ({x, y, s = 1, c = '#5a3a5a'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-320 0 L -120 -300 L -40 -220 L 60 -380 L 320 0Z" fill={c} />
);

// roar: sound arcs from a mouth
const Roar = ({t, o = 1, c = '#fff6c8'}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const k = (t * 1.1 + i / 3) % 1;
      return <path key={i} d={`M 0 ${-60 - 90 * k} Q ${70 + 120 * k} 0 0 ${60 + 90 * k}`} stroke={c} strokeWidth="12" fill="none" strokeLinecap="round" opacity={1 - k} />;
    })}
  </g>
);

// Arjuna's chariot flag with the monkey emblem (kapidhvaja)
const Flag = ({t, o = 1}) => {
  const w = Math.sin(t * 3) * 18;
  return (
    <g opacity={o}>
      <rect x="-10" y="0" width="20" height="620" rx="8" fill="#b8860b" />
      <circle cx="0" cy="-6" r="18" fill="#f4d35e" />
      <path d={`M10 20 Q 160 ${10 + w} 320 ${60 + w} Q 170 ${110 - w} 10 200Z`} fill="#e8892f" stroke="#c0392b" strokeWidth="6" />
      <g transform={`translate(130 ${100 + w * 0.4})`}>
        <circle r="44" fill="#c0502d" /><ellipse cx="6" cy="10" rx="30" ry="24" fill="#f0c9a0" />
        <circle cx="-4" cy="2" r="5" fill="#2b1a10" /><circle cx="18" cy="2" r="5" fill="#2b1a10" />
        <path d="M-26 -30 L-14 -64 L0 -40 L14 -64 L26 -30Z" fill="#f4d35e" />
      </g>
    </g>
  );
};

const Chariot = () => (
  <g>
    <path d="M-220 -40 L220 -40 L190 -220 L-190 -220Z" fill="#8a5a2a" stroke="#5a3a1a" strokeWidth="6" />
    <path d="M-190 -220 L190 -220" stroke="#f4d35e" strokeWidth="10" />
    {[-150, 150].map((x) => (
      <g key={x} transform={`translate(${x} -40)`}>
        <circle r="70" fill="none" stroke="#5a3a1a" strokeWidth="12" />
        {[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M-70 0 H70" stroke="#5a3a1a" strokeWidth="6" />)}
      </g>
    ))}
  </g>
);

const Q = ({o = 1}) => (
  <g opacity={o}>
    <circle r="70" fill="#241a2b" stroke="#c9a24a" strokeWidth="4" strokeDasharray="3 8" />
    <text y="34" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="96" fill="#f5c542">?</text>
  </g>
);

// ---------- the reel ----------
const BX = 860; // Bhima's spot on the path (faces left)
const MX = 360; // the old monkey (head left, tail at the right end)

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  // 0 hook: Bhima straining at the tail (full at frame 0)
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2);
  // 1-2 Draupadi and the lotus
  const drA = vis(t, L[1], L[3] + 0.2);
  const lotusIn = ramp(t, L[1] + 0.4, L[1] + 2.0, 0, 1, ease);
  const bhIn = ramp(t, L[2], L[2] + 1.0, 0, 1, ease);
  // 3 the climb
  const jA = vis(t, L[3], L[4] + 0.2);
  const walk = ramp(t, L[3], nx(3), 0, 1);
  // 4-11 on the narrow path
  const pA = vis(t, L[4], L[12] + 0.2);
  const arrive = ramp(t, L[4] + 2.6, L[5] + 0.3, 0, 1, ease);
  const roar = vis(t, L[5], L[5] + 2.8, 0.2);
  const eye = t >= L[5] + 3.0 ? 1 : 0;
  const strain = t >= L[11] ? 1 : 0;
  const jit = (t >= L[10] + 1.2 && t < L[12]) ? Math.sin(t * 40) * (strain ? 6 : 3) : 0;
  // 12-13 the bow and the reveal
  const rvA = vis(t, L[12], L[14] + 0.2);
  const reveal = ramp(t, L[13], L[13] + 1.2, 0, 1, ease);
  // 14 the embrace
  const emA = vis(t, L[14], L[15] + 0.2);
  const close = ramp(t, L[14] + 2.0, L[14] + 3.2, 0, 1, ease);
  // 15 Arjuna's flag
  const flA = vis(t, L[15], L[16] + 0.2);
  const flagUp = ramp(t, L[15], L[15] + 1.4, 0, 1, ease);
  // 16 lesson: the tail as a mountain
  const lsA = vis(t, L[16], L[17] + 0.2);
  const grow = ramp(t, L[16] + 1.5, L[16] + 3.5, 0, 1, ease);
  // 17 comment, 18 mantra
  const bub = vis(t, L[17], L[18], 0.3);
  const finA = ramp(t, L[17] - 0.3, L[17] + 0.3);
  const malaA = ramp(t, L[18] - 0.2, L[18] + 0.3);
  const count = Math.floor(ramp(t, L[18], DUR - 0.4, 0, 36));
  const camZ = 1 + 0.035 * Math.sin(t * 0.45) + (t > L[18] ? ramp(t, L[18], DUR, 0, 0.07) : 0);

  // Bhima's pose on the path, by line
  const pose = t >= L[12] ? {folded: 1, bow: 1, mace: 0}
    : t >= L[11] ? {a1: -62, f1: 62, a2: -80, f2: 0, mace: 0, sweat: 1}
    : t >= L[10] ? {a1: -62, f1: 62, mace: 0, sweat: ramp(t, L[10] + 2.5, L[10] + 3.5)}
    : t >= L[8] && t < L[9] ? {folded: 1}
    : t >= L[5] && t < L[6] + 0.3 ? {a1: -165, f1: -10, roar}
    : t >= L[6] && t < L[7] ? {a1: -150, f1: -20}
    : {};

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0 hook */}
          <g opacity={hookA}>
            <Banana x={110} s={1.1} t={t} /><Banana x={1000} s={0.9} t={t} />
            <g transform={`translate(${MX} ${FLOOR})`}><Shadow><OldMonkey t={t} held={1} /></Shadow></g>
            <g transform={`translate(${BX + Math.sin(t * 40) * 5} ${FLOOR}) scale(-1 1)`}><Shadow><Bhima t={t} a1={-62} f1={62} a2={-80} f2={0} mace={0} sweat={1} /></Shadow></g>
            <g transform="translate(540 560)" opacity={0.6 + 0.4 * Math.sin(t * 4)}><Q /></g>
          </g>
          {/* 1-2 Draupadi and the thousand-petal lotus */}
          <g opacity={drA}>
            <path d={`M0 ${FLOOR - 90} Q 540 ${FLOOR - 130} 1080 ${FLOOR - 90} V ${FLOOR + 20} H 0Z`} fill="#3f8fb0" opacity="0.7" />
            <g transform={`translate(${t < L[2] ? 700 : 560} ${760 + 10 * Math.sin(t * 1.5)}) scale(${0.3 + 0.55 * lotusIn})`}><BigLotus t={t} o={lotusIn} /></g>
            <g transform={`translate(${t < L[2] ? 300 : 260} ${FLOOR})`}><Shadow><Draupadi t={t} arm={t >= L[2] ? 1 : 0.4} /></Shadow></g>
            <g transform={`translate(${880 + 200 * (1 - bhIn)} ${FLOOR}) scale(-1 1)`} opacity={bhIn}><Shadow><Bhima t={t} /></Shadow></g>
          </g>
          {/* 3 Gandhamadana and the plantain wood */}
          <g opacity={jA}>
            <Peak x={300} y={FLOOR - 120} s={1.2} c="#5a6a4a" /><Peak x={860} y={FLOOR - 120} s={1.0} c="#4a5a3a" />
            {[90, 330, 620, 900].map((x, i) => <Banana key={x} x={x} s={0.8 + 0.15 * (i % 2)} t={t} />)}
            <g transform={`translate(${1000 - 500 * walk} ${FLOOR - Math.abs(Math.sin(t * 6)) * 12}) scale(-1 1)`}><Shadow><Bhima t={t} a2={25 + 15 * Math.sin(t * 6)} /></Shadow></g>
          </g>
          {/* 4-11 the narrow path */}
          <g opacity={pA}>
            <Banana x={90} s={1.0} t={t} /><Banana x={1010} s={0.95} t={t} />
            <path d={`M0 ${FLOOR - 10} Q 540 ${FLOOR - 40} 1080 ${FLOOR - 10}`} stroke="#c8a070" strokeWidth="30" fill="none" opacity="0.6" />
            <g transform={`translate(${MX} ${FLOOR})`}><Shadow><OldMonkey t={t} eye={eye} wag={t >= L[9] && t < L[10] ? 1 : 0} held={t >= L[10] && t < L[12] ? 1 : 0} /></Shadow></g>
            {t < L[12] && (
              <g transform={`translate(${BX + 260 * (1 - arrive) + jit} ${FLOOR}) scale(-1 1)`} opacity={arrive}><Shadow><Bhima t={t} {...pose} /></Shadow></g>
            )}
            {roar > 0 && <g transform={`translate(${BX - 70} ${FLOOR - 580}) scale(-1 1)`}><Roar t={t} o={roar} /></g>}
          </g>
          {/* 12-13 the bow, then the old monkey is Hanuman */}
          <g opacity={rvA}>
            <Banana x={90} s={1.0} t={t} /><Banana x={1010} s={0.95} t={t} />
            <g transform={`translate(${MX} ${FLOOR})`} opacity={1 - reveal}><OldMonkey t={t} eye={1} glow={0.6} /></g>
            <g transform={`translate(${400} ${FLOOR + 80 * (1 - reveal)}) scale(${0.9 + 0.15 * reveal})`} opacity={reveal}>
              <Aura cx={0} cy={-320} r={360} o={0.8} />
              <Shadow><Hanuman t={t} folded={0} /></Shadow>
            </g>
            <g transform={`translate(${BX} ${FLOOR}) scale(-1 1)`}><Shadow><Bhima t={t} folded={1} bow={1} mace={0} /></Shadow></g>
          </g>
          {/* 14 the embrace of the two sons of the Wind */}
          <g opacity={emA}>
            <Aura cx={540} cy={FLOOR - 380} r={480} o={0.9} />
            <g stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.7">
              {[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <path key={i} d={`M${120 + 840 * k} ${520 + i * 70} q 40 -30 70 0 q 20 25 -10 35`} opacity={Math.sin(k * Math.PI)} />; })}
            </g>
            <g transform={`translate(${430 + 50 * close} ${FLOOR})`}><Shadow><Hanuman t={t} folded={0} /></Shadow></g>
            <g transform={`translate(${720 - 60 * close} ${FLOOR}) scale(-1 1)`}><Shadow><Bhima t={t} a1={-70} f1={-30} mace={0} /></Shadow></g>
          </g>
          {/* 15 on Arjuna's flag, the roar that breaks the enemy's courage */}
          <g opacity={flA}>
            <g transform={`translate(540 ${FLOOR + 400 * (1 - flagUp)})`}>
              <Chariot />
              <g transform="translate(0 -840)"><Flag t={t} /></g>
              {t > L[15] + 4.4 && <g transform="translate(230 -740)"><Roar t={t} /></g>}
            </g>
          </g>
          {/* 16 the lesson: a tail becomes a mountain */}
          <g opacity={lsA}>
            <g transform={`translate(330 ${FLOOR}) scale(${1 + 0.9 * grow})`}>
              <path d="M-200 0 C -40 -60 -80 -300 -60 -440 Q -48 -520 -110 -530 Q -150 -520 -130 -480" stroke="#5a3a5a" strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.4 + 0.5 * grow} />
              <Peak x={-60} y={0} s={0.6 * grow} c="#5a3a5a" />
            </g>
            <g transform={`translate(${BX} ${FLOOR}) scale(-1 1)`}><Shadow><Bhima t={t} folded={1} mace={0} /></Shadow></g>
          </g>
          {/* 17-18 finale */}
          <g opacity={finA}>
            <Shadow><g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Hanuman t={t} folded={1} /></g></Shadow>
            <g transform="translate(560 600) scale(0.85)" opacity={malaA}><Mala count={count} /></g>
          </g>
        </svg>
        {bub > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: bub, transform: `scale(${0.85 + 0.15 * bub})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 56px'}}>
              जय बजरंगबली
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('hbhima/voice.wav')} />
      <Audio src={staticFile('hbhima/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// thumbnail: the question + "हनुमान: अनसुनी कथाएँ" pill (no part number, plan 14 Dec); Bhima straining at the old monkey's tail.
// All inside the centre 1:1 (y 420-1500) for YT, IG grid and FB (Sid, 11 Dec).
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#5a3a2a', '#b0603a', '#f0b070']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <Banana x={110} s={1.0} t={0} /><Banana x={1000} s={0.9} t={0} />
      <g transform={`translate(${MX} ${FLOOR})`}><Shadow><OldMonkey t={0} held={1} glow={0.5} /></Shadow></g>
      <g transform={`translate(${BX} ${FLOOR}) scale(-1 1)`}><Shadow><Bhima t={0.2} a1={-62} f1={62} a2={-80} f2={0} mace={0} sweat={1} /></Shadow></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 100, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>पूँछ क्यों नहीं हिली?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 52, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="HBHIMA" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="HBHIMAThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
