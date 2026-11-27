"use client";

import * as THREE from "three";
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Sparkles,
  MeshDistortMaterial,
  useGLTF,
  useTexture,
} from "@react-three/drei";
import { scrollState } from "@/lib/scroll";
import { ENV_MAP, FIGURES, NIGHT, PROPS, type ModelSlot } from "@/config/models";

type Vec3 = [number, number, number];

const damp = (current: number, target: number, delta: number, speed = 4) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-speed * delta));

/* ------------------------------------------------------------------ */
/* Choreography: how far apart the figures are (scene units), driven   */
/* by scroll position measured in viewport heights.                    */
/* ------------------------------------------------------------------ */
const GAP_KEYS: [vh: number, gap: number][] = [
  [0.0, 2.6], // hero: apart, framing the title card
  [0.9, 0.0], // intro strip: fingertips touch
  [1.6, 0.0], //   ...hold the touch
  [2.6, 7.5], // chapters: drift out past the screen edges (only a peek remains)
];

function gapFor(vh: number, progress: number) {
  let gap = GAP_KEYS[GAP_KEYS.length - 1][1];
  for (let i = 0; i < GAP_KEYS.length - 1; i++) {
    const [v0, g0] = GAP_KEYS[i];
    const [v1, g1] = GAP_KEYS[i + 1];
    if (vh <= v1) {
      gap = THREE.MathUtils.lerp(g0, g1, THREE.MathUtils.smoothstep(vh, v0, v1));
      break;
    }
  }
  // Finale: reunite at the bottom of the page
  return THREE.MathUtils.lerp(gap, 0, THREE.MathUtils.smoothstep(progress, 0.88, 1));
}

/* ------------------------------------------------------------------ */
/* Painted cut-out figures (2.5D): one PNG split into two layers.      */
/* ------------------------------------------------------------------ */
const W = FIGURES.sceneWidth;
const H = W * (FIGURES.pixelHeight / FIGURES.pixelWidth);
const SPLIT = FIGURES.splitX / FIGURES.pixelWidth; // 0..1
const SPLIT_X = -W / 2 + SPLIT * W; // scene x of the fingertip gap
const TOUCH_Y = (0.5 - FIGURES.touchY) * H;

const shared = { gap: GAP_KEYS[0][1] }; // current (smoothed) gap, read by both halves

/* ------------------------------------------------------------------ */
/* Touch magic: when the fingertips meet, a pulsing lime-gold core,    */
/* light rings rippling outward and two layers of sparkles.            */
/* ------------------------------------------------------------------ */
function radialTexture(stops: [number, string][]) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const RINGS = 3;

function TouchMagic() {
  const core = useRef<THREE.Sprite>(null);
  const halo = useRef<THREE.Sprite>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const coreTex = useMemo(
    () => radialTexture([[0, "rgba(255,255,255,1)"], [0.18, "rgba(240,255,190,0.95)"], [0.45, "rgba(180,255,0,0.35)"], [1, "rgba(180,255,0,0)"]]),
    [],
  );
  const haloTex = useMemo(
    () => radialTexture([[0, "rgba(255,226,160,0.55)"], [0.5, "rgba(255,200,120,0.18)"], [1, "rgba(255,190,110,0)"]]),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 3.2) * 0.12 + Math.sin(t * 7.7) * 0.04; // heartbeat-ish flicker
    core.current?.scale.setScalar(0.55 * pulse);
    halo.current?.scale.setScalar(2.4 + Math.sin(t * 1.3) * 0.2);
    rings.current.forEach((m, i) => {
      if (!m) return;
      const p = (t * 0.45 + i / RINGS) % 1; // 0..1, staggered
      m.scale.setScalar(0.1 + p * 1.6);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.55;
    });
  });

  return (
    <>
      <sprite ref={halo}>
        <spriteMaterial map={haloTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <sprite ref={core}>
        <spriteMaterial map={coreTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {Array.from({ length: RINGS }, (_, i) => (
        <mesh key={i} ref={(m) => { rings.current[i] = m; }}>
          <ringGeometry args={[0.48, 0.5, 96]} />
          <meshBasicMaterial color="#d9ff80" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      <Sparkles count={90} scale={[1.6, 1.1, 0.6]} size={3.5} speed={1.1} color="#fff6d8" />
      <Sparkles count={36} scale={[2.4, 1.6, 0.8]} size={6} speed={0.6} color="#B4FF00" />
    </>
  );
}

function Cutouts() {
  const base = useTexture(FIGURES.src);

  const [leftTex, rightTex] = useMemo(() => {
    // Two clones of the same image, each cropped (via UV repeat/offset) to one half.
    const half = (repeat: number, offset: number) => {
      const t = base.clone();
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.repeat.set(repeat, 1);
      t.offset.set(offset, 0);
      t.needsUpdate = true;
      return t;
    };
    return [half(SPLIT, 0), half(1 - SPLIT, SPLIT)];
  }, [base]);

  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const burst = useRef<THREE.Group>(null);

  const leftW = SPLIT * W;
  const rightW = (1 - SPLIT) * W;
  const leftHome = -W / 2 + leftW / 2;
  const rightHome = SPLIT_X + rightW / 2;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { vh, progress } = scrollState;
    // During the night section, push the hero figures fully off-screen.
    shared.gap = damp(shared.gap, gapFor(vh, progress) + scrollState.night * 6, delta, 3);
    const g = shared.gap / 2;
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (left.current) {
      const o = left.current;
      o.position.x = leftHome - g;
      o.position.y = Math.sin(t * 0.7) * 0.07;
      o.rotation.z = Math.sin(t * 0.5) * 0.015 + g * 0.03;
      o.rotation.y = px * 0.12; // parallax tilt toward the cursor
      o.rotation.x = -py * 0.06;
    }
    if (right.current) {
      const o = right.current;
      o.position.x = rightHome + g;
      o.position.y = Math.sin(t * 0.7 + 1.7) * 0.07;
      o.rotation.z = Math.sin(t * 0.5 + 1) * 0.015 - g * 0.03;
      o.rotation.y = px * 0.12;
      o.rotation.x = -py * 0.06;
    }
    // Sparkle burst grows as fingertips meet
    if (burst.current) {
      const touch = 1 - THREE.MathUtils.smoothstep(shared.gap, 0.05, 0.6);
      burst.current.scale.setScalar(damp(burst.current.scale.x, touch, delta, 6) || 0.0001);
      burst.current.position.y = TOUCH_Y + Math.sin(t * 0.7 + 0.85) * 0.07;
    }
  });

  const mat = (map: THREE.Texture) => (
    <meshBasicMaterial map={map} transparent alphaTest={0.02} toneMapped={false} side={THREE.DoubleSide} />
  );

  return (
    <group position={[0, 0.15, 0]}>
      <group ref={left} position={[leftHome - GAP_KEYS[0][1] / 2, 0, 0.15]}>
        <mesh>
          <planeGeometry args={[leftW, H]} />
          {mat(leftTex)}
        </mesh>
      </group>
      <group ref={right} position={[rightHome + GAP_KEYS[0][1] / 2, 0, -0.15]}>
        <mesh>
          <planeGeometry args={[rightW, H]} />
          {mat(rightTex)}
        </mesh>
      </group>
      <group ref={burst} position={[SPLIT_X, TOUCH_Y, 0.3]} scale={0.0001}>
        <TouchMagic />
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Night sky: dark backdrop + painted-looking nebula + twinkling stars, */
/* all generated in code. Fades with scrollState.night.                */
/* ------------------------------------------------------------------ */

// Small seeded random generator so star positions are stable between renders.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function NightSky() {
  const root = useRef<THREE.Group>(null);
  const sky = useRef<THREE.MeshBasicMaterial>(null);
  const nebula = useRef<THREE.MeshBasicMaterial>(null);
  const stars = useRef<THREE.PointsMaterial>(null);
  const twinkles = useRef<THREE.Group>(null);
  const n = useRef(0);

  const nebulaTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    const blob = (x: number, y: number, r: number, color: string) => {
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, color);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, 512, 512);
    };
    blob(290, 300, 230, "rgba(40,110,120,0.55)"); // teal haze
    blob(170, 190, 190, "rgba(70,60,150,0.45)"); // violet haze
    blob(360, 330, 110, "rgba(235,160,95,0.35)"); // warm core
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  const starGeo = useMemo(() => {
    const rand = rng(7);
    const count = 2600;
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (rand() - 0.5) * 90;
      p[i * 3 + 1] = (rand() - 0.5) * 50;
      p[i * 3 + 2] = -20 - rand() * 20;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    n.current = damp(n.current, scrollState.night, delta, 3);
    const v = n.current;
    if (root.current) root.current.visible = v > 0.002;
    if (sky.current) sky.current.opacity = v * 0.94;
    if (nebula.current) nebula.current.opacity = v;
    if (stars.current) {
      stars.current.opacity = v;
      stars.current.size = 0.11 + Math.sin(state.clock.elapsedTime * 2) * 0.015;
    }
    if (twinkles.current) twinkles.current.scale.setScalar(Math.max(v, 0.0001));
  });

  return (
    <group ref={root} visible={false}>
      <mesh position={[0, 0, -45]} renderOrder={-3}>
        <planeGeometry args={[160, 80]} />
        <meshBasicMaterial ref={sky} color="#0a1429" transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh position={[-2, 1, -40]} renderOrder={-2}>
        <planeGeometry args={[60, 40]} />
        <meshBasicMaterial
          ref={nebula}
          map={nebulaTex}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <points geometry={starGeo} renderOrder={-1}>
        <pointsMaterial ref={stars} color="#ffeccc" size={0.11} transparent opacity={0} depthWrite={false} />
      </points>
      <group ref={twinkles} position={[0, 1, -12]}>
        <Sparkles count={70} scale={[22, 11, 4]} size={7} speed={0.25} color="#ffd9a0" />
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Night character: a painted cut-out that slides in from the right.   */
/* ------------------------------------------------------------------ */
const NW = NIGHT.sceneWidth;
const NH = NW * (NIGHT.pixelHeight / NIGHT.pixelWidth);

function NightCharacter() {
  const base = useTexture(NIGHT.src);
  const map = useMemo(() => {
    const t = base.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }, [base]);

  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const glow = useRef<THREE.Group>(null);
  const n = useRef(0);

  useFrame((state, delta) => {
    n.current = damp(n.current, scrollState.night, delta, 3);
    const v = n.current;
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (g) {
      g.visible = v > 0.002;
      g.position.x = 1.0 + (1 - v) * 5; // slide in from the right
      g.position.y = -0.3 + Math.sin(t * 0.6) * 0.04;
      g.rotation.y = state.pointer.x * 0.1 - (1 - v) * 0.4;
      g.rotation.x = -state.pointer.y * 0.05;
    }
    if (mat.current) mat.current.opacity = v;
    if (glow.current) glow.current.scale.setScalar(Math.max(v, 0.0001));
  });

  return (
    <group ref={group} visible={false}>
      <mesh renderOrder={1}>
        <planeGeometry args={[NW, NH]} />
        <meshBasicMaterial ref={mat} map={map} transparent opacity={0} alphaTest={0.02} toneMapped={false} />
      </mesh>
      <group ref={glow} position={[-NW / 2 + NIGHT.glow.x * NW, NH / 2 - NIGHT.glow.y * NH, 0.3]}>
        <Sparkles count={30} scale={[1.4, 1.4, 0.6]} size={5} speed={0.6} color="#ffd27a" />
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Small 3D props drifting around with scroll parallax.                */
/* ------------------------------------------------------------------ */
function GLBModel({ url, height, mirror }: { url: string; height: number; mirror?: boolean }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const obj = scene.clone(true);
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = height / (size.y || 1);
    obj.position.sub(center).multiplyScalar(s);
    obj.scale.setScalar(s);
    const wrapper = new THREE.Group();
    wrapper.add(obj);
    if (mirror) wrapper.scale.x = -1;
    return wrapper;
  }, [scene, height, mirror]);
  return <primitive object={model} />;
}

function Model({ slot }: { slot: ModelSlot }) {
  if (!slot.url) {
    return (
      <mesh scale={slot.height / 2}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial color="#ff2d95" distort={0.4} speed={1.6} roughness={0.15} />
      </mesh>
    );
  }
  return <GLBModel url={slot.url} height={slot.height} mirror={slot.mirror} />;
}

const PROP_LAYOUT: { pos: Vec3; spin: number; depth: number }[] = [
  { pos: [-1.2, -2.0, 1.4], spin: 0.5, depth: 1.4 },
  { pos: [2.6, 2.1, -0.8], spin: -0.35, depth: 0.8 },
];

function Prop({ slot, index }: { slot: ModelSlot; index: number }) {
  const ref = useRef<THREE.Group>(null);
  const { pos, spin, depth } = PROP_LAYOUT[index % PROP_LAYOUT.length];

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = pos[1] + scrollState.progress * depth * 4 + Math.sin(t * 0.8 + index) * 0.12;
    g.position.y = damp(g.position.y, targetY, delta, 3);
    g.rotation.y += spin * delta;
    g.rotation.z = Math.sin(t * 0.5 + index) * 0.25;
  });

  return (
    <group ref={ref} position={pos}>
      <Model slot={slot} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Camera: gentle push-in on the hero, slow descent, mouse parallax.   */
/* ------------------------------------------------------------------ */
const camTarget = new THREE.Vector3();

function CameraRig() {
  useFrame((state, delta) => {
    const { hero } = scrollState;
    camTarget.set(state.pointer.x * 0.35, state.pointer.y * 0.2, 9 - hero * 0.8);
    state.camera.position.lerp(camTarget, 1 - Math.exp(-3 * delta));
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 9], fov: 35 }}
      // Canvas sits behind the page; listen to pointer on the whole body.
      eventSource={document.body}
      eventPrefix="client"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    >
      <hemisphereLight args={["#ffe9d6", "#2a1b3d", 0.7]} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#fff1dc" />
      <Suspense fallback={null}>
        <Environment files={ENV_MAP} environmentIntensity={0.7} />
        <NightSky />
        <Cutouts />
        <NightCharacter />
        {PROPS.map((slot, i) => (
          <Prop key={i} slot={slot} index={i} />
        ))}
        <Sparkles count={160} scale={[14, 9, 6]} size={2.5} speed={0.3} color="#fff4e0" />
      </Suspense>
      <CameraRig />
    </Canvas>
  );
}
