"use client";

import { useEffect, useRef } from "react";
import PaintingStage from "@/components/PaintingStage";

/* Phone camera lens on public/figures/scene-8.png (image pixels). */
const LENS = { x: 402, y: 123 }; // beside the two camera lenses on the lime phone

/* Deterministic star field (as one big box-shadow) so server and client match. */
function makeStars(count: number, seed: number) {
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = 0.35 + r() * 0.65;
    out.push(`${(r() * 100).toFixed(2)}vw ${(r() * 100).toFixed(2)}vh 0 ${r() < 0.1 ? 1 : 0}px rgba(255,240,215,${a.toFixed(2)})`);
  }
  return out.join(",");
}
const STARS_A = makeStars(220, 3);
const STARS_B = makeStars(90, 41);

export default function RiderScene() {
  const section = useRef<HTMLDivElement>(null);
  const hill = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLDivElement>(null);

  // Parallax: hillside drifts slowly, rider rides in from the right
  useEffect(() => {
    const update = () => {
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const ease = 1 - Math.pow(1 - Math.min(1, p * 1.6), 3);
      if (hill.current) hill.current.style.transform = `translateX(${p * -6}%)`;
      if (rider.current) rider.current.style.transform = `translateX(${(1 - ease) * 45}%)`;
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
    <div ref={section} id="rider" className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-gradient-to-b from-[#070a14] via-[#0c1426] to-[#1a2a4a]">
        {/* Stars: two twinkling layers */}
        <div className="twinkle absolute top-0 left-0 size-px" style={{ boxShadow: STARS_A }} />
        <div className="twinkle absolute top-0 left-0 size-[2px] rounded-full [animation-delay:-1.7s]" style={{ boxShadow: STARS_B }} />

        {/* Dusk glow on the right horizon */}
        <div className="absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_90%_20%,rgba(90,150,210,0.45),transparent_60%)]" />

        {/* Painted hillside silhouette */}
        <div ref={hill} className="depth-back absolute inset-x-[-10%] bottom-[-3%] h-[80%] will-change-transform">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="h-full w-full">
            <defs>
              <linearGradient id="hillg" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#1d2a22" />
                <stop offset="0.55" stopColor="#141c18" />
                <stop offset="1" stopColor="#3a2a1c" />
              </linearGradient>
              <filter id="hillpaint">
                <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="3" seed="8" />
                <feDisplacementMap in="SourceGraphic" scale="18" />
              </filter>
            </defs>
            <path
              filter="url(#hillpaint)"
              fill="url(#hillg)"
              d="M0 600 L0 260 C120 210 220 150 360 120 C470 95 560 60 650 40 C760 20 860 30 930 70 C1010 115 1080 190 1200 260 L1200 600 Z"
            />
            {/* light rim along the ridge */}
            <path
              filter="url(#hillpaint)"
              fill="none"
              stroke="#8a6a3c"
              strokeOpacity="0.35"
              strokeWidth="4"
              d="M650 40 C760 20 860 30 930 70 C1010 115 1080 190 1200 260"
            />
          </svg>
        </div>

        {/* Rider (bobs like a slow walk) with camera flash from the phone */}
        <div ref={rider} className="depth-1 absolute inset-x-0 bottom-0 mx-auto w-[min(100%,150vh)] will-change-transform">
          <div className="ride-bob">
            <PaintingStage src="/figures/scene-8.png" width={1672} height={941} alt="A Greek athlete in a lime headband taking a photo from a white horse">
              {() => (
                <div
                  className="flash pointer-events-none absolute rounded-full"
                  style={{
                    left: LENS.x - 300,
                    top: LENS.y - 300,
                    width: 600,
                    height: 600,
                    background:
                      "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 6%, rgba(200,225,255,0.35) 22%, transparent 60%)",
                  }}
                />
              )}
            </PaintingStage>
          </div>
        </div>

        {/* Whole-screen flash wash */}
        <div className="flash-wash pointer-events-none absolute inset-0 bg-white" />

        {/* Text */}
        <div className="absolute top-24 right-5 max-w-sm text-right md:right-12">
          <span className="font-serif text-5xl text-[#B4FF00]">⚑</span>
          <h2 className="mt-1 font-serif text-6xl leading-none md:text-8xl">
            The <em>Rider</em>
          </h2>
          <p className="mt-4 text-base opacity-90">
            She rides in as you scroll, under a field of twinkling stars — and doesn&rsquo;t miss the shot. Every few
            seconds, flash.
          </p>
        </div>
      </div>
    </div>
  );
}
