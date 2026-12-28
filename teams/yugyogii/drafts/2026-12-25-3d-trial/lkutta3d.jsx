// "युधिष्ठिर ने कुत्ते के लिए स्वर्ग क्यों ठुकराया?" — YouTube long cut (growth fix 1, Sid 17 Dec 2026), 120-170 s.
// Long version of rkutta.jsx (remake-kutta-dharma). Story in second 1 (fix 2): the king turns away from heaven's chariot at frame 0.
// Sources: Mahabharata, Mahaprasthanika Parva 1-3 (see the episode's lines.json).
import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {FPS, W, H, FLOOR, makeRemake, Cover, Shadow, Aura, Yudhi, Indra, Common, Lady, Rishi, Royal, Dog, Chariot, Peak, Q, Cross, Tick, Arjuna, Agni, Bow, Sea, House} from './kit3d.jsx';
import TIMING from './lkutta.timing.json';

const BEATS = (L, DUR) => {
  const nx = (i) => (i + 1 < L.length ? L[i + 1] : DUR + 1);
  return [
    {t: -0.3, e: nx(0), pills: [['स्वर्ग ठुकराया', -0.5], ['एक कुत्ते के लिए', 1.4]], cap: ['At the end of the Mahabharata, Yudhishthira ', {k: 'turned down the chariot to heaven'}, ' for a dog.']},
    {t: L[1], e: nx(1), pills: [['इंद्र का रथ', L[1] + 0.4]], cap: ['And that chariot was brought by ', {k: 'Indra himself'}, '.']},
    {t: L[2], e: nx(2), pills: [['वो कुत्ता कौन था?', L[2]], ['पाप या पुण्य?', L[2] + 2.0]], cap: ['Who was that dog? And is keeping a dog ', {k: 'a sin or a virtue'}, '?']},
    {t: L[3], e: nx(3), pills: [['महाप्रस्थानिक पर्व', L[3]], ['संसार छोड़ा', L[3] + 2.4]], cap: ['Hearing of the Yadus\' end, Yudhishthira ', {k: 'resolved to leave the world'}, '.']},
    {t: L[4], e: nx(4), pills: [['महाभारत 17.1', L[4]], ['वल्कल वस्त्र', L[4] + 2.6]], cap: ['Kingdom to Parikshit, ornaments cast off: ', {k: 'five brothers and Draupadi'}, ' set out in bark clothes.']},
    {t: L[5], e: nx(5), pills: [['एक कुत्ता साथ', L[5] + 0.4], ['सात यात्री', L[5] + 2.2]], cap: ['A dog followed them. ', {k: 'Seven travellers'}, '.']},
    {t: L[6], e: nx(6), pills: [['अग्नि देव', L[6]], ['गांडीव समुद्र में', L[6] + 3.2]], cap: ['At Agni\'s word, ', {k: 'Arjuna threw the Gandiva into the sea'}, '.']},
    {t: L[7], e: nx(7), pills: [['डूबी द्वारका', L[7] + 2.4], ['उत्तर: हिमालय', L[7] + 4.0]], cap: ['Past ', {k: 'Dwaraka under the sea'}, ', they turned north to the Himalaya.']},
    {t: L[8], e: nx(8), pills: [['महाभारत 17.2', L[8]], ['पहले द्रौपदी', L[8] + 0.8]], cap: ['In the mountains ', {k: 'Draupadi fell first'}, '. Bhima asked: why?']},
    {t: L[9], e: nx(9), pills: [['अर्जुन से पक्षपात', L[9] + 0.6]], cap: ['Yudhishthira said: she was ', {k: 'partial to Arjuna'}, '.']},
    {t: L[10], e: nx(10), pills: [['सहदेव', L[10]], ['बुद्धि का अभिमान', L[10] + 1.2]], cap: ['Then Sahadeva: he thought ', {k: 'no one his equal in wisdom'}, '.']},
    {t: L[11], e: nx(11), pills: [['नकुल', L[11]], ['रूप का अभिमान', L[11] + 1.0]], cap: ['Then Nakula: ', {k: 'pride in his beauty'}, '.']},
    {t: L[12], e: nx(12), pills: [['अर्जुन', L[12]], ['बोल पूरा न किया', L[12] + 3.0]], cap: ['Then Arjuna: he said he would beat every foe in one day, ', {k: 'and did not'}, '.']},
    {t: L[13], e: nx(13), pills: [['भीम', L[13]], ['भोजन और बल का बखान', L[13] + 2.0]], cap: ['Then Bhima himself: he ate much and ', {k: 'boasted of his strength'}, '.']},
    {t: L[14], e: nx(14), pills: [['पीछे नहीं मुड़े', L[14] + 0.4], ['साथ: बस कुत्ता', L[14] + 2.6]], cap: ['Yudhishthira went on without looking back. ', {k: 'Only the dog'}, ' was with him.']},
    {t: L[15], e: nx(15), pills: [['महाभारत 17.3', L[15]], ['इसी शरीर से स्वर्ग', L[15] + 1.6]], cap: ['Then Indra came with his chariot: ', {k: 'come to heaven in this body'}, '.']},
    {t: L[16], e: nx(16), pills: [['भाइयों के बिना नहीं', L[16] + 0.4], ['वो पहले पहुँचे', L[16] + 3.2]], cap: ['Not without my brothers and Draupadi. Indra: ', {k: 'they reached heaven before you'}, '.']},
    {t: L[17], e: nx(17), pills: [['ये मेरा भक्त है', L[17] + 0.8]], cap: ['Then he said: ', {k: 'this dog is devoted to me'}, '; it comes with me.']},
    {t: L[18], e: nx(18), pills: [['इंद्र: इसे छोड़ दो', L[18] + 1.4]], cap: ['Indra: no place in heaven for those with dogs. ', {k: 'Leave it; it is no cruelty'}, '.']},
    {t: L[19], e: nx(19), pills: [['भक्त को छोड़ना = महापाप', L[19] + 1.0]], cap: ['To abandon one devoted is ', {k: 'as great a sin as killing a Brahmana'}, '.']},
    {t: L[20], e: nx(20), pills: [['जीते जी नहीं छोड़ूँगा', L[20] + 2.8]], cap: ['The frightened, the devoted, the one who seeks shelter: ', {k: 'never, even if heaven is lost'}, '.']},
    {t: L[21], e: nx(21), pills: [['कुत्ता = धर्मराज', L[21] + 1.4]], cap: ['At that moment the dog changed. ', {k: 'It was Dharma himself'}, ', testing him.']},
    {t: L[22], e: nx(22), pills: [['द्वैत वन', L[22] + 0.4], ['रथ छोड़ा', L[22] + 3.6]], cap: ['Dharma: at Dwaita you asked for Nakula\'s life; ', {k: 'today you gave up heaven\'s chariot for a dog'}, '.']},
    {t: L[23], e: nx(23), pills: [['नारद', L[23]], ['ऐसा किसी ने नहीं किया', L[23] + 1.4]], cap: ['Narada: ', {k: 'no one else has done this'}, '. Then Yudhishthira went to heaven.']},
    {t: L[24], e: nx(24), pills: [['हमारी सीख', L[24]], ['बर्ताव में धर्म', L[24] + 1.8]], cap: ['Our lesson: sin and virtue are ', {k: 'in how we treat them'}, '. Standing by those who depend on us is dharma.']},
    {t: L[25], e: DUR + 1, pills: [['कमेंट कीजिए', L[25]], ['सब्सक्राइब कीजिए', L[25] + 0.8]], cap: ['Is there a pet at home? Comment ', {k: '1, 2, 3 or 4'}, ', and subscribe for more stories.']},
  ];
};

const SNOW = ['#3a4a6a', '#8aa0c0', '#e8eef4'];
const DUSK = ['#241a3a', '#4a3a5a', '#8a6a7a'];
const GOLD = ['#e39a55', '#f4c77e', '#fbe6b4'];
const DAY = ['#2f5a7a', '#6a9ac0', '#d8e8c8'];
const WAR = ['#3a1a1a', '#8a3a2a', '#d08a4a'];
const SEA = ['#1f3a5a', '#3a6a8a', '#a8c8d8'];
const SKY = (L) => [[0, ...DUSK], [L[1], ...GOLD], [L[2], ...DUSK], [L[3], ...WAR], [L[4], ...DUSK], [L[6], ...SEA], [L[8], ...SNOW], [L[15], ...GOLD], [L[18], ...DUSK], [L[21], ...GOLD], [L[24], ...DAY], [L[25], '#241a52', '#5a4598', '#a88bd6']];

const Himalaya = ({o = 1}) => (
  <g opacity={o}>
    <Peak x={160} y={1250} s={1.6} c="#6a7a9a" /><Peak x={520} y={1250} s={2.2} c="#5a6a8a" /><Peak x={900} y={1250} s={1.7} c="#6a7a9a" />
  </g>
);
const Walker = ({x, s, t, P, flip, o = 1, fall = 0}) => (
  <g opacity={o} transform={`translate(${x} ${FLOOR}) rotate(${-80 * fall}) scale(${flip ? -s : s} ${s})`}><Shadow><P t={t} /></Shadow></g>
);
const PAND = [(p) => <Common c="#c43c3c" {...p} />, (p) => <Common c="#e0892f" {...p} />, (p) => <Common c="#6a9e5a" {...p} />, (p) => <Common c="#2a5aa8" {...p} />, (p) => <Lady {...p} />];
const Dharma = (p) => <Royal skin="#e6b98f" robe="#f4f1e8" dhoti="#1c1a22" trim="#f4d35e" crown="king" beard {...p} />;
const scenes = [
  // 0 hook: a king turns down heaven's chariot, the dog at his side
  ({t, k}) => (
    <g>
      <g transform={`translate(${780 + 30 * k(0, 2)} ${1100 - 60 * k(0, 2)}) scale(0.7)`} opacity={0.9}><Chariot t={t} /></g>
      <g transform="translate(780 800)"><Cross o={k(0.8, 1.4)} /></g>
      <Walker x={300} s={0.88} t={t} P={(p) => <Yudhi {...p} arm={0.3 * k(0, 1)} />} />
      <g transform={`translate(500 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
    </g>
  ),
  // 1 Indra himself brought it
  ({t, k}) => (
    <g>
      <g transform={`translate(${720 + 400 * (1 - k(0, 1.6))} ${FLOOR - 40 - 260 * (1 - k(0, 1.6))}) scale(0.9)`}><Chariot t={t} /></g>
      <Walker x={300} s={0.75} t={t} P={Yudhi} />
      <g transform={`translate(110 ${FLOOR})`}><Dog t={t} s={0.55} /></g>
      <g transform={`translate(760 ${FLOOR - 120}) scale(0.55)`} opacity={k(0.8, 1.6)}><Indra t={t} arm={0.7} /></g>
    </g>
  ),
  // 2 who was the dog? a pulsing ?
  ({t}) => (<g><g transform={`translate(540 ${FLOOR})`}><Dog t={t} s={1.2} /></g><g transform="translate(720 800)"><Q t={t} s={0.9} /></g></g>),
  // 3 news of the Yadus' end
  ({t, k}) => (
    <g>
      <Sea t={t} y={1300 - 40 * k(0, 3)} o={0.8} />
      <Walker x={540} s={0.95} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
      <g transform="translate(800 760)" opacity={k(0.4, 1)}><Q t={t} s={0.6} /></g>
    </g>
  ),
  // 4 ornaments cast off, they set out
  ({t, k}) => (
    <g>
      {[Yudhi, ...PAND].map((P, i) => <Walker key={i} x={880 - i * 135 + 60 * k(0.6, 6)} s={0.55} t={t} P={P} flip />)}
      {[0, 1, 2].map((i) => <circle key={i} cx={300 + i * 200} cy={1380} r={14} fill="#f5c542" opacity={1 - k(0, 1.4)} />)}
    </g>
  ),
  // 5 a dog follows: seven travellers
  ({t, k}) => (
    <g>
      {[Yudhi, ...PAND].map((P, i) => <Walker key={i} x={960 - i * 120 + 40 * k(0, 6)} s={0.5} t={t} P={P} flip />)}
      <g transform={`translate(${-80 + 220 * k(0, 1.6)} ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.6} /></g>
      <text x={540} y={760} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="150" fill="#f5c542" stroke="#1d1124" strokeWidth="10" paintOrder="stroke" opacity={k(2, 2.6)}>7</text>
    </g>
  ),
  // 6 Agni asks Arjuna to give up the Gandiva
  ({t, k}) => (
    <g>
      <Sea t={t} y={1330} />
      <g transform="translate(760 1200) scale(0.8)"><Agni t={t} /></g>
      <g transform={`translate(330 ${FLOOR - 60}) scale(-0.85 0.85)`}><Shadow><Arjuna t={t} arm={1 - k(2.4, 3.2)} /></Shadow></g>
      <g transform={`translate(${430 + 160 * k(2.6, 4)} ${880 + 520 * k(2.6, 4)}) rotate(${-30 + 120 * k(2.6, 4)})`} opacity={1 - k(3.8, 4.4)}><Bow x={0} y={0} /></g>
    </g>
  ),
  // 7 east, south, west, Dwaraka under the sea, then north
  ({t, k}) => (
    <g>
      <Sea t={t} y={1280} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 260} ${1330 + 20 * i})`} opacity={0.55}><House w={150} h={170} /></g>)}
      <Himalaya o={k(3, 4.4)} />
      {[Yudhi, ...PAND].map((P, i) => <Walker key={i} x={880 - i * 110 + 60 * k(0, 6)} s={0.38} t={t} P={P} flip o={0.95} />)}
    </g>
  ),
  // 8 Draupadi falls; Bhima asks why
  ({t, k}) => (
    <g>
      <Himalaya o={0.6} />
      {[1, 0, 2, 3, 4].map((j, n) => <Walker key={j} x={200 + n * 120} s={0.52} t={t} P={PAND[j]} flip fall={j === 4 ? k(0.3, 1.0) : 0} o={j === 4 ? 1 - 0.5 * k(0.3, 1.0) : 1} />)}
      <Walker x={820} s={0.66} t={t} P={Yudhi} flip />
      <g transform={`translate(960 ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.5} /></g>
      <g transform="translate(560 760)"><Q t={t} s={0.6} /></g>
    </g>
  ),
  // 9 partiality for Arjuna
  ({t, k}) => (
    <g>
      <Himalaya o={0.6} />
      <g transform={`translate(260 ${FLOOR}) rotate(-80) scale(-0.52 0.52)`} opacity={0.5}><Lady t={t} /></g>
      <g transform={`translate(620 ${FLOOR}) scale(-0.66 0.66)`}><Shadow><Yudhi t={t} arm={0.6} /></Shadow></g>
      <g transform={`translate(440 ${FLOOR}) scale(-0.52 0.52)`}><Shadow><Common c="#c43c3c" t={t} /></Shadow></g>
      <g transform="translate(440 820)"><Q t={t} s={0.45} /></g>
    </g>
  ),
  // 10 Sahadeva falls
  ({t, k}) => (
    <g>
      <Himalaya o={0.6} />
      {[1, 0, 2, 3].map((j, n) => <Walker key={j} x={200 + n * 120} s={0.52} t={t} P={PAND[j]} flip fall={j === 3 ? k(0.3, 1.0) : 0} o={j === 3 ? 1 - 0.5 * k(0.3, 1.0) : 1} />)}
      <Walker x={820} s={0.66} t={t} P={Yudhi} flip />
      <g transform={`translate(960 ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.5} /></g>
      
    </g>
  ),
  // 11 Nakula falls
  ({t, k}) => (
    <g>
      <Himalaya o={0.6} />
      {[1, 0, 2].map((j, n) => <Walker key={j} x={200 + n * 120} s={0.52} t={t} P={PAND[j]} flip fall={j === 2 ? k(0.3, 1.0) : 0} o={j === 2 ? 1 - 0.5 * k(0.3, 1.0) : 1} />)}
      <Walker x={820} s={0.66} t={t} P={Yudhi} flip />
      <g transform={`translate(960 ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.5} /></g>
      
    </g>
  ),
  // 12 Arjuna falls
  ({t, k}) => (
    <g>
      <Himalaya o={0.6} />
      {[1, 0].map((j, n) => <Walker key={j} x={200 + n * 120} s={0.52} t={t} P={PAND[j]} flip fall={j === 0 ? k(0.3, 1.0) : 0} o={j === 0 ? 1 - 0.5 * k(0.3, 1.0) : 1} />)}
      <Walker x={820} s={0.66} t={t} P={Yudhi} flip />
      <g transform={`translate(960 ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.5} /></g>
      
    </g>
  ),
  // 13 Bhima falls
  ({t, k}) => (
    <g>
      <Himalaya o={0.6} />
      {[1].map((j, n) => <Walker key={j} x={200 + n * 120} s={0.52} t={t} P={PAND[j]} flip fall={j === 1 ? k(0.3, 1.0) : 0} o={j === 1 ? 1 - 0.5 * k(0.3, 1.0) : 1} />)}
      <Walker x={820} s={0.66} t={t} P={Yudhi} flip />
      <g transform={`translate(960 ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.5} /></g>
      
    </g>
  ),
  // 14 on without looking back, the dog with him
  ({t, k}) => (
    <g>
      <Walker x={620 + 120 * k(0, 5)} s={0.72} t={t} P={Yudhi} flip />
      <g transform={`translate(${380 + 120 * k(0, 5)} ${FLOOR}) scale(-1 1)`}><Dog t={t} s={0.6} /></g>
    </g>
  ),
  // 15 Indra arrives with his chariot
  ({t, k}) => (
    <g>
      <g transform={`translate(${720 + 400 * (1 - k(0, 1.6))} ${FLOOR - 40 - 260 * (1 - k(0, 1.6))}) scale(0.9)`}><Aura cx={0} cy={-160} r={520} /><Aura cx={0} cy={-160} r={340} /><g style={{filter: 'drop-shadow(0 0 36px #ffd36a)'}}><Chariot t={t} /></g></g>
      <Walker x={300} s={0.75} t={t} P={Yudhi} />
      <g transform={`translate(110 ${FLOOR})`}><Dog t={t} s={0.55} /></g>
      <g transform={`translate(760 ${FLOOR - 120}) scale(0.55)`} opacity={k(0.8, 1.6)}><Indra t={t} arm={0.7} /></g>
    </g>
  ),
  // 16 not without my brothers: they are already there
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={560} r={300} o={k(2.4, 3.4)} />
      {[0, 1, 2, 3, 4].map((j) => <g key={j} transform={`translate(${300 + j * 120} 760) scale(0.3)`} opacity={0.85 * k(2.6 + j * 0.2, 3.2 + j * 0.2)}><Shadow>{PAND[j]({t})}</Shadow></g>)}
      <Walker x={320} s={0.8} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
      <g transform={`translate(820 ${FLOOR}) scale(-0.72 0.72)`}><Shadow><Indra t={t} arm={0.8 * k(2, 2.8)} /></Shadow></g>
    </g>
  ),
  // 17 this dog is devoted to me
  ({t, k}) => (
    <g>
      <Walker x={460} s={0.85} t={t} P={(p) => <Yudhi {...p} arm={0.2} />} />
      <g transform={`translate(${640 - 0} ${FLOOR})`}><Dog t={t} s={0.75} glow={0.4} /></g>
      <g transform={`translate(900 ${FLOOR}) scale(-0.7 0.7)`}><Shadow><Indra t={t} /></Shadow></g>
    </g>
  ),
  // 18 Indra: leave it here
  ({t, k}) => (
    <g>
      <g transform={`translate(780 ${FLOOR}) scale(-0.85 0.85)`}><Shadow><Indra t={t} arm={0.9} /></Shadow></g>
      <g transform={`translate(380 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
      <g transform="translate(400 1050)"><Cross o={k(1, 1.6)} /></g>
    </g>
  ),
  // 19 as great a sin as killing a Brahmana
  ({t, k}) => (
    <g>
      <g transform="translate(830 900) scale(0.5)" opacity={0.7}><Chariot t={t} /></g>
      <g transform="translate(830 760)"><Cross o={k(1.4, 2)} /></g>
      <Walker x={300} s={0.88} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
      <g transform={`translate(520 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
    </g>
  ),
  // 20 the frightened, the devoted, the one who seeks shelter
  ({t, k}) => (
    <g>
      <Walker x={360} s={0.9} t={t} P={(p) => <Yudhi {...p} arm={0.5} />} />
      <g transform={`translate(560 ${FLOOR})`}><Dog t={t} s={0.75} glow={0.3} /></g>
      {['डरा हुआ', 'भक्त', 'शरणागत'].map((w, i) => (
        <g key={w} opacity={k(0.4 + i * 0.9, 0.9 + i * 0.9)}>
          <text x={820} y={720 + i * 150} textAnchor="middle" fontFamily="Poppins" fontWeight="800" fontSize="70" fill="#fff7e6" stroke="#1d1124" strokeWidth="8" paintOrder="stroke">{w}</text>
          <g transform={`translate(${980} ${700 + i * 150})`}><Tick o={k(0.6 + i * 0.9, 1.0 + i * 0.9)} /></g>
        </g>
      ))}
    </g>
  ),
  // 21 the dog was Dharma himself
  ({t, k}) => (
    <g>
      <Aura cx={640} cy={FLOOR - 380} r={420} o={k(0.6, 1.8)} />
      <g transform={`translate(640 ${FLOOR})`} opacity={1 - k(1, 2)}><Dog t={t} s={0.8} glow={1} /></g>
      <g transform={`translate(640 ${FLOOR}) scale(${0.6 + 0.3 * k(1, 2.4)})`} opacity={k(1, 2.2)}><Shadow><Dharma t={t} arm={0.6} /></Shadow></g>
      <Walker x={250} s={0.75} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
    </g>
  ),
  // 22 Dwaita lake: you asked for Nakula
  ({t, k}) => (
    <g>
      <Aura cx={700} cy={FLOOR - 400} r={380} o={0.9} />
      <g transform={`translate(700 ${FLOOR}) scale(0.88)`}><Shadow><Dharma t={t} arm={0.6} /></Shadow></g>
      <Walker x={300} s={0.75} t={t} P={(p) => <Yudhi {...p} folded={1} />} />
      <g opacity={k(0.4, 1.2) * (1 - k(3.4, 4))}><circle cx={300} cy={700} r={130} fill="#2a6a9a" opacity={0.7} /><g transform="translate(300 790) scale(0.25)">{PAND[2]({t})}</g></g>
      <g transform={`translate(${520 + 20 * Math.sin(t * 6)} ${FLOOR})`} opacity={k(4, 4.6)}><Dog t={t} s={0.5} glow={0.6} /></g>
    </g>
  ),
  // 23 Narada; Yudhishthira goes to heaven
  ({t, k}) => (
    <g>
      <g transform={`translate(240 ${FLOOR}) scale(0.7)`}><Shadow><Rishi t={t} arm={0.7} /></Shadow></g>
      <g transform={`translate(660 ${FLOOR - 40 - 520 * k(2.4, 5)}) scale(0.8)`}>
        <Chariot t={t} />
        <g transform="translate(20 -250) scale(0.6)"><Yudhi t={t} arm={0.4} /></g>
      </g>
    </g>
  ),
  // 24 lesson
  ({t, k}) => (
    <g>
      <Aura cx={540} cy={FLOOR - 380} r={440} o={0.9} />
      <Walker x={440} s={0.9} t={t} P={(p) => <Yudhi {...p} arm={0.2} />} />
      <g transform={`translate(640 ${FLOOR})`}><Dog t={t} s={0.75} /></g>
      <g transform="translate(540 760)"><Tick o={k(1.6, 2.2)} /></g>
    </g>
  ),
  // 25 CTA
  ({t}) => (<g><g transform={`translate(540 ${FLOOR})`}><Dog t={t} s={0.6} /></g></g>),
];

const {Short, DUR} = makeRemake({TIMING, BEATS, SKY, scenes, voice: 'lkutta', detail: {t0: 68.9, petals: (L) => L[15] + 1.4}, options: ['कुत्ता', 'बिल्ली', 'गाय', 'कोई नहीं']});

// cover: hook + answer-tease pill, art inside the centre 1:1 (y 420-1500)
const Thumb = () => (
  <Cover sky={DUSK} title="कुत्ते के लिए स्वर्ग ठुकराया?" pill="युधिष्ठिर की कथा">
    <g transform="translate(830 1110) scale(0.6)" opacity={0.9}><Chariot t={0.3} /></g>
    <g transform="translate(830 860)"><Cross /></g>
    <Aura cx={420} cy={1100} r={340} />
    <g transform={`translate(330 ${FLOOR - 10}) scale(0.8)`}><Shadow><Yudhi t={0.3} arm={0.3} /></Shadow></g>
    <g transform={`translate(560 ${FLOOR - 10})`}><Dog t={0.3} s={0.85} glow={0.6} /></g>
  </Cover>
);

registerRoot(() => (
  <>
    <Composition id="LKUTTA3D" component={Short} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="LKUTTAThumb" component={Thumb} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
));
