"use client";

import Link from "next/link";
import { useState } from "react";
import { ASSIST_RATE } from "@/data/pricing";

type Currency = keyof typeof ASSIST_RATE;
const WEEKS = 52;

export function Calculator() {
  const [hours, setHours] = useState(15);
  const [cost, setCost] = useState("30");
  const [currency, setCurrency] = useState<Currency>("USD");
  const hourly = Number(cost);
  const valid = cost.trim() !== "" && Number.isFinite(hourly) && hourly > 0 && hourly <= 1000;
  const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  const rate = ASSIST_RATE[currency];
  const yearly = hours * hourly * WEEKS;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <label>
          <span>Hours a week you could hand over <output>{hours}</output></span>
          <input type="range" min={2} max={40} value={hours} onChange={(e) => setHours(Number(e.target.value))} style={{ "--fill": `${((hours - 2) / 38) * 100}%` } as React.CSSProperties} />
        </label>
        <div className="calc-row">
          <label>What an hour costs you now
            <input type="number" inputMode="decimal" min={1} max={1000} value={cost} onChange={(e) => setCost(e.target.value)} aria-invalid={!valid} aria-describedby="calc-help" />
          </label>
          <label>Currency
            <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>{Object.keys(ASSIST_RATE).map((c) => <option key={c}>{c}</option>)}</select>
          </label>
        </div>
        <p id="calc-help" className="hint">{valid ? "Use your own figure. Include salary, taxes and overheads, or the value of your own time." : "Enter an hourly cost between 1 and 1,000."}</p>
      </div>
      <div className="calc-result" aria-live="polite">
        <p>Those tasks cost you about</p>
        <strong>{valid ? money(yearly) : "\u2013"}</strong>
        <p>a year, and take {hours * WEEKS} hours.</p>
        {rate !== null && valid && <p>With VVA: about {money(hours * rate * WEEKS)} a year.</p>}
        <Link className="button" href="/start/assist">{rate === null ? "Get a quote to compare" : "Hire a virtual assistant"}</Link>
      </div>
    </div>
  );
}
