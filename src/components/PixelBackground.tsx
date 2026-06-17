"use client";

import { useEffect, useRef } from "react";

/**
 * Full-screen pixel-art parallax night world rendered on canvas.
 * Stars twinkle, a pixel moon glows, layered mountains parallax-scroll
 * with page scroll. Everything is drawn on a low-res buffer and scaled up
 * with nearest-neighbour for crisp pixels.
 */
export default function PixelBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SCALE = 2; // higher-res buffer for smoother (non-pixelated) sky
    let W = 0;
    let H = 0;
    let raf = 0;
    let t = 0;
    let scrollY = window.scrollY;

    type Star = { x: number; y: number; r: number; phase: number; speed: number };
    let stars: Star[] = [];

    const rng = (a: number, b: number) => a + Math.random() * (b - a);

    const buildStars = () => {
      const count = Math.floor((W * H) / 4200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.82,
        r: Math.random() < 0.85 ? 1 : 2,
        phase: Math.random() * Math.PI * 2,
        speed: rng(0.01, 0.04),
      }));
    };

    const resize = () => {
      W = Math.ceil(window.innerWidth / SCALE);
      H = Math.ceil(window.innerHeight / SCALE);
      canvas.width = W;
      canvas.height = H;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.imageSmoothingEnabled = true;
      buildStars();
    };
    resize();
    window.addEventListener("resize", resize);

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Draw a pixel mountain ridge using a seeded zig-zag
    const drawRidge = (
      baseY: number,
      amp: number,
      step: number,
      color: string,
      offset: number,
      seed: number
    ) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-step, H);
      let x = -step;
      while (x <= W + step) {
        const n =
          Math.sin((x + offset) * 0.015 + seed) * amp +
          Math.sin((x + offset) * 0.06 + seed * 2) * (amp * 0.35);
        const y = Math.round((baseY + n) / 2) * 2;
        ctx.lineTo(Math.round(x), y);
        x += step;
      }
      ctx.lineTo(W + step, H);
      ctx.closePath();
      ctx.fill();
    };

    const draw = () => {
      t += 1;

      // Sky gradient (banded for pixel feel)
      const bands = 7;
      const top = [10, 8, 26];
      const bot = [30, 16, 54];
      for (let b = 0; b < bands; b++) {
        const f = b / (bands - 1);
        const r = Math.round(top[0] + (bot[0] - top[0]) * f);
        const g = Math.round(top[1] + (bot[1] - top[1]) * f);
        const bl = Math.round(top[2] + (bot[2] - top[2]) * f);
        ctx.fillStyle = `rgb(${r},${g},${bl})`;
        ctx.fillRect(0, Math.floor((H * b) / bands), W, Math.ceil(H / bands) + 1);
      }

      // Moon (pixel disc) with parallax
      const moonX = Math.round(W * 0.78);
      const moonY = Math.round(H * 0.22 - scrollY * 0.02);
      const moonR = Math.max(8, Math.round(W * 0.05));
      ctx.fillStyle = "rgba(255,236,160,0.18)";
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe9a8";
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e9cf86";
      ctx.fillRect(moonX - moonR + 4, moonY - 2, 3, 3);
      ctx.fillRect(moonX + 1, moonY + 3, 4, 4);
      ctx.fillRect(moonX - 2, moonY - moonR + 5, 2, 2);

      // Stars
      for (const s of stars) {
        s.phase += s.speed;
        const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        const py = s.y - scrollY * 0.03;
        if (py < -2) continue;
        ctx.fillStyle = `rgba(220,235,255,${tw})`;
        ctx.fillRect(Math.round(s.x), Math.round(py), s.r, s.r);
      }

      // Parallax mountain layers (move with scroll)
      drawRidge(H * 0.72 - scrollY * 0.06, H * 0.05, 3, "#241a4a", t * 0.15, 1.3);
      drawRidge(H * 0.82 - scrollY * 0.11, H * 0.07, 3, "#1a1336", t * 0.28, 4.1);
      drawRidge(H * 0.93 - scrollY * 0.17, H * 0.06, 2, "#0e0a22", t * 0.45, 7.7);

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
