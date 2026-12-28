import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Resvg} from '@resvg/resvg-js';
import fs from 'fs';
import {Scene, Defs, W, H, resetIds} from './scene.jsx';
const [,, mode, outd, a, b, scale] = process.argv; // frames: from a to b step (stride = env STRIDE)
const F = ['Bold', 'ExtraBold'].map((x) => `/home/claude/w/fonts/Poppins-${x}.ttf`);
const one = (t, wpx) => {
  resetIds();
  const svg = renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs /><Scene t={t} /></svg>);
  return new Resvg(svg, {font: {fontFiles: F, loadSystemFonts: false, defaultFontFamily: 'Poppins'}, fitTo: {mode: 'width', value: wpx}}).render();
};
if (mode === 'at') for (const t of a.split(',')) fs.writeFileSync(`${outd}/t${(+t).toFixed(2).padStart(5, '0')}.png`, one(+t, +(b || 360)).asPng());
else { // raw rgba frames to stdout
  for (let f = +a; f < +b; f++) { const p = one(f / 30, +(scale || 1080)).pixels; fs.writeSync(1, p) === p.length || (() => { throw new Error('short write'); })(); }
}
