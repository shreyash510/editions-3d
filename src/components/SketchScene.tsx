"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import PaintingStage from "@/components/PaintingStage";

const SketchCanvas = dynamic(() => import("./SketchCanvas"), { ssr: false });

/* Placement over public/figures/scene-12.png (image pixels). */
const IMG = { w: 1672, h: 941 };
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const STUDY = { cx: 465, cy: 190, size: 380 }; // floats just above his fingertip (~465, 378)
const EAR = { x: 1385, y: 235 }; // just past his hair, level with the headphone cup — waves ripple out from here

export default function SketchScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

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
      <PaintingStage src="/figures/scene-12.png" width={IMG.w} height={IMG.h} alt="A red-chalk study of a Greek athlete in headphones pointing upward">
        {() => (
          /* Chalk sound waves from the headphones */
          <svg className="pointer-events-none absolute mix-blend-multiply" style={{ left: EAR.x, top: EAR.y - 130, width: 200, height: 260 }} viewBox="0 0 200 260">
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                className="sound-wave"
                style={{ animationDelay: `${i * 0.7}s` }}
                d="M 10 30 Q 70 130 10 230"
                fill="none"
                stroke="#5a1a06"
                strokeWidth="5"
                strokeLinecap="round"
              />
            ))}
          </svg>
        )}
      </PaintingStage>

      {/* The 3D study, inked onto the paper */}
      <div
        className="depth-2 pointer-events-none absolute mix-blend-multiply"
        style={{
          left: pct(STUDY.cx - STUDY.size / 2, IMG.w),
          top: pct(STUDY.cy - STUDY.size / 2, IMG.h),
          width: pct(STUDY.size, IMG.w),
          aspectRatio: "1",
        }}
      >
        <SketchCanvas progress={progress} />
      </div>
    </div>
  );
}
