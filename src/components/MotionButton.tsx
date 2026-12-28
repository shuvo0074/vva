"use client";

import { setPaused, usePaused, useReduced } from "@/lib/motion";

export function MotionButton() {
  const paused = usePaused();
  if (useReduced()) return null;
  return <li className="motion-button"><button type="button" onClick={() => setPaused(!paused)}>{paused ? "Play motion" : "Pause motion"}</button></li>;
}
