"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

/**
 * A da Vinci-style geometry study in real-time 3D: a dodecahedron with an
 * icosahedron inside and three orbit rings, all drawn as sepia "ink" lines.
 * Each shape is stroked twice with a tiny offset so it looks hand-drawn.
 */
const INK = "#7a2e12";

function edges(geo: THREE.BufferGeometry) {
  return new THREE.EdgesGeometry(geo, 1);
}

function ring(radius: number, segments = 96) {
  const pts = Array.from({ length: segments + 1 }, (_, i) => {
    const a = (i / segments) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0);
  });
  return new THREE.BufferGeometry().setFromPoints(pts);
}

/** Two slightly offset copies of the same lines = sketchy double stroke. */
function Sketchy({ geometry, opacity = 0.85, loop = false }: { geometry: THREE.BufferGeometry; opacity?: number; loop?: boolean }) {
  const Line = loop ? "lineLoop" : "lineSegments";
  return (
    <>
      <Line geometry={geometry}>
        <lineBasicMaterial color={INK} transparent opacity={opacity} />
      </Line>
      <group scale={1.012} rotation={[0.012, -0.01, 0.008]}>
        <Line geometry={geometry}>
          <lineBasicMaterial color={INK} transparent opacity={opacity * 0.45} />
        </Line>
      </group>
    </>
  );
}

function Study({ progress }: { progress: { current: number } }) {
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  const geos = useMemo(
    () => ({
      outer: edges(new THREE.DodecahedronGeometry(1.05)),
      inner: edges(new THREE.IcosahedronGeometry(0.62)),
      core: edges(new THREE.OctahedronGeometry(0.28)),
      ringA: ring(1.35),
      ringB: ring(1.2),
    }),
    [],
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const p = progress.current;
    if (root.current) {
      const targetY = t * 0.25 + p * Math.PI * 1.5;
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetY, 1 - Math.exp(-4 * dt));
      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, 0.35 - state.pointer.y * 0.4, 1 - Math.exp(-3 * dt));
      root.current.rotation.z = THREE.MathUtils.lerp(root.current.rotation.z, state.pointer.x * 0.3, 1 - Math.exp(-3 * dt));
      root.current.position.y = Math.sin(t * 0.8) * 0.06;
    }
    if (inner.current) {
      inner.current.rotation.x = -t * 0.4;
      inner.current.rotation.z = t * 0.3;
    }
  });

  return (
    <group ref={root}>
      <Sketchy geometry={geos.outer} />
      <group ref={inner}>
        <Sketchy geometry={geos.inner} opacity={0.7} />
        <Sketchy geometry={geos.core} opacity={0.6} />
      </group>
      <group rotation={[Math.PI / 2.4, 0, 0]}>
        <Sketchy geometry={geos.ringA} opacity={0.5} loop />
      </group>
      <group rotation={[0, Math.PI / 2, Math.PI / 5]}>
        <Sketchy geometry={geos.ringB} opacity={0.4} loop />
      </group>
    </group>
  );
}

export default function SketchCanvas({ progress }: { progress: { current: number } }) {
  return (
    <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 4.4], fov: 35 }} eventSource={document.body} eventPrefix="client">
      <Study progress={progress} />
    </Canvas>
  );
}
