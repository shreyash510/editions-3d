"use client";

import { useEffect, useState } from "react";
import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* Corner points measured on public/figures/scene-5.png (TL, TR, BR, BL). */
const IMG = { src: "/figures/scene-5.png", w: 1672, h: 941 };
const BOARD: Pt[] = [[1148, 331], [1527, 258], [1530, 480], [1150, 508]];
const W = 1000;
const H = 540;

/* ------------------------------------------------------------------ */
/* Ad slides — edit freely. Each fills the whole billboard.            */
/* ------------------------------------------------------------------ */
function SlideBrand() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-hot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/figures/figures.png" alt="" className="absolute -bottom-6 left-1/2 w-[105%] max-w-none -translate-x-1/2" />
      <div className="absolute top-8 left-10 font-serif text-[120px] leading-[0.85] text-cream italic drop-shadow">
        Dreamscape
      </div>
      <div className="absolute top-10 right-10 rounded-full bg-cream px-5 py-2 text-2xl font-semibold text-ink">
        Edition &rsquo;26
      </div>
    </div>
  );
}

function SlideNight() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a1429]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/figures/scene-2.png" alt="" className="absolute right-[-8%] bottom-0 h-[115%] max-w-none" />
      <div className="absolute top-12 left-10 font-serif text-[110px] leading-[0.9] text-[#ffd27a]">
        After
        <br />
        <em>Hours</em>
      </div>
      <div className="absolute bottom-10 left-10 text-2xl text-cream/80">Now showing ✦</div>
    </div>
  );
}

function SlideScroll() {
  const text = "SCROLL ON · DREAMSCAPE · EDITION '26 · ";
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-cream text-ink">
      <div className="px-10 pt-10 font-serif text-[150px] leading-[0.85]">
        Scroll <em className="text-hot">on</em>
        <span className="ml-4 inline-block animate-bounce">↓</span>
      </div>
      <div className="overflow-hidden bg-ink py-4 text-3xl font-semibold tracking-widest text-cream">
        <div className="marquee flex w-max whitespace-nowrap">
          <span>{text.repeat(4)}</span>
          <span>{text.repeat(4)}</span>
        </div>
      </div>
    </div>
  );
}

const SLIDES = [SlideBrand, SlideNight, SlideScroll];

function Billboard({ active }: { active: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 3600);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className="relative h-full w-full bg-[#e9e2d6]">
      {SLIDES.map((Slide, k) => (
        <div
          key={k}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: active && k === i ? 1 : 0 }}
        >
          <Slide />
        </div>
      ))}
      {/* Sunset light + slight paint texture so the ad sits in the painting */}
      <div
        className="pointer-events-none absolute inset-0 mix-blend-multiply"
        style={{ background: "linear-gradient(100deg, rgba(255,190,120,0.35), rgba(255,240,220,0.05) 55%, rgba(120,90,140,0.25))" }}
      />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(40,20,10,0.45)]" />
    </div>
  );
}

export default function BillboardScene() {
  return (
    <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="A classical lakeside landscape with a modern billboard">
      {(active) => (
        <OnQuad quad={BOARD} w={W} h={H} className="overflow-hidden">
          <Billboard active={active} />
        </OnQuad>
      )}
    </PaintingStage>
  );
}
