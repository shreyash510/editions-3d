"use client";

import { useEffect, useState } from "react";
import PaintingStage, { OnQuad } from "@/components/PaintingStage";
import type { Pt } from "@/lib/quad";

/* ------------------------------------------------------------------ */
/* Painting + live overlays placed in the painting's own pixel space.  */
/* Corner points were measured on public/figures/scene-4.png.          */
/* ------------------------------------------------------------------ */
const IMG = { src: "/figures/scene-4.png", w: 1672, h: 941 };

// Quads in order: top-left, top-right, bottom-right, bottom-left
const SCREEN: Pt[] = [[105, 322], [514, 360], [539, 609], [127, 608]];
const PAPER: Pt[] = [[1234, 466], [1572, 432], [1457, 727], [1181, 596]];

/* ------------------------------------------------------------------ */
/* Monitor: a live Strakly owner dashboard (numbers count up, check-ins */
/* tick in). Drawn in an 800×520 box, then warped onto the screen.      */
/* ------------------------------------------------------------------ */
const LIME = "#B4FF00";
const KPIS = [
  { label: "Active members", value: 248, fmt: (n: number) => String(n) },
  { label: "Check-ins today", value: 63, fmt: (n: number) => String(n) },
  { label: "Collected this month", value: 342500, fmt: (n: number) => "₹" + n.toLocaleString("en-IN") },
];
const BARS = [38, 52, 45, 61, 57, 72, 66]; // check-ins per day, Mon to Sun
const CHECKINS = [
  "Aarav S. · Gold plan",
  "Meera K. · PT session",
  "Kabir R. · Monthly",
  "Isha P. · Yoga class",
  "Rohan D. · Quarterly",
  "Zoya M. · Gold plan",
];

function DashboardScreen({ active }: { active: boolean }) {
  const [t, setT] = useState(0); // 0..1 count-up progress
  const [tick, setTick] = useState(0); // rotates the check-in feed
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      setT(Math.min(1, (now - start) / 1600));
      if (now - start < 1600) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const id = setInterval(() => setTick((v) => v + 1), 1800);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(id);
    };
  }, [active]);
  const ease = 1 - Math.pow(1 - t, 3);
  const feed = [0, 1, 2, 3].map((k) => CHECKINS[(tick + k) % CHECKINS.length]);

  return (
    <div className="flex h-full w-full flex-col gap-4 bg-[#0A0A0A] p-6 font-sans text-[#f4f4f4]">
      <div className="flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/strakly-logo-light.png" alt="Strakly" className="h-7 w-auto" />
        <span className="rounded-full px-3 py-1 text-[13px] font-semibold text-black" style={{ background: LIME }}>
          ● Live
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="text-[13px] text-white/55">{k.label}</div>
            <div className="mt-1 text-[30px] leading-none font-bold tabular-nums">{k.fmt(Math.round(k.value * ease))}</div>
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 gap-3">
        <div className="flex flex-1 flex-col rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="text-[13px] text-white/55">Check-ins this week</div>
          <div className="mt-2 flex flex-1 items-end gap-2">
            {BARS.map((b, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md"
                style={{ height: `${b * ease}%`, background: i === BARS.length - 1 ? LIME : "rgba(255,255,255,0.22)" }}
              />
            ))}
          </div>
        </div>
        <div className="w-[44%] rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="text-[13px] text-white/55">Just checked in</div>
          <ul className="mt-2 space-y-2 text-[15px]">
            {feed.map((c, i) => (
              <li key={`${c}-${tick}`} className="flex items-center gap-2" style={{ opacity: 1 - i * 0.2 }}>
                <span className="size-2 rounded-full" style={{ background: i === 0 ? LIME : "rgba(255,255,255,0.35)" }} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Board: the week's class timetable, written in pencil stroke by      */
/* stroke. Drawn in a 1000×800 box, then warped onto the tilted board. */
/* ------------------------------------------------------------------ */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SLOTS = ["6 am", "7 pm"];
const CLASSES = [
  ["HIIT", "Yoga", "Spin", "HIIT", "Yoga", "Bootcamp"],
  ["Legs", "Zumba", "Core", "Boxing", "Zumba", "Rest"],
];
const COL = 126.6;
const GRID: string[] = [
  "M60 60 H940 V740 H60 Z", // frame
  "M60 190 H940", // under the title
  "M60 300 H940", // under the day names
  "M60 520 H940", // between the two slots
  ...DAYS.map((_, i) => `M${180 + i * COL} 190 V740`), // day columns
  "M860 95 h40 M868 80 v30 M892 80 v30", // little dumbbell doodle
];

function SketchPaper({ active }: { active: boolean }) {
  const textDelay = 0.3 + GRID.length * 0.25;
  const fade = (delay: number) => ({ opacity: active ? 1 : 0, transition: `opacity 0.4s ${delay}s` });
  return (
    <svg viewBox="0 0 1000 800" className="h-full w-full">
      <defs>
        {/* Wobbly pencil look */}
        <filter id="pencil">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
      </defs>
      <g filter="url(#pencil)" fill="none" stroke="#3b3631" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {GRID.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            strokeDasharray="1"
            style={{ strokeDashoffset: active ? 0 : 1, transition: `stroke-dashoffset 0.9s ease-in-out ${0.3 + i * 0.25}s` }}
          />
        ))}
      </g>
      <g fill="#3b3631" fillOpacity="0.85" fontFamily="Georgia, serif" fontStyle="italic">
        <text x="90" y="150" fontSize="64" style={fade(textDelay)}>
          Classes this week
        </text>
        {DAYS.map((d, i) => (
          <text key={d} x={200 + i * COL} y="262" fontSize="40" style={fade(textDelay + 0.3 + i * 0.12)}>
            {d}
          </text>
        ))}
        {SLOTS.map((s, r) => (
          <text key={s} x="74" y={r ? 640 : 420} fontSize="32" style={fade(textDelay + 1.1 + r * 0.2)}>
            {s}
          </text>
        ))}
        {CLASSES.map((row, r) =>
          row.map((c, i) => (
            <text
              key={`${r}-${i}`}
              x={192 + i * COL}
              y={r ? 640 : 420}
              fontSize={c.length > 6 ? 26 : 32}
              style={fade(textDelay + 1.6 + (r * 6 + i) * 0.15)}
            >
              {c}
            </text>
          )),
        )}
      </g>
      {/* one class circled in Strakly lime, like a highlighter */}
      <ellipse
        cx="742"
        cy="410"
        rx="72"
        ry="46"
        fill="none"
        stroke="#9ad400"
        strokeWidth="6"
        pathLength={1}
        strokeDasharray="1"
        style={{ strokeDashoffset: active ? 0 : 1, transition: `stroke-dashoffset 0.8s ease-in-out ${textDelay + 4}s` }}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Torn paper edge (deterministic jagged path).                         */
/* ------------------------------------------------------------------ */
function tornPath() {
  let seed = 11;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // Random walk with small jitter = irregular, fibrous-looking tear
  let y = 45;
  let d = `M0 ${y} `;
  for (let x = 0; x <= 1000; x += 3 + rand() * 6) {
    y = Math.min(70, Math.max(18, y + (rand() - 0.5) * 9));
    d += `L${x.toFixed(1)} ${(y + (rand() - 0.5) * 4).toFixed(1)} `;
  }
  return d + "L1000 81 L0 81 Z";
}
const TORN = tornPath();

/* ------------------------------------------------------------------ */
export default function StudioScene() {
  return (
    <div className="relative">
      <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="A gym owner at her desk with the Strakly dashboard on her monitor, writing the class timetable">
        {(active) => (
          <>
            <OnQuad quad={SCREEN} w={800} h={520} className="overflow-hidden">
              <DashboardScreen active={active} />
            </OnQuad>
            <OnQuad quad={PAPER} w={1000} h={800}>
              <SketchPaper active={active} />
            </OnQuad>
          </>
        )}
      </PaintingStage>

      {/* Torn edge into the cream panel below */}
      <svg viewBox="0 0 1000 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[7%] w-full">
        <path d={TORN} fill="#efe8da" />
      </svg>
    </div>
  );
}
