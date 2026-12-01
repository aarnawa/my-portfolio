"use client";

import { useEffect, useRef } from "react";

// Soft snow behind the calendar. The cursor acts like a breeze.

type Flake = { x: number; y: number; r: number; vy: number; phase: number; sway: number };

export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let flakes: Flake[] = [];
    let wind = 0;
    let targetWind = 0;
    let lastX: number | null = null;
    let raf = 0;

    const make = (y?: number): Flake => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.6 + Math.random() * 2.2,
      vy: 0.25 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      sway: 0.2 + Math.random() * 0.6,
    });

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(160, (w * h) / 9000));
      flakes = Array.from({ length: count }, () => make());
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h);
      wind += (targetWind - wind) * 0.04;
      targetWind *= 0.96;
      for (const f of flakes) {
        if (!reduced) {
          f.y += f.vy * (0.6 + f.r * 0.35);
          f.x += Math.sin(t / 1400 + f.phase) * f.sway * 0.4 + wind * f.r * 0.6;
          if (f.y - f.r > h) Object.assign(f, make(-6));
          if (f.x > w + 8) f.x = -8;
          if (f.x < -8) f.x = w + 8;
        }
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(255, 244, 236, ${0.25 + f.r * 0.22})`;
        ctx!.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    }

    function onMove(e: PointerEvent) {
      if (lastX !== null) {
        targetWind = Math.max(-3, Math.min(3, targetWind + (e.clientX - lastX) * 0.02));
      }
      lastX = e.clientX;
    }

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
