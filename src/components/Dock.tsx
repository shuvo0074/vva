"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/data/site";

const HIDE = ["/book", "/contact", "/start"];

/** Small contact launcher. Offers WhatsApp only when a number is configured. */
export function Dock() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const root = useRef<HTMLDivElement>(null);

  // Close on a click or focus outside, or Escape from anywhere.
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpenOn(null); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenOn(null); };
    addEventListener("pointerdown", outside);
    addEventListener("focusin", outside);
    addEventListener("keydown", key);
    return () => {
      removeEventListener("pointerdown", outside);
      removeEventListener("focusin", outside);
      removeEventListener("keydown", key);
    };
  }, [open]);

  if (HIDE.some((h) => path.startsWith(h))) return null;
  return (
    <div className="dock" ref={root}>
      <div id="dock-panel" className="dock-panel" hidden={!open}>
        <p>How would you like to talk?</p>
        {SITE.whatsapp && <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">WhatsApp</a>}
        <a href={`mailto:${SITE.email}`}>Email us</a>
        <Link href="/book">Book a Discovery Call</Link>
        <Link href="/start">Tell Us What You Need</Link>
      </div>
      <button type="button" className="dock-button" aria-expanded={open} aria-controls="dock-panel" onClick={() => setOpenOn(open ? null : path)}>{open ? "Close" : "Ask us"}</button>
    </div>
  );
}
