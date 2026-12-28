"use client";

import { useRef } from "react";
import { LogoMark } from "../Logo";
import { useSequence } from "./useSequence";

const PHASES = ["Sketch", "Shape", "Color", "In use"];

/** Our own mark, drawn from guides to color, then placed where a logo has to work. */
export function LogoScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { step, jump } = useSequence(ref, 3, 1700);
  return (
    <div ref={ref} className="scene s-logo" data-step={step}>
      <div className="canvas" aria-hidden="true">
        <div className="artboard">
          <svg className="guides" viewBox="0 0 400 300" preserveAspectRatio="none"><path d="M0 75H400M0 150H400M0 225H400M100 0V300M200 0V300M300 0V300M0 0 400 300M400 0 0 300" /></svg>
          <LogoMark />
        </div>
        <div className="use-card"><LogoMark /><i /><i /></div>
        <div className="use-icon"><LogoMark /></div>
        <div className="use-site"><span><LogoMark /><i /><i /></span></div>
      </div>
      <div className="phases" role="group" aria-label="Show a stage">
        {PHASES.map((p, i) => <button key={p} type="button" aria-pressed={i === step} data-done={i < step} onClick={() => jump(i)}>{p}</button>)}
      </div>
    </div>
  );
}
