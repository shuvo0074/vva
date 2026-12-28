"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";

type Step = { by: "software" | "person"; title: string; body: string };

const FLOWS: { id: string; tab: string; steps: Step[] }[] = [
  {
    id: "invoices",
    tab: "Supplier invoices",
    steps: [
      { by: "software", title: "Reads the invoice", body: "Pulls supplier, amount and due date from the attachment." },
      { by: "software", title: "Matches the order", body: "Compares it with the purchase order on file." },
      { by: "person", title: "Checks the odd ones", body: "Calls the supplier when a total doesn't match." },
      { by: "software", title: "Enters the bill", body: "Adds it to your accounting system." },
      { by: "person", title: "Sends you a summary", body: "What is due, and what needs your approval." },
    ],
  },
  {
    id: "inquiries",
    tab: "Customer inquiries",
    steps: [
      { by: "software", title: "Sorts the inbox", body: "Separates orders, questions and complaints." },
      { by: "software", title: "Drafts a reply", body: "Uses your policies and past answers." },
      { by: "person", title: "Edits and sends", body: "Fixes the tone and catches what a draft misses." },
      { by: "person", title: "Handles complaints", body: "Talks to the customer and agrees on a solution." },
      { by: "software", title: "Logs the outcome", body: "Updates the customer record." },
    ],
  },
  {
    id: "bids",
    tab: "Government bids",
    steps: [
      { by: "software", title: "Watches the listings", body: "Flags new opportunities in your line of work." },
      { by: "person", title: "Picks the good fits", body: "Reads the scope and rules out poor matches." },
      { by: "software", title: "Builds the checklist", body: "Lists each required form and deadline." },
      { by: "person", title: "Prepares the proposal", body: "Gathers documents and drafts around your input." },
      { by: "person", title: "Runs the final check", body: "Confirms nothing is missing before it goes in." },
    ],
  },
];

const WHO = { software: "Automation", person: "Person" };
type By = Step["by"];

/** Smooth ribbon through the step heights; coordinates are in a 500 x 200 box. */
function ribbon(y: number[]) {
  let d = `M-10 ${y[0]}L50 ${y[0]}`;
  for (let i = 1; i < y.length; i++) {
    const x = 50 + i * 100;
    // Level under each step, curving only in the gap between them.
    d += `L${x - 84} ${y[i - 1]}C${x - 50} ${y[i - 1]} ${x - 60} ${y[i]} ${x - 26} ${y[i]}`;
  }
  return d + `L510 ${y[y.length - 1]}`;
}
const heights = (by: By[]): number[] => by.map((b) => (b === "software" ? 50 : 150));

/** Eases the ribbon to its new shape whenever a step changes hands. */
function useRibbon(by: By[]) {
  const key = by.join();
  const [y, setY] = useState(() => heights(by));
  const now = useRef(y);
  useEffect(() => {
    const from = now.current;
    const to = heights(key.split(",") as By[]);
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start = 0;
    const tick = (t: number) => {
      start ||= t;
      const k = quick ? 1 : Math.min(1, (t - start) / 700);
      const e = 1 - Math.pow(1 - k, 4);
      now.current = from.map((f, i) => f + (to[i] - f) * e);
      setY(now.current);
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [key]);
  return ribbon(y);
}

function Flow({ steps }: { steps: Step[] }) {
  const original = steps.map((s) => s.by);
  const [by, setBy] = useState(original);
  const path = useRibbon(by);
  const auto = by.filter((b) => b === "software").length;
  const changed = by.some((b, i) => b !== original[i]);
  return (
    <>
      <div className="flow-track">
        <svg className="flow-ribbon" viewBox="0 0 500 200" preserveAspectRatio="none" aria-hidden="true">
          <path d={path} />
          <path className="flow-light" d={path} />
        </svg>
        <ol>
          {steps.map((s, i) => (
            <li key={s.title} data-by={by[i]}>
              <button type="button" className="who" aria-label={`${s.title}: ${WHO[by[i]]}. Switch to ${WHO[by[i] === "software" ? "person" : "software"]}`} onClick={() => setBy(by.map((b, n) => (n === i ? (b === "software" ? "person" : "software") : b)))}>
                {WHO[by[i]]}
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 13V3M2.5 5.5 5 3l2.5 2.5M11 3v10m-2.5-2.5L11 13l2.5-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="flow-sum">
        <span role="status">{auto} of {steps.length} steps automated, {steps.length - auto} with a person.</span>
        {changed && <button type="button" onClick={() => setBy(original)}>Reset to our suggestion</button>}
      </p>
    </>
  );
}

export function Handoff() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (current + step + FLOWS.length) % FLOWS.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="handoff">
      <div role="tablist" aria-label="Example processes" className="tabs" onKeyDown={onKey}>
        {FLOWS.map((f, i) => (
          <button key={f.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${f.id}`} aria-controls={`panel-${f.id}`} aria-selected={i === current} tabIndex={i === current ? 0 : -1} onClick={() => setCurrent(i)}>
            {f.tab}
          </button>
        ))}
      </div>
      {FLOWS.map((f, i) => (
        <div key={f.id} role="tabpanel" id={`panel-${f.id}`} aria-labelledby={`tab-${f.id}`} hidden={i !== current} className="flow">
          <Flow steps={f.steps} />
        </div>
      ))}
      <p className="note">Illustrative examples. In a real project we agree with you on who does what.</p>
    </div>
  );
}
