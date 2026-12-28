import {Resvg} from '@resvg/resvg-js'; import fs from 'fs';
const TX = JSON.parse(fs.readFileSync('../k2/texts.json'));
const C = [[[['राम की माँ को', 66], ['उठा ले गया रावण!', 84]], -1, 3.9], [[['राम जन्मे नहीं थे', 104]], 4.2, 5.98], [[['शादी भी नहीं हुई थी', 98]], 6.35, 8.25], [[['वाल्मीकि में नहीं', 106]], 11.35, 12.65], [[['मुझे मारेगा कौन?', 116]], 14.62, 16.85]];
const say = C.map(([ls, a, b], i) => { let y = 26, s = ''; const w = Math.max(...ls.map(([x, h]) => TX[x].w * h / 160)) + 70; for (const [x, h] of ls) { const I = TX[x], q = h / 160; s += `<image href="${I.u}" x="${540 - I.w * q / 2}" y="${y + h * 0.98 - 230 * q}" width="${I.w * q}" height="${I.h * q}"/>`; y += h * 1.22; } y += 26; const x0 = 540 - w / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="${Math.round(y + 24)}"><rect x="${x0 - 6}" y="18" width="${w + 12}" height="${y - 8}" rx="26" fill="#000" fill-opacity=".28"/><rect x="${x0}" y="10" width="${w}" height="${y - 12}" rx="22" fill="#2a0d08" fill-opacity=".94" stroke="#120402" stroke-width="5"/><rect x="${x0 + 12}" y="22" width="${w - 24}" height="${y - 36}" rx="14" fill="none" stroke="#e9ae3a" stroke-width="3.5"/>${s}</svg>`;
  fs.writeFileSync(`cap${i}.png`, new Resvg(svg).render().asPng()); return [a, b, Math.round((i ? 1530 : 1600) - y + 6)]; });
fs.writeFileSync('say.json', JSON.stringify(say)); console.log(say);
