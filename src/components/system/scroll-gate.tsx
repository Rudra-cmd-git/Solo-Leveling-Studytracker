"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-linked life for the hero gate. As the stage leaves the viewport the
 * ring rotates, swells and dims, so the descent reads as machinery staying
 * behind rather than a static backdrop. One passive scroll listener, one
 * rAF per frame. Reduced-motion users keep the static ring.
 */
export function ScrollGate({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const stage = el.closest("section");
      const travel = Math.min(window.scrollY / (stage?.clientHeight || window.innerHeight), 1.2);
      const rotate = window.scrollY * 0.045;
      const scale = 1 + travel * 0.18;
      const dim = Math.max(1 - travel * 0.7, 0.3);
      el.style.transform = `translate(-50%, -50%) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = dim.toFixed(3);
    };

    const schedule = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ transform: "translate(-50%, -50%)", willChange: "transform, opacity" }}
    >
      {children}
    </div>
  );
}
