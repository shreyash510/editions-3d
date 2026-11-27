"use client";

import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* Measured on public/figures/scene-9.png (image pixels). */
const IMG = { src: "/figures/scene-9.png", w: 1672, h: 941 };
const LID: Pt[] = [[394, 513], [726, 514], [744, 689], [398, 688]]; // TL, TR, BR, BL (BL hidden by his hand)
const SKY = { x: 525, y: 0, w: 710, h: 215 }; // open night sky between the arcades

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
  x: r2() < 0.5 ? 40 + r2() * 360 : 1250 + r2() * 380, // among the orange trees on both sides
  y: 260 + r2() * 420,
  d: (r2() * 6).toFixed(2),
  t: (5 + r2() * 5).toFixed(2),
}));

/** Embossed monogram on the laptop lid, softly glowing. */
function LidLogo() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="lid-glow absolute size-[150px] rounded-full bg-[radial-gradient(circle,rgba(255,235,200,0.55),transparent_70%)]" />
      <svg viewBox="0 0 100 100" className="relative size-[86px]">
        <defs>
          <linearGradient id="emboss" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#d8d4cc" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="44" fill="none" stroke="url(#emboss)" strokeWidth="3" />
        <text x="50" y="66" textAnchor="middle" fontFamily="var(--font-instrument-serif), serif" fontStyle="italic" fontSize="52" fill="url(#emboss)">
          D
        </text>
      </svg>
    </div>
  );
}

export default function CourtyardScene() {
  return (
    <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="Two Renaissance figures talking on a marble bench, one holding a laptop">
      {() => (
        <>
          {/* Stars + shooting star, only inside the open sky */}
          <div className="absolute overflow-hidden mix-blend-screen" style={{ left: SKY.x, top: SKY.y, width: SKY.w, height: SKY.h }}>
            {STARS.map((st, i) => (
              <span
                key={i}
                className="twinkle absolute rounded-full bg-[#fff3dc]"
                style={{ left: st.x, top: st.y, width: st.s, height: st.s, animationDelay: `-${st.d}s` }}
              />
            ))}
            <span className="shooting-star absolute top-6 left-[60%] h-[2px] w-[140px] rounded-full bg-gradient-to-l from-white to-transparent" />
          </div>

          {/* Fireflies among the orange trees */}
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
