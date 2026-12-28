"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO } from "@/data/work";
import { hasWebGL, setPaused, usePaused } from "@/lib/motion";
import { Guard } from "./Guard";
import { LogoMark } from "./Logo";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function HeroStage() {
  const box = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const paused = usePaused();
  const [still, setStill] = useState(false);
  const [front, setFront] = useState(0);
  const [hover, setHover] = useState(-1);
  const tip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Let the text paint first, then load the 3D code.
    const t = setTimeout(() => {
      setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
      setMounted(hasWebGL());
    }, 200);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, []);

  const onReady = useCallback(() => setReady(true), []);
  const project = HERO[front];
  const hovered = HERO[hover];

  /** Keeps the name just above the pointer and inside the stage. */
  const follow = (e: React.PointerEvent) => {
    if (!tip.current || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const half = tip.current.offsetWidth / 2 + 12;
    const x = Math.max(half, Math.min(r.width - half, e.clientX - r.left));
    tip.current.style.transform = `translate(${x}px, ${e.clientY - r.top}px)`;
  };

  return (
    <div className="hero-stage" ref={box} data-ready={ready} onPointerMove={follow}>
      <LogoMark className="hero-fallback" />
      {mounted && (
        <div className="hero-canvas" aria-hidden="true">
          <Guard>
            <HeroScene active={visible} drift={!paused && !still} still={still} onFront={setFront} onHover={setHover} onReady={onReady} />
          </Guard>
        </div>
      )}
      <div className="hero-cards" aria-hidden="true">
        <p className="hero-card c-assist"><b>Assist</b>Client call notes ready</p>
        <p className="hero-card c-build"><b>Build</b>New version in the store</p>
        <p className="hero-card c-automate"><b>Automate</b>Invoice read, waiting for your OK</p>
      </div>
      <div ref={tip} className="hero-tip" data-on={hover >= 0} aria-hidden="true">
        <p><b>{hovered?.name}</b>{hovered?.kind}</p>
      </div>
      {ready && (
        <div className="hero-caption">
          <Link href={project.href}>{project.name}</Link>
          <span>{project.kind}</span>
          {!still && (
            <button type="button" onClick={() => setPaused(!paused)}>
              {paused ? "Play motion" : "Pause motion"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
