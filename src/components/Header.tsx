"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";
import { LogoMark } from "./Logo";

export function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path; // navigating closes the menu
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        button.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label="Visionaries Virtual Aid, home">
          <LogoMark className="brand-mark" />
          <span>Visionaries<br />Virtual Aid</span>
        </Link>
        <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpenOn(open ? null : path)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" data-open={open}>
          {NAV.map((n) => {
            const current = path === n.href || path.startsWith(n.href + "/");
            return (
              <Link key={n.href} href={n.href} aria-current={current ? "page" : undefined} className={n.href === "/contact" ? "nav-cta" : undefined}>
                {n.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
