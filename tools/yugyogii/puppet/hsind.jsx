// "हनुमान जी पर सिंदूर क्यों चढ़ता है?" — stand-out test reel 2 (task "Make every post stand out", Sid 14 Dec 2026). Puppet-stage format.
// Source: lok katha / popular tradition (Sita's sindoor for Shri Ram's long life; Hanuman covers his whole body; Ram is pleased). No result is promised.
// Script: teams/yugyogii/episodes/hanuman-sindoor/lines.json. Royal/Ram/Sita from vivah26.jsx (Sita gets a sindoor parting), Hanuman and BigDiya from shani.jsx (Hanuman takes a colour so he can turn vermilion).
// Hook rule (14 Dec): Hanuman turns vermilion from frame 0 under a "?", the answer tease ("सीता जी का एक जवाब") lands by ~3 s.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Stitch} from './kit.jsx';
import TIMING from './hsind.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['हनुमान जी पर सिंदूर', -0.5], ['क्यों?', 0.6]], cap: ['Why is ', {k: 'sindoor'}, ' offered to Hanuman ji?']},
  {t: L[1], e: nx(1), pills: [['सीता जी का', L[1]], ['एक जवाब', L[1] + 0.9]], cap: ['The reason is ', {k: "Sita ji's answer"}, ' to one question.']},
  {t: L[2], e: nx(2), pills: [['मान्यता', L[2]], ['माँग में सिंदूर', L[2] + 1.4]], cap: ['Belief: one day Hanuman saw Sita ji put ', {k: 'sindoor in her hair parting'}, '.']},
  {t: L[3], e: nx(3), pills: [['माता, ये क्यों?', L[3]]], cap: ['He asked: ', {k: 'Mother, why this sindoor?'}]},
  {t: L[4], e: nx(4), pills: [['श्रीराम की', L[4] + 0.6], ['लंबी आयु', L[4] + 1.8]], cap: ['Sita ji said: it is for ', {k: "Shri Ram's long life"}, '.']},
  {t: L[5], e: nx(5), pills: [['ज़रा सा सिंदूर...', L[5]], ['पूरे शरीर पर?', L[5] + 2.6]], cap: ['Hanuman thought: if a little does so much, ', {k: 'why not my whole body'}, '?']},
  {t: L[6], e: nx(6), pills: [['पूरे शरीर पर सिंदूर', L[6]], ['श्रीराम प्रसन्न', L[6] + 3.0]], cap: ['He covered himself in sindoor. ', {k: 'Shri Ram laughed, pleased with his devotion'}, '.']},
  {t: L[7], e: nx(7), pills: [['सिंदूर का चोला', L[7] + 0.6]], cap: ['Since then devotees offer Hanuman ji ', {k: 'a sindoor chola'}, '.']},
  {t: L[8], e: nx(8), pills: [['हमारी सीख', L[8]], ['प्रेम हिसाब नहीं लगाता', L[8] + 1.0]], cap: ['Our lesson: true love ', {k: 'does not keep count'}, '.']},
  {t: L[9], e: DUR + 1, pills: [['कमेंट कीजिए', L[9]], ['फ़ॉलो कीजिए', L[9] + 1.0]], cap: ['Comment ', {k: 'Jai Bajrangbali'}, '.']},
];

const SKY = [
  [0, '#5a1a1a', '#c0402a', '#f4a060'], // vermilion dawn
  [L[1], '#3b2348', '#7a3f5a', '#e0a06a'],
  [L[2], '#e3742f', '#f4b25e', '#fde2a0'], // morning at the palace
  [L[4], '#2f6fb0', '#79b0e0', '#d6ecfa'],
  [L[5], '#3a2a6b', '#8e74c9', '#f2c9e0'], // the thought
  [L[6], '#7a1a14', '#d0402a', '#f8b070'], // all vermilion
  [L[7], '#3b2348', '#a0503a', '#f0b060'], // temple lamps
  [L[8], '#5a3a7a', '#d0805a', '#f8d08a'],
  [L[9], '#241a52', '#5a4598', '#a88bd6'],
];
const RED = '#e8301e', BASE = '#c0502d';
const mix = (k) => { const a = [0xc0, 0x50, 0x2d], b = [0xe8, 0x30, 0x1e]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`; };
const Royal = ({skin, robe, dhoti, trim = '#f4d35e', crown, beard, braid, maang = 0, folded = 0, arm = 0, t = 0}) => (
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
      {crown === 'queen' && <g><path d="M-52 -30 Q -50 -96 0 -100 Q 50 -96 52 -30Z" fill="#1c1218" /><path d="M-26 -62 L0 -92 L26 -62Z" fill="#f4d35e" /><circle cx="0" cy="-66" r="6" fill="#c43c3c" />{maang > 0 && <path d="M0 -98 V -60" stroke="#e0201a" strokeWidth="9" strokeLinecap="round" opacity={maang} />}</g>}
    </g>
  </g>
);
const Ram = (p) => <Royal skin="#4f93b8" robe="#e8c24a" dhoti="#f4f1e8" crown="prince" {...p} />;
const Sita = (p) => <Royal skin="#e6b98f" robe="#e8892f" dhoti="#d8573a" trim="#f4d35e" crown="queen" braid {...p} />;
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
const BigDiya = ({t, lit}) => (
  <g>
    <ellipse cy="-60" rx={70 * lit} ry={100 * lit} fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-90 * lit * (1 + 0.06 * Math.sin(t * 10))} Q 26 -30 0 -14 Q -26 -30 0 ${-90 * lit * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" opacity={lit} />
    <path d="M-80 -20 Q 0 50 80 -20Z" fill="#b5652a" />
    <path d="M-80 -20 H 80" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);

// a brass plate with a mound of sindoor
const SindoorBowl = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="0" cy="0" rx="90" ry="26" fill="#c8901e" stroke="#8a5a10" strokeWidth="5" />
    <path d="M-55 -6 Q 0 -70 55 -6Z" fill={RED} />
    <circle cx="-10" cy="-34" r="6" fill="#ff8a6a" />
  </g>
);
// vermilion powder puffs drifting around a point
const Puffs = ({t, o = 1, r = 220}) => (
  <g opacity={o}>
    {Array.from({length: 14}, (_, i) => {
      const k = (t * 0.6 + i / 14) % 1, a = i * 2.4;
      return <circle key={i} cx={Math.cos(a) * r * k} cy={-Math.abs(Math.sin(a)) * r * k - 40 * k} r={22 * (1 - k) + 6} fill={RED} opacity={0.55 * (1 - k)} />;
    })}
  </g>
);
const Bubble = ({x, y, text, o, think}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <ellipse cx="0" cy="0" rx="130" ry="90" fill="#fff7e6" stroke="#7a1d12" strokeWidth="6" />
    {think ? <g><circle cx="-90" cy="110" r="20" fill="#fff7e6" stroke="#7a1d12" strokeWidth="5" /><circle cx="-120" cy="150" r="11" fill="#fff7e6" stroke="#7a1d12" strokeWidth="4" /></g>
      : <path d="M-50 80 L -90 140 L -10 86Z" fill="#fff7e6" stroke="#7a1d12" strokeWidth="6" />}
    {text}
  </g>
);
const Q = ({t, s = 1}) => <text x="0" y="0" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize={200 * s} fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={0.7 + 0.3 * Math.sin(t * 4)}>?</text>;

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  // 0 hook: Hanuman turns vermilion in a puff of sindoor from frame 0
  const hookA = t < L[0] + 0.5 ? 1 : vis(t, L[0], L[1] + 0.2);
  const hookRed = 0.35 + 0.65 * ramp(t, 0, nx(0) - 0.2);
  // 1-5 palace: Sita, the parting, the question, the answer, the thought
  const plA = vis(t, L[1], L[6] + 0.2);
  const sitaArm = vis(t, L[2] + 0.4, L[3] + 0.2, 0.4);
  const maang = ramp(t, L[2] + 1.4, L[2] + 2.4);
  const askB = vis(t, L[3], L[4], 0.25);
  const ramA = vis(t, L[4] + 0.5, L[5] + 0.1, 0.4);
  const thinkB = vis(t, L[5], L[6], 0.3);
  const thinkK = ramp(t, L[5] + 2.0, L[5] + 3.2, 0, 1, ease);
  // 6 covered: colour ramps, Ram laughs
  const cvA = vis(t, L[6], L[7] + 0.2);
  const red6 = ramp(t, L[6] + 0.2, L[6] + 2.2, 0, 1, ease);
  const ram6 = ramp(t, L[6] + 2.6, L[6] + 3.2);
  // 7 the chola at the temple, 8 lesson, 9 finale
  const tmA = vis(t, L[7], L[9] + 0.2);
  const finA = ramp(t, L[9] - 0.3, L[9] + 0.3);
  const bub = ramp(t, L[9], L[9] + 0.4);
  const camZ = 1 + 0.035 * Math.sin(t * 0.45);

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
            <Aura cx={540} cy={FLOOR - 330} r={360} o={0.8} />
            <g transform={`translate(540 ${FLOOR - 300})`}><Puffs t={t} r={300} /></g>
            <g transform={`translate(540 ${FLOOR}) scale(1.0)`}><Shadow><Hanuman t={t} folded={1} c={mix(hookRed)} /></Shadow></g>
            <g transform="translate(830 760)"><Q t={t} /></g>
            <g transform={`translate(250 ${FLOOR - 60})`}><SindoorBowl s={1.2} /></g>
          </g>
          {/* 1-5 the palace */}
          <g opacity={plA}>
            <g transform={`translate(360 ${FLOOR}) scale(0.95)`}><Shadow><Sita t={t} arm={sitaArm} maang={maang} /></Shadow></g>
            <g transform={`translate(790 ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Hanuman t={t} folded={1} /></Shadow></g>
            <Bubble x={820} y={560} o={askB} text={<text x="0" y="22" textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="70" fill="#a3241a">ये क्यों?</text>} />
            <g opacity={ramA}>
              <Aura cx={560} cy={540} r={220} o={1} />
              <g transform="translate(560 690) scale(0.42)"><Ram t={t} folded={1} /></g>
              <g transform="translate(560 430)"><Halo r={60} t={t} o={0.8} /></g>
            </g>
            <Bubble x={800} y={560} o={thinkB} think text={<g transform={`translate(0 30) scale(${0.5 + 0.9 * thinkK})`}><SindoorBowl s={0.8} /></g>} />
          </g>
          {/* 6 covered in sindoor */}
          <g opacity={cvA}>
            <Aura cx={600} cy={FLOOR - 330} r={360} o={red6} />
            <g transform={`translate(600 ${FLOOR - 300})`}><Puffs t={t} r={260} o={1 - ramp(t, L[6] + 2.4, L[6] + 3.4) * 0.6} /></g>
            <g transform={`translate(640 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Hanuman t={t} folded={red6 > 0.9 ? 1 : 0} c={mix(red6)} /></Shadow></g>
            <g opacity={ram6} transform={`translate(250 ${FLOOR}) scale(0.9)`}><Shadow><Ram t={t} arm={0.6 + 0.2 * Math.sin(t * 8)} /></Shadow></g>
            <g opacity={ram6} transform="translate(300 700)"><text textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="64" fill="#fff6c8" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">हा हा</text></g>
          </g>
          {/* 7-8 the temple chola and the lesson */}
          <g opacity={tmA}>
            <Aura cx={540} cy={FLOOR - 330} r={380} o={0.9} />
            <g transform={`translate(540 ${FLOOR}) scale(1.0)`}><Shadow><Hanuman t={t} folded={1} c={RED} /></Shadow></g>
            <g transform={`translate(240 ${FLOOR - 40}) scale(1.2)`}><BigDiya t={t} lit={1} /></g>
            <g transform={`translate(850 ${FLOOR - 50})`}><SindoorBowl s={1.3} /></g>
          </g>
          {/* 9 finale */}
          <g opacity={finA}>
            <g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Shadow><Hanuman t={t} folded={1} c={RED} /></Shadow></g>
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
      <Audio src={staticFile('hsind/voice.wav')} />
      <Audio src={staticFile('hsind/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// cover: question + "सीता जी का जवाब" pill; vermilion Hanuman right, Sita with sindoor parting left; all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#5a1a1a', '#c0402a', '#f4a060']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <g transform={`translate(300 ${FLOOR - 10}) scale(0.92)`}><Shadow><Sita t={0} arm={1} maang={1} /></Shadow></g>
      <Aura cx={760} cy={FLOOR - 330} r={320} o={0.9} />
      <g transform={`translate(760 ${FLOOR - 300})`}><Puffs t={0.7} r={260} /></g>
      <g transform={`translate(760 ${FLOOR - 10}) scale(-1 1)`}><Shadow><Hanuman t={0.3} folded={1} c={RED} /></Shadow></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.7) 24%, rgba(20,8,28,0.55) 33%, rgba(20,8,28,0) 40%)'}} />
    <div style={{position: 'absolute', top: 455, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>सिंदूर क्यों?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>सीता जी का एक जवाब</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="HSIND" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="HSINDThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
