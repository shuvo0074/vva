"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DIVISIONS } from "@/data/divisions";
import { SERVICES } from "@/data/services";
import { NAV } from "@/data/site";
import { Arrow } from "./Arrow";
import { LogoMark } from "./Logo";

type Open = { path: string; panel: "menu" | "mega" } | null;

export function Header() {
  const path = usePathname();
  const [state, setState] = useState<Open>(null);
  const open = state?.path === path ? state.panel : null; // navigating closes everything
  const menu = open !== null;
  const mega = open === "mega";
  const root = useRef<HTMLElement>(null);
  const megaButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setState(null);
      (menuButton.current?.offsetParent ? menuButton : megaButton).current?.focus();
    };
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setState(null);
    };
    addEventListener("keydown", key);
    addEventListener("pointerdown", outside);
    addEventListener("focusin", outside);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("pointerdown", outside);
      removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <header className="site-header" ref={root}>
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label="Visionaries Virtual Aid, home" onClick={() => setState(null)}>
          <LogoMark className="brand-mark" />
          <span>Visionaries<br />Virtual Aid</span>
        </Link>
        <nav id="site-nav" aria-label="Main" data-open={menu}>
          {NAV.map((n) => {
            const current = n.href === "/" ? path === "/" : path === n.href || path.startsWith(n.href + "/");
            if (n.href === "/services")
              return (
                <div key={n.href} className="mega-item">
                  <button ref={megaButton} type="button" className="nav-link" data-current={current} aria-expanded={mega} aria-controls="mega" onClick={() => setState(mega ? (menuButton.current?.offsetParent ? { path, panel: "menu" } : null) : { path, panel: "mega" })}>
                    Services
                    <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <div id="mega" className="mega" data-open={mega}>
                    <div className="mega-grid">
                      {DIVISIONS.map((d) => (
                        <div key={d.id} className={`mega-col on-${d.id}`}>
                          <Link href={`/services/${d.id}`} className="mega-head">
                            <strong>{d.name}</strong>
                            <span>{d.subtitle}</span>
                            <Arrow />
                          </Link>
                          <ul>
                            {SERVICES.filter((s) => s.division === d.id).map((s) => (
                              <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mega-foot">
                      <Link href="/services">All services</Link>
                      <Link href="/start">Not sure? Answer three questions</Link>
                    </p>
                  </div>
                </div>
              );
            return (
              <Link key={n.href} href={n.href} className="nav-link" aria-current={current ? "page" : undefined} onClick={() => setState(null)}>
                {n.label}
              </Link>
            );
          })}
          <Link href="/book" className="button button-small nav-book">Book a Discovery Call</Link>
        </nav>
        <Link href="/book" className="button button-small header-book">Book a Discovery Call</Link>
        <button ref={menuButton} type="button" className="menu-button" aria-expanded={menu} aria-controls="site-nav" onClick={() => setState(menu ? null : { path, panel: "menu" })}>
          {menu ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
