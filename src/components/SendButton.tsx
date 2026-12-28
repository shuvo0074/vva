"use client";

import { useEffect, useState } from "react";
import { Tick } from "./Tick";

export type SendState = "idle" | "opening" | "opened";

/** idle, then a short loading state while the email app starts, then opened. */
export function useSend() {
  const [state, setState] = useState<SendState>("idle");
  useEffect(() => {
    if (state !== "opening") return;
    const t = setTimeout(() => setState("opened"), 1100);
    return () => clearTimeout(t);
  }, [state]);
  return [state, () => setState("opening")] as const;
}

export function SendButton({ state, children }: { state: SendState; children: string }) {
  return (
    <button type="submit" className="button send" data-state={state} disabled={state === "opening"}>
      {state === "opening" ? "Opening your email app" : state === "opened" ? "Open it again" : children}
      <span className="send-icon" aria-hidden="true">
        {state === "opening" ? <i /> : state === "opened" ? <Tick /> : <svg viewBox="0 0 20 20"><path d="M17.5 2.5 8.7 11.3M17.5 2.5l-5.6 15-3.2-6.2-6.2-3.2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>}
      </span>
    </button>
  );
}
