"use client";

import type { PointerEvent, ReactNode } from "react";

/** Child cards light up under the pointer (--mx, --my) and tilt toward it (--rx, --ry). */
export function Spot({ className, children }: { className?: string; children: ReactNode }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spot]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (e.pointerType !== "mouse") return;
    card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    card.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`);
  };
  const out = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spot]");
    if (!card || card.contains(e.relatedTarget as Node | null)) return;
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
  };
  return <div className={className} onPointerMove={move} onPointerOut={out}>{children}</div>;
}
