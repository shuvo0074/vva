"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DIVISIONS } from "@/data/divisions";
import { hasWebGL, setPaused, usePaused, useReduced } from "@/lib/motion";
import { Arrow } from "./Arrow";
import { Guard } from "./Guard";

const MorphScene = dynamic(() => import("./MorphScene"), { ssr: false });
const WORDS = ["People", "Software", "AI"];

/** Three chapters beside one particle scene that reshapes itself as you scroll. */
export function DivisionStory() {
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
      const gap = chapters[1].getBoundingClientRect().top - a.top;
      const stage = el.querySelector(".story-stage")!.getBoundingClientRect();
      // On phones the scene sits above the text, so chapters change lower on the screen.
      const line = stage.width > el.clientWidth * 0.8 ? (stage.bottom + innerHeight) / 2 : innerHeight / 2;
      const raw = Math.min(2, Math.max(0, (line - (a.top + a.height / 2)) / gap));
      const whole = Math.min(1, Math.floor(raw));
      const part = Math.min(1, Math.max(0, (raw - whole - 0.22) / 0.56));
      progress.current = whole + part;
      setCurrent(Math.round(raw));
    };
    let started = false;
    const loader = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      setNear(hasWebGL());
      loader.disconnect();
    }, { rootMargin: "900px" });
    const watcher = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    loader.observe(el);
    watcher.observe(el);
    measure();
    addEventListener("scroll", measure, { passive: true });
    addEventListener("resize", measure);
    return () => {
      loader.disconnect();
      watcher.disconnect();
      removeEventListener("scroll", measure);
      removeEventListener("resize", measure);
    };
  }, []);

  const jump = (i: number) => {
    const el = root.current;
    const chapter = el?.querySelectorAll<HTMLElement>(".chapter")[i];
    const stage = el?.querySelector(".story-stage")?.getBoundingClientRect();
    if (!el || !chapter || !stage) return;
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
          <article key={d.id} className="chapter" data-on={i === current}>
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
