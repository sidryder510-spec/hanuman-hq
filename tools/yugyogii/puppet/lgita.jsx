// "कुरुक्षेत्र में अर्जुन ने धनुष क्यों रख दिया? गीता का जवाब" — YouTube long cut (growth fix 1, Sid 17 Dec 2026), 120-170 s.
// Long version of rgita.jsx (remake-gita-akela). Story in second 1 (fix 2): the bow slips at frame 0.
// Sources: Bhagavad Gita 1.21-32, 1.47, 2.3, 2.7, 2.9, 2.10, 6.5, 6.6, 9.22, 18.66, 18.73 (see the episode's lines.json).
// Script: teams/yugyogii/episodes/long-gita-akela/lines.json. Cast and props from kit.jsx (makeRemake).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Krishna, Arjuna, Royal, Bow, Q, Book, Waves2, Cross, Tick, Chariot} from './kit.jsx';
import TIMING from './lgita.timing.json';

const nxL = (L, i, DUR) => (i + 1 < L.length ? L[i + 1] : DUR);
const BEATS = (L, DUR) => {
  const nx = (i) => nxL(L, i, DUR);
  return [
    {t: -0.3, e: nx(0), pills: [['गांडीव नीचे', -0.5], ['कुरुक्षेत्र', 1.2]], cap: ['Kurukshetra: just before the war, ', {k: 'Arjuna put his bow down'}, '.']},
    {t: L[1], e: nx(1), pills: [['गीता 2.9', L[1]], ['मैं नहीं लड़ूँगा', L[1] + 1.4]], cap: ['The greatest archer of the Pandavas said: ', {k: 'I will not fight'}, '.']},
    {t: L[2], e: nx(2), pills: [['क्यों?', L[2]], ['फिर क्या कहा?', L[2] + 1.4]], cap: ['Why? And what did Krishna say ', {k: 'that made him rise again'}, '?']},
    {t: L[3], e: nx(3), pills: [['गीता 1.21', L[3]], ['दोनों सेनाओं के बीच', L[3] + 1.4]], cap: ['Arjuna said: Keshava, ', {k: 'take my chariot between the two armies'}, '.']},
    {t: L[4], e: nx(4), pills: [['गीता 1.25', L[4]], ['भीष्म और द्रोण', L[4] + 1.2]], cap: ['Krishna halted it before ', {k: 'Bhishma and Drona'}, ': Partha, behold the Kurus.']},
    {t: L[5], e: nx(5), pills: [['गीता 1.26', L[5]], ['सामने अपने', L[5] + 1.2]], cap: ['Before him stood ', {k: 'his own'}, ': grandsires, gurus, uncles, brothers, sons, friends.']},
    {t: L[6], e: nx(6), pills: [['गीता 1.28-30', L[6]], ['गांडीव फिसला', L[6] + 1.8]], cap: ['His mouth went dry, his body trembled, ', {k: 'the Gandiva slipped'}, '.']},
    {t: L[7], e: nx(7), pills: [['गीता 1.32', L[7]]], cap: ['Keshava, I want ', {k: 'no victory, no kingdom, no joy'}, '.']},
    {t: L[8], e: nx(8), pills: [['गीता 1.47', L[8]], ['शोक', L[8] + 1.4]], cap: ['He cast aside bow and arrows and ', {k: 'sat down, full of grief'}, '.']},
    {t: L[9], e: nx(9), pills: [['गीता 2.7', L[9]], ['रास्ता दिखाइए', L[9] + 3.0]], cap: ['I cannot see what is right. ', {k: 'I take refuge in you; show me the way'}, '.']},
    {t: L[10], e: nx(10), pills: [['गीता 2.3', L[10]], ['उठो, परंतप', L[10] + 2.4]], cap: ['Krishna shook him first: this weakness does not suit you. ', {k: 'Arise'}, '.']},
    {t: L[11], e: nx(11), pills: [['गीता 2.10', L[11]], ['गीता का आरंभ', L[11] + 2.4]], cap: ['Between the armies, as if smiling, ', {k: 'he spoke what we call the Gita'}, '.']},
    {t: L[12], e: nx(12), pills: [['गीता 2.11', L[12]], ['शोक मत करो', L[12] + 2.4]], cap: ['Krishna: Arjuna, you grieve for those ', {k: 'who should not be grieved for'}, '.']},
    {t: L[13], e: nx(13), pills: [['गीता 2.47', L[13]], ['कर्म पर हक़', L[13] + 0.8]], cap: ['Your right is to the action alone, ', {k: 'never to its fruit'}, '.']},
    {t: L[14], e: nx(14), pills: [['गीता 3.1', L[14]], ['फिर युद्ध क्यों?', L[14] + 2.4]], cap: ['Arjuna asked: if knowledge is greater than action, ', {k: 'why push me into this terrible war'}, '?']},
    {t: L[15], e: nx(15), pills: [['गीता 3.8', L[15]], ['कर्म श्रेष्ठ', L[15] + 1.2]], cap: ['Krishna: action is better than inaction; ', {k: 'without action even the body cannot go on'}, '.']},
    {t: L[16], e: nx(16), pills: [['गीता 6.5', L[16]], ['मित्र भी आप, शत्रु भी आप', L[16] + 3.0]], cap: ['Lift yourself by yourself: ', {k: 'you are your own friend, and your own enemy'}, '.']},
    {t: L[17], e: nx(17), pills: [['गीता 11.12', L[17]], ['विश्वरूप', L[17] + 1.6]], cap: ['At Arjuna\'s request Krishna showed his cosmic form, ', {k: 'like a thousand suns rising at once'}, '.']},
    {t: L[18], e: nx(18), pills: [['गीता 11.45', L[18]], ['सौम्य रूप दिखाइए', L[18] + 1.8]], cap: ['Arjuna trembled, hands joined: ', {k: 'Lord, show me your gentle form again'}, '.']},
    {t: L[19], e: nx(19), pills: [['गीता 18.66', L[19]], ['मेरी शरण में आओ', L[19] + 1.4]], cap: ['At the end: give up all and take refuge in me; ', {k: 'I will free you. Do not grieve'}, '.']},
    {t: L[20], e: nx(20), pills: [['गीता 18.73', L[20]], ['करिष्ये वचनं तव', L[20] + 2.0]], cap: ['After 18 chapters Arjuna said: my delusion is gone. ', {k: 'I will do as you say'}, '.']},
    {t: L[21], e: nx(21), pills: [['गांडीव फिर उठा', L[21] + 1.6]], cap: ['And the same Arjuna ', {k: 'took up the Gandiva again'}, '.']},
    {t: L[22], e: nx(22), pills: [['हमारी सीख', L[22]], ['पहला क़दम आपका', L[22] + 1.6]], cap: ['Our lesson: ', {k: 'the first step is yours'}, ', and God walks with you. You are not alone.']},
    {t: L[23], e: DUR + 1, pills: [['कमेंट कीजिए', L[23]], ['सब्सक्राइब कीजिए', L[23] + 0.8]], cap: ['On Gita Jayanti, comment ', {k: '1, 2 or 3'}, ', and subscribe for a story every day.']},
  ];
};

const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const WAR = ['#3a1a1a', '#8a3a2a', '#d08a4a'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const NIGHT = ['#1a1236', '#3a2a6a', '#7a6aaa'];
const SKY = (L) => [[0, ...WAR], [L[2], ...DUSK], [L[3], ...WAR], [L[6], ...DUSK], [L[9], ...NIGHT], [L[11], ...DAY], [L[13], ...GOLD], [L[15], ...NIGHT], [L[17], ...GOLD], [L[19], ...DAY], [L[21], ...WAR], [L[22], ...GOLD], [L[23], '#241a52', '#5a4598', '#a88bd6']];

const Flag = ({x, y, t, c = '#c43c3c'}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0 V -260" stroke="#5a2a1a" strokeWidth="8" />
    <path d={`M0 -260 L ${90 + 8 * Math.sin(t * 4 + x)} -235 L 0 -205Z`} fill={c} />
  </g>
);
const Elder = ({beard = true, robe = '#f4f1e8', dhoti = '#e8e2d2'}) => <Royal skin="#e6b98f" robe={robe} dhoti={dhoti} crown={null} beard={beard} />;
const Foot = ({o}) => (
  <g opacity={o}>
    <ellipse cx="0" cy="0" rx="40" ry="70" fill="#c43c3c" opacity="0.85" />
    {[-30, -12, 6, 22, 34].map((x, i) => <circle key={i} cx={x} cy={-82 + Math.abs(x) * 0.3} r={i === 0 ? 14 : 10} fill="#c43c3c" opacity="0.85" />)}
  </g>
);

const scenes = [
  // 0 hook: the bow slips
  ({t, k}) => {
    const sh = Math.sin(t * 40) * 6 * (1 - k(0, 3) * 0.3);
    return (
      <g>
        <g transform={`translate(${540 + sh} ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
        <g transform={`translate(${430 - 60 * k(0.8)} ${880 + 520 * k(0.8)}) rotate(${-10 - 70 * k(0.8)})`}><Bow x={0} y={0} /></g>
      </g>
    );
  },
  // 1 I will not fight
  ({t, k}) => (
    <g>
      <g transform={`translate(560 ${FLOOR + 120}) scale(-0.9 0.78)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      <g transform={`translate(300 ${FLOOR - 20}) rotate(-90)`}><Bow x={0} y={0} /></g>
      <g transform="translate(800 820)"><Cross o={k(0.4, 1.0)} /></g>
    </g>
  ),
  // 2 why? Arjuna alone, ?
  ({t, k}) => (
    <g>
      <g transform={`translate(540 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      <g transform="translate(800 760)"><Q t={t} s={0.9} /></g>
      <g transform="translate(260 900)" opacity="0.6"><Q t={t + 1} s={0.5} /></g>
    </g>
  ),
  // 3 chariot rolls between the armies
  ({t, k}) => (
    <g>
      {[120, 960].map((x, i) => <Flag key={x} x={x} y={1250} t={t} c={i ? '#2a5aa8' : '#c43c3c'} />)}
      <g transform={`translate(${900 - 360 * k(0, 2.2)} ${FLOOR - 30}) scale(0.95)`}>
        <Chariot t={t} />
        <g transform="translate(-60 -250) scale(0.55)"><Krishna t={t} arm={0.6} /></g>
        <g transform="translate(110 -250) scale(-0.55 0.55)"><Arjuna t={t} arm={0.3} /><Bow x={-95} /></g>
      </g>
    </g>
  ),
  // 4 halted before Bhishma and Drona
  ({t, k}) => (
    <g>
      <g transform={`translate(250 ${FLOOR - 30}) scale(0.8)`}>
        <Chariot t={0} />
        <g transform="translate(-60 -250) scale(0.6)"><Krishna t={t} arm={0.9 * k(0.6, 1.4)} /></g>
        <g transform="translate(110 -250) scale(-0.6 0.6)"><Arjuna t={t} arm={0.2} /></g>
      </g>
      {[[700, 0.78, true, '#f4f1e8'], [900, 0.74, 'dark', '#e0892f']].map(([x, s, b, r], i) => (
        <g key={x} transform={`translate(${x} ${FLOOR}) scale(${s})`} opacity={k(0.3 + i * 0.5, 0.9 + i * 0.5)}><Shadow><Elder beard={b} robe={r} /></Shadow></g>
      ))}
    </g>
  ),
  // 5 his own: elders, brothers, sons
  ({t, k}) => (
    <g>
      <g transform={`translate(160 ${FLOOR}) scale(-0.62 0.62)`}><Shadow><Arjuna t={t} arm={0.2} /></Shadow></g>
      {[[400, 0.7, true, '#f4f1e8'], [560, 0.66, 'dark', '#e0892f'], [710, 0.62, false, '#c43c3c'], [850, 0.56, false, '#2a5aa8'], [980, 0.5, false, '#6a9e5a']].map(([x, s, b, r], i) => (
        <g key={x} transform={`translate(${x} ${FLOOR}) scale(${s})`} opacity={k(0.2 + i * 0.4, 0.7 + i * 0.4)}><Shadow><Elder beard={b} robe={r} /></Shadow></g>
      ))}
    </g>
  ),
  // 6 trembling, the bow slips
  ({t, k}) => {
    const sh = Math.sin(t * 40) * 6 * (1 - k(0, 3) * 0.3);
    return (
      <g>
        <g transform={`translate(${540 + sh} ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
        <g transform={`translate(${430 - 60 * k(0.8)} ${880 + 520 * k(0.8)}) rotate(${-10 - 70 * k(0.8)})`}><Bow x={0} y={0} /></g>
      </g>
    );
  },
  // 7 no victory, no kingdom, no joy
  ({t, k}) => (
    <g>
      <g transform={`translate(380 ${FLOOR}) scale(-0.92 0.92)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      {[['जीत', 720, 640], ['राज्य', 860, 820], ['सुख', 720, 1000]].map(([w, x, y], i) => (
        <g key={w} opacity={k(0.3 + i * 0.6, 0.8 + i * 0.6)}>
          <text x={x} y={y} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="86" fill="#fff7e6" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">{w}</text>
          <g transform={`translate(${x + 120} ${y - 30})`}><Cross o={k(0.6 + i * 0.6, 1.0 + i * 0.6)} /></g>
        </g>
      ))}
    </g>
  ),
  // 8 sits down in grief
  ({t, k}) => (
    <g>
      <g transform={`translate(560 ${FLOOR + 120}) scale(-0.9 0.78)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      <g transform={`translate(300 ${FLOOR - 20}) rotate(-90)`}><Bow x={0} y={0} /></g>
      <g transform="translate(800 820)"><Cross o={k(0.4, 1.0)} /></g>
    </g>
  ),
  // 9 I am your disciple
  ({t, k}) => (
    <g>
      <g transform={`translate(330 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.2} /></Shadow></g>
      <g transform={`translate(760 ${FLOOR + 60 * k(0.4, 1.6)}) scale(-0.9 ${0.9 - 0.08 * k(0.4, 1.6)})`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      <g transform="translate(760 700)" opacity={k(0, 1)}><Q t={t} s={0.7} /></g>
    </g>
  ),
  // 10 uttistha: Krishna shakes him
  ({t, k}) => (
    <g>
      <Aura cx={330} cy={FLOOR - 420} r={330} o={k(0, 1)} />
      <g transform={`translate(330 ${FLOOR}) scale(1.0)`}><Shadow><Krishna t={t} arm={0.3 + 0.7 * k(0.2, 1.0)} /></Shadow></g>
      <g transform={`translate(${770 + Math.sin(t * 30) * 4 * (1 - k(0.2, 1.2))} ${FLOOR + 110}) scale(-0.88 0.78)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 11 as if smiling, between the armies
  ({t, k}) => (
    <g>
      {[120, 300, 780, 960].map((x, i) => <Flag key={x} x={x} y={1250} t={t} c={i < 2 ? '#c43c3c' : '#2a5aa8'} />)}
      <Aura cx={540} cy={FLOOR - 420} r={300 + 40 * k(0, 2)} o={0.9} />
      <g transform={`translate(470 ${FLOOR}) scale(0.92)`}><Shadow><Krishna t={t} arm={0.6} /></Shadow></g>
      <g transform={`translate(720 ${FLOOR + 40}) scale(-0.8 0.76)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 12 Krishna speaks: do not grieve
  ({t, k}) => (
    <g>
      <Aura cx={330} cy={FLOOR - 400} r={340} o={k(0, 1.2)} />
      <g transform={`translate(${200 + 130 * k(0, 1.4)} ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.5} /></Shadow></g>
      <g transform={`translate(780 ${FLOOR + 90}) scale(-0.85 0.8)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
    </g>
  ),
  // 13 action yes, fruit no
  ({t, k}) => (
    <g>
      <g transform={`translate(300 ${FLOOR}) scale(0.92)`}><Shadow><Krishna t={t} arm={0.9 * k(0.2, 1)} /></Shadow></g>
      {[['कर्म', 760, 700, 0], ['फल', 760, 960, 1]].map(([w, x, y, bad], i) => (
        <g key={w} opacity={k(0.3 + i * 1.2, 0.8 + i * 1.2)}>
          <text x={x} y={y} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="110" fill="#fff7e6" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">{w}</text>
          <g transform={`translate(${x + 150} ${y - 36})`}>{bad ? <Cross o={k(0.8 + i * 1.2, 1.2 + i * 1.2)} /> : <Tick o={k(0.8, 1.2)} />}</g>
        </g>
      ))}
    </g>
  ),
  // 14 Arjuna asks: then why this war?
  ({t, k}) => (
    <g>
      {[120, 960].map((x, i) => <Flag key={x} x={x} y={1250} t={t} c={i ? '#2a5aa8' : '#c43c3c'} />)}
      <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Krishna t={t} arm={0.2} /></Shadow></g>
      <g transform={`translate(${760 - 30 * k(0, 1)} ${FLOOR}) scale(-0.92 0.92)`}><Shadow><Arjuna t={t} arm={0.7 * k(0.2, 1)} /></Shadow></g>
      <g transform="translate(780 640)" opacity={k(0.4, 1)}><Q t={t} s={0.8} /></g>
    </g>
  ),
  // 15 action is better: Arjuna begins to rise
  ({t, k}) => {
    const up = k(0.6, 3);
    return (
      <g>
        <Aura cx={330} cy={FLOOR - 420} r={300 + 40 * up} o={0.8} />
        <g transform={`translate(330 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.6 + 0.3 * up} /></Shadow></g>
        <g transform={`translate(770 ${FLOOR + 90 * (1 - up)}) scale(-0.9 ${0.8 + 0.1 * up})`}><Shadow><Arjuna t={t} arm={0.3 * up} /></Shadow></g>
        <g transform="translate(770 560)"><Tick o={k(1.2, 1.8)} /></g>
      </g>
    );
  },
  // 16 Gita 6.5: you are your own friend and enemy
  ({t, k}) => (
    <g>
      <g transform="translate(540 620)" opacity={1 - k(2.4, 3.2)}><Book glow={1} /></g>
      <Aura cx={330} cy={FLOOR - 380} r={300} o={k(1.6, 2.6)} />
      <g transform={`translate(330 ${FLOOR}) scale(0.9)`} opacity={k(1.6, 2.6)}><Shadow><Arjuna t={t} arm={0.6} /></Shadow></g>
      <g transform={`translate(760 ${FLOOR}) scale(-0.9 0.9)`} opacity={k(3.4, 4.2)}><g filter="url(#shadow)"><Arjuna t={t} folded={1} /></g></g>
      <g transform="translate(330 560)"><Tick o={k(2.6, 3.2)} /></g>
      <g transform="translate(760 560)"><Cross o={k(4.2, 4.8)} /></g>
    </g>
  ),
  // 17 the cosmic form: a thousand suns
  ({t, k}) => {
    const g = k(0.4, 3.5);
    return (
      <g>
        {Array.from({length: 14}).map((_, i) => {
          const a = (i / 14) * Math.PI * 2 + t * 0.15;
          const r = 170 + 360 * g;
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={760 + Math.sin(a) * r * 0.8} r={26 + 18 * g} fill="#fff1b8" stroke="#f5c542" strokeWidth="6" opacity={g} />;
        })}
        <Aura cx={540} cy={760} r={260 + 420 * g} o={0.5 + 0.5 * g} />
        <g transform={`translate(540 ${FLOOR + 60 * g}) scale(${0.9 + 0.55 * g})`}><Krishna t={t} arm={0.9} /></g>
        <g transform={`translate(880 ${FLOOR + 140}) scale(-0.5 0.46)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      </g>
    );
  },
  // 18 Arjuna trembles, hands joined; the gentle form returns
  ({t, k}) => {
    const back = k(1.2, 3.2);
    const sh = Math.sin(t * 34) * 5 * (1 - back);
    return (
      <g>
        <Aura cx={360} cy={FLOOR - 420} r={560 - 240 * back} o={0.9} />
        <g transform={`translate(360 ${FLOOR}) scale(${1.25 - 0.3 * back})`}><Shadow><Krishna t={t} arm={0.4} /></Shadow></g>
        <g transform={`translate(${780 + sh} ${FLOOR + 120}) scale(-0.86 0.76)`}><Shadow><Arjuna t={t} folded={1} /></Shadow></g>
      </g>
    );
  },
  // 19 ma shuchah
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 420} r={360} o={k(0, 1.2)} />
      <g transform={`translate(360 ${FLOOR}) scale(0.95)`}><Shadow><Krishna t={t} arm={0.8} /></Shadow></g>
      <g transform={`translate(760 ${FLOOR + 100 * (1 - k(0.6, 2.4))}) scale(-0.9 ${0.8 + 0.1 * k(0.6, 2.4)})`}><Shadow><Arjuna t={t} arm={0.3 * k(0.6, 2.4)} /></Shadow></g>
    </g>
  ),
  // 20 I will do as you say
  ({t, k}) => (
    <g>
      {[120, 960].map((x, i) => <Flag key={x} x={x} y={1250} t={t} c={i ? '#2a5aa8' : '#c43c3c'} />)}
      <g transform={`translate(330 ${FLOOR}) scale(0.9)`}><Shadow><Krishna t={t} arm={0.4} /></Shadow></g>
      <g transform={`translate(740 ${FLOOR}) scale(-0.95 0.95)`}><Shadow><Arjuna t={t} arm={0.9 * k(0.3, 1.2)} /></Shadow><Bow x={-95} y={-560 - 120 * k(0.3, 1.2)} /></g>
    </g>
  ),
  // 21 takes up the Gandiva again
  ({t, k}) => (
    <g>
      {[120, 300, 780, 960].map((x, i) => <Flag key={x} x={x} y={1250} t={t} c={i < 2 ? '#c43c3c' : '#2a5aa8'} />)}
      <Aura cx={540} cy={FLOOR - 420} r={340} o={k(0.2, 1.4)} />
      <g transform={`translate(540 ${FLOOR}) scale(${-0.95 - 0.08 * k(0.2, 2)} ${0.95 + 0.08 * k(0.2, 2)})`}><Shadow><Arjuna t={t} arm={1} /></Shadow><Bow x={-95} y={-560 - 160 * k(0.2, 1.2)} /></g>
    </g>
  ),
  // 22 lesson
  ({t, k}) => (
    <g>
      <Aura cx={300} cy={FLOOR - 420} r={320} o={0.8} />
      <g transform={`translate(300 ${FLOOR}) scale(0.85)`} opacity="0.85"><Krishna t={t} folded={1} /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${560 + i * 150} ${1300 - i * 70}) rotate(20)`}><Foot o={k(0.8 + i * 0.5, 1.2 + i * 0.5)} /></g>)}
    </g>
  ),
  // 23 CTA
  ({t, k, L}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 230} r={260} o={0.8} />
      <g transform={`translate(540 ${FLOOR}) scale(0.6)`}><Shadow><Krishna t={t} folded={1} /></Shadow></g>
    </g>
  ),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'lgita', options: ['मैं ख़ुद उठूँगा', 'कृष्ण पर भरोसा', 'दोनों']});

// cover: hook in 2-4 words + answer-tease pill, art inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <Cover sky={WAR} title="अर्जुन ने धनुष क्यों रखा?" pill="गीता का जवाब">
    <Aura cx={300} cy={FLOOR - 400} r={330} />
    <g transform={`translate(290 ${FLOOR - 10}) scale(0.82)`}><Shadow><Krishna t={0.3} arm={0.9} /></Shadow></g>
    <g transform={`translate(790 ${FLOOR - 10}) scale(-0.8 0.8)`}><Shadow><Arjuna t={0.3} folded={1} /></Shadow></g>
    <g transform="translate(640 1120) rotate(-90)"><Bow x={0} y={0} /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="LGITA" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="LGITAThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
