// Hanuman · भाग 4 — "सुरसा के मुँह में हनुमान जी क्यों गए?" Shani-format puppet stage.
// Source: Valmiki Ramayana, Sundara Kanda 1 (Surasa; valmikiramayan.net numbering 5-1-145 to 171). Script: teams/yugyogii/episodes/hanuman-04/lines.json.
// Tease: Part 5 (Surya as guru, Uttara Kanda 36). New character: Surasa (calm, dignified; no injury, no blood). Beat times: h04p.timing.json.
import React from 'react';
import {registerRoot, Composition, Audio, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion';
import {FPS, W, H, FLOOR, FONT, ease, ramp, vis, skyAt, Defs, Sky, Bunting, Floor, Vignette, Texts, Limb, Shadow, Aura, Halo, Stitch} from './kit.jsx';
import TIMING from './h04p.timing.json';

const L = TIMING.lines.map((l) => l.start);
const END = TIMING.lines[TIMING.lines.length - 1].end;
const DUR = Math.round((END + 1.6) * 10) / 10;
const f = (s) => Math.round(s * FPS);
const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR);

const BEATS = [
  {t: -0.3, e: nx(0), pills: [['किसने रोका हनुमान जी को?', -0.5], ['हनुमान · भाग 4', 0.6]], cap: ['Who stopped ', {k: 'Hanuman'}, ' as he crossed the ocean?']},
  {t: L[1], e: nx(1), pills: [['सुंदर कांड 1', L[1]], ['देवताओं की परीक्षा', L[1] + 1.2]], cap: ['Valmiki Ramayana: the gods sent ', {k: 'Surasa'}, ' to test him.']},
  {t: L[2], e: nx(2), pills: [['ब्रह्मा जी का वर', L[2]], ['मुँह में आना होगा', L[2] + 1.6]], cap: ['Surasa: by ', {k: 'Brahma’s boon'}, ', none passes without entering my mouth.']},
  {t: L[3], e: nx(3), pills: [['हनुमान जी बड़े हुए', L[3]], ['मुँह और बड़ा', L[3] + 1.4]], cap: ['Hanuman ', {k: 'grew larger'}, '; she opened her mouth wider.']},
  {t: L[4], e: nx(4), pills: [['अँगूठे जितने छोटे', L[4]], ['मुँह में गए, लौटे', L[4] + 1.4]], cap: ['Then he became ', {k: 'thumb-sized'}, ', went in, and came out.']},
  {t: L[5], e: nx(5), pills: [['वर निभाया', L[5]]], cap: ['“I have ', {k: 'kept Brahma’s boon'}, '.”']},
  {t: L[6], e: nx(6), pills: [['सुरसा अपने रूप में', L[6]], ['कार्य सिद्ध हो', L[6] + 1.4]], cap: ['Surasa returned to her own form: ', {k: '“May your task succeed.”'}]},
  {t: L[7], e: nx(7), pills: [['हमारी सीख', L[7]], ['बल नहीं, बुद्धि', L[7] + 1.3]], cap: ['Our lesson: against every obstacle, ', {k: 'wisdom works, not just strength'}, '.']},
  {t: L[8], e: nx(8), pills: [['ऐसी बुद्धि किससे सीखी?', L[8]], ['अगले भाग में', L[8] + 1.4]], cap: ['Who taught him such wisdom? ', {k: 'Next part.'}]},
  {t: L[9], e: nx(9), pills: [['कमेंट कीजिए', L[9]]], cap: ['Comment ', {k: 'Jai Bajrangbali'}, '.']},
  {t: L[10], e: DUR + 1, pills: [['ॐ हं हनुमते नमः', L[10]]], cap: [{k: 'Om Ham Hanumate Namah'}]},
];

const SKY = [
  [0, '#12204a', '#2f5a96', '#e8a878'],
  [L[2], '#1a2a5a', '#3a6aa6', '#f0b888'],
  [L[4], '#10345a', '#2a7aa0', '#9ad0d8'],
  [L[6], '#2a3a7a', '#a0709a', '#f4c98e'],
  [L[8], '#e39a55', '#f4c77e', '#fbe6b4'],
  [L[10], '#241a52', '#5a4598', '#a88bd6'],
];

// Hanuman (grown), same design as Shani Short / parts 1-3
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
        <Limb x={70} y={-455} len={95} rot={-60} color="#c0502d"><Limb x={0} y={95} len={85} rot={-30} color="#c0502d" /></Limb>
        <Limb x={-70} y={-455} len={95} rot={40} color="#c0502d"><Limb x={0} y={95} len={80} rot={-25} color="#c0502d" /></Limb>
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

// Surasa: mother of the nagas, a calm celestial figure rising from the sea; her mouth opens wide (m 0..1), drawn as a soft dark cave with a warm glow, no teeth or blood
const Surasa = ({m = 0.1, glow = 0, t = 0}) => {
  const rx = 26 + m * 150, ry = 14 + m * 106; // capped so her eyes stay visible
  return (
    <g>
      <Aura cx={0} cy={0} r={330} o={0.5} />
      <path d="M-210 210 Q -260 -40 -150 -190 Q 0 -300 150 -190 Q 260 -40 210 210Z" fill="#14101c" />
      <circle r="190" fill="#4f9a8a" />
      <ellipse cx="-70" cy="-48" rx="26" ry="14" fill="#fff" /><circle cx="-62" cy="-48" r="9" fill="#2b1a10" />
      <ellipse cx="70" cy="-48" rx="26" ry="14" fill="#fff" /><circle cx="78" cy="-48" r="9" fill="#2b1a10" />
      <path d="M-100 -92 q 30 -26 60 -4 M40 -96 q 30 -22 60 4" stroke="#14101c" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M-40 -170 L-60 -250 L-20 -216 L0 -280 L20 -216 L60 -250 L40 -170Z" fill="#f4d35e" stroke="#b8860b" strokeWidth="4" />
      <circle cx="0" cy="-222" r="12" fill="#c43c3c" />
      <path d="M-8 -10 q 8 14 16 0" stroke="#14101c" strokeWidth="6" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="86" rx={rx} ry={ry} fill="#3a0f24" stroke="#1c0812" strokeWidth="8" />
      <ellipse cx="0" cy="86" rx={rx * 0.62} ry={ry * 0.62} fill="#7a2a3e" opacity="0.7" />
      {glow > 0 && <ellipse cx="0" cy="86" rx={rx * 0.5} ry={ry * 0.5} fill="#ffcf5a" opacity={0.55 * glow} />}
      <path d="M-70 -250 Q 0 -300 70 -250" stroke="#f4d35e" strokeWidth="0" fill="none" />
    </g>
  );
};
const Lotus = ({t}) => (
  <g>
    <circle r={80 + 5 * Math.sin(t * 2)} fill="url(#aura)" />
    {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45}) scale(0.7)`} d="M0 0 C -30 -40 -24 -90 0 -110 C 24 -90 30 -40 0 0Z" fill={i % 2 ? '#f2a7b8' : '#f7c6d2'} stroke="#c2577a" strokeWidth="3" />)}
    <circle r="18" fill="#f4d35e" />
  </g>
);
const Sun = ({r = 130, t}) => (
  <g><circle r={r * 1.7} fill="url(#aura)" /><Halo r={r} t={t} o={0.95} /><circle r={r * 0.82} fill="#ffb347" /><circle r={r * 0.82} fill="none" stroke="#fff6c8" strokeWidth="6" strokeDasharray="2 16" /></g>
);
const Sea = ({t}) => (
  <g>
    <rect x="0" y="1020" width={W} height={FLOOR - 1020} fill="#143a66" />
    {[0, 1, 2, 3].map((k) => (
      <path key={k} d={`M0 ${1060 + k * 92} ${Array.from({length: 13}, (_, i) => `Q ${i * 90 + 45 + Math.sin(t * 1.3 + k) * 20} ${1060 + k * 92 - 26} ${i * 90 + 90} ${1060 + k * 92}`).join(' ')} V ${FLOOR} H0Z`} fill={['#1f5a8e', '#1a4c7e', '#163f6c', '#12335a'][k]} opacity={0.92} />
    ))}
  </g>
);

const Short = () => {
  const t = useCurrentFrame() / FPS;
  const sky = skyAt(SKY, t);
  const camZ = 1 + 0.03 * Math.sin(t * 0.45) + (t > L[10] ? ramp(t, L[10], DUR, 0, 0.06) : 0);

  // Hanuman path
  const grow = ramp(t, L[3], L[3] + 1.8, 0, 1, ease);
  const shrink = ramp(t, L[4], L[4] + 1.0, 0, 1, ease);
  const emerge = ramp(t, L[4] + 1.8, L[4] + 2.6, 0, 1, ease);
  const inside = t > L[4] + 1.0 && t < L[4] + 1.8;
  let hs = 0.8 + 0.45 * grow, hx = 330, hy = 1230 + 70 * grow;
  if (t >= L[4]) { hs = 1.25 - 1.16 * shrink; hx = 330 + 270 * shrink; hy = 1300 - 330 * shrink; }
  if (t >= L[4] + 1.8) { hs = 0.09 + 0.71 * emerge; hx = 600 - 270 * emerge; hy = 970 + 260 * emerge; }
  const hOp = inside ? 0 : 1;
  const hovering = Math.sin(t * 2) * 10;
  // Surasa
  const rise = ramp(t, L[1] + 0.6, L[1] + 2.0, 0, 1, ease);
  let m = 0.1;
  if (t >= L[2] + 1.5) m = 0.55;
  if (t >= L[3]) m = 0.55 + 0.45 * grow;
  if (t >= L[4] + 2.2) m = 1 - 0.9 * ramp(t, L[4] + 2.2, L[4] + 3.2);
  const sOp = Math.min(ramp(t, L[1] + 0.5, L[1] + 1.2), 1 - ramp(t, L[6] + 2.2, L[6] + 3.0));
  const glow = t > L[4] + 1.0 && t < L[4] + 2.0 ? 1 : 0;
  const folded = t >= L[5] ? 1 : 0;
  const finalHan = t >= L[6] + 2.2;
  const bub = vis(t, L[9], L[10], 0.3);
  const gods = vis(t, L[1], L[2] + 0.4);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${camZ})`, transformOrigin: '50% 58%'}}>
        <Sky cols={sky} t={t} />
        <Bunting t={t} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <Defs />
          <Sea t={t} />
          {/* sunrise teaser: Surya, for part 5 */}
          <g opacity={ramp(t, L[8] - 0.3, L[8] + 0.6)} transform={`translate(800 ${820 - 120 * ramp(t, L[8], L[8] + 2.5, 0, 1, ease)})`}><Sun t={t} /></g>
          {/* the gods send Surasa */}
          <g opacity={gods}>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${220 + i * 300} ${300 + (i === 1 ? -30 : 20) + Math.sin(t * 2 + i) * 8})`}>
                <circle r="70" fill="url(#aura)" /><ellipse rx="58" ry="30" fill="#fff6e8" opacity="0.9" /><ellipse cx="-28" cy="-14" rx="36" ry="24" fill="#fff6e8" opacity="0.9" /><ellipse cx="30" cy="-12" rx="32" ry="22" fill="#fff6e8" opacity="0.9" />
              </g>
            ))}
            <path d="M540 380 L 640 700" stroke="#f4d35e" strokeWidth="6" strokeDasharray="4 14" />
          </g>
          {/* Surasa */}
          <g opacity={sOp} transform={`translate(700 ${1330 - 400 * rise}) ${t > L[6] ? '' : ''}`}>
            <Surasa m={t >= L[6] ? 0.1 : m} glow={glow} t={t} />
          </g>
          {/* Brahma's boon: lotus above Surasa */}
          <g opacity={vis(t, L[2] + 0.6, L[3], 0.3)} transform="translate(700 520)"><Lotus t={t} /></g>
          {/* Hanuman */}
          <g opacity={hOp} transform={`translate(${hx} ${hy + (t < L[3] ? hovering : 0)}) scale(${hs})`}>
            <Shadow><Hanuman t={t} folded={folded} /></Shadow>
          </g>
          {glow > 0 && <circle cx="700" cy="1416" r="0" />}
          {finalHan && <g transform="translate(330 560)"><Halo r={80} t={t} o={0.0} /></g>}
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
      <Audio src={staticFile('h04p/voice.wav')} />
      <Audio src={staticFile('h04p/music.wav')} volume={0.35} />
    </AbsoluteFill>
  );
};

// thumbnail: question title + red part pill; Surasa's open mouth with tiny Hanuman, all inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <AbsoluteFill>
    <Sky cols={['#12204a', '#2f5a96', '#e8a878']} t={0} />
    <Bunting t={0} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Defs />
      <Sea t={0} />
      <g transform="translate(540 1130) scale(1.18)"><Surasa m={0.95} glow={1} t={0} /></g>
      <g transform="translate(540 1345) scale(0.3)"><Aura cx={0} cy={-300} r={380} o={0.9} /><Shadow><Hanuman t={0} folded={1} /></Shadow></g>
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,8,28,0) 15%, rgba(20,8,28,0.72) 24%, rgba(20,8,28,0.55) 34%, rgba(20,8,28,0) 42%)'}} />
    <div style={{position: 'absolute', top: 470, width: W, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 92, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #1d1124', paintOrder: 'stroke fill'}}>मुँह में क्यों गए?</div>
    <div style={{position: 'absolute', top: 610, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#fff', background: '#c0392b', borderRadius: 60, padding: '10px 46px'}}>हनुमान · भाग 4</div>
    </div>
    <Floor t={0} />
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="H04P" component={Short} durationInFrames={f(DUR)} fps={FPS} width={W} height={H} />
    <Composition id="H04PThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
