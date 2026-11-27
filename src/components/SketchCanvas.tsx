"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

/**
 * A da Vinci-style study of a dumbbell in real-time 3D: bar, plates and
 * collars plus two orbit rings, all drawn as sepia "ink" lines.
 * Each shape is stroked twice with a tiny offset so it looks hand-drawn.
 */
const INK = "#7a2e12";

function edges(geo: THREE.BufferGeometry) {
  return new THREE.EdgesGeometry(geo, 1);
}

/** A cylinder lying along the x axis at `x`, as ink edges (few segments = visible facets). */
function xCylinder(radius: number, length: number, x: number, segments = 14) {
  const g = new THREE.CylinderGeometry(radius, radius, length, segments);
  g.rotateZ(Math.PI / 2);
  g.translate(x, 0, 0);
  return edges(g);
}

/** Bar, two big plates and one small plate per side, and collars. */
function dumbbellParts() {
  const parts = [xCylinder(0.07, 2.1, 0, 10)]; // bar
  for (const s of [-1, 1]) {
    parts.push(xCylinder(0.46, 0.12, s * 0.5)); // inner plate
    parts.push(xCylinder(0.46, 0.12, s * 0.64)); // second plate
    parts.push(xCylinder(0.32, 0.1, s * 0.77)); // small plate
    parts.push(xCylinder(0.11, 0.08, s * 0.88, 10)); // collar
  }
  return parts;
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
      dumbbell: dumbbellParts(),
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
      inner.current.rotation.x = -t * 0.5; // the dumbbell rolls about its bar
      inner.current.rotation.z = Math.sin(t * 0.6) * 0.25;
    }
  });

  return (
    <group ref={root}>
      <group ref={inner}>
        {geos.dumbbell.map((g, i) => (
          <Sketchy key={i} geometry={g} opacity={i === 0 ? 0.6 : 0.85} />
        ))}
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
