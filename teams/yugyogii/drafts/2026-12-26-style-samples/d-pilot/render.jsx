import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Resvg} from '@resvg/resvg-js';
import fs from 'fs';
import {Scene, Defs, W, H, resetIds} from './scene.jsx';
const [,, mode, outd, a, b, scale] = process.argv; // frames: from a to b step (stride = env STRIDE)
const F = ['Bold', 'ExtraBold'].map((x) => `/home/claude/w/fonts/Poppins-${x}.ttf`);
const one = (t, wpx) => {
  resetIds();
  let svg = renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs /><Scene t={t} /></svg>);
  // leaf opacity becomes fill/stroke opacity: no off-screen layers (faster, and resvg aborts on a layer that only touches the edge)
  svg = svg.replace(/<(path|rect|circle|ellipse)\b[^>]*?>/g, (m) => { const o = m.match(/ opacity="([^"]*)"/); if (!o) return m; const nofill = / fill="none"/.test(m), fill = / fill="/.test(m), str = / stroke="/.test(m); if (/-opacity=/.test(m)) return m; if (nofill) return m.replace(' opacity=', ' stroke-opacity='); if (fill && !str) return m.replace(' opacity=', ' fill-opacity='); return m; });
  return new Resvg(svg, {font: {fontFiles: F, loadSystemFonts: false, defaultFontFamily: 'Poppins'}, fitTo: {mode: 'width', value: wpx}}).render();
};
if (mode === 'at') for (const t of a.split(',')) fs.writeFileSync(`${outd}/t${(+t).toFixed(2).padStart(6, '0')}.png`, one(+t, +(b || 360)).asPng());
else { // raw rgba frames to stdout
  for (let f = +a; f < +b; f++) { const p = one(f / 30 + +(process.env.J || 0), +(scale || 1080)).pixels; fs.writeSync(1, p) === p.length || (() => { throw new Error('short write'); })(); }
}
