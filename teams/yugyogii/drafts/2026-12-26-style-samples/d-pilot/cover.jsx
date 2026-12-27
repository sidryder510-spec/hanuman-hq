import React from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {Resvg} from '@resvg/resvg-js';import fs from 'fs';
import {W, H, Defs, Txt, Cam, Embers} from './base.jsx';import {Fig, Nine, Box, Sky, Rays, Arm, Paw} from './cast.jsx';
const C = () => <g><Sky a="#2a0a2e" b="#b03a2a" c="#2a0a18" /><Rays t={0.4} y={760} o={0.2} />
  <Fig who="rav" x={400} y={560} s={1.42} hr={-7} heads={<Nine t={0.3} look={[0.5, 0.3]} brow={0.9} sad={-0.6} />} lid={0.12} look={[0.7, 0.45]} brow={1} sad={-0.8} glow={0.4} />
  <g transform="translate(655 1290) scale(0.98)"><Box open={1} glow={0.5} kids={<Fig who="kau" x={105} y={-335} s={0.9} mess fear={1} lid={-0.05} look={[-0.6, -0.3]} brow={-0.4} sad={1} mouth={0.8} hr={-6} />} /></g>
  {[-190, 330].map((x) => <g key={x} transform={`translate(${655 + x * 0.72} 1282) rotate(90) scale(1.1)`}><Paw pose="cup" skin="#edb98b" dark="#a7653b" /></g>)}
  <Arm from={[-60, 1640]} el={[30, 1430]} to={[262, 1270]} skin="#8c76a6" dark="#5a4672" sleeve="#7a1230" pose="cup" k={1.7} />
  <rect width={W} height={H} fill="url(#vig)" opacity="0.6" />
  <Txt text="राम की माँ" t={9} at={0} y={1370} s={118} /><Txt text="का हरण!" t={9} at={0} y={1508} s={142} /></g>;
const svg = renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs /><C /></svg>);
fs.writeFileSync('cover.png', new Resvg(svg, {fitTo: {mode: 'width', value: 1080}}).render().asPng());
