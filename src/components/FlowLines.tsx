"use client";

import { useEffect, useRef } from "react";
import { usePaused, useReduced } from "@/lib/motion";

const LINES = 52;

/** The logo swoosh drawn as a sheet of fine lines that drifts and bends toward the pointer. */
export function FlowLines({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  const paused = usePaused();
  const reduced = useReduced();

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;
    const moving = !paused && !reduced;
    let w = 0, h = 0, frame = 0, last = 0, seen = false;
    let px = 0.7, py = 0.5, tx = 0.7, ty = 0.5, pull = 0, pullTo = 0;
    let stroke: CanvasGradient | string = "#69afe1";

    const draw = () => {
      const t = time.current;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.3;
      const step = Math.max(12, w / 90);
      for (let i = 0; i < LINES; i++) {
        const k = i / (LINES - 1);
        const spread = k - 0.5;
        ctx.globalAlpha = 0.14 + 0.8 * Math.pow(Math.sin(k * Math.PI), 1.5) * (0.65 + 0.35 * Math.sin(t * 0.7 + k * 9));
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const u = x / w;
          // A low start and a rising finish, as in the logo; the sheet twists where it narrows.
          const spine = 0.82 - 0.5 * u * u + 0.15 * Math.sin(u * 5.2 + 0.6 + t * 0.3);
          const width = 0.5 * Math.cos(u * 4.4 - 0.3 + t * 0.2) + 0.12;
          const ripple = 0.025 * Math.sin(u * 9 + k * 4 - t * 0.8);
          const near = Math.exp(-((u - px) ** 2) * 26);
          const y = spine + spread * width + ripple;
          ctx.lineTo(x, (y + (py - y) * near * 0.3 * pull) * h);
        }
        ctx.stroke();
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      time.current += dt;
      const e = 1 - Math.exp(-3.5 * dt);
      px += (tx - px) * e;
      py += (ty - py) * e;
      pull += (pullTo - pull) * e;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (seen && moving) frame = requestAnimationFrame((n) => { last = n; tick(n); });
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio, 1.75);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "rgba(64,84,200,0)");
      g.addColorStop(0.35, "#5470ea");
      g.addColorStop(0.75, "#69afe1");
      g.addColorStop(1, "#dceefb");
      stroke = g;
      draw();
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      pullTo = 1;
    };
    const leave = () => { pullTo = 0; };
    const sizes = new ResizeObserver(resize);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    sizes.observe(canvas);
    io.observe(canvas);
    if (moving) {
      parent.addEventListener("pointermove", move, { passive: true });
      parent.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      io.disconnect();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [paused, reduced]);

  return <canvas ref={ref} className={`flow-lines ${className}`} aria-hidden="true" />;
}
