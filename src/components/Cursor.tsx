"use client";

import { useEffect, useRef } from "react";

/** A ring that trails the normal cursor, grows over links and says "Drag" where dragging works. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    let pulled: HTMLElement | null = null;
    const label = (t: Element) => {
      const kind = t.closest("input, textarea, select") ? "off" : t.closest("a, button, summary, label") ? "link" : t.closest(".hero-canvas, .rack, .story-canvas") ? "drag" : "idle";
      if (el.dataset.kind !== kind) el.dataset.kind = kind;
    };
    // The page can move under a still pointer, so look again once scrolling settles.
    let timer = 0;
    const scrolled = () => {
      if (!el.dataset.kind) return;
      if (el.dataset.kind === "drag") el.dataset.kind = "idle";
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const t = document.elementFromPoint(tx, ty);
        if (t && el.dataset.kind) label(t);
      }, 120);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!el.dataset.kind) { x = tx; y = ty; }
      const t = e.target as Element;
      if (t instanceof Element) label(t);
      if (!frame) frame = requestAnimationFrame(tick);

      // Buttons lean toward the pointer and fill from where it enters.
      const b = t.closest?.<HTMLElement>(".button:not(:disabled)") ?? null;
      if (pulled && pulled !== b) pulled.style.removeProperty("translate");
      if (b) {
        const r = b.getBoundingClientRect();
        if (pulled !== b) {
          b.style.setProperty("--fx", `${e.clientX - r.left}px`);
          b.style.setProperty("--fy", `${e.clientY - r.top}px`);
        }
        b.style.translate = `${((e.clientX - r.left) / r.width - 0.5) * 8}px ${((e.clientY - r.top) / r.height - 0.5) * 6}px`;
      }
      pulled = b;
    };
    const leave = () => { delete el.dataset.kind; };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scrolled, { capture: true, passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scrolled, { capture: true });
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true"><span>Drag</span></div>;
}
