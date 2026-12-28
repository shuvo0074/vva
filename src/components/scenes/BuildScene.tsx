"use client";

import { MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { DURATION, EASE } from "../motion/config";
import { useSequence } from "./useSequence";

const PHASES = [
  { id: "idea", name: "Idea" },
  { id: "web", name: "Website" },
  { id: "mobile", name: "Mobile app" },
  { id: "desktop", name: "Desktop app" },
];
const END: Record<string, number> = { "web-development": 1, "mobile-app-development": 2 };
const BLOCKS = ["bar", "side", "hero", "one", "two", "three", "action"];

/** The same seven blocks rearrange from a sketch into a website, a phone app and a desktop app. */
export function BuildScene({ service = "" }: { service?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { step, jump } = useSequence(ref, END[service] ?? 3, 1700);
  return (
    <div ref={ref} className="scene s-build" data-phase={PHASES[step].id}>
      <MotionConfig transition={{ duration: DURATION.slow, ease: EASE }}>
        <div className="canvas" aria-hidden="true">
          <m.div layout className="frame" style={{ borderRadius: step === 2 ? 34 : 14 }}>
            {BLOCKS.map((b) => <m.div layout key={b} className={`block b-${b}`} style={{ borderRadius: 7 }} />)}
          </m.div>
        </div>
      </MotionConfig>
      <div className="phases" role="group" aria-label="Show a stage">
        {PHASES.map((p, i) => <button key={p.id} type="button" aria-pressed={i === step} data-done={i < step} onClick={() => jump(i)}>{p.name}</button>)}
      </div>
    </div>
  );
}
