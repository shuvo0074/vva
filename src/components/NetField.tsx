"use client";

import { useEffect, useRef } from "react";
import { usePaused, useReduced } from "@/lib/motion";

const REACH = 150;

/** A quiet network of points. Nearby points connect, and the pointer joins in as one more node. */
export function NetField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const paused = usePaused();
  const reduced = useReduced();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const moving = !paused && !reduced;
    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];
    let w = 0, h = 0, frame = 0, last = 0, seen = false, shift = 0;
    const pointer = { x: -999, y: -999 };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      const all = moving ? [...nodes, { ...pointer, vx: 0, vy: 0, r: 0 }] : nodes;
      for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          const dx = all[i].x - all[j].x;
          const dy = all[i].y - all[j].y;
          const touch = j === nodes.length;
          const reach = touch ? REACH * 1.5 : REACH;
          const d = dx * dx + dy * dy;
          if (d > reach * reach) continue;
          ctx.strokeStyle = touch ? "#a9d3f5" : "#5f7fe6";
          ctx.globalAlpha = (1 - Math.sqrt(d) / reach) * (touch ? 0.65 : 0.4);
          ctx.beginPath();
          ctx.moveTo(all[i].x, all[i].y);
          ctx.lineTo(all[j].x, all[j].y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "#8cc4f0";
      for (const n of nodes) {
        const near = Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / (REACH * 1.5));
        ctx.globalAlpha = 0.45 + near * 0.55;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + near * 1.8, 0, 7);
        ctx.fill();
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const drag = shift;
      shift = 0;
      for (const n of nodes) {
        n.x += n.vx * dt - drag * 0.12 * n.r;
        n.y += n.vy * dt;
        if (n.x < -30) n.x = w + 30; else if (n.x > w + 30) n.x = -30;
        if (n.y < -30) n.y = h + 30; else if (n.y > h + 30) n.y = -30;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (seen && moving) frame = requestAnimationFrame((n) => { last = n; tick(n); });
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio, 1.5);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      let s = 11;
      const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
      nodes = Array.from({ length: Math.min(85, Math.round((w * h) / 15000)) }, () => ({ x: rand() * w, y: rand() * h, vx: (rand() - 0.5) * 16, vy: (rand() - 0.5) * 16, r: 0.9 + rand() * 1.4 }));
      draw();
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    // The field slides a little when the home page moves sideways.
    let lastLeft: number | null = null;
    const scroll = (e: Event) => {
      const el = e.target as HTMLElement;
      if (!el.classList?.contains("deck")) return;
      if (lastLeft !== null) shift += el.scrollLeft - lastLeft;
      lastLeft = el.scrollLeft;
    };
    const sizes = new ResizeObserver(resize);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    sizes.observe(canvas);
    io.observe(canvas);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { capture: true, passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      io.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll, { capture: true });
    };
  }, [paused, reduced]);

  return <canvas ref={ref} className={`net-field ${className}`} aria-hidden="true" />;
}
