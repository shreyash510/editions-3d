"use client";

import { useEffect, useState } from "react";
import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* Measured on public/figures/scene-10.png (image pixels). */
const IMG = { src: "/figures/scene-10.png", w: 1672, h: 941 };
const SCREEN: Pt[] = [[375, 322], [446, 326], [440, 480], [371, 479]]; // TL, TR, BR, BL

/* Deterministic coin layout (same on server and client). */
function seq(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}
const r = seq(101);
const COINS = Array.from({ length: 20 }, () => ({
  x: 480 + r() * 900, // fall across the sky above and around her
  size: 34 + r() * 30,
  dur: 3.8 + r() * 3,
  delay: r() * 6,
  dx: (r() - 0.5) * 160, // sideways drift while falling
  flip: 0.6 + r() * 0.8, // flip speed
}));

/** A gold coin with an embossed rim and monogram. */
function Coin({ size }: { size: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-full font-serif text-[#7a5410] italic shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.5,
        background: "radial-gradient(circle at 35% 30%, #fff4c2 0%, #f1c75b 30%, #c8922a 70%, #8a5a14 100%)",
        boxShadow: `inset 0 0 0 ${size * 0.07}px #d9a93f, inset 0 0 0 ${size * 0.1}px #9c6a1c, 0 6px 14px rgba(0,0,0,0.45)`,
      }}
    >
      D
    </div>
  );
}

/** Tiny purse app on her phone: balance counts up as the gold falls. */
function PurseApp({ active }: { active: boolean }) {
  const [coins, setCoins] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setCoins((c) => (c >= 999 ? 0 : c + 1)), 420);
    return () => clearInterval(id);
  }, [active]);

  const recent = [coins, coins - 1, coins - 2, coins - 3].filter((n) => n > 0);
  return (
    <div className="flex h-full w-full flex-col bg-[#fbf7ef] px-3 pt-5 text-[#2a2118]">
      <div className="text-[10px] tracking-widest uppercase opacity-60">Purse</div>
      <div className="mt-2 rounded-xl bg-gradient-to-br from-[#f3d27a] to-[#c8922a] p-3 text-[#3b2708] shadow">
        <div className="text-[9px] uppercase opacity-70">Balance</div>
        <div className="font-serif text-[30px] leading-none italic tabular-nums">{coins}</div>
        <div className="mt-1 text-[9px] opacity-70">gold ducats</div>
      </div>
      <div className="mt-3 text-[9px] tracking-widest uppercase opacity-60">Recent</div>
      <ul className="mt-1 space-y-1">
        {recent.map((n, i) => (
          <li
            key={n}
            className="flex items-center justify-between rounded-md bg-white px-2 py-1 text-[10px] shadow-sm"
            style={{ opacity: 1 - i * 0.22 }}
          >
            <span>From the sky</span>
            <span className="font-semibold text-[#2f8a4b]">+1</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FallingGoldScene() {
  return (
    <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="A Renaissance woman under a moonlit sky holding up a phone">
      {(active) => (
        <>
          {/* Phone screen (soft glow so it reads as lit) */}
          <OnQuad quad={SCREEN} w={180} h={400} className="overflow-hidden rounded-[18px] shadow-[0_0_30px_rgba(255,240,200,0.5)]">
            <PurseApp active={active} />
          </OnQuad>

          {/* Raining coins */}
          <div className="depth-3 pointer-events-none absolute inset-0">
            {COINS.map((c, i) => (
              <div
                key={i}
                className="coin-fall absolute top-0"
                style={
                  {
                    left: c.x,
                    animationDuration: `${c.dur}s`,
                    animationDelay: `-${c.delay}s`,
                    "--dx": `${c.dx}px`,
                  } as React.CSSProperties
                }
              >
                <div className="coin-flip" style={{ animationDuration: `${c.flip}s` }}>
                  <Coin size={c.size} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </PaintingStage>
  );
}
