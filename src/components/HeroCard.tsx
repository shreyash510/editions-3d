"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type Item = { id: string; title: string; numeral: string };

/**
 * The hero title card. On load its parts rise in one after another; as you
 * scroll it tips back in 3D, shrinks, blurs and fades, handing the stage to
 * the figures whose fingertips meet behind it. A lime light runs round its
 * border the whole time.
 */
export default function HeroCard({ items }: { items: Item[] }) {
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const parts = el.querySelectorAll("[data-rise]");
    const intro = gsap.fromTo(
      parts,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.25 },
    );

    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
      const e = p * p * (3 - 2 * p); // smoothstep
      el.style.transform = `translateY(${-e * 140}px) perspective(900px) rotateX(${e * 28}deg) scale(${1 - e * 0.22})`;
      el.style.opacity = String(1 - e * 1.1);
      el.style.filter = `blur(${e * 8}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      intro.kill();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={card} className="hero-card relative w-[320px] will-change-transform">
      {/* running lime light on the border */}
      <div className="hero-card-border pointer-events-none absolute -inset-px rounded-[18px]" />
      <div className="relative rounded-[18px] border border-cream/25 bg-[#0a0a0a]/55 px-5 pt-5 pb-5 shadow-[0_0_120px_rgba(180,255,0,0.12)] backdrop-blur-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-rise src="/brand/strakly-logo-light.png" alt="Strakly" className="h-6 w-auto" />

        <h1 data-rise className="mt-6 font-serif text-[44px] leading-[0.92] tracking-tight">
          The
          <br />
          Gym<em className="text-lime">{"//"}</em>nasion
        </h1>

        <p data-rise className="mt-10 text-[13px] leading-snug font-semibold">
          2,500 years of training.
          <br />
          <span className="font-normal opacity-85">Now run on Strakly.</span>
        </p>

        <ol className="mt-4 text-[13px] leading-[1.45] font-bold">
          {items.map((c) => (
            <li data-rise key={c.id} className="flex items-baseline justify-between">
              <a href={`#${c.id}`} className="transition-colors hover:text-lime">
                {c.title}
              </a>
              <span className="font-serif text-[11px] font-normal opacity-75">{c.numeral}</span>
            </li>
          ))}
        </ol>

        <a
          data-rise
          href="https://strakly.com/signup"
          className="mt-5 flex items-center justify-center rounded-full bg-lime py-2 text-[13px] font-bold text-[#0a0a0a] transition-transform hover:scale-[1.03]"
        >
          Start free: 3 months on us
        </a>
      </div>
    </div>
  );
}
