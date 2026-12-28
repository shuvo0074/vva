"use client";

import { useEffect, useRef, useState } from "react";
import { Tick } from "./Mocks";

const FIELDS = [
  { label: "Supplier", value: "Northgate Paper Co." },
  { label: "Invoice", value: "NP-2041" },
  { label: "Due", value: "14 March" },
  { label: "Total", value: "$1,284.00" },
];
const LAST = FIELDS.length + 2;

/** A simulated run. Step 0 is idle; the run stops for approval at LAST. */
export function InvoiceDemo() {
  const [step, setStep] = useState(0);
  const [verdict, setVerdict] = useState<null | "approved" | "held">(null);

  useEffect(() => {
    if (step === 0 || step >= LAST) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 1 ? 900 : 620);
    return () => clearTimeout(t);
  }, [step]);

  // Starts by itself the first time it is well in view, unless motion is reduced or paused.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!box.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (!document.documentElement.hasAttribute("data-paused")) setStep((s) => s || 1);
    }, { threshold: 0.6 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const run = () => {
    setVerdict(null);
    setStep(1);
  };
  const status = verdict === "approved" ? "Approved. The bill is entered and the payment is scheduled." : verdict === "held" ? "Held. The supplier gets a question about the $84 difference." : step === LAST ? "The total is $84 above the order. Waiting for a person." : step === 0 ? "Ready to read one invoice." : "Reading the invoice.";

  return (
    <div className="demo" data-step={step} ref={box}>
      <div className="paper" aria-hidden="true">
        <strong>Northgate Paper Co.</strong>
        <span>Invoice NP-2041</span>
        <hr />
        <p><span>Card stock, 40 reams</span><span>$960.00</span></p>
        <p><span>Envelopes, 12 boxes</span><span>$240.00</span></p>
        <p><span>Delivery</span><span>$84.00</span></p>
        <hr />
        <p className="sum"><span>Total due 14 March</span><span>$1,284.00</span></p>
        {step > 0 && step < LAST && <i className="scan" />}
      </div>
      <div className="console">
        <dl>
          {FIELDS.map((f, i) => (
            <div key={f.label} data-on={step >= i + 2}><dt>{f.label}</dt><dd>{step >= i + 2 ? f.value : "\u2013"}</dd></div>
          ))}
        </dl>
        <p className="console-status" role="status">{verdict === "approved" && <Tick />}{status}</p>
        <div className="console-actions">
          {step === LAST && !verdict ? (
            <>
              <button type="button" className="button" onClick={() => setVerdict("approved")}>Approve it</button>
              <button type="button" className="button button-line" onClick={() => setVerdict("held")}>Ask the supplier</button>
            </>
          ) : (
            <button type="button" className="button" onClick={run} disabled={step > 0 && step < LAST}>{verdict ? "Run it again" : step > 0 ? "Reading\u2026" : "Run the automation"}</button>
          )}
        </div>
      </div>
    </div>
  );
}
