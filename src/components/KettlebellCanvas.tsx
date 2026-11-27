"use client";

import * as THREE from "three";
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, useTexture } from "@react-three/drei";

/**
 * A cast-iron kettlebell built from primitives (no model file): a slightly
 * squashed sphere body, flat base, arched handle, a Strakly-lime band and the
 * Strakly wordmark on the front. It floats, glows and turns with scroll.
 */

const LIME = "#B4FF00";
const IRON = "#1d1d1f";

/* ---------------- Glow sprite ---------------- */
function makeGlow() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 40, 128, 128, 128);
  gr.addColorStop(0, "rgba(214,255,140,0.55)");
  gr.addColorStop(0.45, "rgba(255,210,130,0.25)");
  gr.addColorStop(1, "rgba(255,170,90,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

/* ---------------- Logo on a curved patch of the body ---------------- */
// Logo is 1600×383 (≈4.2:1). Patch: 1.2 rad wide × 0.29 rad tall, centred on +z.
const LOGO_PHI = 1.2;
const LOGO_THETA = 0.29;

function LogoDecal() {
  const tex = useTexture("/brand/strakly-logo-light.png");
  const map = useMemo(() => {
    const t = tex.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }, [tex]);
  return (
    <mesh>
      <sphereGeometry
        args={[1.004, 64, 16, Math.PI / 2 - LOGO_PHI / 2, LOGO_PHI, Math.PI / 2 - LOGO_THETA / 2 + 0.05, LOGO_THETA]}
      />
      <meshStandardMaterial map={map} transparent depthWrite={false} roughness={0.5} metalness={0.2} />
    </mesh>
  );
}

/* ---------------- Kettlebell ---------------- */
function Kettlebell({ progress }: { progress: { current: number } }) {
  const spin = useRef<THREE.Group>(null);
  const bob = useRef<THREE.Group>(null);
  const glowTex = useMemo(() => makeGlow(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (spin.current) {
      // Gentle sway plus a half turn driven by scroll, so the logo faces you mid-section
      const target = Math.sin(t * 0.4) * 0.35 + (progress.current - 0.5) * Math.PI;
      spin.current.rotation.y = THREE.MathUtils.lerp(spin.current.rotation.y, target, 1 - Math.exp(-4 * dt));
    }
    if (bob.current) bob.current.position.y = -0.12 + Math.sin(t * 0.9) * 0.05;
  });

  const iron = <meshStandardMaterial color={IRON} metalness={0.35} roughness={0.42} />;

  return (
    <group ref={bob}>
      <sprite scale={3.6}>
        <spriteMaterial map={glowTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <group rotation={[0.12, 0, -0.06]} scale={0.88}>
        <group ref={spin}>
          {/* body */}
          <mesh scale={[1, 0.94, 1]}>
            <sphereGeometry args={[1, 96, 96]} />
            {iron}
          </mesh>
          {/* flat base */}
          <mesh position={[0, -0.9, 0]}>
            <cylinderGeometry args={[0.52, 0.52, 0.1, 64]} />
            {iron}
          </mesh>
          {/* arched handle: half torus standing on the shoulders */}
          <mesh position={[0, 0.72, 0]}>
            <torusGeometry args={[0.62, 0.12, 32, 96, Math.PI]} />
            {iron}
          </mesh>
          {/* lime bands where the handle meets the body */}
          {[-0.62, 0.62].map((x) => (
            <mesh key={x} position={[x, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.135, 0.035, 16, 48]} />
              <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0.35} roughness={0.4} />
            </mesh>
          ))}
          <Suspense fallback={null}>
            <LogoDecal />
          </Suspense>
        </group>
      </group>
      <Sparkles count={36} scale={[3, 3, 3]} size={3} speed={0.4} color="#e6ffb0" />
    </group>
  );
}

export default function KettlebellCanvas({ progress }: { progress: { current: number } }) {
  return (
    <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 5.2], fov: 30 }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[-3, 3, 4]} intensity={2.2} color="#ffe6c2" />
      <pointLight position={[2, -1, 3]} intensity={6} color="#ffb36b" />
      <pointLight position={[0, 2.5, -2]} intensity={4} color="#d8ff9a" />
      <Kettlebell progress={progress} />
    </Canvas>
  );
}
