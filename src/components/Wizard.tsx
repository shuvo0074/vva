"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { DIVISIONS, type DivisionId } from "@/data/divisions";
import { openEmail } from "@/lib/mail";
import { track } from "./Analytics";
import { MailFallback } from "./MailFallback";
import { SendButton, useSend } from "./SendButton";

const SIGNS: { id: string; text: string; points: Partial<Record<DivisionId, number>> }[] = [
  { id: "small", text: "Small tasks eat up my day", points: { assist: 2 } },
  { id: "customers", text: "Customers wait too long for a reply", points: { assist: 2, automate: 1 } },
  { id: "copy", text: "We copy data from one tool to another", points: { automate: 2 } },
  { id: "fit", text: "Our software doesn't fit how we work", points: { build: 2 } },
  { id: "idea", text: "I have an app or website to build", points: { build: 3 } },
  { id: "ai", text: "I want to use AI but don't know where", points: { automate: 2 } },
  { id: "bids", text: "We want to bid for more contracts", points: { assist: 2 } },
  { id: "reports", text: "Reports take hours to put together", points: { automate: 2, build: 1 } },
];
const PRESET: Record<DivisionId, string[]> = { assist: ["small"], build: ["idea"], automate: ["copy"] };
const WHEN = ["As soon as possible", "In the next three months", "Just exploring"];
const TITLES = ["What sounds familiar?", "When would you like to start?", "Here is where we would start"];

export function Wizard({ need }: { need?: DivisionId }) {
  const [step, setStep] = useState(0);
  const [signs, setSigns] = useState<string[]>(need ? PRESET[need] : []);
  const [when, setWhen] = useState(WHEN[0]);
  const [state, send] = useSend();
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);
  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };

  const score: Record<DivisionId, number> = { assist: 0, build: 0, automate: 0 };
  for (const s of SIGNS) if (signs.includes(s.id)) for (const [k, v] of Object.entries(s.points)) score[k as DivisionId] += v;
  if (need) score[need] += 1;
  const picks = DIVISIONS.filter((d) => score[d.id] >= 2).sort((a, b) => score[b.id] - score[a.id]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const names = picks.map((p) => p.name).join(" + ");
    openEmail(`${names} inquiry from ${get("company") || get("name")}`, [
      `Suggested services: ${names}`,
      `Start: ${when}`,
      "",
      "What sounds familiar:",
      ...SIGNS.filter((s) => signs.includes(s.id)).map((s) => `- ${s.text}`),
      "",
      get("details"),
      "",
      get("name"),
      get("company"),
      get("country"),
    ]);
    track("generate_lead", { method: "project_guide", service: names });
    send();
  }

  return (
    <div className="wizard">
      <ol className="wizard-steps" aria-label="Progress">
        {["Situation", "Timing", "Suggestion"].map((t, i) => <li key={t} aria-current={i === step ? "step" : undefined} data-done={i < step}>{t}</li>)}
      </ol>
      <h2 ref={heading} tabIndex={-1}>{TITLES[step]}</h2>

      {step === 0 && (
        <>
          <fieldset className="chips">
            <legend>Choose all that apply.</legend>
            {SIGNS.map((s) => (
              <label key={s.id}>
                <input type="checkbox" checked={signs.includes(s.id)} onChange={(e) => setSigns((v) => (e.target.checked ? [...v, s.id] : v.filter((x) => x !== s.id)))} />
                <span>{s.text}</span>
              </label>
            ))}
          </fieldset>
          <button type="button" className="button" disabled={signs.length === 0} onClick={() => go(1)}>Continue</button>
        </>
      )}

      {step === 1 && (
        <>
          <fieldset className="chips">
            <legend>A rough idea is fine.</legend>
            {WHEN.map((w) => (
              <label key={w}><input type="radio" name="when" checked={when === w} onChange={() => setWhen(w)} /><span>{w}</span></label>
            ))}
          </fieldset>
          <div className="wizard-nav">
            <button type="button" className="button" onClick={() => go(2)}>See the suggestion</button>
            <button type="button" className="button button-line" onClick={() => go(0)}>Back</button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div className="picks">
            {picks.map((p, i) => (
              <div key={p.id} className={`pick on-${p.id}`}>
                <h3>{p.name}</h3>
                <p>{i === 0 && picks.length > 1 ? "Start here. " : ""}{p.line}</p>
                <Link href={`/services/${p.id}`}>About {p.name}</Link>
              </div>
            ))}
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="field-row">
              <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
              <label><span>Company <small>(optional)</small></span><input name="company" autoComplete="organization" maxLength={120} /></label>
            </div>
            <label><span>Country <small>(optional)</small></span><input name="country" autoComplete="country-name" maxLength={60} /></label>
            <label><span>Anything to add? <small>(optional)</small></span><textarea name="details" rows={4} maxLength={1200} /></label>
            <p className="hint">This opens your email app with your answers filled in. Please don&rsquo;t include passwords.</p>
            <div className="wizard-nav">
              <SendButton state={state}>Write the email</SendButton>
              <button type="button" className="button button-line" onClick={() => go(0)}>Change my answers</button>
            </div>
            <MailFallback show={state === "opened"} />
          </form>
        </>
      )}
    </div>
  );
}
