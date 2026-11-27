"use client";

import { useEffect, useRef } from "react";
import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* Card corners measured on public/figures/scene-6.png (TL, TR, BR, BL). */
const CARD: Pt[] = [[356, 225], [558, 207], [566, 334], [364, 352]]; // whole lime card; his hand covers the lower-left (clipped below)

/* ------------------------------------------------------------------ */
/* Foreground leaves (drawn in code). Each: x%, bottom%, size, rotate. */
/* ------------------------------------------------------------------ */
// Kept to the bottom corners and side edges so the sitter and his card stay clear.
const LEAVES: [number, number, number, number][] = [
  [-3, -8, 13, 25], [5, -10, 11, -10], [12, -12, 9, 40], [-2, 10, 10, 75], [1, 26, 8, 115],
  [20, -14, 8, -25], [74, -14, 9, 30], [83, -10, 12, -5], [92, -8, 12, -45], [95, 14, 9, -100],
  [89, 28, 7, -130], [-1, 40, 7, 140],
];

function Leaf({ size, rotate, shade }: { size: number; rotate: number; shade: number }) {
  // Darker, softer, slightly blurred silhouettes read as out-of-focus foreground foliage
  const top = ["#3a4630", "#2f3a28", "#45523a"][shade % 3];
  return (
    <svg
      viewBox="0 0 100 160"
      style={{ width: `${size}vw`, transform: `rotate(${rotate}deg)`, filter: "blur(1.2px)" }}
      className="drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
    >
      <defs>
        <linearGradient id={`leafg${shade}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor="#141a12" />
        </linearGradient>
      </defs>
      <path d="M50 158 C24 124 6 86 12 46 C18 16 38 4 50 0 C62 4 82 16 88 46 C94 86 76 124 50 158 Z" fill={`url(#leafg${shade})`} />
      <path d="M50 150 L50 10 M50 44 L32 32 M50 66 L30 56 M50 88 L32 82 M50 44 L68 32 M50 66 L70 56 M50 88 L68 82" stroke="#6f7c58" strokeOpacity="0.35" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

export default function MembersScene() {
  const section = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const man = useRef<HTMLDivElement>(null);
  const leaves = useRef<HTMLDivElement>(null);

  // Parallax: each layer moves at its own speed as you scroll through
  useEffect(() => {
    const update = () => {
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))); // 0..1 while pinned
      if (bg.current) bg.current.style.transform = `translateY(${p * -4}%) scale(${1.15 - p * 0.05})`;
      if (man.current) man.current.style.transform = `translateY(${(1 - p) * 18}%) scale(${0.95 + p * 0.08})`;
      if (leaves.current) leaves.current.style.transform = `translateY(${(0.5 - p) * 40}%) scale(${1 + p * 0.15})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={section} id="members" className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Layer 0 — painted gym still life (dumbbells, kettlebells, bench), slowest */}
        <div ref={bg} className="depth-back absolute inset-[-3%] will-change-transform">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/bg/gym-still-life.png" alt="" className="h-full w-full object-cover object-[50%_60%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1b1424]/35 via-[#1b1424]/15 to-[#1b1424]/70" />
        </div>

        {/* Layer 1 — the figure, rises into view */}
        <div ref={man} className="absolute inset-x-0 bottom-0 mx-auto w-[min(100%,140vh)] will-change-transform">
          <PaintingStage src="/figures/scene-6.png" width={1671} height={941} alt="A Greek athlete in a laurel wreath holding up a lime membership card">
            {() => (
              <OnQuad quad={CARD} w={400} h={250} className="overflow-hidden rounded-[14px] mix-blend-screen">
                {/* keep the sheen off his thumb and fingers */}
                <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 45% 100%, 0 55%)" }}>
                  <div className="card-sheen absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                </div>
              </OnQuad>
            )}
          </PaintingStage>
        </div>

        {/* Layer 2 — leaves in front, fastest */}
        <div ref={leaves} className="depth-3 pointer-events-none absolute inset-0 will-change-transform">
          {LEAVES.map(([x, b, s, rot], i) => (
            <div key={i} className="absolute" style={{ left: `${x}%`, bottom: `${b}%` }}>
              <Leaf size={s} rotate={rot} shade={i} />
            </div>
          ))}
        </div>

        {/* Text */}
        <div className="absolute top-24 left-5 max-w-sm md:left-12">
          <span className="font-serif text-5xl text-[#B4FF00]">✧</span>
          <h2 className="mt-1 font-serif text-6xl leading-none md:text-8xl">
            Members <em>Only</em>
          </h2>
          <p className="mt-4 text-base opacity-90">
            Three layers moving at three speeds: the gym floor behind, the sitter in the middle, the leaves rushing past in
            front. And yes, the card shines.
          </p>
        </div>
      </div>
    </div>
  );
}
