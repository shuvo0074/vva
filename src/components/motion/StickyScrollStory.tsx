"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DIVISIONS } from "@/data/divisions";
import { isDeck } from "@/lib/deck";
import { hasWebGL, setPaused, usePaused, useReduced } from "@/lib/motion";
import { Arrow } from "../Arrow";
import { Guard } from "../Guard";

const MorphScene = dynamic(() => import("../MorphScene"), { ssr: false });
const WORDS = ["People", "Software", "AI"];

/** Three chapters beside one particle scene that reshapes itself as you scroll. */
export function StickyScrollStory() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const paused = usePaused();
  const reduced = useReduced();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const chapters = [...el.querySelectorAll<HTMLElement>(".chapter")];
    const measure = () => {
      const a = chapters[0].getBoundingClientRect();
      if (isDeck()) {
        settle((el.clientWidth / 6 - (a.left + a.width / 2)) / a.width);
        return;
      }
      const gap = chapters[1].getBoundingClientRect().top - a.top;
      const stage = el.querySelector(".story-stage")!.getBoundingClientRect();
      // On phones the scene sits above the text, so chapters change lower on the screen.
      const line = stage.width > el.clientWidth * 0.8 ? (stage.bottom + innerHeight) / 2 : innerHeight / 2;
      settle((line - (a.top + a.height / 2)) / gap);
    };
    const settle = (value: number) => {
      const raw = Math.min(2, Math.max(0, value));
      const whole = Math.min(1, Math.floor(raw));
      const part = Math.min(1, Math.max(0, (raw - whole - 0.22) / 0.56));
      progress.current = whole + part;
      setCurrent(Math.round(raw));
    };
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      setNear(hasWebGL());
      loader.disconnect();
    };
    const loader = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) load();
    }, { rootMargin: "900px" });
    const watcher = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    loader.observe(el);
    watcher.observe(el);
    // In the sideways layout the scene is one gesture away, so fetch it once the hero is running.
    const early = isDeck() ? setTimeout(load, 1500) : undefined;
    measure();
    addEventListener("scroll", measure, { capture: true, passive: true });
    addEventListener("resize", measure);
    return () => {
      loader.disconnect();
      watcher.disconnect();
      clearTimeout(early);
      removeEventListener("scroll", measure, { capture: true });
      removeEventListener("resize", measure);
    };
  }, []);

  const jump = (i: number) => {
    const el = root.current;
    const chapter = el?.querySelectorAll<HTMLElement>(".chapter")[i];
    const stage = el?.querySelector(".story-stage")?.getBoundingClientRect();
    if (!el || !chapter || !stage) return;
    if (isDeck()) {
      chapter.scrollIntoView({ inline: "start", block: "nearest", behavior: "smooth" });
      return;
    }
    const line = stage.width > el.clientWidth * 0.8 ? (stage.height + 80 + innerHeight) / 2 : innerHeight / 2;
    const r = chapter.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + r.height / 2 - line, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <div className="story" ref={root}>
      <div className="story-stage">
        <div className="story-canvas" aria-hidden="true">
          {near && <Guard><MorphScene active={visible} moving={!paused && !reduced} reduced={reduced} progress={progress} /></Guard>}
        </div>
        <div className="story-bar">
          <div className="story-words" role="group" aria-label="Jump to a division">
            {WORDS.map((w, i) => <button key={w} type="button" aria-pressed={i === current} onClick={() => jump(i)}>{w}</button>)}
          </div>
          {near && !reduced && <button type="button" className="quiet" onClick={() => setPaused(!paused)}>{paused ? "Play motion" : "Pause motion"}</button>}
        </div>
      </div>
      <div className="chapters">
        {DIVISIONS.map((d, i) => (
          <article key={d.id} className="chapter" data-stop={WORDS[i]} data-on={i === current}>
            <h3>{d.name}</h3>
            <p className="chapter-line">{d.headline}.</p>
            <p>{d.line}</p>
            <Link className="chapter-link" href={`/services/${d.id}`}>{d.action}<Arrow /></Link>
          </article>
        ))}
      </div>
    </div>
  );
}
