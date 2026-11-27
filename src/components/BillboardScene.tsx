"use client";

import { useEffect, useState } from "react";
import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* Corner points measured on public/figures/scene-5.png (TL, TR, BR, BL). */
const IMG = { src: "/figures/scene-5.png", w: 1672, h: 941 };
const BOARD: Pt[] = [[1048, 180], [1565, 51], [1570, 411], [1048, 449]];
const W = 1000;
const H = 600; // matches the painted panel (about 5:3)

/* ------------------------------------------------------------------ */
/* Ad slides: Strakly campaign. Each fills the whole billboard.        */
/* ------------------------------------------------------------------ */
function SlideBrand() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a0a0a]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/figures/figures.png" alt="" className="absolute -bottom-10 left-1/2 w-[110%] max-w-none -translate-x-1/2 opacity-90" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/strakly-logo-light.png" alt="Strakly" className="absolute top-10 left-10 h-[86px] w-auto" />
      <div className="absolute top-14 right-10 rounded-full bg-[#B4FF00] px-5 py-2 text-2xl font-bold text-[#0a0a0a]">
        strakly.com
      </div>
    </div>
  );
}

function SlideTrial() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#B4FF00] p-12 text-[#0a0a0a]">
      <div className="font-serif text-[150px] leading-[0.85]">
        3 months
        <br />
        <em>free.</em>
      </div>
      <div className="flex items-end justify-between">
        <div className="text-3xl font-semibold">Members · Check-ins · Payments</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/strakly-logo-dark.png" alt="Strakly" className="h-12 w-auto" />
      </div>
    </div>
  );
}

function SlideNight() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a1429]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/figures/scene-2.png" alt="" className="absolute right-[-12%] bottom-0 h-[105%] max-w-none" />
      <div className="absolute top-12 left-10 font-serif text-[110px] leading-[0.9] text-[#B4FF00]">
        Open
        <br />
        <em>24/7</em>
      </div>
      <div className="absolute bottom-10 left-10 text-2xl text-cream/85">QR check-in, no front desk needed ✦</div>
    </div>
  );
}

function SlideScroll() {
  const text = "MEMBERS · CHECK-INS · PAYMENTS · TRAINERS · BRANCHES · STRAKLY.COM · ";
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-cream text-[#0a0a0a]">
      <div className="px-10 pt-10 font-serif text-[140px] leading-[0.85]">
        Train <em className="text-[#5f8a00]">smarter</em>
        <span className="ml-4 inline-block animate-bounce">↓</span>
      </div>
      <div className="overflow-hidden bg-[#0a0a0a] py-4 text-3xl font-semibold tracking-widest text-[#B4FF00]">
        <div className="marquee flex w-max whitespace-nowrap">
          <span>{text.repeat(4)}</span>
          <span>{text.repeat(4)}</span>
        </div>
      </div>
    </div>
  );
}

const SLIDES = [SlideBrand, SlideTrial, SlideNight, SlideScroll];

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
    <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="Two Greek runners passing a Strakly billboard above an Aegean bay">
      {(active) => (
        <OnQuad quad={BOARD} w={W} h={H} className="overflow-hidden">
          <Billboard active={active} />
        </OnQuad>
      )}
    </PaintingStage>
  );
}
