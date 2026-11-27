"use client";

import { useEffect, useRef, useState } from "react";
import { quadTransform, type Pt } from "@/lib/quad";

/**
 * Shows a painting full-width and lets you place live content on it using the
 * painting's own pixel coordinates (so overlays stay glued at any screen size).
 * `children` receives `active` = true once the painting has scrolled into view.
 */
export default function PaintingStage({
  src,
  width,
  height,
  alt,
  children,
  className = "",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  children?: (active: boolean) => React.ReactNode;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / width));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.35 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [width]);

  return (
    <div
      ref={outer}
      className={`relative w-full overflow-hidden [perspective:1400px] ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {/* Tilts toward the mouse (see .tilt-stage in globals.css); overlays tilt with the painting */}
      <div className="tilt-stage absolute inset-0">
        <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="absolute inset-0 h-full w-full" />
          {children?.(active)}
        </div>
      </div>
    </div>
  );
}

/** A w×h box warped onto a quad of the painting. */
export function OnQuad({
  quad,
  w,
  h,
  className = "",
  children,
}: {
  quad: Pt[];
  w: number;
  h: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute top-0 left-0 origin-top-left ${className}`}
      style={{ width: w, height: h, transform: quadTransform(w, h, quad) }}
    >
      {children}
    </div>
  );
}
