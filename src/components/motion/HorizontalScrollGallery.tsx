"use client";

import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DECK_QUERY } from "@/lib/deck";

const TRAVEL_MS = 760;
const SETTLE_MS = 300; // one trackpad gesture moves one panel
const DEADZONE = 4;
const SAVED = "vva-deck";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Remember browser back/forward so the deck can return to where the visitor was. */
let popped = 0;
if (typeof window !== "undefined") addEventListener("popstate", () => { popped = Date.now(); });

/** True when something under the pointer can still scroll by itself in this direction. */
function innerScroll(target: EventTarget | null, deck: HTMLElement, dy: number) {
  for (let el = target as HTMLElement | null; el && el !== deck; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 24) continue; // a few spare pixels must not use up a gesture
    const o = getComputedStyle(el).overflowY;
    if (o !== "auto" && o !== "scroll") continue;
    if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2) return true;
  }
  return false;
}

/**
 * Sections side by side on large screens: one wheel gesture or arrow key moves one panel.
 * On phones, small windows, touch screens and with reduced motion it is an ordinary vertical page.
 * Every element marked data-stop is a resting place; its value names it in the navigation.
 */
export function HorizontalScrollGallery({ children, stops }: { children: ReactNode; stops: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const run = useRef({ frame: 0, target: -1 });

  const lefts = useCallback(() => {
    const deck = ref.current!;
    const origin = deck.getBoundingClientRect().left - deck.scrollLeft;
    return [...deck.querySelectorAll<HTMLElement>("[data-stop]")].map((s) => s.getBoundingClientRect().left - origin);
  }, []);
  const nearest = useCallback(() => {
    const x = ref.current!.scrollLeft;
    let best = 0;
    const all = lefts();
    all.forEach((l, i) => { if (Math.abs(l - x) < Math.abs(all[best] - x)) best = i; });
    return best;
  }, [lefts]);

  const go = useCallback((index: number) => {
    const deck = ref.current;
    if (!deck) return;
    const all = lefts();
    const i = Math.max(0, Math.min(all.length - 1, index));
    const from = deck.scrollLeft;
    const by = all[i] - from;
    const moving = run.current.target >= 0;
    cancelAnimationFrame(run.current.frame);
    run.current.target = i;
    deck.dataset.moving = "";
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / TRAVEL_MS);
      const e = moving ? 1 - (1 - t) ** 3 : t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      deck.scrollLeft = from + by * e;
      if (t < 1) run.current.frame = requestAnimationFrame(step);
      else {
        run.current.target = -1;
        delete deck.dataset.moving;
      }
    };
    run.current.frame = requestAnimationFrame(step);
  }, [lefts]);

  useIsomorphicLayoutEffect(() => {
    const mq = matchMedia(DECK_QUERY);
    const html = document.documentElement;
    const apply = () => html.toggleAttribute("data-deck", mq.matches);
    apply();
    if (mq.matches && Date.now() - popped < 3000) ref.current!.scrollLeft = Number(sessionStorage.getItem(SAVED)) * ref.current!.clientWidth;
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      html.removeAttribute("data-deck");
    };
  }, []);

  useEffect(() => {
    const deck = ref.current!;
    const state = run.current;
    const on = () => document.documentElement.hasAttribute("data-deck");
    let busy = 0;
    let frame = 0;
    const place = () => (state.target >= 0 ? state.target : nearest());

    const wheel = (e: WheelEvent) => {
      if (!on() || e.ctrlKey) return;
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (scrollY > 1 || Math.abs(d) < DEADZONE) return;
      if (!busy && innerScroll(e.target, deck, d)) return;
      const at = place();
      const last = deck.querySelectorAll("[data-stop]").length - 1;
      if (!busy && at === last && d > 0) return; // carry on down to the footer
      e.preventDefault();
      const fresh = !busy;
      clearTimeout(busy);
      busy = window.setTimeout(() => { busy = 0; }, SETTLE_MS);
      if (fresh) go(at + (d > 0 ? 1 : -1));
    };
    const key = (e: KeyboardEvent) => {
      if (!on() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, select, textarea, [role=tab]") || (e.key === " " && t.closest("button, a, summary"))) return;
      const d = ["ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey) ? 1 : ["ArrowLeft", "PageUp"].includes(e.key) || e.key === " " ? -1 : 0;
      if (!d || scrollY > 1 || (d > 0 && place() === deck.querySelectorAll("[data-stop]").length - 1)) return;
      e.preventDefault();
      go(place() + d);
    };
    const scroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setCurrent(nearest());
        if (on()) sessionStorage.setItem(SAVED, String(deck.scrollLeft / deck.clientWidth));
      });
    };
    deck.addEventListener("wheel", wheel, { passive: false });
    deck.addEventListener("scroll", scroll, { passive: true });
    addEventListener("keydown", key);
    return () => {
      deck.removeEventListener("wheel", wheel);
      deck.removeEventListener("scroll", scroll);
      removeEventListener("keydown", key);
      clearTimeout(busy);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(state.frame);
    };
  }, [go, nearest]);

  return (
    <>
      <div className="deck" ref={ref}>{children}</div>
      <nav className="deck-nav" aria-label="Sections">
        <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous section">&larr;</button>
        <ol>
          {stops.map((s, i) => <li key={s}><button type="button" aria-label={s} aria-current={i === current ? "true" : undefined} onClick={() => go(i)}><span>{s}</span></button></li>)}
        </ol>
        <button type="button" onClick={() => go(current + 1)} disabled={current === stops.length - 1} aria-label="Next section">&rarr;</button>
      </nav>
    </>
  );
}
