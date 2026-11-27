"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import PaintingStage from "@/components/PaintingStage";

const KettlebellCanvas = dynamic(() => import("./KettlebellCanvas"), { ssr: false });

/* Placement over public/figures/scene-7.png, as % of the painting. */
const IMG = { w: 1672, h: 941 };
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const BELL_BOX = { left: 596, top: 250, size: 480 }; // centred on the table, in front of the middle sitter
const SHADOW = { cx: 836, cy: 690, w: 300, h: 40 }; // on the tablecloth

/** "The Round Table": five gym owners with a live 3D Strakly kettlebell on the table. */
export default function GlobeScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0); // 0..1 as the painting scrolls past, read inside the 3D loop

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
      <PaintingStage src="/figures/scene-7.png" width={IMG.w} height={IMG.h} alt="Five gym owners from around the world seated at a marble table" />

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
          left: pct(BELL_BOX.left, IMG.w),
          top: pct(BELL_BOX.top, IMG.h),
          width: pct(BELL_BOX.size, IMG.w),
          aspectRatio: "1",
        }}
      >
        <KettlebellCanvas progress={progress} />
      </div>
    </div>
  );
}
