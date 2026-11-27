"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Fades + slides its direct children in when the block scrolls into view.
 * Uses IntersectionObserver to trigger (robust with smooth scrolling and
 * hot reloads) and GSAP for the staggered animation itself.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.children);
    gsap.set(items, { y: 60, opacity: 0 });

    // Reveal once the block's top passes 85% of the viewport height. Checking
    // position on every scroll (rather than IntersectionObserver) also catches
    // blocks the page jumped straight past via anchor links / restored scroll.
    let done = false;
    const check = () => {
      if (done || el.getBoundingClientRect().top > window.innerHeight * 0.85) return;
      done = true;
      window.removeEventListener("scroll", check);
      gsap.to(items, {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.12,
        clearProps: "transform,opacity", // hand control back to CSS (hover effects)
      });
    };
    window.addEventListener("scroll", check, { passive: true });
    check();

    return () => {
      window.removeEventListener("scroll", check);
      gsap.killTweensOf(items);
      gsap.set(items, { clearProps: "transform,opacity" });
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
