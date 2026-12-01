"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; tx: number; ty: number; size: number; alpha: number; target: number; dx: number; dy: number; magnet: number };

/** Drifting star field that leans gently toward the cursor. */
export default function Particles({ quantity = 120, staticity = 50, ease = 50 }: { quantity?: number; staticity?: number; ease?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: 0, y: 0 };
    let w = 0, h = 0, raf = 0;
    let dots: Dot[] = [];

    const make = (): Dot => ({
      x: Math.random() * w,
      y: Math.random() * h,
      tx: 0,
      ty: 0,
      size: Math.random() * 2 + 0.1,
      alpha: 0,
      target: Math.random() * 0.6 + 0.1,
      dx: (Math.random() - 0.5) * 0.2,
      dy: (Math.random() - 0.5) * 0.2,
      magnet: 0.1 + Math.random() * 4,
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: quantity }, make);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX - w / 2;
      mouse.y = e.clientY - h / 2;
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      dots = dots.map((d) => {
        const edge = Math.min(d.x + d.tx, w - d.x - d.tx, d.y + d.ty, h - d.y - d.ty);
        const fade = Math.max(0, Math.min(1, edge / 20));
        d.alpha = fade < 1 ? d.target * fade : Math.min(d.target, d.alpha + 0.02);
        d.x += d.dx;
        d.y += d.dy;
        d.tx += (mouse.x / (staticity / d.magnet) - d.tx) / ease;
        d.ty += (mouse.y / (staticity / d.magnet) - d.ty) / ease;
        const out = d.x < -d.size || d.x > w + d.size || d.y < -d.size || d.y > h + d.size;
        const dot = out ? make() : d;
        ctx.beginPath();
        ctx.arc(dot.x + dot.tx, dot.y + dot.ty, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${dot.alpha})`;
        ctx.fill();
        return dot;
      });
      raf = requestAnimationFrame(frame);
    };

    resize();
    frame();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) frame();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [quantity, staticity, ease]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-tl from-black via-zinc-600/20 to-black">
      <canvas ref={canvasRef} />
    </div>
  );
}
