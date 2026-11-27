import { Fragment } from "react";
import SceneLoader from "@/components/SceneLoader";
import Reveal from "@/components/Reveal";
import StudioScene from "@/components/StudioScene";
import BillboardScene from "@/components/BillboardScene";
import MembersScene from "@/components/MembersScene";
import GlobeScene from "@/components/GlobeScene";
import RiderScene from "@/components/RiderScene";
import CourtyardScene from "@/components/CourtyardScene";
import FallingGoldScene from "@/components/FallingGoldScene";
import CourierScene from "@/components/CourierScene";
import SketchScene from "@/components/SketchScene";

/** "The Sketch" — red-chalk study with a live 3D geometry drawing above his finger. */
function SketchSection() {
  return (
    <section id="sketch" className="relative bg-[#ead6b4] text-[#4a1d0c]">
      <SketchScene />
      <div className="px-5 pt-6 pb-24 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-5xl md:text-6xl">✍</span>
            <h2 className="font-serif text-6xl leading-none md:text-8xl">
              The <em>Sketch</em>
            </h2>
          </div>
          <p className="max-w-md text-base opacity-80">
            Every idea starts as a drawing. The floating study is real-time 3D, inked onto the paper in sepia — it turns
            as you scroll and leans toward your cursor, while the music ripples out of his headphones.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "Falling Gold" — coins rain from the moonlit sky; her phone purse counts them. */
function FallingGoldSection() {
  return (
    <section id="gold" className="relative">
      <FallingGoldScene />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/95 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-10 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-5xl text-[#f1c75b] md:text-6xl">◎</span>
            <h2 className="font-serif text-6xl leading-none md:text-8xl">
              Falling <em>Gold</em>
            </h2>
          </div>
          <p className="max-w-md text-base opacity-90">
            Ask the moon and it pays out. Coins tumble through the night in pure CSS 3D, and the purse on her phone
            counts every one.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "The Courtyard" — couple on a bench, glowing laptop logo, live stars and fireflies. */
function CourtyardSection() {
  return (
    <section id="courtyard" className="relative">
      <CourtyardScene />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/95 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-10 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-5xl text-[#f4a6a0] md:text-6xl">❦</span>
            <h2 className="font-serif text-6xl leading-none md:text-8xl">
              The <em>Courtyard</em>
            </h2>
          </div>
          <p className="max-w-md text-base opacity-90">
            A quiet conversation under the stars. Fireflies drift between the orange trees, a shooting star crosses the
            sky, and the laptop wears our monogram.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "The Round Table" — group portrait with a live, glowing 3D globe on the table. */
function GlobeSection() {
  return (
    <section id="globe" className="relative bg-[#0e1f22] pt-24">
      <div className="px-5 pb-10 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-5xl text-[#ffd27a] md:text-6xl">✺</span>
            <h2 className="font-serif text-6xl leading-none md:text-8xl">
              The Round <em>Table</em>
            </h2>
          </div>
          <p className="max-w-md text-base opacity-90">
            Five sitters, one world between them. The globe is real-time 3D with a map generated in code — it glows,
            floats and turns as you scroll.
          </p>
        </Reveal>
      </div>
      <GlobeScene />
    </section>
  );
}

/** "Out There" — classical landscape with a live, animated billboard. */
function BillboardSection() {
  return (
    <section id="billboard" className="relative">
      <BillboardScene />
      {/* Fade the painting's bottom into the page, with the text on top */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-ink/90" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-12 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-5xl text-hot md:text-6xl">☼</span>
            <h2 className="font-serif text-6xl leading-none md:text-8xl">
              Out <em>There</em>
            </h2>
          </div>
          <p className="max-w-md text-base opacity-90">
            Even the old masters need a little marketing. The billboard is live HTML — slides, a ticker and a bouncing
            arrow — warped onto the painting and tinted with the sunset.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "The Studio" — painting with live code on the monitor and a self-drawing sketch. */
function StudioSection() {
  return (
    <section id="studio" className="relative mt-24">
      <StudioScene />
      <div className="-mt-px bg-[#efe8da] px-5 pt-10 pb-28 text-ink md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-5xl text-hot md:text-6xl">✎</span>
            <h2 className="font-serif text-6xl leading-none md:text-8xl">
              The <em>Studio</em>
            </h2>
          </div>
          <p className="max-w-md text-base opacity-80">
            Sketch on paper, ship in code. The screen and the drawing board are live: text types itself and the pencil
            lines are drawn stroke by stroke, warped onto the painting with CSS perspective.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * "After Hours" — the 3D scene fades to a starry night and the character
 * at her desk slides in (see NightSky / NightCharacter in Scene.tsx).
 * The text stays pinned on the left while you scroll through.
 */
function NightSection() {
  return (
    <section id="night" className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen items-start px-5 pt-28 md:px-12">
        <Reveal className="max-w-md">
          <span className="font-serif text-5xl text-[#ffd27a]">✦</span>
          <h2 className="mt-2 font-serif text-6xl leading-none md:text-8xl">
            After <em>Hours</em>
          </h2>
          <p className="mt-5 text-lg opacity-90">
            When the sun sets, the work goes on. A painted night sky, generated stars, and a scholar of the new
            age at her desk.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            {["Procedural stars", "Canvas nebula", "2.5D parallax"].map((t) => (
              <span key={t} className="rounded-full border border-cream/40 bg-ink/40 px-3 py-1 backdrop-blur-md">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Content — edit freely.                                              */
/* ------------------------------------------------------------------ */
type Card = { title: string; text: string; hue: number };
type Chapter = { id: string; numeral: string; title: string; intro: string; cards: Card[] };

const CHAPTERS: Chapter[] = [
  {
    id: "drift",
    numeral: "I",
    title: "Drift",
    intro: "Weightless figures, a painted sky, and a camera that follows your scroll.",
    cards: [
      { title: "Smooth scrolling", text: "Lenis eases every wheel tick so motion never stutters.", hue: 20 },
      { title: "Floating figures", text: "Each model bobs on its own gentle sine-wave rhythm.", hue: 330 },
      { title: "Mouse parallax", text: "The camera leans a little toward your cursor.", hue: 260 },
    ],
  },
  {
    id: "orbit",
    numeral: "II",
    title: "Orbit",
    intro: "Objects circle and spin in real time. Nothing here is a video.",
    cards: [
      { title: "Live WebGL", text: "Rendered every frame by Three.js on your GPU.", hue: 200 },
      { title: "Drifting props", text: "Near props move faster than far ones for depth.", hue: 40 },
      { title: "Image lighting", text: "A studio HDRI gives marble and bronze real sheen.", hue: 300 },
      { title: "Sparkles", text: "Hundreds of tiny particles hang in the air.", hue: 50 },
    ],
  },
  {
    id: "bloom",
    numeral: "III",
    title: "Bloom",
    intro: "Old paintings, new pixels. Public-domain art sets the stage.",
    cards: [
      { title: "Open-access art", text: "Museum collections share masterpieces for free.", hue: 140 },
      { title: "Painterly backdrop", text: "A fixed background keeps the scene grounded.", hue: 90 },
      { title: "Soft gradients", text: "A dark wash keeps text readable over busy art.", hue: 280 },
    ],
  },
  {
    id: "echo",
    numeral: "IV",
    title: "Echo",
    intro: "Swap any model for your own. Every figure is just a file in /public.",
    cards: [
      { title: "glTF / .glb", text: "The JPEG of 3D — compact, fast and web-ready.", hue: 10 },
      { title: "Auto-scaling", text: "Any model is centred and sized to fit its slot.", hue: 220 },
      { title: "Mirroring", text: "One model can play both sides of the scene.", hue: 170 },
    ],
  },
  {
    id: "descend",
    numeral: "V",
    title: "Descend",
    intro: "Text arrives in staggered waves as each section enters the screen.",
    cards: [
      { title: "ScrollTrigger", text: "GSAP fires animations at exact scroll positions.", hue: 310 },
      { title: "Staggered reveals", text: "Children animate one after another, not all at once.", hue: 30 },
      { title: "Glass cards", text: "Backdrop blur lets the painting glow through.", hue: 250 },
    ],
  },
  {
    id: "ascend",
    numeral: "VI",
    title: "Ascend",
    intro: "Keep scrolling: the figures find each other again at the very end.",
    cards: [
      { title: "Choreography", text: "Scroll position drives every figure's path.", hue: 0 },
      { title: "Next.js", text: "Static, fast, and deployable anywhere.", hue: 190 },
      { title: "Yours to remix", text: "Change the names, art and models — make it yours.", hue: 60 },
    ],
  },
];

const NAV = ["Editions", "Search"];

export default function Home() {
  return (
    <>
      <SceneLoader />

      {/* ---------------- Nav ---------------- */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-3 text-[13px]">
        <div className="flex items-center gap-8">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-serif text-lg italic">Dreamscape</span>
            <span className="opacity-70">Edition &rsquo;26</span>
          </a>
          <nav className="hidden gap-6 md:flex">
            {NAV.map((n) => (
              <span key={n} className="cursor-pointer opacity-85 hover:opacity-100">
                {n} <span className="text-[10px]">▾</span>
              </span>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <a href="#credits" className="hidden opacity-85 hover:opacity-100 sm:inline">
            Credits
          </a>
          <a href="#drift" className="rounded-full bg-cream px-4 py-1.5 font-medium text-ink">
            Start exploring
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* ---------------- Hero ---------------- */}
        <section className="relative flex h-screen items-center justify-center px-6">
          <div className="w-[300px] border border-cream/80 px-4 pt-3 pb-4 shadow-[0_0_80px_rgba(0,0,0,0.25)]">
            <h1 className="font-serif text-[34px] leading-[0.95] tracking-tight">
              The
              <br />
              Dream<em className="text-hot">{"//"}</em>scape
              <br />
              Edition
            </h1>

            <p className="mt-16 text-[13px] leading-snug font-semibold">
              A new world of scroll &amp; sculpture:
              <br />
              <span className="font-normal opacity-85">20 small experiments.</span>
            </p>

            <ol className="mt-3 text-[13px] leading-[1.35] font-bold">
              {CHAPTERS.map((c) => (
                <li key={c.id} className="flex items-baseline justify-between">
                  <a href={`#${c.id}`} className="transition-colors hover:text-hot">
                    {c.title}
                  </a>
                  <span className="font-serif text-[11px] font-normal opacity-75">{c.numeral}</span>
                </li>
              ))}
            </ol>
          </div>

          <span className="absolute bottom-6 text-[11px] tracking-[0.35em] uppercase opacity-75">
            Scroll
          </span>
        </section>

        {/* ---------------- Intro strip ---------------- */}
        <section className="flex min-h-[80vh] items-center justify-center px-6 text-center">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] tracking-[0.35em] uppercase opacity-75">Edition &rsquo;26</p>
            <h2 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">
              Where classical forms meet <em className="text-hot">modern</em> motion.
            </h2>
          </Reveal>
        </section>

        {/* ---------------- Chapters (night section inserted after II) ---------------- */}
        {CHAPTERS.map((c, i) => (
          <Fragment key={c.id}>
          {i === 2 && <NightSection />}
          {i === 4 && <StudioSection />}
          {i === 5 && <BillboardSection />}
          {i === 5 && <MembersScene />}
          {i === 5 && <GlobeSection />}
          {i === 5 && <RiderScene />}
          {i === 5 && <CourtyardSection />}
          {i === 5 && <FallingGoldSection />}
          {i === 5 && <CourierScene />}
          {i === 5 && <SketchSection />}
          <section id={c.id} className="px-5 py-28 md:px-12">
            <div className="mx-auto max-w-6xl">
              <Reveal className="mb-10 flex flex-col gap-2 border-t border-cream/40 pt-6 md:flex-row md:items-end md:justify-between">
                <div className="flex items-baseline gap-5">
                  <span className="font-serif text-5xl text-hot md:text-6xl">{c.numeral}</span>
                  <h2 className="font-serif text-6xl md:text-8xl">{c.title}</h2>
                </div>
                <p className="max-w-sm text-base opacity-90">{c.intro}</p>
              </Reveal>

              <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.cards.map((card) => (
                  <article
                    key={card.title}
                    className="group overflow-hidden rounded-2xl border border-cream/25 bg-ink/40 backdrop-blur-md transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-cream/60"
                  >
                    <div
                      className="aspect-[16/10] transition-transform duration-700 group-hover:scale-105"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, hsl(${card.hue} 90% 72%), transparent 60%),
                                     radial-gradient(circle at 75% 70%, hsl(${(card.hue + 60) % 360} 80% 55%), transparent 55%),
                                     hsl(${card.hue} 30% 18%)`,
                      }}
                    />
                    <div className="p-5">
                      <h3 className="text-lg font-semibold">{card.title}</h3>
                      <p className="mt-1 text-sm opacity-80">{card.text}</p>
                    </div>
                  </article>
                ))}
              </Reveal>
            </div>
          </section>
          </Fragment>
        ))}

        {/* ---------------- Finale + credits ---------------- */}
        <section className="flex h-[110vh] items-end justify-center pb-16">
          <footer id="credits" className="max-w-xl text-center text-xs leading-relaxed opacity-80">
            <p className="font-serif text-3xl italic opacity-100">Fin.</p>
            <p className="mt-4">
              Figures: AI-generated with ChatGPT. 3D props &amp; lighting: Poly Haven (CC0). Background: Thomas Cole, <em>The Oxbow</em> (1836), The
              Metropolitan Museum of Art, public domain.
            </p>
            <p className="mt-1">Built for fun with Next.js · Three.js · React Three Fiber · GSAP · Lenis</p>
          </footer>
        </section>
      </main>
    </>
  );
}
