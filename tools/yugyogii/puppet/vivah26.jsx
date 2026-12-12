// विवाह पंचमी eve Short (Sun 13 Dec 2026) — "राम ने शिव का धनुष कैसे उठाया?" Shani-format puppet stage.
// Sources: Valmiki Ramayana, Bala Kanda 66-67, 73 (valmikiramayan.net numbering); date: Drik Panchang New Delhi, Mon 14 Dec 2026.
// Script: teams/yugyogii/episodes/vivah-panchami-2026/lines.json. Beat times: vivah26.timing.json. New characters: Ram, Sita, Janaka, bow, cart.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Hills, Bunting, Floor, Vignette, Texts, Limb, Face, Shadow, Aura, Halo, Stitch, Cal} from './kit.jsx';
import TIMING from './vivah26.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['राम ने धनुष कैसे उठाया?', -0.5], ['5,000 लोग खींच लाए', 0.6]], cap: ['Five thousand men dragged it in. How did ', {k: 'Rama'}, ' lift it?']},
  {t: L[1], e: nx(1), pills: [['बालकांड 66-67', L[1]], ['जनक जी का प्रण', L[1] + 1.2]], cap: ['Valmiki Ramayana: Janaka vowed, ', {k: 'whoever strings this bow'}, ' wins Sita.']},
  {t: L[2], e: nx(2), pills: [['गुरु की आज्ञा', L[2]], ['डोरी चढ़ाई', L[2] + 1.6]], cap: ['With Vishwamitra’s leave, Rama ', {k: 'strung it with ease'}, '.']},
  {t: L[3], e: nx(3), pills: [['धनुष टूट गया', L[3]], ['गूँज वज्र जैसी', L[3] + 2.0]], cap: ['He drew it to test it and it ', {k: 'snapped in the middle'}, ', with a thunder-like boom.']},
  {t: L[4], e: nx(4), pills: [['प्रण पूरा हुआ', L[4]]], cap: ['Janaka: ', {k: '“My vow is fulfilled.”'}]},
  {t: L[5], e: nx(5), pills: [['14 दिसंबर', L[5]], ['विवाह पंचमी', L[5] + 1.0], ['लोक परंपरा', L[5] + 3.2]], cap: [{k: 'Vivah Panchami'}, ' is on 14 December. By tradition, this story is heard today.']},
  {t: L[6], e: nx(6), pills: [['हमारी सीख', L[6]], ['सामर्थ्य + विनय', L[6] + 1.3]], cap: ['Our lesson: ', {k: 'strength with humility'}, '.']},
  {t: L[7], e: nx(7), pills: [['प्रिय क्षण?', L[7]], ['कमेंट कीजिए', L[7] + 1.2]], cap: ['Your favourite moment? Comment ', {k: 'Jai Siya Ram'}, '.']},
  {t: L[8], e: DUR + 1, pills: [['श्री राम जय राम', L[8]]], cap: [{k: 'Shri Ram Jai Ram Jai Jai Ram'}]},
];

const SKY = [
  [0, '#2a1d5a', '#6a4fa8', '#e8b88a'],
  [L[1], '#3a2a6b', '#a06ab0', '#f4c98e'],
  [L[3], '#1a1a48', '#4a3a88', '#c0766a'],
  [L[4], '#6d3f86', '#d98aa0', '#f4c98e'],
  [L[5], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[6], '#3b2348', '#7a3f5a', '#e0a06a'],
  [L[8], '#241a52', '#5a4598', '#a88bd6'],
];

// ---------- characters: one royal puppet body, dressed per person (calm, dignified, no comic poses) ----------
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
const Sita = (p) => <Royal skin="#e6b98f" robe="#e8892f" dhoti="#d8573a" trim="#f4d35e" crown="queen" braid {...p} />;
const Janaka = (p) => <Royal skin="#c98f62" robe="#f4f1e8" dhoti="#c0392b" crown="king" beard {...p} />;

// garland around a puppet's neck (flowers drawn in code)
const Garland = ({o = 1}) => (
  <g opacity={o} transform="translate(0 -500)">
    {Array.from({length: 11}, (_, i) => {
      const a = Math.PI * (0.1 + 0.8 * (i / 10));
      return <circle key={i} cx={-Math.cos(a) * 62} cy={Math.sin(a) * 62} r="12" fill={i % 2 ? '#f4a3b8' : '#fff6c8'} stroke="#c0506a" strokeWidth="2" />;
    })}
  </g>
);

// ---------- props ----------
// Shiva's bow: amber wood with navy grips; strung (string visible) or broken in two with a gap k
const Bow = ({s = 1, strung = 0, k = 0}) => {
  const half = (flip) => (
    <g transform={`scale(1 ${flip}) translate(${-k * 60} ${-k * 40 * flip}) rotate(${-k * 28 * flip})`}>
      <path d="M0 0 Q 110 -110 40 -270" stroke="#b8741a" strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d="M0 0 Q 110 -110 40 -270" stroke="#f4d35e" strokeWidth="6" fill="none" strokeDasharray="2 16" strokeLinecap="round" />
      <circle cx="40" cy="-270" r="15" fill="#1f2a5a" />
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      {half(1)}{half(-1)}
      {k < 0.05 && <rect x="-10" y="-34" width="20" height="68" rx="8" fill="#1f2a5a" />}
      {strung > 0 && k < 0.05 && <path d={`M40 -270 L ${40 - 26 * strung} 0 L 40 270`} stroke="#fff6e0" strokeWidth="5" fill="none" opacity={strung} />}
    </g>
  );
};
// eight-wheeled iron coffer on a cart, pulled by rows of small men
const Cart = ({x, t}) => (
  <g transform={`translate(${x} ${FLOOR - 40})`}>
    {Array.from({length: 24}, (_, i) => {
      const row = i % 3, col = Math.floor(i / 3), px = 540 + col * 62 + row * 18, py = -row * 14, bob = Math.sin(t * 6 + i) * 4;
      return (
        <g key={i} transform={`translate(${px} ${py + bob}) scale(${0.62 - row * 0.05})`} opacity={0.95}>
          <rect x="-26" y="-130" width="52" height="100" rx="14" fill={['#2c3a78', '#8e1c14', '#2f6a4a'][i % 3]} />
          <circle cy="-160" r="30" fill="#d9a878" /><rect x="-22" y="-30" width="16" height="50" rx="7" fill="#f4f1e8" /><rect x="6" y="-30" width="16" height="50" rx="7" fill="#f4f1e8" />
        </g>
      );
    })}
    <path d={`M470 -70 L${560 + 24 * 62} -70`} stroke="#8a5a2a" strokeWidth="6" />
    <rect x="-20" y="-230" width="500" height="150" rx="18" fill="#3a3a48" stroke="#1d1d28" strokeWidth="6" />
    <rect x="20" y="-212" width="420" height="40" rx="10" fill="#4a4a5c" />
    <g transform="translate(110 -250) rotate(-86)"><Bow s={0.55} /></g>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <g key={i} transform={`translate(${20 + i * 62} -60)`}>
        <circle r="30" fill="#6a4426" stroke="#1d1124" strokeWidth="5" />
        <path d="M0 -30 V 30 M-30 0 H 30" stroke="#f4d35e" strokeWidth="5" transform={`rotate(${t * 60})`} />
      </g>
    ))}
  </g>
);
const Diya = ({t, lit = 1}) => (
  <g>
    <ellipse cy="-60" rx={60 * lit} ry={90 * lit} fill="#ffb347" opacity="0.25" />
    <path d={`M0 ${-80 * lit * (1 + 0.06 * Math.sin(t * 10))} Q 24 -28 0 -14 Q -24 -28 0 ${-80 * lit * (1 + 0.06 * Math.sin(t * 10))}Z`} fill="#ffcf5a" opacity={lit} />
    <path d="M-70 -20 Q 0 44 70 -20Z" fill="#b5652a" /><path d="M-70 -20 H 70" stroke="#7a3e1a" strokeWidth="6" />
  </g>
);

// ---------- the Short ----------
const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const camZ = 1 + 0.03 * Math.sin(t * 0.45) + (t > L[8] ? ramp(t, L[8], DUR, 0, 0.06) : 0);

  const s0 = vis(t, -1, L[1]);
  const cartX = ramp(t, 0, L[1] + 0.4, -620, 120, ease);
  const s1 = vis(t, L[1], L[2]);
  const s2 = vis(t, L[2], L[3]);
  const bow = ramp(t, L[2] + 1.6, L[2] + 2.6, 0, 1, ease);
  const s3 = vis(t, L[3], L[4]);
  const brk = ramp(t, L[3] + 1.5, L[3] + 2.6, 0, 1, ease);
  const flash = Math.max(0, 1 - Math.abs(ramp(t, L[3] + 1.5, L[3] + 2.6, -1, 1)) * 3.2) * (t > L[3] + 1.4 && t < L[3] + 2.7 ? 1 : 0);
  const s4 = vis(t, L[4], L[5]);
  const s5 = vis(t, L[5], L[6]);
  const s6 = vis(t, L[6], L[7]);
  const bub = vis(t, L[7], L[8], 0.3);
  const s8 = ramp(t, L[8] - 0.3, L[8] + 0.4);
  const seven = Math.max(0, bub);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Hills t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          {/* 0: the great bow arrives */}
          <g opacity={s0}>
            <Shadow><Cart x={cartX} t={t} /></Shadow>
            <g transform={`translate(900 ${FLOOR}) scale(-0.95 0.95)`} opacity={ramp(t, 2.2, 2.8)}><Shadow><Ram t={t} folded={1} /></Shadow></g>
          </g>
          {/* 1: Janaka's vow */}
          <g opacity={s1}>
            <g transform={`translate(330 ${FLOOR}) scale(1.0)`}><Shadow><Janaka t={t} folded={ramp(t, L[1] + 2.5, L[1] + 3, 0, 1) > 0.5 ? 1 : 0} /></Shadow></g>
            <g transform={`translate(760 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Sita t={t} folded={1} /></Shadow></g>
            <g transform={`translate(545 ${620 + Math.sin(t * 2) * 10}) rotate(-60)`}><Aura cx={0} cy={0} r={200} o={0.6} /><Bow s={0.6} /></g>
          </g>
          {/* 2: Rama strings the bow */}
          <g opacity={s2}>
            <Aura cx={470} cy={FLOOR - 450} r={300} />
            <g transform={`translate(430 ${FLOOR}) scale(1.05)`}><Shadow><Ram t={t} folded={bow < 0.15 ? 1 : 0} arm={1} /></Shadow></g>
            <g transform={`translate(${590 + 20 * (1 - bow)} ${FLOOR - 500}) rotate(0)`} opacity={ramp(t, L[2] + 1.4, L[2] + 1.9)}><Bow s={0.95} strung={bow} /></g>
          </g>
          {/* 3: it breaks */}
          <g opacity={s3}>
            <g transform={`translate(330 ${FLOOR}) scale(1.0)`}><Shadow><Ram t={t} arm={1} /></Shadow></g>
            <g transform={`translate(${560 + 60 * brk} ${FLOOR - 520})`}><Bow s={0.95} k={brk} /></g>
            {[1, 2, 3].map((n) => <circle key={n} cx="640" cy={FLOOR - 520} r={ramp(t, L[3] + 1.5, L[3] + 3.4, 40, 150 + n * 150)} fill="none" stroke="#fff6c8" strokeWidth="6" opacity={ramp(t, L[3] + 1.5, L[3] + 2.0) * (1 - ramp(t, L[3] + 2.4, L[3] + 3.6)) * (1 - n * 0.22)} />)}
            <circle cx="640" cy={FLOOR - 520} r="260" fill="#fff6c8" opacity={flash * 0.7} />
          </g>
          {/* 4: the vow is fulfilled */}
          <g opacity={s4}>
            <g transform={`translate(330 ${FLOOR})`}><Shadow><Janaka t={t} folded={1} /></Shadow></g>
            <g transform={`translate(780 ${FLOOR}) scale(-1 1)`}><Shadow><Ram t={t} folded={1} /></Shadow></g>
            <Aura cx={540} cy={FLOOR - 620} r={260} o={0.5} />
          </g>
          {/* 5: Vivah Panchami, 14 December */}
          <g opacity={s5}>
            <g transform={`translate(250 ${FLOOR}) scale(0.95)`}><Shadow><g><Ram t={t} folded={1} /><Garland /></g></Shadow></g>
            <g transform={`translate(830 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><g><Sita t={t} folded={1} /><Garland /></g></Shadow></g>
            <g transform={`translate(540 ${620 + Math.sin(t * 1.5) * 8}) rotate(-4) scale(1.5)`}><Cal top="दिसंबर" num="14" color="#c0392b" /></g>
          </g>
          {/* 6: strength with humility */}
          <g opacity={s6}>
            <g transform={`translate(330 ${FLOOR}) scale(1.0)`}><Shadow><Ram t={t} folded={1} /></Shadow></g>
            <g transform={`translate(760 ${FLOOR}) scale(-1 1)`}><Shadow><Sita t={t} folded={1} /></Shadow></g>
            <g transform={`translate(545 ${FLOOR - 30})`}><Diya t={t} lit={ramp(t, L[6] + 0.4, L[6] + 1.2)} /></g>
          </g>
          {/* 7 and 8: comment ask, mantra */}
          <g opacity={Math.max(vis(t, L[7], L[8]), s8)}>
            <Aura cx={540} cy={FLOOR - 480} r={380} o={0.7} />
            <g transform={`translate(330 ${FLOOR})`}><Shadow><Ram t={t} folded={1} /></Shadow></g>
            <g transform={`translate(770 ${FLOOR}) scale(-1 1)`}><Shadow><Sita t={t} folded={1} /></Shadow></g>
            <g transform={`translate(540 ${FLOOR - 700})`} opacity={s8}><Halo r={150} t={t} o={0.9} /></g>
          </g>
        </svg>
        {seven > 0 && (
          <div style={{position: 'absolute', top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: seven, transform: `scale(${0.85 + 0.15 * seven})`}}>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#a3241a', background: '#fff7e6', border: '6px solid #7a1d12', borderRadius: 30, padding: '24px 56px'}}>
              जय सियाराम
              <div style={{position: 'absolute', bottom: -34, left: 120, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '34px solid #7a1d12'}} />
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Vignette />
      <Floor t={t} />
      <Texts beats={BEATS} t={t} />
      <Audio src={staticFile('vivah26/voice.wav')} />
      <Audio src={staticFile('vivah26/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// thumbnail: question title + red date pill, Rama with the bow; whole design inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#2a1d5a', '#8a5aa8', '#f4c98e']} t={0} />
    <Hills t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <Aura cx={470} cy={FLOOR - 430} r={360} />
      <g transform={`translate(440 ${FLOOR}) scale(1.02)`}><Shadow><Ram t={0} arm={1} /></Shadow></g>
      <g transform={`translate(${620} ${FLOOR - 480})`}><Bow s={1.0} strung={1} /></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.72) 24%, rgba(20,8,28,0.55) 34%, rgba(20,8,28,0) 42%)'}} />
    <div style={{position: 'absolute', top: 470, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>राम ने धनुष कैसे उठाया?</div>
    <div style={{position: 'absolute', top: 590, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 54, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>विवाह पंचमी · 14 दिसंबर</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="VIVAH26" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="VIVAH26Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
