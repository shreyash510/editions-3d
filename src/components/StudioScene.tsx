"use client";

import { useEffect, useState } from "react"; // used by TypingScreen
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
/* Monitor: code that types itself (loops).                            */
/* ------------------------------------------------------------------ */
const CODE = `// scene.tsx — the figures reach out
function Cutouts() {
  const art = useTexture("/figures.png");

  useFrame((state, dt) => {
    const gap = gapFor(scroll.vh);
    left.x  = home.left  - gap / 2;
    right.x = home.right + gap / 2;
    sparkle.scale = touch(gap);
  });

  return <Painting map={art} />;
}
`;

function highlight(line: string) {
  if (line.trim().startsWith("//")) return <span className="text-[#7f8ea3]">{line}</span>;
  const parts = line.split(/(\bfunction\b|\bconst\b|\breturn\b|"[^"]*"|\d+|[{}()<>/=])/g);
  return parts.map((p, i) => {
    let cls = "text-[#e6dccb]";
    if (/^(function|const|return)$/.test(p)) cls = "text-[#ff7ab8]";
    else if (/^".*"$/.test(p)) cls = "text-[#ffd27a]";
    else if (/^\d+$/.test(p)) cls = "text-[#8fd3c8]";
    else if (/^[{}()<>/=]$/.test(p)) cls = "text-[#a99ec7]";
    return <span key={i} className={cls}>{p}</span>;
  });
}

function TypingScreen({ active }: { active: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setN((v) => (v >= CODE.length + 120 ? 0 : v + 1)); // pause ~3s at the end, then loop
    }, 28);
    return () => clearInterval(id);
  }, [active]);

  const shown = CODE.slice(0, Math.min(n, CODE.length));
  const lines = shown.split("\n");
  return (
    <div className="h-full w-full bg-[#14161c] p-6 font-mono text-[19px] leading-[1.45]">
      <div className="mb-3 flex gap-2">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="size-3 rounded-full" style={{ background: c }} />
        ))}
      </div>
      {lines.map((l, i) => (
        <div key={i} className="whitespace-pre">
          {highlight(l)}
          {i === lines.length - 1 && <span className="ml-px inline-block h-[1.1em] w-[9px] translate-y-[3px] animate-pulse bg-[#ffd27a]" />}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Paper: a website wireframe sketched in pencil, stroke by stroke.    */
/* Drawn in a 1000×800 box, then warped onto the tilted paper.         */
/* ------------------------------------------------------------------ */
const SKETCH: string[] = [
  "M60 60 H940 V740 H60 Z", // page frame
  "M60 150 H940", // nav line
  "M100 105 q20 -25 40 0 t40 0 t40 0", // logo squiggle
  "M720 105 H780 M810 105 H870", // nav links
  "M120 230 q60 -30 120 0 t120 0 t120 0 t120 0", // headline
  "M120 300 H560 M120 340 H500", // sub lines
  "M120 400 h220 v60 h-220 Z", // button
  "M620 210 a120 120 0 1 0 0.1 0", // hero circle
  "M100 540 h240 v170 h-240 Z", // card 1
  "M380 540 h240 v170 h-240 Z", // card 2
  "M660 540 h240 v170 h-240 Z", // card 3
  "M130 570 l180 110 M310 570 l-180 110", // image placeholder X
];

function SketchPaper({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 1000 800" className="h-full w-full">
      <defs>
        {/* Wobbly pencil look */}
        <filter id="pencil">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
      </defs>
      <g
        filter="url(#pencil)"
        fill="none"
        stroke="#3b3631"
        strokeOpacity="0.8"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {SKETCH.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            strokeDasharray="1"
            style={{
              strokeDashoffset: active ? 0 : 1,
              transition: `stroke-dashoffset 1.1s ease-in-out ${0.4 + i * 0.45}s`,
            }}
          />
        ))}
      </g>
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
      <PaintingStage src={IMG.src} width={IMG.w} height={IMG.h} alt="A painted artist sketching a website at her desk">
        {(active) => (
          <>
            <OnQuad quad={SCREEN} w={800} h={520} className="overflow-hidden">
              <TypingScreen active={active} />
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
