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

/** A gold coin with an embossed rim and the Strakly "S". */
function Coin({ size }: { size: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-full font-sans font-black text-[#7a5410] italic"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.52,
        background: "radial-gradient(circle at 35% 30%, #fff4c2 0%, #f1c75b 30%, #c8922a 70%, #8a5a14 100%)",
        boxShadow: `inset 0 0 0 ${size * 0.07}px #d9a93f, inset 0 0 0 ${size * 0.1}px #9c6a1c, 0 0 ${size * 0.35}px rgba(180,255,0,0.35), 0 6px 14px rgba(0,0,0,0.45)`,
      }}
    >
      S
    </div>
  );
}

/** Strakly payments on her phone: the day's takings count up as fees come in. */
const FEES = [
  { who: "Aarav S.", plan: "Monthly", amt: 1500 },
  { who: "Meera K.", plan: "PT · 12 sessions", amt: 6000 },
  { who: "Kabir R.", plan: "Quarterly", amt: 4000 },
  { who: "Isha P.", plan: "Yoga", amt: 1200 },
  { who: "Rohan D.", plan: "Annual", amt: 14000 },
];
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function PaymentsApp({ active }: { active: boolean }) {
  const [n, setN] = useState(0); // number of fees received so far
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setN((c) => (c >= 40 ? 0 : c + 1)), 1100);
    return () => clearInterval(id);
  }, [active]);

  const total = Array.from({ length: n }, (_, i) => FEES[i % FEES.length].amt).reduce((a, b) => a + b, 0);
  const recent = [n - 1, n - 2, n - 3, n - 4].filter((i) => i >= 0).map((i) => ({ i, ...FEES[i % FEES.length] }));
  return (
    <div className="flex h-full w-full flex-col bg-[#0a0a0a] px-3 pt-5 text-[#f4f4f4]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/strakly-logo-light.png" alt="Strakly" className="h-3.5 w-auto self-start" />
      <div className="mt-3 rounded-xl bg-[#B4FF00] p-3 text-[#0a0a0a]">
        <div className="text-[9px] font-semibold uppercase opacity-70">Collected today</div>
        <div className="text-[24px] leading-none font-black tabular-nums">{inr(total)}</div>
        <div className="mt-1 text-[9px] font-medium opacity-70">{n} payments</div>
      </div>
      <div className="mt-3 text-[9px] tracking-widest uppercase opacity-50">Just paid</div>
      <ul className="mt-1 space-y-1">
        {recent.map((r, k) => (
          <li
            key={r.i}
            className="flex items-center justify-between rounded-md bg-white/[0.07] px-2 py-1 text-[9.5px]"
            style={{ opacity: 1 - k * 0.2 }}
          >
            <span className="truncate">
              {r.who} <span className="opacity-50">· {r.plan}</span>
            </span>
            <span className="ml-1 font-bold text-[#B4FF00]">+{inr(r.amt)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FallingGoldScene() {
  return (
    <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="A woman in a moonlit garden holding up her phone as gold coins fall">
      {(active) => (
        <>
          {/* Phone screen (soft glow so it reads as lit) */}
          <OnQuad quad={SCREEN} w={180} h={400} className="overflow-hidden rounded-[18px] shadow-[0_0_30px_rgba(255,240,200,0.5)]">
            <PaymentsApp active={active} />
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
