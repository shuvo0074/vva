"use client";

import { useRef } from "react";
import { Tick } from "../Tick";
import { useSequence } from "./useSequence";

const LAST = 5;
const KINDS = {
  ai: { from: "Customer question", ai: "AI drafts a reply", check: "Your team checks it", a: "Reply sent", b: "Record updated", status: ["A question arrives.", "AI reads it and looks up your policies.", "A draft is ready.", "A person checks the draft.", "Approved.", "Reply sent and record updated."] },
  process: { from: "New order", ai: "AI reads the order", check: "You approve", a: "Invoice created", b: "Stock updated", status: ["An order arrives.", "AI reads the details.", "The order is matched to stock.", "Waiting for your approval.", "Approved.", "Invoice created and stock updated."] },
};
/** How far each connection has been travelled, by the step that switches it on. */
const WIRES = [
  { d: "M100 48V126", at: 1 },
  { d: "M100 158V206C100 226 112 236 132 236H202", at: 3 },
  { d: "M268 218V150C268 124 282 110 312 109", at: 5 },
  { d: "M268 218V80C268 50 282 37 312 36", at: 5 },
];

/** An example workflow that pauses for a person before it finishes. */
export function AutomateScene({ service = "" }: { service?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { step, jump } = useSequence(ref, LAST, 1300);
  const k = KINDS[service === "business-process-automation" ? "process" : "ai"];
  const node = (cls: string, at: number, text: string, done = at + 1) => (
    <span className={`flow-node ${cls}`} data-on={step >= at} data-done={step >= done}><i><Tick /></i>{text}</span>
  );
  return (
    <div ref={ref} className="scene s-automate" data-step={step}>
      <div className="canvas" aria-hidden="true">
        <svg viewBox="0 0 420 280">
          {WIRES.map((w) => <g key={w.d} data-on={step >= w.at}><path d={w.d} /><path className="live" pathLength={1} d={w.d} /></g>)}
        </svg>
        {node("n-from", 0, k.from)}
        {node("n-ai", 1, k.ai, 3)}
        {node("n-check", 3, k.check)}
        {node("n-a", 5, k.a, 5)}
        {node("n-b", 5, k.b, 5)}
      </div>
      <p className="scene-bar"><span>{k.status[step]}</span><button type="button" onClick={() => jump(0, true)} disabled={step < LAST}>Play again</button></p>
    </div>
  );
}
