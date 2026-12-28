import {Resvg} from '@resvg/resvg-js'; import fs from 'fs'; import * as L from './lib.mjs'; import * as M from './lib2.mjs'; import {Clouds, words} from './scene.mjs';
const {g, at, P, C} = L, t = 2.3;
const b = g('', P('M-300 -300 H1380 V2200 H-300Z', '#7fa0e0', {w: 0}), M.stars(t), Clouds(0, 0, [[100, 330, 1.2, 1, '#24386f'], [1000, 1180, 1.2, 1, '#1b2a5c']]),
  M.fig({x: 440, y: 1130, s: 0.84, hs: 1.2, hr: -5, skin: L.RSKIN, T: M.TM.rav, H: M.TenF({t, jaw: 20, smile: 1, brow: 1.3, look: 0.7, lookY: 0.4, lid: 0.05, small: {jaw: 12, look: 0.4}})}),
  M.fig({x: 800, y: 1290, s: 0.86, r: 5, hs: 1.4, hr: 8, skin: L.KSKIN, slv: L.GRN, T: L.torsoF(), n: 3, H: M.KauF({fear: 1, jaw: 26, smile: -0.8, look: -0.5, lookY: -0.5, tear: 0.42, hairSw: 8})}),
  L.Arm({A: [360, 1170], B: [690, 1300], s: 0.95, dir: 1, skin: L.RSKIN, pose: 'fist', hr: -20}),
  g(at(540, 1478), P('M-500 -160 C-460 -196 460 -196 500 -160 V160 C460 196 -460 196 -500 160Z', '#5a1a0c', {w: 10}), P('M-472 -134 C-430 -166 430 -166 472 -134 V134 C430 166 -430 166 -472 134Z', '#7c1f10', {w: 5}), L.holes('M-486 -146 C-440 -180 440 -180 486 -146 V146 C440 180 -440 180 -486 146Z', 10, 25), words('राम की माँ', 0, -16, 140), words('का हरण!', 0, 134, 160)));
fs.writeFileSync('cover_t.png', new Resvg(L.wrap(b)).render().asPng());
