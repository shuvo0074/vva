"use client";

import type { PointerEvent, ReactNode } from "react";

/** Lets child cards light up under the pointer through --mx and --my. */
export function Spot({ className, children }: { className?: string; children: ReactNode }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spot]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return <div className={className} onPointerMove={move}>{children}</div>;
}
