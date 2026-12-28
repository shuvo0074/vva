"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { WORK } from "@/data/work";
import { LogoMark } from "./Logo";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** If WebGL fails for any reason, the flat logo simply stays. */
class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export function HeroStage() {
  const box = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [front, setFront] = useState(0);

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
  const project = WORK[front];

  return (
    <div className="hero-stage" ref={box} data-ready={ready}>
      <LogoMark className="hero-fallback" />
      {mounted && (
        <div className="hero-canvas" aria-hidden="true">
          <Guard>
            <HeroScene active={visible} drift={!paused && !still} still={still} onFront={setFront} onReady={onReady} />
          </Guard>
        </div>
      )}
      <div className="hero-cards" aria-hidden="true">
        <p className="hero-card c-assist"><b>Assist</b>Client call notes ready</p>
        <p className="hero-card c-build"><b>Build</b>New version in the store</p>
        <p className="hero-card c-automate"><b>Automate</b>Invoice read, waiting for your OK</p>
      </div>
      {ready && (
        <div className="hero-caption">
          <Link href={`/work/${project.slug}`}>{project.name}</Link>
          <span>{project.kind}</span>
          {!still && (
            <button type="button" onClick={() => setPaused((p) => !p)}>
              {paused ? "Play motion" : "Pause motion"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
