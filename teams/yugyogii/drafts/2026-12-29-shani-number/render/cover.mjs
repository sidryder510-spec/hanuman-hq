import {Resvg} from '@resvg/resvg-js'; import fs from 'fs'; import * as L from './lib.mjs'; import * as M from './lib2.mjs'; import * as K from './cast2.mjs'; import {words} from './scene.mjs';
const {g, at, P, C} = L;
const b = g('', P('M-300 -300 H1380 V2200 H-300Z', '#2f8f9a', {pat: 'pflo', w: 0}), P('M-300 1660 H1380 V2300 H-300Z', '#7c1f10', {pat: 'pdot', w: 8}), g(at(540, 1690, 0, 1.36), K.door(1, P('M-320 20 V-1300 H320 V20Z', '#6a6ad0', {pat: 'pdia', w: 0}), {c: L.RED, leaf: '#b4541c'})), C(520, 800, 420, '#cfe0ff'),
  K.shani({x: 480, y: 1160, s: 1.02, rod: 0, hs: 1.42, hr: -3, H: K.ShaniF({look: 0.55, smile: 0.7, brow: -0.5, jaw: 3})}), L.Arm({A: [595, 1190], B: [800, 1010], s: 1.02, dir: 1, skin: K.SHSKIN, pose: 'open', hr: 10}),
  g(at(835, 660, 6, 1.32), L.L('M0 -210 V-900', L.INK, 9), K.plate(words('5?', 0, 46, 132))),
  g(at(540, 1330), P('M-500 -170 C-460 -206 460 -206 500 -170 V150 C460 186 -460 186 -500 150Z', '#5a1a0c', {w: 10}), P('M-472 -144 C-430 -176 430 -176 472 -144 V124 C430 156 -430 156 -472 124Z', '#7c1f10', {w: 5}), L.holes('M-486 -156 C-440 -190 440 -190 486 -156 V136 C440 170 -440 170 -486 136Z', 10, 25), words('शनि किसके घर?', 0, -22, 122), g(at(0, 92, 0, 0.92), M.plaque(430, 70, "#24386f"), words("एक नंबर बताएगा", 0, 30, 102))));
fs.writeFileSync('cover_t.png', new Resvg(L.wrap(b)).render().asPng());
