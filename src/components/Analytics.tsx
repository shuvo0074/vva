"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

/** Set NEXT_PUBLIC_GA_ID at build time to turn analytics on. Without it, no banner and no tracking. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "vva-consent";
const EVENT = "vva-consent-change";

function read() {
  try {
    return localStorage.getItem(KEY) ?? "unset";
  } catch {
    return "denied";
  }
}
function save(value: "granted" | "denied" | null) {
  const before = read();
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {}
  if (before === "granted" && value !== "granted") {
    // Consent withdrawn: remove the analytics cookies, then reload without the script.
    for (const c of document.cookie.split("; ")) {
      const name = c.split("=")[0];
      if (!name.startsWith("_ga")) continue;
      const parts = location.hostname.split(".");
      document.cookie = `${name}=; Max-Age=0; path=/`;
      parts.forEach((_, i) => { document.cookie = `${name}=; Max-Age=0; path=/; domain=.${parts.slice(i).join(".")}`; });
    }
    location.reload();
    return;
  }
  dispatchEvent(new Event(EVENT));
}
function subscribe(fn: () => void) {
  addEventListener(EVENT, fn);
  return () => removeEventListener(EVENT, fn);
}
const useConsent = () => useSyncExternalStore(subscribe, read, () => "server");

export function Analytics() {
  const consent = useConsent();
  if (!GA_ID || consent === "server" || consent === "denied") return null;
  if (consent === "granted")
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}')`}</Script>
      </>
    );
  return (
    <section className="consent" aria-label="Cookie choice">
      <p>May we use analytics cookies to see which pages are useful? The site works the same either way. <a href="/cookies">Read more</a></p>
      <div>
        <button type="button" className="button button-small button-line" onClick={() => save("denied")}>Decline</button>
        <button type="button" className="button button-small button-line" onClick={() => save("granted")}>Allow</button>
      </div>
    </section>
  );
}

export function CookieSettings() {
  if (!GA_ID) return null;
  return <li><button type="button" onClick={() => save(null)}>Cookie settings</button></li>;
}

/** Conversion event. Does nothing unless analytics is on and allowed. */
export function track(name: string, params: Record<string, string> = {}) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", name, params);
}
