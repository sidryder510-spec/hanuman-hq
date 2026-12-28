// 3D detailing layers for a private trial (25 Dec 2026). Not used by any live comp.
// Back3D: a Three.js Himalaya set (low-poly peaks with snow caps, snowfield, fog, drifting mist, falling snow) under a slow camera dolly.
// Over it: god rays, warm diya light pools, incense smoke, petal shower, warm grade. Puppets are untouched.
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

const W = 1080, H = 1920, FLOOR = 1440;
const rnd = (i) => {const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};

// rows: [distance, count, min height, max height]; heights put peaks around y 600-1150 on screen
const PEAKS = (() => {
  const a = [];
  [[58, 11, 10, 18], [92, 12, 16, 28], [145, 10, 26, 44]].forEach(([d, n, h0, h1], r) => {
    const half = d * 0.3 + 6;
    for (let i = 0; i < n; i++) {
      const s = r * 50 + i, h = h0 + (h1 - h0) * rnd(s + 7);
      a.push({x: -half + (2 * half * (i + 0.5)) / n + (rnd(s) - 0.5) * half * 0.25, z: -d - (rnd(s + 3) - 0.5) * d * 0.15, h, r: h * (0.65 + 0.35 * rnd(s + 11)), rot: rnd(s + 5) * 6.28, row: r});
    }
  });
  return a;
})();
const ROCK = ['#8a96b4', '#97a2be', '#a6b0c8'];

const softTexture = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
};

const Cam = ({x, z}) => {
  const cam = useThree((s) => s.camera);
  cam.position.set(x, 3, z);
  cam.lookAt(x * 0.3, 3 + 60 * 0.141, z - 60);  // ~8 deg up: horizon near y 1250, just above the stage floor
  return null;
};

const Peak = ({p}) => (
  <group position={[p.x, 0, p.z]} rotation={[0, p.rot, 0]}>
    <mesh position={[0, p.h / 2, 0]}><coneGeometry args={[p.r, p.h, 6, 1]} /><meshStandardMaterial color={ROCK[p.row]} flatShading roughness={0.95} /></mesh>
    <mesh position={[0, p.h - (p.h * 0.45) / 2 + 0.03, 0]}><coneGeometry args={[p.r * 0.45 * 1.03, p.h * 0.45, 6, 1]} /><meshStandardMaterial color="#f2f5fa" flatShading roughness={0.7} /></mesh>
  </group>
);

const Snow = ({u, z, tex}) => {
  const pos = useMemo(() => {
    const n = 700, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      a[i * 3] = (rnd(i + 900) - 0.5) * 34 + 0.6 * Math.sin(u * 0.8 + i);
      a[i * 3 + 1] = 0.3 + ((rnd(i + 1900) * 18 - u * (0.5 + 0.5 * rnd(i))) % 18 + 18) % 18;
      a[i * 3 + 2] = z - 2 - rnd(i + 2900) * 45;
    }
    return a;
  }, [u, z]);
  return (
    <points key={u}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={pos.length / 3} array={pos} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.16} map={tex} transparent depthWrite={false} color="#ffffff" opacity={0.9} />
    </points>
  );
};

export const Back3D = ({t, t0, sky}) => {
  const tex = useMemo(softTexture, []);
  const u = t - t0;
  const camZ = 12 - 0.45 * u, camX = 0.8 * Math.sin(u * 0.25);
  const fog = new THREE.Color(sky[1]).lerp(new THREE.Color(sky[2]), 0.45);
  return (
    <ThreeCanvas width={W} height={H} style={{position: 'absolute'}} gl={{alpha: true, antialias: true}} camera={{fov: 50, near: 0.1, far: 400, position: [camX, 3, camZ]}}>
      <Cam x={camX} z={camZ} />
      <fog attach="fog" args={[fog, 18, 175]} />
      <hemisphereLight args={[sky[0], '#9a8aa8', 1.4]} />
      <directionalLight position={[40, 50, 20]} intensity={2.4} color="#ffe2b8" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -120]}><planeGeometry args={[500, 400]} /><meshStandardMaterial color="#dfe5ee" roughness={1} /></mesh>
      {PEAKS.map((p, i) => <Peak key={i} p={p} />)}
      {Array.from({length: 9}, (_, i) => (
        <mesh key={i} position={[((rnd(i + 40) - 0.5) * 70 + u * (0.5 + 0.3 * rnd(i + 41))), 2 + 4 * rnd(i + 42), -30 - i * 12]}>
          <planeGeometry args={[60 + 30 * rnd(i + 43), 9 + 5 * rnd(i + 44)]} />
          <meshBasicMaterial map={tex} transparent depthWrite={false} opacity={0.42} color="#f4eefa" />
        </mesh>
      ))}
      <Snow u={u} z={camZ} tex={tex} />
    </ThreeCanvas>
  );
};

export const DetailDefs = () => (
  <defs>
    <linearGradient id="contact" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0c24" stopOpacity="0" /><stop offset="1" stopColor="#1a0c24" stopOpacity="0.55" /></linearGradient>
    <filter id="blur18"><feGaussianBlur stdDeviation="18" /></filter>
    <filter id="blur8"><feGaussianBlur stdDeviation="8" /></filter>
    <radialGradient id="diya"><stop offset="0" stopColor="#ffc46a" stopOpacity="0.75" /><stop offset="0.45" stopColor="#ff9a3a" stopOpacity="0.25" /><stop offset="1" stopColor="#ff9a3a" stopOpacity="0" /></radialGradient>
    <linearGradient id="smoke" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
    <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.85" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></linearGradient>
  </defs>
);

// light from the top right, matching the kit's Shadow (cast to the left)
export const GodRays = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute', mixBlendMode: 'screen'}}>
    <DetailDefs />
    <g filter="url(#blur18)">
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -28 - i * 9 + 1.5 * Math.sin(t * 0.4 + i), o = 0.45 + 0.12 * Math.sin(t * 0.7 + i * 1.3);
        return <path key={i} transform={`translate(1000 -60) rotate(${a})`} d="M-30 0 L 30 0 L 170 1900 L -170 1900Z" fill="url(#ray)" opacity={o} />;
      })}
    </g>
  </svg>
);

// warm pools from the floor diyas (same x as kit Floor), lifting light onto the puppets' feet
// soft contact shadow where the puppets meet the stage floor
export const Contact = () => (
  <svg width={W} height={H} style={{position: 'absolute'}}><DetailDefs /><rect x="0" y={FLOOR - 46} width={W} height="46" fill="url(#contact)" /></svg>
);

export const DiyaLight = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute', mixBlendMode: 'screen'}}>
    <DetailDefs />
    <rect x="0" y={FLOOR - 220} width={W} height="260" fill="url(#diya)" opacity={0.35 + 0.05 * Math.sin(t * 7)} />
    {Array.from({length: 9}, (_, i) => {
      const fl = 1 + 0.1 * Math.sin(t * 9 + i * 1.7) + 0.05 * Math.sin(t * 23 + i);
      return <ellipse key={i} cx={60 + i * 120} cy={FLOOR + 50} rx={150 * fl} ry={120 * fl} fill="url(#diya)" />;
    })}
  </svg>
);

const SMOKE_X = [150, 930];
export const Incense = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <DetailDefs />
    {SMOKE_X.map((x0, s) => (
      <g key={s}>
        <path d={`M${x0} ${FLOOR + 60} L ${x0 + 6} ${FLOOR - 40}`} stroke="#6a2a1a" strokeWidth="5" />
        <circle cx={x0 + 6} cy={FLOOR - 40} r={4 + Math.sin(t * 13 + s)} fill="#ff6a2a" />
        <g filter="url(#blur8)">
          {[0, 1, 2].map((j) => {
            const pts = Array.from({length: 40}, (_, k) => {
              const y = FLOOR - 44 - k * 16, amp = 4 + k * 1.6;
              return `${x0 + 6 + amp * Math.sin(k * 0.32 - t * 1.4 + j * 2.1 + s) + k * (s ? -1.2 : 1.2) * (0.6 + 0.2 * j)},${y}`;
            });
            return <polyline key={j} points={pts.join(' ')} fill="none" stroke="url(#smoke)" strokeWidth={10 + j * 6} strokeLinecap="round" opacity={0.5 - j * 0.12} />;
          })}
        </g>
      </g>
    ))}
  </svg>
);

// marigold petal shower from ts (a god's arrival)
const PCOL = ['#f7a531', '#f4c542', '#e8582a', '#d43a3a'];
export const Petals = ({t, ts}) => {
  if (t < ts) return null;
  return (
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 46}, (_, i) => {
        const d = rnd(i + 500) * 2.2, u = t - ts - d;
        if (u < 0) return null;
        const y = -40 + u * (180 + 120 * rnd(i + 501)), x = rnd(i + 502) * W + 40 * Math.sin(u * 1.6 + i);
        if (y > FLOOR + 40) return null;
        const s = 0.7 + 0.6 * rnd(i + 503);
        return <ellipse key={i} cx="0" cy="0" rx={14 * s} ry={7 * s * Math.abs(Math.cos(u * 3 + i))} fill={PCOL[i % 4]} transform={`translate(${x} ${y}) rotate(${u * 140 + i * 37})`} opacity="0.92" />;
      })}
    </svg>
  );
};

export const Grade = () => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,176,96,0.22) 0%, rgba(255,150,80,0.10) 55%, rgba(110,50,130,0.18) 100%)', mixBlendMode: 'soft-light'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 48%, rgba(18,6,24,0.62) 100%)'}} />
  </>
);
