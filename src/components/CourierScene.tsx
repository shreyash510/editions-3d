"use client";

import { useEffect, useRef } from "react";
import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* Measured on public/figures/scene-11.png (image pixels). */
const IMG = { src: "/figures/scene-11.png", w: 1672, h: 941 };
const LABEL: Pt[] = [[861, 171], [988, 170], [989, 250], [862, 251]]; // TL, TR, BR, BL
const KEY_START = { x: 1390, y: 170, rot: -35 }; // floating in the empty sky
const LOCK = { x: 940, y: 445 }; // keyhole on the strap
const KEY_END = { x: LOCK.x, y: LOCK.y - 70, rot: 0 }; // key tip lands in the keyhole

/** Printed shipping label. */
function ShippingLabel() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#f7f3ea] p-3 font-mono text-[11px] leading-tight text-[#2a2118]">
      <div className="flex items-start justify-between">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/strakly-logo-dark.png" alt="Strakly" className="h-[15px] w-auto" />
          <div className="mt-0.5 font-bold tracking-wide">SHOP · ORDER #SK-0426</div>
        </div>
        <div className="flex size-7 items-center justify-center rounded-full bg-[#B4FF00] font-sans text-sm font-black text-[#0a0a0a] italic">S</div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <div className="opacity-60">FROM</div>
          <div>Your gym</div>
        </div>
        <div>
          <div className="opacity-60">TO</div>
          <div>Member, at home</div>
        </div>
      </div>
      <div
        className="h-7 w-full"
        style={{ background: "repeating-linear-gradient(90deg,#2a2118 0 2px,transparent 2px 4px,#2a2118 4px 5px,transparent 5px 8px,#2a2118 8px 11px,transparent 11px 12px)" }}
      />
    </div>
  );
}

/** Ornate golden key, glowing. Tip points down (0deg) so it can drop into the lock. */
function GoldenKey() {
  return (
    <svg viewBox="0 0 60 150" className="h-[150px] w-[60px] drop-shadow-[0_0_12px_rgba(255,210,110,0.95)]">
      <defs>
        <linearGradient id="keygold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#f0c14b" />
          <stop offset="1" stopColor="#b07a1c" />
        </linearGradient>
      </defs>
      <g fill="url(#keygold)" stroke="#8a5a14" strokeWidth="1">
        {/* bow (decorative loop) */}
        <circle cx="30" cy="22" r="18" />
        <circle cx="30" cy="22" r="9" fill="#0d1a2a" />
        <circle cx="14" cy="12" r="6" />
        <circle cx="46" cy="12" r="6" />
        <circle cx="30" cy="4" r="5" />
        {/* shaft */}
        <rect x="27" y="38" width="6" height="92" rx="2" />
        <rect x="23" y="46" width="14" height="5" rx="2" />
        {/* bit (teeth) */}
        <rect x="33" y="112" width="14" height="6" />
        <rect x="33" y="122" width="10" height="6" />
        <rect x="33" y="132" width="14" height="6" />
      </g>
    </svg>
  );
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function CourierScene() {
  const section = useRef<HTMLDivElement>(null);
  const key = useRef<HTMLDivElement>(null);
  const lockGlow = useRef<HTMLDivElement>(null);

  // Scroll: key flies from the sky to the lock; the lock glows once it arrives
  useEffect(() => {
    const update = () => {
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const t = ease(Math.min(1, Math.max(0, (p - 0.15) / 0.6))); // flight happens between 15% and 75%
      const x = KEY_START.x + (KEY_END.x - KEY_START.x) * t;
      // arc upward mid-flight
      const y = KEY_START.y + (KEY_END.y - KEY_START.y) * t - Math.sin(t * Math.PI) * 120;
      const rot = KEY_START.rot + (KEY_END.rot - KEY_START.rot) * t + Math.sin(t * Math.PI) * -200;
      if (key.current) key.current.style.transform = `translate(${x - 30}px, ${y - 75}px) rotate(${rot}deg)`;
      if (lockGlow.current) lockGlow.current.style.opacity = String(Math.max(0, (p - 0.75) / 0.1));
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
    <div ref={section} id="courier" className="relative h-[230vh] bg-[#0f2238]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="w-[min(100%,177vh)]">
          <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="A lion carrying a Strakly Shop parcel on a marble pedestal">
            {() => (
              <>
                <OnQuad quad={LABEL} w={260} h={164}>
                  <ShippingLabel />
                </OnQuad>

                {/* glow around the lock once the key arrives */}
                <div
                  ref={lockGlow}
                  className="pointer-events-none absolute"
                  style={{ left: LOCK.x - 90, top: LOCK.y - 90, width: 180, height: 180, opacity: 0 }}
                >
                  <div className="lid-glow size-full rounded-full bg-[radial-gradient(circle,rgba(255,220,120,0.95),rgba(255,190,80,0.35)_40%,transparent_70%)]" />
                </div>

                {/* the key (positioned by scroll) */}
                <div ref={key} className="depth-3 pointer-events-none absolute top-0 left-0 origin-center will-change-transform">
                  <div className="key-hover">
                    <GoldenKey />
                  </div>
                </div>
              </>
            )}
          </PaintingStage>
        </div>

        <div className="pointer-events-none absolute top-24 left-5 max-w-xs md:left-12">
          <span className="font-serif text-5xl text-lime">⚿</span>
          <h2 className="mt-1 font-serif text-6xl leading-none md:text-7xl">
            The <em>Shop</em>
          </h2>
          <p className="mt-4 text-sm opacity-90">
            Strakly Shop is coming: sell supplements and gear to your members, delivered to their door. Keep
            scrolling, the key knows where it belongs.
          </p>
        </div>
      </div>
    </div>
  );
}
