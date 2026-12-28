"use client";

import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DECK_QUERY } from "@/lib/deck";
import { createSwipeReader } from "@/lib/gesture";

const TRAVEL_MS = 760;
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

const Chevrons = () => [0, 1, 2].map((i) => <svg key={i} viewBox="0 0 14 24" aria-hidden="true" style={{ "--i": i } as React.CSSProperties}><path d="m2 4 8 8-8 8" /></svg>);

/**
 * Sections side by side on large screens: one swipe in any direction, or one arrow key, moves one panel.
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
    if (scrollY > 1) scrollTo({ top: 0, behavior: "smooth" }); // come back up from the footer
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
    let frame = 0;
    let inner = false;
    const swipes = createSwipeReader(TRAVEL_MS + 80);
    const place = () => (state.target >= 0 ? state.target : nearest());
    /** Moves one screen. The footer sits below the last one and is reached only by going down from there. */
    const page = (way: number, down: boolean) => {
      if (scrollY > 1) {
        if (way < 0) scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const at = place();
      if (way < 0 || at < deck.querySelectorAll("[data-stop]").length - 1) go(at + way);
      else if (down && state.target < 0) scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    };

    const wheel = (e: WheelEvent) => {
      if (!on() || e.ctrlKey || (e.target as Element).closest?.(".mega, .dock-panel")) return;
      const down = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
      const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1;
      const d = (down ? e.deltaY : e.deltaX) * unit;
      if (!d) return;
      const way = swipes.read(d, e.timeStamp);
      // Tall content, such as opened answers, scrolls first. That uses up the gesture.
      if (way) inner = down && scrollY <= 1 && innerScroll(e.target, deck, d);
      if (inner && down && innerScroll(e.target, deck, d)) return;
      if (e.cancelable) e.preventDefault();
      if (way && !inner) page(way, down);
    };
    const key = (e: KeyboardEvent) => {
      if (!on() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, select, textarea, [role=tab]") || (e.key === " " && t.closest("button, a, summary"))) return;
      const down = ["ArrowDown", "PageDown", " "].includes(e.key) && !e.shiftKey;
      const way = down || e.key === "ArrowRight" ? 1 : ["ArrowLeft", "ArrowUp", "PageUp", " "].includes(e.key) ? -1 : 0;
      const end = e.key === "Home" ? 0 : e.key === "End" ? Infinity : -1;
      if (!way && end < 0) return;
      e.preventDefault();
      if (e.repeat) return;
      if (end >= 0) go(end);
      else page(way, down);
    };
    // The logo links to the home page, which here means its first screen.
    const home = (e: MouseEvent) => {
      if (on() && !e.metaKey && !e.ctrlKey && (e.target as Element).closest?.('a[href="/"]')) go(0);
    };
    const scroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setCurrent(nearest());
        if (on()) sessionStorage.setItem(SAVED, String(deck.scrollLeft / deck.clientWidth));
      });
    };
    addEventListener("wheel", wheel, { passive: false });
    document.addEventListener("click", home);
    deck.addEventListener("scroll", scroll, { passive: true });
    addEventListener("keydown", key);
    return () => {
      removeEventListener("wheel", wheel);
      document.removeEventListener("click", home);
      deck.removeEventListener("scroll", scroll);
      removeEventListener("keydown", key);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(state.frame);
    };
  }, [go, nearest]);

  const last = current === stops.length - 1;
  // Only the last screen lets the page move down to the footer.
  useEffect(() => {
    const html = document.documentElement;
    html.toggleAttribute("data-deck-end", last);
    return () => html.removeAttribute("data-deck-end");
  }, [last]);

  return (
    <>
      <div className="deck" ref={ref}>{children}</div>
      <nav className="deck-nav" aria-label="Sections">
        <ol>
          {stops.map((s, i) => <li key={s}><button type="button" aria-label={s} aria-current={i === current ? "true" : undefined} onClick={() => go(i)}><span>{s}</span></button></li>)}
        </ol>
      </nav>
      <button type="button" className="deck-arrow deck-prev" data-on={current > 0} onClick={() => go(current - 1)} aria-label="Previous screen"><Chevrons /></button>
      <button type="button" className="deck-arrow deck-next" data-on={!last} onClick={() => go(current + 1)} aria-label="Next screen"><Chevrons /></button>
      <button type="button" className="deck-first" data-on={current > 0} onClick={() => go(0)} aria-label="Back to the first screen" title="Back to the first screen">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14M19 12H9.5m4.5-5-5 5 5 5" /></svg>
      </button>
    </>
  );
}
