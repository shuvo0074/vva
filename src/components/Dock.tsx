"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/data/site";

const HIDE = ["/book", "/contact", "/start"];

/** Small contact launcher. Offers WhatsApp only when a number is configured. */
export function Dock() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  if (HIDE.some((h) => path.startsWith(h))) return null;
  return (
    <div className="dock" onKeyDown={(e) => e.key === "Escape" && setOpenOn(null)}>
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
