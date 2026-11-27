"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import PaintingStage from "@/components/PaintingStage";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), { ssr: false });

/** Optional real map: an equirectangular (2:1) world map image. null = generated parchment map. */
const GLOBE_MAP: string | null = null; // e.g. "/figures/globe-map.png"

/* Placement over public/figures/scene-7.png, as % of the painting. */
const IMG = { w: 1672, h: 941 };
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const GLOBE_BOX = { left: 600, top: 295, size: 480 }; // centred above the empty table
const SHADOW = { cx: 840, cy: 735, w: 300, h: 40 }; // on the tablecloth

export default function GlobeScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0); // 0..1 as the painting scrolls past — read inside the 3D loop

  useEffect(() => {
    const update = () => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      progress.current = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div ref={wrap} className="relative">
      <PaintingStage src="/figures/scene-7.png" width={IMG.w} height={IMG.h} alt="Five Renaissance sitters around a table" />

      {/* soft contact shadow on the tablecloth */}
      <div
        className="pointer-events-none absolute rounded-[50%] bg-black/45 blur-md"
        style={{
          left: pct(SHADOW.cx - SHADOW.w / 2, IMG.w),
          top: pct(SHADOW.cy - SHADOW.h / 2, IMG.h),
          width: pct(SHADOW.w, IMG.w),
          height: pct(SHADOW.h, IMG.h),
        }}
      />

      <div
        className="depth-2 pointer-events-none absolute"
        style={{
          left: pct(GLOBE_BOX.left, IMG.w),
          top: pct(GLOBE_BOX.top, IMG.h),
          width: pct(GLOBE_BOX.size, IMG.w),
          aspectRatio: "1",
        }}
      >
        <GlobeCanvas mapSrc={GLOBE_MAP} progress={progress} />
      </div>
    </div>
  );
}
