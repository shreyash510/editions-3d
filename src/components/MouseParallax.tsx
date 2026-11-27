"use client";

import { useEffect } from "react";

/**
 * Tracks the cursor and exposes it as CSS variables on <html>:
 *   --mx, --my  in the range -1..1 (0 = centre of the screen), smoothly eased.
 * CSS classes in globals.css (.tilt-stage, .depth-*) turn these into 3D tilt
 * and parallax. Skipped on touch-only devices and for reduced-motion users.
 */
export default function MouseParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    const root = document.documentElement.style;
    let tx = 0, ty = 0; // target
    let x = 0, y = 0; // current (eased)
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      root.setProperty("--mx", x.toFixed(4));
      root.setProperty("--my", y.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
