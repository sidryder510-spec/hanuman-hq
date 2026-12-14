// "शनि देव पर तेल क्यों चढ़ता है?" — stand-out test reel 1 (task "Make every post stand out", Sid 14 Dec 2026). Puppet-stage format.
// Source: lok katha (Ravana held Shani in Lanka; Hanuman freed him, eased his wounds with oil; Shani's promise). Not Valmiki; versions differ.
// Script: teams/yugyogii/episodes/hanuman-shani-tel/lines.json. Beat times: hshtel.timing.json. Shani, Hanuman, Cage, BigDiya copied from shani.jsx.
// Hook rule (14 Dec): the question moves from frame 0 (oil falling on Shani, "?"), the answer tease ("वजह हनुमान जी") lands by ~4 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Mala, Stitch} from './kit.jsx';
import TIMING from './hshtel.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['शनि देव पर तेल', -0.5], ['क्यों?', 0.6]], cap: ['Why do people offer ', {k: 'oil to Shani Dev'}, '?']},
  {t: L[1], e: nx(1), pills: [['असली वजह', L[1]], ['हनुमान जी', L[1] + 0.9]], cap: ['The real reason is linked to ', {k: 'Hanuman ji'}, '.']},
  {t: L[2], e: nx(2), pills: [['लोक कथा', L[2]], ['लंका में बंदी', L[2] + 1.4]], cap: ['Folk tale: Ravana held ', {k: 'Shani Dev captive in Lanka'}, '.']},
  {t: L[3], e: nx(3), pills: [['हनुमान जी लंका में', L[3]], ['शनि देव मुक्त', L[3] + 2.2]], cap: ['Searching for Sita ji, Hanuman reached Lanka and ', {k: 'freed Shani Dev'}, '.']},
  {t: L[4], e: nx(4), pills: [['घावों पर तेल', L[4] + 0.4]], cap: ['Hanuman put ', {k: 'oil on his wounds'}, ', and the pain eased.']},
  {t: L[5], e: nx(5), pills: [['शनि देव का वचन', L[5]]], cap: ['Shani promised: ', {k: "I will not trouble Hanuman's devotees"}, '.']},
  {t: L[6], e: nx(6), pills: [['मान्यता', L[6]], ['तेल · शनिवार', L[6] + 1.6]], cap: ['So by belief: ', {k: 'oil for Shani, Hanuman puja on Saturday'}, '.']},
  {t: L[7], e: nx(7), pills: [['हमारी सीख', L[7]], ['दर्द कम करना भी पूजा', L[7] + 1.2]], cap: ['Our lesson: easing someone\'s pain ', {k: 'is worship too'}, '.']},
  {t: L[8], e: DUR + 1, pills: [['कमेंट कीजिए', L[8]], ['फ़ॉलो कीजिए', L[8] + 1.0]], cap: ['Comment ', {k: 'Jai Bajrangbali'}, '.']},
];

const SKY = [
  [0, '#1a1638', '#3b3270', '#7a6aa8'], // dusk, Shani's blue
  [L[1], '#3b2348', '#a0503a', '#f0b060'], // Hanuman's warm light
  [L[2], '#120c22', '#2a1840', '#5a2a3a'], // night in Lanka
  [L[3], '#2a1030', '#7a2a2a', '#e07a3a'], // fire-lit Lanka
  [L[4], '#2c2450', '#5a4a8a', '#c8a0c8'],
  [L[5], '#24306a', '#5a72c0', '#c8d8f2'], // the promise, clear blue
  [L[6], '#3a2a6b', '#8e74c9', '#f2c9e0'],
  [L[7], '#5a3a7a', '#d0805a', '#f8d08a'],
  [L[8], '#241a52', '#5a4598', '#a88bd6'],
];
const Shani = ({t, folded = 0, staff = 1}) => (
  <g>
    <Limb x={-24} y={-190} len={190} w={32} rot={0} color="#2c3a78" />
    <Limb x={24} y={-190} len={190} w={32} rot={0} color="#2c3a78" />
    <path d="M-82 -320 L82 -320 L98 -150 L-98 -150Z" fill="#1d1e3a" />
    <path d="M-98 -170 L98 -170 L98 -150 L-98 -150Z" fill="#f4d35e" />
    <Stitch d="M-72 -310 L-88 -170 M72 -310 L88 -170" />
    <path d="M-66 -510 Q 0 -535 66 -510 L 82 -320 L -82 -320Z" fill="#2c3a78" />
    <path d="M-66 -470 L82 -380" stroke="#f4d35e" strokeWidth="10" strokeDasharray="2 14" strokeLinecap="round" />
    {folded > 0.5 ? (
      <g>
        <Limb x={66} y={-495} len={85} rot={-125} color="#2c3a78"><Limb x={0} y={85} len={70} rot={-80} color="#2c3a78" /></Limb>
        <Limb x={-66} y={-495} len={85} rot={-55} color="#2c3a78"><Limb x={0} y={85} len={90} rot={80} color="#2c3a78" /></Limb>
      </g>
    ) : (
      <g>
        <Limb x={66} y={-495} len={90} rot={-20} color="#2c3a78">
          <Limb x={0} y={90} len={85} rot={-60} color="#2c3a78">
            {staff > 0 && <g opacity={staff}><rect x="-7" y="-160" width="14" height="420" rx="7" fill="#8a5a2a" /><circle cx="0" cy="-170" r="18" fill="#f4d35e" /></g>}
          </Limb>
        </Limb>
        <Limb x={-66} y={-495} len={90} rot={25} color="#2c3a78"><Limb x={0} y={90} len={80} rot={-20} color="#2c3a78" /></Limb>
      </g>
    )}
    <g transform="translate(0 -585)">
      <Face r={58} skin="#33417f" eye="#f4f1e8" tilak="#f4d35e" />
      <path d="M-46 -40 L-46 -78 L-26 -96 L0 -120 L26 -96 L46 -78 L46 -40Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <circle cx="0" cy="-80" r="10" fill="#3a5fbf" />
    </g>
  </g>
);

const Hanuman = ({t, swing = 0, folded = 0}) => (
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
        <Limb x={70} y={-455} len={95} rot={-30 - 110 * swing} color="#c0502d">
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

const Cage = ({open}) => (
  <g>
    <rect x="-170" y="-640" width="340" height="40" rx="10" fill="#5a4a3a" />
    <rect x="-170" y="-30" width="340" height="30" rx="8" fill="#5a4a3a" />
    {[-130, -65, 0, 65, 130].map((x, i) => (
      <rect key={i} x={x - 9} y="-600" width="18" height="570" rx="8" fill="#7a6a58"
        transform={`rotate(${(i - 2) * 22 * open} ${x} -30) translate(0 ${-open * 30 * Math.abs(i - 2)})`} opacity={1 - open * (i === 2 ? 0.9 : 0.4)} />
    ))}
  </g>
);

const BigDiya = ({t, lit}) => (
  <g>
    <ellipse cy="-60" rx={70 * lit} ry={100 * lit} fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-90 * lit * (1 + 0.06 * Math.sin(t * 10))} Q 26 -30 0 -14 Q -26 -30 0 ${-90 * lit * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" opacity={lit} />
    <path d="M-80 -20 Q 0 50 80 -20Z" fill="#b5652a" />
    <path d="M-80 -20 H 80" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);

// a brass lota tilted, pouring oil drops
const OilPot = ({t, tilt = 0, pour = 0}) => (
  <g>
    <g transform={`rotate(${-tilt * 70})`}>
      <ellipse cx="0" cy="0" rx="62" ry="56" fill="#c8901e" stroke="#8a5a10" strokeWidth="5" />
      <rect x="-30" y="-74" width="60" height="26" rx="8" fill="#d8a22e" stroke="#8a5a10" strokeWidth="4" />
      <ellipse cx="0" cy="-74" rx="40" ry="12" fill="#3a2410" />
      <path d="M-40 10 Q 0 30 40 10" stroke="#f4d35e" strokeWidth="5" fill="none" />
    </g>
    {pour > 0 && Array.from({length: 6}, (_, i) => {
      const k = (t * 1.4 + i / 6) % 1;
      return <ellipse key={i} cx={-70 - 10 * k} cy={-20 + 300 * k} rx="10" ry="16" fill="#e8b23a" stroke="#8a5a10" strokeWidth="2" opacity={pour * (1 - k * 0.5)} />;
    })}
  </g>
);
// Lanka skyline: golden towers
const Lanka = ({t, fire = 0}) => (
  <g>
    {[[90, 520], [230, 700], [380, 600], [700, 640], [850, 760], [990, 560]].map(([x, h], i) => (
      <g key={i} transform={`translate(${x} ${FLOOR})`}>
        <rect x="-60" y={-h} width="120" height={h} fill="#7a5a1e" stroke="#c9a24a" strokeWidth="4" />
        <path d={`M-70 ${-h} L0 ${-h - 110} L70 ${-h}Z`} fill="#c9a24a" />
        {[0.25, 0.5, 0.75].map((r) => <rect key={r} x="-18" y={-h * r - 24} width="36" height="48" rx="18" fill="#f4c542" opacity={0.5 + 0.4 * Math.sin(t * 3 + i + r * 5)} />)}
        {fire > 0 && <path d={`M-50 ${-h} Q -30 ${-h - 120 - 30 * Math.sin(t * 7 + i)} 0 ${-h - 60} Q 30 ${-h - 150 - 30 * Math.sin(t * 6 + i)} 50 ${-h}Z`} fill="#ff7a2a" opacity={fire * 0.85} />}
      </g>
    ))}
  </g>
);
// red wound marks that fade as the oil goes on
const Wounds = ({k}) => (
  <g opacity={1 - k}>
    <path d="M-40 -420 l 40 30" stroke="#d0342c" strokeWidth="12" strokeLinecap="round" />
    <path d="M30 -260 l 34 -26" stroke="#d0342c" strokeWidth="12" strokeLinecap="round" />
    <path d="M-30 -120 l 30 24" stroke="#d0342c" strokeWidth="10" strokeLinecap="round" />
  </g>
);
const Q = ({t}) => <text x="0" y="0" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="200" fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={0.7 + 0.3 * Math.sin(t * 4)}>?</text>;

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  // 0-1 hook: oil falls on Shani from frame 0; at line 1 Hanuman slides in
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[2] + 0.2);
  const hIn = ramp(t, L[1] - 0.2, L[1] + 0.7, 0, 1, ease);
  // 2-4 Lanka: cage, rescue, oil on wounds
  const lkA = vis(t, L[2], L[5] + 0.2);
  const fire = ramp(t, L[3], L[3] + 1.2);
  const leap = ramp(t, L[3] - 0.1, L[3] + 1.0, 0, 1, ease);
  const open = ramp(t, L[3] + 1.4, L[3] + 2.4, 0, 1, ease);
  const heal = ramp(t, L[4] + 0.8, nx(4) - 0.4);
  const pourL = vis(t, L[4], nx(4), 0.3);
  // 5 promise, 6 belief
  const prA = vis(t, L[5], L[7] + 0.2);
  const belief = ramp(t, L[6] - 0.2, L[6] + 0.5);
  // 7 lesson, 8 finale
  const lsA = vis(t, L[7], L[8] + 0.2);
  const finA = ramp(t, L[8] - 0.3, L[8] + 0.3);
  const bub = ramp(t, L[8], L[8] + 0.4);
  const camZ = 1 + 0.035 * Math.sin(t * 0.45);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0-1 hook */}
          <g opacity={hookA}>
            <g transform={`translate(${540 - 200 * hIn} ${FLOOR}) scale(0.9)`}><Shadow><Shani t={t} folded={0} /></Shadow></g>
            <g transform={`translate(${720 - 200 * hIn} ${620}) scale(1.1)`}><OilPot t={t} tilt={1} pour={1} /></g>
            <g transform={`translate(${540 - 200 * hIn} 700)`} opacity={1 - hIn * 0.6}><Q t={t} /></g>
            <g opacity={hIn}>
              <Aura cx={760} cy={FLOOR - 300} r={300} o={hIn} />
              <g transform={`translate(${1200 - 440 * hIn} ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Hanuman t={t} folded={0} /></Shadow></g>
            </g>
          </g>
          {/* 2-4 Lanka */}
          <g opacity={lkA}>
            <Lanka t={t} fire={fire} />
            <g transform={`translate(600 ${FLOOR}) scale(0.82)`}>
              <Shadow><g><Shani t={t} folded={open > 0.9 ? 1 : 0} staff={0} /><Wounds k={heal} /></g></Shadow>
              <g transform="translate(0 0)"><Cage open={open} /></g>
            </g>
            <g transform={`translate(${-200 + 420 * leap} ${FLOOR - 260 * Math.sin(leap * Math.PI)}) scale(0.8)`}><Shadow><Hanuman t={t} swing={open > 0 && open < 1 ? 1 : 0} /></Shadow></g>
            <g transform="translate(420 760) scale(0.75)" opacity={pourL}><OilPot t={t} tilt={0.8} pour={1} /></g>
            {heal > 0 && <Aura cx={600} cy={FLOOR - 300} r={260} o={heal * pourL} />}
          </g>
          {/* 5-6 promise and the belief */}
          <g opacity={prA}>
            <g transform={`translate(330 ${FLOOR}) scale(0.85)`}><Shadow><Shani t={t} folded={1} /></Shadow></g>
            <g transform={`translate(780 ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform="translate(330 700)"><Halo r={110} t={t} o={0.7} /></g>
            <g opacity={belief}>
              <g transform={`translate(330 ${FLOOR - 40}) scale(1.2)`}><BigDiya t={t} lit={1} /></g>
              <g transform="translate(470 700) scale(0.7)"><OilPot t={t} tilt={1} pour={1} /></g>
            </g>
          </g>
          {/* 7 lesson: Hanuman with a glowing heart-lamp */}
          <g opacity={lsA}>
            <Aura cx={540} cy={FLOOR - 320} r={360} o={0.9} />
            <g transform={`translate(540 ${FLOOR}) scale(0.95)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(540 ${FLOOR - 30}) scale(1.4)`}><BigDiya t={t} lit={1} /></g>
          </g>
          {/* 8 finale */}
          <g opacity={finA}>
            <g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <g transform={`translate(280 ${FLOOR}) scale(0.8)`}><Shadow><Shani t={t} folded={1} staff={0} /></Shadow></g>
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
      <Audio src={staticFile('hshtel/voice.wav')} />
      <Audio src={staticFile('hshtel/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question + series pill; Shani with oil falling on the left, Hanuman on the right; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#1a1638', '#3b3270', '#7a6aa8']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(330 ${FLOOR - 10}) scale(0.95)`}><Shadow><Shani t={0.3} folded={1} /></Shadow></g>
      <g transform="translate(480 830) scale(1.0)"><OilPot t={0.4} tilt={1} pour={1} /></g>
      <Aura cx={780} cy={FLOOR - 330} r={300} o={0.9} />
      <g transform={`translate(780 ${FLOOR - 10}) scale(-0.95 0.95)`}><Shadow><Hanuman t={0.3} folded={0} /></Shadow></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>शनि पर तेल क्यों?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>वजह: हनुमान जी</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="HSHTEL" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="HSHTELThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
