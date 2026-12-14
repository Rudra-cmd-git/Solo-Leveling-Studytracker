"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A number that counts itself up when it scrolls into view. The final value
 * is server-rendered for crawlers and reduced motion; the client restarts
 * the count as a display flourish only.
 */
export function CountUp({
  value,
  duration = 1.4,
  decimals = 0,
  suffix,
  prefix,
  className,
}: {
  value: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(() => format(value));

  function format(n: number) {
    return `${prefix ?? ""}${n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix ?? ""}`;
  }

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // Reduced motion keeps the server-rendered final value; no effect at all.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / (duration * 1000), 1);
          // Ease-out expo: fast arrival, gentle settle.
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          setDisplay(format(value * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
