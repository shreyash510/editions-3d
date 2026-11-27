"use client";

import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* Measured on public/figures/scene-9.png (image pixels). */
const IMG = { src: "/figures/scene-9.png", w: 1672, h: 941 };
const LID: Pt[] = [[795, 516], [1047, 523], [1027, 697], [725, 699]]; // TL, TR, BR, BL (BR partly behind his hand)
const SKY = { x: 1000, y: 0, w: 400, h: 180 }; // open night sky above the right-hand arcade

/* Deterministic pseudo-random helpers (same output on server and client). */
function seq(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}
const r1 = seq(19);
const STARS = Array.from({ length: 60 }, () => ({
  x: r1() * SKY.w,
  y: r1() * SKY.h * 0.9,
  s: r1() < 0.15 ? 3 : 1.6,
  d: (r1() * 3).toFixed(2),
}));
const r2 = seq(77);
const FIREFLIES = Array.from({ length: 16 }, () => ({
  x: r2() < 0.6 ? 40 + r2() * 420 : 1470 + r2() * 180, // lemon trees and dumbbell rack (left), far arcade (right)
  y: 230 + r2() * 300,
  d: (r2() * 6).toFixed(2),
  t: (5 + r2() * 5).toFixed(2),
}));

/** Strakly wordmark on the laptop lid, softly glowing lime. */
function LidLogo() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="lid-glow absolute h-[150px] w-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(200,255,90,0.5),transparent)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/strakly-logo-light.png" alt="" className="relative w-[220px] opacity-90 drop-shadow-[0_0_10px_rgba(180,255,0,0.6)]" />
    </div>
  );
}

export default function CourtyardScene() {
  return (
    <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="A personal trainer with a laptop talking to his client on a marble bench at night">
      {() => (
        <>
          {/* Stars + shooting star, only inside the open sky */}
          <div className="absolute overflow-hidden mix-blend-screen" style={{ left: SKY.x, top: SKY.y, width: SKY.w, height: SKY.h, clipPath: "polygon(0 30%, 0 0, 100% 0, 100% 100%, 22% 100%)" /* roofline cuts the bottom-left */ }}>
            {STARS.map((st, i) => (
              <span
                key={i}
                className="twinkle absolute rounded-full bg-[#fff3dc]"
                style={{ left: st.x, top: st.y, width: st.s, height: st.s, animationDelay: `-${st.d}s` }}
              />
            ))}
            <span className="shooting-star absolute top-6 left-[45%] h-[2px] w-[120px] rounded-full bg-gradient-to-l from-white to-transparent" />
          </div>

          {/* Fireflies by the lemon trees and the far arcade */}
          {FIREFLIES.map((f, i) => (
            <span
              key={i}
              className={`firefly absolute size-[7px] rounded-full bg-[#ffe9a8] shadow-[0_0_14px_5px_rgba(255,220,130,0.65)] ${i % 2 ? "depth-2" : "depth-3"}`}
              style={{ left: f.x, top: f.y, animationDelay: `-${f.d}s`, animationDuration: `${f.t}s` }}
            />
          ))}

          {/* Logo on the laptop lid */}
          <OnQuad quad={LID} w={400} h={210}>
            <LidLogo />
          </OnQuad>
        </>
      )}
    </PaintingStage>
  );
}
