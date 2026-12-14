"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * A card the System reacts to: a spotlight of cold light follows the cursor
 * across the surface, and the card tilts a degree or two toward the pointer,
 * like a pane of glass being nudged. Everything else on the page stays still.
 *
 * Motion and glow are delivered through --mx/--my/--tilt-x/--tilt-y custom
 * properties consumed by the `.holo` rules in globals.css, so the server
 * render is identical to the client render and the effect costs one
 * pointermove listener.
 */
export function SpotlightCard({
  children,
  className,
  style,
  tilt = true,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Set false on cards that already animate, to keep the screen calm. */
  tilt?: boolean;
  /** Render as a different semantic element (e.g. "li" inside a list). */
  as?: "div" | "li" | "article" | "section";
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const Tag = as as "div";

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    node.style.setProperty("--mx", `${px}px`);
    node.style.setProperty("--my", `${py}px`);
    if (tilt) {
      const nx = px / rect.width - 0.5;
      const ny = py / rect.height - 0.5;
      node.style.setProperty("--tilt-x", `${(-ny * 2.2).toFixed(2)}deg`);
      node.style.setProperty("--tilt-y", `${(nx * 2.6).toFixed(2)}deg`);
    }
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <Tag ref={ref} className={className} style={style} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </Tag>
  );
}
