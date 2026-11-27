"use client";

import * as THREE from "three";
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, useTexture } from "@react-three/drei";

/**
 * A glowing antique globe. If `mapSrc` is given (an equirectangular 2:1 world
 * map image), it is wrapped around the sphere; otherwise an imaginary-world
 * parchment map is generated in code.
 */

/* ---------------- Procedural parchment map ---------------- */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

// Value noise that wraps horizontally, so the map has no seam around the globe
function makeNoise(gx: number, gy: number, seed: number) {
  const r = rng(seed);
  const grid = Array.from({ length: gx * gy }, () => r());
  const at = (i: number, j: number) => grid[(((j % gy) + gy) % gy) * gx + (((i % gx) + gx) % gx)];
  const s = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number) => {
    const i = Math.floor(x), j = Math.floor(y);
    const fx = s(x - i), fy = s(y - j);
    const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}

function makeParchmentMap() {
  const W = 1024, H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const img = g.createImageData(W, H);
  const n1 = makeNoise(8, 4, 11), n2 = makeNoise(16, 8, 29), n3 = makeNoise(48, 24, 5), n4 = makeNoise(128, 64, 17);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H;
      const lat = Math.abs(v - 0.5) * 2; // 0 at equator, 1 at poles
      let h = n1(u * 8, v * 4) * 0.5 + n2(u * 16, v * 8) * 0.28 + n3(u * 48, v * 24) * 0.14 + n4(u * 128, v * 64) * 0.08;
      h -= lat * lat * 0.25; // fewer continents near the poles
      const stain = n2(u * 16 + 3, v * 8 + 7);
      let R, G, B;
      if (h > 0.552) {
        // land: ochre to olive, greener inland
        const inland = Math.min(1, (h - 0.552) * 6);
        R = 200 - inland * 50; G = 168 - inland * 20; B = 110 - inland * 30;
      } else if (h > 0.544) {
        // thin coastline ink
        R = 80; G = 58; B = 38;
      } else {
        // sea: teal-tinted parchment, darker in deep water
        const deep = Math.min(1, (0.544 - h) * 5);
        R = 196 - deep * 70; G = 196 - deep * 50; B = 170 - deep * 20;
      }
      const k = 0.88 + stain * 0.16; // aged paper blotches
      const i = (y * W + x) * 4;
      img.data[i] = R * k;
      img.data[i + 1] = G * k;
      img.data[i + 2] = B * k;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);

  // Graticule (latitude / longitude lines)
  g.strokeStyle = "rgba(90,60,30,0.35)";
  g.lineWidth = 1;
  for (let lon = 0; lon <= 360; lon += 15) {
    const x = (lon / 360) * W;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * H;
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
  }
  g.strokeStyle = "rgba(150,40,40,0.5)"; // equator in red ink
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/* ---------------- Glow sprite ---------------- */
function makeGlow() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 40, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,214,140,0.9)");
  gr.addColorStop(0.45, "rgba(255,190,110,0.35)");
  gr.addColorStop(1, "rgba(255,170,90,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

/* ---------------- Globe ---------------- */
function GlobeMesh({ map, progress }: { map: THREE.Texture; progress: { current: number } }) {
  const spin = useRef<THREE.Group>(null);
  const bob = useRef<THREE.Group>(null);
  const glowTex = useMemo(() => makeGlow(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (spin.current) {
      // Gentle auto-spin plus extra spin driven by scroll
      const target = t * 0.15 + progress.current * Math.PI * 2;
      spin.current.rotation.y = THREE.MathUtils.lerp(spin.current.rotation.y, target, 1 - Math.exp(-4 * dt));
    }
    if (bob.current) bob.current.position.y = Math.sin(t * 0.9) * 0.05;
  });

  return (
    <group ref={bob}>
      <sprite scale={3.4}>
        <spriteMaterial map={glowTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <group rotation={[0.25, 0, -0.41]}>
        <group ref={spin}>
          <mesh>
            <sphereGeometry args={[1, 96, 96]} />
            <meshStandardMaterial map={map} roughness={0.55} metalness={0.05} emissive="#ffcf8a" emissiveIntensity={0.1} emissiveMap={map} />
          </mesh>
        </group>
        {/* brass meridian ring */}
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.08, 0.018, 16, 160]} />
          <meshStandardMaterial color="#c9a14a" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>
      <Sparkles count={40} scale={[3, 3, 3]} size={3} speed={0.4} color="#ffe2a8" />
    </group>
  );
}

function WithImageMap({ src, progress }: { src: string; progress: { current: number } }) {
  const tex = useTexture(src);
  const map = useMemo(() => {
    const t = tex.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }, [tex]);
  return <GlobeMesh map={map} progress={progress} />;
}

function WithParchment({ progress }: { progress: { current: number } }) {
  const map = useMemo(() => makeParchmentMap(), []);
  return <GlobeMesh map={map} progress={progress} />;
}

export default function GlobeCanvas({ mapSrc, progress }: { mapSrc: string | null; progress: { current: number } }) {
  return (
    <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 5.2], fov: 30 }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-3, 3, 4]} intensity={1.7} color="#ffe6c2" />
      <pointLight position={[2, -1, 3]} intensity={6} color="#ffb36b" />
      <Suspense fallback={null}>
        {mapSrc ? <WithImageMap src={mapSrc} progress={progress} /> : <WithParchment progress={progress} />}
      </Suspense>
    </Canvas>
  );
}
