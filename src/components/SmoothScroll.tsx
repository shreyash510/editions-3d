"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, anchors: true });

    lenis.on("scroll", (l: Lenis) => {
      scrollState.progress = l.progress || 0;
      scrollState.vh = l.scroll / window.innerHeight;
      scrollState.hero = Math.min(1, Math.max(0, scrollState.vh));

      // Night section: fade in as it enters, fade out as it leaves.
      const night = document.getElementById("night");
      if (night) {
        const r = night.getBoundingClientRect();
        const h = window.innerHeight;
        const clamp = (v: number) => Math.min(1, Math.max(0, v));
        const enter = clamp((h - r.top) / (h * 0.7));
        const exit = clamp(r.bottom / (h * 0.7));
        scrollState.night = Math.min(enter, exit);
      }
      ScrollTrigger.update();
    });

    // Drive Lenis from GSAP's ticker so ScrollTrigger and Lenis stay in sync.
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
