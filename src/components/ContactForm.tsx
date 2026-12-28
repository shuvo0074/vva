"use client";

import { type FormEvent, useState } from "react";
import { BUILD, RUN } from "@/data/services";
import { SITE } from "@/data/site";

export function ContactForm() {
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = `${get("topic")}: inquiry from ${get("company") || get("name")}`;
    const body = [get("message"), "", get("name"), get("company")].filter((l, i) => l || i === 1).join("\r\n");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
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
          <optgroup label="Business support">{RUN.map((s) => <option key={s.slug}>{s.name}</option>)}</optgroup>
          <optgroup label="Software">{BUILD.map((s) => <option key={s.slug}>{s.name}</option>)}</optgroup>
        </select>
      </label>
      <label>
        Tell us about the work
        <textarea name="message" rows={6} required maxLength={1500} placeholder="What takes up your time, or what would you like built?" />
      </label>
      <button className="button" type="submit">Write the email</button>
      <p className="form-hint">This opens your email app with the message filled in. Nothing is sent until you press send.</p>
      <div role="status">
        {opened && (
          <p className="form-opened">
            Didn&rsquo;t your email app open? Write to {SITE.email} instead.{" "}
            <button type="button" onClick={copy}>{copied === "done" ? "Address copied" : "Copy address"}</button>
            {copied === "failed" && " Copying was blocked, so please select the address above."}
          </p>
        )}
      </div>
    </form>
  );
}
