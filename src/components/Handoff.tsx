"use client";

import { type KeyboardEvent, useRef, useState } from "react";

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

/** Smooth ribbon through the step positions; coordinates are in a 500 x 200 box. */
function ribbon(steps: Step[]) {
  const y = (s: Step) => (s.by === "software" ? 50 : 150);
  let d = `M-10 ${y(steps[0])}L50 ${y(steps[0])}`;
  for (let i = 1; i < steps.length; i++) {
    const x = 50 + i * 100;
    // Level under each step, curving only in the gap between them.
    d += `L${x - 84} ${y(steps[i - 1])}C${x - 50} ${y(steps[i - 1])} ${x - 60} ${y(steps[i])} ${x - 26} ${y(steps[i])}`;
  }
  return d + `L510 ${y(steps[steps.length - 1])}`;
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
          <svg className="flow-ribbon" viewBox="0 0 500 200" preserveAspectRatio="none" aria-hidden="true">
            <path d={ribbon(f.steps)} />
          </svg>
          <ol>
            {f.steps.map((s) => (
              <li key={s.title} data-by={s.by}>
                <span className="who">{WHO[s.by]}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
      <p className="note">Illustrative examples. Your process sets the real steps.</p>
    </div>
  );
}
