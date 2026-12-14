"use client";

import { useEffect, useState } from "react";

/**
 * A word that resolves out of static, like the System decrypting a record.
 * The element is server-rendered as plain text (so crawlers and reduced
 * motion see the real word instantly), then the client plays the decode once.
 */
const GLYPHS = "▚▞▛▜0123456789ABCDEFΞΔΣΩ#/\\|<>";

export function DecodeText({
  text,
  delay = 0,
  className,
}: {
  text: string;
  /** Seconds to wait before the decode starts. */
  delay?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    // Reduced motion keeps the server-rendered word; no decode at all.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let timer: ReturnType<typeof setInterval> | null = null;
    const timeout = setTimeout(() => {
      const total = text.length * 3 + 8;
      timer = setInterval(() => {
        frame += 1;
        const resolved = Math.floor((frame / total) * text.length * 1.4);
        setDisplay(
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < resolved) return char;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join(""),
        );
        if (frame >= total) {
          if (timer) clearInterval(timer);
          setDisplay(text);
        }
      }, 34);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      if (timer) clearInterval(timer);
    };
  }, [text, delay]);

  return <span className={className}>{display}</span>;
}
