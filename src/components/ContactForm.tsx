"use client";

import type { FormEvent } from "react";
import { DIVISIONS } from "@/data/divisions";
import { openEmail } from "@/lib/mail";
import { track } from "./Analytics";
import { MailFallback } from "./MailFallback";
import { SendButton, useSend } from "./SendButton";

/** Contact message, or a discovery call request when `call` is set. */
export function ContactForm({ call = false }: { call?: boolean }) {
  const [state, send] = useSend();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const who = get("company") || get("name");
    openEmail(call ? `Discovery call request from ${who}` : `${get("topic")}: inquiry from ${who}`, [
      ...(call ? [`Topic: ${get("topic")}`, `Good times: ${get("times")}`, `Time zone: ${get("zone")}`, ""] : []),
      get("message"),
      "",
      get("name"),
      get("company"),
    ]);
    track("generate_lead", { method: call ? "discovery_call" : "contact_form" });
    send();
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-row">
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label><span>Company <small>(optional)</small></span><input name="company" autoComplete="organization" maxLength={120} /></label>
      </div>
      <label>
        What do you need?
        <select name="topic" defaultValue="Not sure yet">
          <option>Not sure yet</option>
          {DIVISIONS.map((d) => <option key={d.id} value={d.name}>{d.name}: {d.subtitle}</option>)}
          <option value="A combination">A combination</option>
        </select>
      </label>
      {call && (
        <div className="field-row">
          <label>Days and times that suit you<input name="times" required maxLength={120} placeholder="Tuesday or Thursday, 2 to 5 pm" /></label>
          <label>Your city or time zone<input name="zone" required maxLength={60} placeholder="London" /></label>
        </div>
      )}
      <label>
        {call ? "What should we talk about?" : "Tell us what you need"}
        <textarea name="message" rows={call ? 4 : 6} required minLength={10} maxLength={1500} />
      </label>
      <p className="hint">This opens your email app with the message filled in. Please don&rsquo;t include passwords.</p>
      <SendButton state={state}>{call ? "Request the call by email" : "Write the email"}</SendButton>
      <MailFallback show={state === "opened"} />
    </form>
  );
}
