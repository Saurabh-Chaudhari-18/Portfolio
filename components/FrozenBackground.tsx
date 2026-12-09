"use client";

import { useEffect, useRef } from "react";
import { useSeason } from "@/components/SeasonProvider";
import type { ParticleMotion } from "@/lib/seasons";

// Palette particle colours are authored as "rgba(r, g, b, a)". We paint each
// particle at its own alpha, so we strip the authored alpha and reassemble.
function particleRgba(base: string, alpha: number): string {
  const m = base.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!m) return base;
  return `rgba(${m[1]}, ${m[2]}, ${m[3]}, ${alpha.toFixed(3)})`;
}

type Particle = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  amp: number;
  alpha: number;
  len: number;
};

// Per-theme particle behaviour:
//   rain   — thin slanted streaks falling fast (monsoon)
//   drift  — slow dust motes rising in warm air (summer)
//   snow   — soft flakes falling and swaying (winter)
//   sparks — embers rising and flickering (Diwali)
function spawn(motion: ParticleMotion, w: number, h: number, initial: boolean): Particle {
  const rnd = Math.random;
  const r = 0.5 + Math.pow(rnd(), 2.2) * 2.4;
  const base: Particle = {
    x: rnd() * w,
    y: initial ? rnd() * h : -10,
    r,
    vy: 0,
    vx: 0,
    phase: rnd() * Math.PI * 2,
    amp: 0.5 + rnd() * 1.4,
    alpha: 0.25 + rnd() * 0.55,
    len: 0,
  };
  switch (motion) {
    case "rain":
      return {
        ...base,
        r: 0.6 + rnd() * 0.6,
        vy: 7 + rnd() * 6,
        vx: -1.4 - rnd() * 0.6,
        len: 10 + rnd() * 14,
        alpha: 0.15 + rnd() * 0.3,
        y: initial ? rnd() * h : -30,
      };
    case "drift":
      return {
        ...base,
        r: 0.5 + rnd() * 1.6,
        vy: -(0.08 + rnd() * 0.22),
        vx: (rnd() - 0.5) * 0.2,
        y: initial ? rnd() * h : h + 10,
      };
    case "sparks":
      return {
        ...base,
        r: 0.6 + Math.pow(rnd(), 2) * 2,
        vy: -(0.35 + rnd() * 0.9),
        vx: (rnd() - 0.5) * 0.3,
        y: initial ? rnd() * h : h + 10,
      };
    default:
      return { ...base, vy: 0.12 + r * 0.18 + rnd() * 0.25, vx: (rnd() - 0.5) * 0.15 };
  }
}

// Fixed full-viewport background behind everything (including the 3D
// keyboard). Layers: slow-drifting gradient "aurora" (CSS), a canvas of
// theme-specific particles with mouse parallax, then a vignette and grain.
// Pauses when the tab is hidden; draws a single still frame when the visitor
// prefers reduced motion.
export default function FrozenBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { palette } = useSeason();
  const particleColor = palette.particle;
  const haloColor = palette.particleHalo;
  const motion = palette.motion;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Soft dots and streaks look the same at 1x; rendering at 2x quadruples
    // the fill cost of a full-screen canvas every frame.
    const dpr = 1;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let parts: Particle[] = [];

    const seed = () => {
      const density = motion === "rain" ? 11000 : 18000;
      const target = Math.min(120, Math.max(40, Math.floor((w * h) / density)));
      parts = Array.from({ length: target }, () => spawn(motion, w, h, true));
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / w - 0.5) * 2;
      my = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    let last = performance.now();
    let running = !reduce;

    const onVisibility = () => {
      if (reduce) return;
      running = !document.hidden;
      if (running) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(raf);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const draw = (t: number) => {
      const dt = Math.min(64, t - last) / 16.6667;
      last = t;
      tx += (mx - tx) * 0.05;
      ty += (my - ty) * 0.05;
      ctx.clearRect(0, 0, w, h);

      for (const p of parts) {
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        p.phase += (motion === "sparks" ? 0.08 : 0.005) * dt;
        const gone = p.vy > 0 ? p.y > h + 30 : p.y < -30;
        if (gone) Object.assign(p, spawn(motion, w, h, false));
        if (p.x < -20) p.x = w + 20;
        else if (p.x > w + 20) p.x = -20;

        const depth = p.r / 2.6;
        const sway = motion === "rain" ? 0 : Math.sin(p.phase) * p.amp * 6;
        const px = p.x + sway - tx * 18 * depth;
        const py = p.y - ty * 12 * depth;

        if (motion === "rain") {
          ctx.strokeStyle = particleRgba(particleColor, p.alpha);
          ctx.lineWidth = p.r;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - p.vx * (p.len / p.vy), py - p.len);
          ctx.stroke();
          continue;
        }

        const flicker = motion === "sparks" ? 0.55 + 0.45 * Math.sin(p.phase * 1.7) : 1;
        const a = p.alpha * flicker;
        ctx.beginPath();
        ctx.fillStyle = particleRgba(particleColor, a);
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.r > 1.4) {
          ctx.beginPath();
          ctx.fillStyle = particleRgba(haloColor, a * (motion === "sparks" ? 0.45 : 0.2));
          ctx.arc(px, py, p.r * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (running) raf = requestAnimationFrame(draw);
    };
    if (reduce) draw(performance.now());
    else raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [particleColor, haloColor, motion]);

  return (
    <div
      aria-hidden
      className="frozen-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="frozen-aurora absolute inset-0" />
      <div className="frozen-aurora frozen-aurora--alt absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="frozen-vignette absolute inset-0" />
      <div className="frozen-grain absolute inset-0" />
    </div>
  );
}
