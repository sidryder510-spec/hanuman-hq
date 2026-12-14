// "ब्रह्मचारी हनुमान जी का पुत्र कैसे हुआ?" — stand-out test reel 3, long arm (task "Make every post stand out", Sid 14 Dec 2026). Puppet-stage format.
// Source: not Valmiki; regional Ramayana retellings and folk tradition (Ahiravana / Patala episode). The reel says so on line 3. Kingship of Patala is left out.
// Script: teams/yugyogii/episodes/hanuman-makardhwaj/lines.json. Royal from vivah26.jsx (Ram, Lakshman, Ahiravan), Hanuman from shani.jsx, Waves from h06p.jsx; Makardhwaj, the makara, the sweat drop and Patala's gate are new.
// Hook rule (14 Dec): the paradox lands at frame 0 (Hanuman facing a young warrior who looks like him, "?"); a second question by ~3 s keeps people watching.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Stitch} from './kit.jsx';
import TIMING from './hmak.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['ब्रह्मचारी हनुमान', -0.5], ['और पुत्र?', 0.8]], cap: ['Hanuman ji was a lifelong celibate. ', {k: 'So how did he have a son'}, '?']},
  {t: L[1], e: nx(1), pills: [['पिता से युद्ध', L[1] + 1.2]], cap: ['And why did that son ', {k: 'stand to fight his own father'}, '?']},
  {t: L[2], e: nx(2), pills: [['वाल्मीकि में नहीं', L[2]], ['लोक कथा', L[2] + 2.0]], cap: ['Not in the Valmiki Ramayana: ', {k: 'this is from Ramayana folk tradition'}, '.']},
  {t: L[3], e: nx(3), pills: [['लंका दहन के बाद', L[3]]], cap: ['After burning Lanka, Hanuman ', {k: 'cooled his tail in the sea'}, '.']},
  {t: L[4], e: nx(4), pills: [['पसीने की एक बूँद', L[4]], ['मकर ने निगली', L[4] + 3.0]], cap: ['A drop of his sweat fell, and ', {k: 'a great makara swallowed it'}, '.']},
  {t: L[5], e: nx(5), pills: [['आधा वानर, आधा मकर', L[5]], ['मकरध्वज', L[5] + 3.0]], cap: ['A child was born, half vanara, half makara: ', {k: 'Makardhwaj'}, '.']},
  {t: L[6], e: nx(6), pills: [['अहिरावण', L[6]], ['पाताल का द्वारपाल', L[6] + 2.2]], cap: ['Ahiravan, king of Patal, raised him and ', {k: 'made him guard of his gate'}, '.']},
  {t: L[7], e: nx(7), pills: [['राम-लक्ष्मण', L[7] + 0.8], ['पाताल में', L[7] + 2.4]], cap: ['In the war, Ahiravan ', {k: 'carried Ram and Lakshman to Patal'}, '.']},
  {t: L[8], e: nx(8), pills: [['द्वार पर योद्धा', L[8] + 1.4]], cap: ['Hanuman followed, and found ', {k: 'a mighty warrior at the gate'}, '.']},
  {t: L[9], e: nx(9), pills: [['मैं हनुमान का पुत्र', L[9]]], cap: ['He said: ', {k: 'I am Makardhwaj, son of Hanuman'}, '.']},
  {t: L[10], e: nx(10), pills: [['हनुमान तो मैं हूँ', L[10] + 1.2]], cap: ['Hanuman was stunned: ', {k: 'I am Hanuman, but I am a celibate'}, '.']},
  {t: L[11], e: nx(11), pills: [['ध्यान', L[11]], ['बूँद की कथा', L[11] + 1.8]], cap: ['In meditation he saw ', {k: 'the whole story of that drop'}, '.']},
  {t: L[12], e: nx(12), pills: [['प्रणाम', L[12]], ['मेरा धर्म: रक्षा', L[12] + 2.4]], cap: ['Makardhwaj bowed, but said: ', {k: 'my duty is to guard this gate'}, '.']},
  {t: L[13], e: nx(13), pills: [['युद्ध के बिना नहीं', L[13] + 1.2]], cap: ['Father or anyone: ', {k: 'no one passes without a fight'}, '.']},
  {t: L[14], e: nx(14), pills: [['पिता-पुत्र युद्ध', L[14]]], cap: ['They fought. Hanuman ', {k: 'defeated and bound him'}, '.']},
  {t: L[15], e: nx(15), pills: [['अहिरावण का अंत', L[15]], ['राम-लक्ष्मण मुक्त', L[15] + 2.4]], cap: ['Then he ended Ahiravan and ', {k: 'freed Ram and Lakshman'}, '.']},
  {t: L[16], e: nx(16), pills: [['हमारी सीख', L[16]], ['कर्तव्य सबसे ऊपर', L[16] + 1.2]], cap: ['Our lesson: duty was placed ', {k: 'above even family ties'}, '.']},
  {t: L[17], e: nx(17), pills: [['सही या गलत?', L[17] + 0.6], ['कमेंट कीजिए', L[17] + 2.4]], cap: ['Was Makardhwaj right? ', {k: 'Tell us in the comments'}, '.']},
  {t: L[18], e: DUR + 1, pills: [['जय बजरंगबली', L[18]], ['फ़ॉलो कीजिए', L[18] + 0.6]], cap: [{k: 'Jai Bajrangbali'}]},
];

const SKY = [
  [0, '#1a1030', '#4a2a5a', '#a05a6a'], // Patal gate dusk
  [L[2], '#3b2348', '#7a3f5a', '#e0a06a'], // the telling
  [L[3], '#2a1030', '#7a2a2a', '#e07a3a'], // Lanka burning
  [L[4], '#0f3a5a', '#2f7fa0', '#8ad0e0'], // the sea
  [L[6], '#120c22', '#2a1840', '#4a2a5a'], // Patal
  [L[11], '#2c2450', '#5a4a8a', '#c8a0c8'], // meditation
  [L[12], '#120c22', '#2a1840', '#5a2a3a'],
  [L[15], '#3a2a6b', '#8e74c9', '#f2c9e0'], // freed
  [L[16], '#5a3a7a', '#d0805a', '#f8d08a'],
  [L[18], '#241a52', '#5a4598', '#a88bd6'],
];
const Royal = ({skin, robe, dhoti, trim = '#f4d35e', crown, beard, braid, folded = 0, arm = 0, t = 0}) => (
  <g>
    {braid && <path d="M-40 -600 Q -120 -520 -90 -330" stroke="#1c1218" strokeWidth="26" fill="none" strokeLinecap="round" />}
    <Limb x={-24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <Limb x={24} y={-190} len={190} w={32} rot={0} color={dhoti} />
    <path d="M-82 -320 L82 -320 L98 -150 L-98 -150Z" fill={dhoti} />
    <path d="M-98 -170 L98 -170 L98 -150 L-98 -150Z" fill={trim} />
    <Stitch d="M-72 -310 L-88 -170 M72 -310 L88 -170" />
    <path d="M-66 -510 Q 0 -535 66 -510 L 82 -320 L -82 -320Z" fill={robe} />
    <path d="M-66 -470 L82 -380" stroke={trim} strokeWidth="10" strokeDasharray="2 14" strokeLinecap="round" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-495} len={85} rot={-125} color={robe}><Limb x={0} y={85} len={70} rot={-80} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={85} rot={-55} color={robe}><Limb x={0} y={85} len={90} rot={80} color={robe} /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-495} len={90} rot={-20 - 70 * arm} color={robe}><Limb x={0} y={90} len={85} rot={-30 * (1 - arm)} color={robe} /></Limb>
        <Limb x={-66} y={-495} len={90} rot={25} color={robe}><Limb x={0} y={90} len={80} rot={-20} color={robe} /></Limb>
      </g>
    )}
    <g transform="translate(0 -585)">
      <Face r={58} skin={skin} tilak="#c43c3c" />
      {beard && <path d="M-34 24 Q 0 110 52 40 Q 20 70 -34 24Z" fill="#f2eee6" stroke="#cfc8bb" strokeWidth="3" />}
      {crown === 'king' && <g><path d="M-46 -40 L-46 -78 L-26 -96 L0 -120 L26 -96 L46 -78 L46 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-80" r="10" fill="#c43c3c" /></g>}
      {crown === 'prince' && <g><path d="M-44 -38 L-40 -84 L-18 -70 L0 -110 L18 -70 L40 -84 L44 -38Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" /><circle cx="0" cy="-70" r="9" fill="#3a8fd6" /></g>}
      {crown === 'queen' && <g><path d="M-52 -30 Q -50 -96 0 -100 Q 50 -96 52 -30Z" fill="#1c1218" /><path d="M-26 -62 L0 -92 L26 -62Z" fill="#f4d35e" /><circle cx="0" cy="-66" r="6" fill="#c43c3c" /></g>}
    </g>
  </g>
);
const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Lakshman = (p) => <Royal skin="#e6b98f" robe="#d8573a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Ahiravan = (p) => <Royal skin="#3a2a4a" robe="#5a1a2a" dhoti="#2a1a2a" trim="#c9a24a" crown="king" {...p} />;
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
const Waves = ({t, y = FLOOR - 60, o = 1, c = '#2f8fb0'}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M -40 ${y + i * 40} ${Array.from({length: 12}, (_, j) => `Q ${j * 100 + 10} ${y + i * 40 - 34 + 8 * Math.sin(t * 2 + j + i)} ${j * 100 + 60} ${y + i * 40}`).join(' ')} V ${FLOOR + 20} H -40Z`}
        fill={c} opacity={0.55 + i * 0.15} />
    ))}
  </g>
);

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
const Gate = ({open = 0, label = true}) => (
  <g>
    <rect x="-300" y="-900" width="600" height="900" fill="#2a1a2a" />
    <path d="M-340 -900 L 0 -1060 L 340 -900Z" fill="#5a2a3a" stroke="#c9a24a" strokeWidth="6" />
    <rect x={-240 - 200 * open} y="-760" width="240" height="760" fill="#4a2a1e" stroke="#c9a24a" strokeWidth="6" />
    <rect x={0 + 200 * open} y="-760" width="240" height="760" fill="#4a2a1e" stroke="#c9a24a" strokeWidth="6" />
    {[-160, 120].map((x) => <circle key={x} cx={x + (x < 0 ? -200 : 200) * open} cy="-400" r="16" fill="#c9a24a" />)}
    {label && <text x="0" y="-950" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="56" fill="#f4d35e">पाताल</text>}
  </g>
);
const Q = ({t, s = 1}) => <text x="0" y="0" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={200 * s} fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={0.7 + 0.3 * Math.sin(t * 4)}>?</text>;
const Clash = ({t, o}) => (
  <g opacity={o}>
    {Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36 + t * 90})`} d="M0 -40 L 10 -120 L -10 -120Z" fill="#fff6c8" />)}
    <circle r="40" fill="#fff6c8" />
  </g>
);

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const s = (i, j = i) => vis(t, L[i], nx(j) + 0.2);
  // 0-1 hook: father and son face to face at Patal's gate
  const hookA = t < L[0] + 0.5 ? 1 : s(0, 1);
  const lunge = ramp(t, L[1] + 0.6, L[1] + 1.6, 0, 1, ease);
  // 2 the telling (lamp-lit book)
  const tlA = s(2);
  // 3 Lanka -> sea, 4 drop and makara, 5 the birth
  const seaA = vis(t, L[3], nx(5) + 0.2);
  const dropY = ramp(t, L[4] + 0.4, L[4] + 2.4, 700, FLOOR - 120, ease);
  const swallow = ramp(t, L[4] + 2.6, L[4] + 3.4);
  const birth = ramp(t, L[5] + 0.4, L[5] + 1.6, 0, 1, ease);
  // 6-7 Patal: Ahiravan, the guard, Ram and Lakshman carried down
  const ptA = vis(t, L[6], nx(7) + 0.2);
  const carry = ramp(t, L[7] + 0.4, nx(7) - 0.2, 0, 1, ease);
  // 8-15 at the gate
  const gtA = vis(t, L[8], nx(15) + 0.2);
  const hWalk = ramp(t, L[8], L[8] + 1.6, 0, 1, ease);
  const shock = vis(t, L[10], nx(10), 0.3);
  const med = vis(t, L[11], nx(11), 0.3);
  const bow = vis(t, L[12], L[12] + 2.4, 0.3);
  const fight = vis(t, L[14], L[14] + 2.6, 0.3);
  const bound = ramp(t, L[14] + 2.4, L[14] + 3.2);
  const open = ramp(t, L[15], L[15] + 1.2, 0, 1, ease);
  const freed = ramp(t, L[15] + 2.2, L[15] + 3.2);
  // 16 lesson, 17 question, 18 finale
  const lsA = vis(t, L[16], nx(17) + 0.2);
  const finA = ramp(t, L[18] - 0.3, L[18] + 0.3);
  const bub = ramp(t, L[18], L[18] + 0.4);
  // camera: push in on whoever speaks at the gate, so 8 lines in one place don't look the same
  const CAM = [[0, 1, 540], [L[1], 1.08, 545], [nx(1), 1, 540], [L[8], 1, 540], [L[9] - 0.3, 1.22, 800], [L[10] - 0.3, 1.22, 300], [L[11] - 0.3, 1.15, 300],
    [L[12] - 0.3, 1.22, 800], [L[14] - 0.3, 1.06, 560], [L[15], 1, 540], [L[16], 1, 540], [L[17], 1.1, 540], [L[18], 1, 540]];
  let ci = 0;
  while (ci + 1 < CAM.length && CAM[ci + 1][0] <= t) ci++;
  const c0 = CAM[ci], c1 = CAM[Math.min(ci + 1, CAM.length - 1)];
  const ck = ramp(t, c0[0], Math.min(c0[0] + 0.8, c1[0] > c0[0] ? c1[0] : c0[0] + 0.8), 0, 1, ease);
  const pc = ci > 0 ? CAM[ci - 1] : c0;
  const camS = pc[1] + (c0[1] - pc[1]) * ck, camX = pc[2] + (c0[2] - pc[2]) * ck;
  const camZ = camS * (1 + 0.02 * Math.sin(t * 0.45));
  const sh = fight > 0 ? 10 * Math.sin(t * 30) * fight : 0;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: `${camX}px 1113px`}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0-1 hook */}
          <g opacity={hookA}>
            <g transform={`translate(540 ${FLOOR}) scale(0.9)`} opacity="0.55"><Gate label={false} /></g>
            <g transform={`translate(${300 + 40 * lunge} ${FLOOR}) scale(0.85)`}><Shadow><Hanuman t={t} /></Shadow></g>
            <g transform={`translate(${790 - 40 * lunge} ${FLOOR}) scale(-0.8 0.8)`}><Shadow><Makardhwaj t={t} /></Shadow></g>
            <g transform="translate(545 700)"><Q t={t} /></g>
            {lunge > 0 && <g transform="translate(545 1000)"><Clash t={t} o={lunge * vis(t, L[1] + 0.6, nx(1))} /></g>}
          </g>
          {/* 2 the telling */}
          <g opacity={tlA}>
            <Aura cx={540} cy={1000} r={300} o={0.8} />
            <g transform="translate(540 1000) scale(1.5)">
              <rect x="-110" y="-70" width="220" height="140" rx="12" fill="#fbf2df" stroke="#8a5a2a" strokeWidth="7" />
              <path d="M0 -70 V 70" stroke="#8a5a2a" strokeWidth="6" />
              {[-40, -15, 10, 35].map((y) => <g key={y}><path d={`M-90 ${y} H -18`} stroke="#b89a6a" strokeWidth="5" /><path d={`M18 ${y} H 90`} stroke="#b89a6a" strokeWidth="5" /></g>)}
            </g>
            <g transform="translate(540 700)"><text textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="70" fill="#fff6c8" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">लोक कथा</text></g>
          </g>
          {/* 3-5 the sea */}
          <g opacity={seaA}>
            <Waves t={t} y={FLOOR - 160} />
            <g opacity={vis(t, L[3], L[4] + 0.6)} transform={`translate(560 ${FLOOR - 140}) scale(0.85)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g opacity={vis(t, L[3], L[3] + 2.4)}>{[0, 1, 2].map((i) => <circle key={i} cx={420 + 40 * i} cy={FLOOR - 260 - ((t * 120 + i * 60) % 300)} r="28" fill="#dfe6ee" opacity="0.5" />)}</g>
            <g transform={`translate(600 ${dropY})`}><Drop o={vis(t, L[4] + 0.3, L[4] + 3.0, 0.3)} /></g>
            <g transform={`translate(${500 + 60 * swallow} ${FLOOR - 90})`} opacity={vis(t, L[4] + 1.8, nx(4) + 0.3)}><Makara t={t} open={1 - swallow} /></g>
            <g opacity={birth} transform={`translate(560 ${FLOOR - 60}) scale(${0.4 + 0.4 * birth})`}><Aura cx={0} cy={-300} r={300} o={1} /><Makardhwaj t={t} folded={1} spear={0} /></g>
          </g>
          {/* 6-7 Patal */}
          <g opacity={ptA}>
            <g transform={`translate(540 ${FLOOR}) scale(0.9)`}><Gate /></g>
            <g transform={`translate(280 ${FLOOR}) scale(0.85)`}><Shadow><Ahiravan t={t} arm={vis(t, L[6] + 1.6, nx(6))} /></Shadow></g>
            <g transform={`translate(800 ${FLOOR}) scale(-0.8 0.8)`} opacity={ramp(t, L[6] + 1.6, L[6] + 2.2)}><Shadow><Makardhwaj t={t} /></Shadow></g>
            <g opacity={vis(t, L[7], nx(7))} transform={`translate(${200 + 340 * carry} ${700 + 600 * carry}) scale(0.4)`}>
              <g transform="translate(-140 0)"><Ram t={t} folded={1} /></g><g transform="translate(140 0)"><Lakshman t={t} folded={1} /></g>
            </g>
          </g>
          {/* 8-15 at the gate */}
          <g opacity={gtA}>
            <g transform={`translate(560 ${FLOOR}) scale(0.9)`}><Gate open={open} /></g>
            <g opacity={freed} transform={`translate(560 ${FLOOR}) scale(0.6)`}><g transform="translate(-150 0)"><Ram t={t} folded={1} /></g><g transform="translate(150 0)"><Lakshman t={t} folded={1} /></g></g>
            <g transform={`translate(${-100 + 380 * hWalk + sh} ${FLOOR}) scale(0.85)`}><Shadow><Hanuman t={t} folded={med > 0.5 ? 1 : 0} swing={fight > 0.5 ? 0.6 + 0.4 * Math.sin(t * 10) : 0} /></Shadow></g>
            <g opacity={1 - open} transform={`translate(${820 - sh} ${FLOOR}) scale(-0.82 0.82)`}><Shadow><Makardhwaj t={t} folded={bow > 0.5 ? 1 : 0} bound={bound} spear={1 - bound} /></Shadow></g>
            <g transform="translate(300 600)"><Q t={t} s={0.8 * shock} /></g>
            {med > 0 && <g opacity={med}><Aura cx={280} cy={FLOOR - 340} r={300} o={1} /><g transform="translate(280 520)"><Halo r={80} t={t} o={1} /><Drop s={1.3} /></g></g>}
            <g transform="translate(560 1050)"><Clash t={t} o={fight} /></g>
          </g>
          {/* 16-17 lesson and question */}
          <g opacity={lsA}>
            <Aura cx={540} cy={FLOOR - 320} r={380} o={0.9} />
            <g transform={`translate(330 ${FLOOR}) scale(0.85)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(760 ${FLOOR}) scale(-0.8 0.8)`}><Shadow><Makardhwaj t={t} folded={1} spear={0} /></Shadow></g>
            <g transform="translate(545 640)" opacity={vis(t, L[17], nx(17))}><Q t={t} s={0.9} /></g>
          </g>
          {/* 18 finale */}
          <g opacity={finA}>
            <g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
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
      <Audio src={staticFile('hmak/voice.wav')} />
      <Audio src={staticFile('hmak/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: the paradox + series pill; Hanuman and Makardhwaj face to face at Patal's gate; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#1a1030', '#4a2a5a', '#a05a6a']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(540 ${FLOOR}) scale(0.9)`} opacity="0.5"><Gate label={false} /></g>
      <g transform={`translate(300 ${FLOOR - 10}) scale(0.95)`}><Shadow><Hanuman t={0.3} /></Shadow></g>
      <g transform={`translate(790 ${FLOOR - 10}) scale(-0.9 0.9)`}><Shadow><Makardhwaj t={0.3} /></Shadow></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 96, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>हनुमान जी का पुत्र?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान: अनसुनी कथाएँ</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="HMAK" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="HMAKThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
