"use client";

import { useEffect, useRef } from "react";

/**
 * The cosmic sky: a canvas of stars behind the whole product.
 *
 * Three depth layers drift at different speeds, so scrolling feels like
 * moving through space rather than past a wallpaper. Every few seconds a
 * meteor crosses a quiet corner of the sky. The canvas pauses when the tab
 * is hidden and shuts off entirely for reduced-motion hunters, in which case
 * a single static frame is painted once — the depth stays, the motion goes.
 */
const LAYER_COUNT = [90, 46, 22] as const;
const LAYER_SPEED = [0.006, 0.016, 0.034] as const;
const LAYER_SIZE = [0.7, 1.1, 1.7] as const;

type Star = { x: number; y: number; r: number; tw: number; hue: number };

export function CosmicSky() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let scrollY = window.scrollY;
    let raf = 0;
    let running = true;
    let last = performance.now();
    let meteorAt = 2600;

    let layers: { stars: Star[]; speed: number; size: number }[] = [];
    type Meteor = { x: number; y: number; vx: number; vy: number; life: number };
    let meteor: Meteor | null = null;

    const seed = (count: number) => (index: number) => {
      // Deterministic pseudo-random so every visitor sees the same sky.
      const t = Math.sin((index + 1) * 12.9898 + count * 78.233) * 43758.5453;
      return t - Math.floor(t);
    };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      layers = LAYER_COUNT.map((count, layerIndex) => {
        const rand = seed(layerIndex);
        const stars: Star[] = Array.from({ length: count }, (_, i) => ({
          x: rand(i) * width,
          y: rand(i + 0.5) * height,
          r: LAYER_SIZE[layerIndex] * (0.5 + rand(i + 0.25) * 0.9),
          tw: rand(i + 0.75) * Math.PI * 2,
          hue: rand(i + 0.9),
        }));
        return { stars, speed: LAYER_SPEED[layerIndex], size: LAYER_SIZE[layerIndex] };
      });
    };

    const draw = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      ctx.clearRect(0, 0, width, height);

      const parallax = scrollY;

      for (const layer of layers) {
        for (const star of layer.stars) {
          // Layered parallax: deeper stars move less with the page.
          const y = (((star.y - parallax * layer.speed) % height) + height) % height;
          const twinkle = 0.55 + 0.45 * Math.sin(now * 0.0012 + star.tw);
          const alpha = (0.25 + layer.speed * 14) * twinkle;
          ctx.beginPath();
          ctx.arc(star.x, y, star.r, 0, Math.PI * 2);
          // Most stars are cold; a few carry gold — the Monarch's constellation.
          ctx.fillStyle =
            star.hue > 0.93
              ? `rgba(240, 214, 160, ${alpha + 0.15})`
              : `rgba(190, 224, 255, ${alpha})`;
          ctx.fill();
        }
      }

      // One meteor at a time, born far from the centre so it never fights
      // the copy for attention.
      if (meteor) {
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;
        meteor.life -= dt;
        const tail = 90;
        const grad = ctx.createLinearGradient(
          meteor.x,
          meteor.y,
          meteor.x - meteor.vx * tail,
          meteor.y - meteor.vy * tail,
        );
        grad.addColorStop(0, `rgba(210, 240, 255, ${Math.max(meteor.life / 900, 0)})`);
        grad.addColorStop(1, "rgba(210, 240, 255, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * tail, meteor.y - meteor.vy * tail);
        ctx.stroke();
        if (meteor.life <= 0) meteor = null;
      } else {
        meteorAt -= dt;
        if (meteorAt <= 0) {
          meteorAt = 9000 + Math.random() * 9000;
          const edge = Math.random() < 0.5;
          const startX = edge ? width * (0.55 + Math.random() * 0.4) : width * (0.05 + Math.random() * 0.4);
          meteor = {
            x: startX,
            y: height * (0.05 + Math.random() * 0.3),
            vx: (edge ? -1 : 1) * (0.16 + Math.random() * 0.1),
            vy: 0.09 + Math.random() * 0.06,
            life: 900,
          };
        }
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    build();
    if (reduced) {
      // One still frame: the same sky, minus the passage of time.
      draw(performance.now());
      running = false;
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
    }
    window.addEventListener("resize", build);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", build);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="cosmic-sky" aria-hidden />;
}
