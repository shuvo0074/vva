"use client";

import { useState } from "react";
import { SITE } from "@/data/site";

export function MailFallback({ show }: { show: boolean }) {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }
  return (
    <div role="status">
      {show && (
        <p className="form-opened">
          Your message should now be open in your email app. Press send there to finish. Nothing opened? Write to {SITE.email} instead.{" "}
          <button type="button" onClick={copy}>{copied === "done" ? "Address copied" : "Copy address"}</button>
          {copied === "failed" && " Copying was blocked, so please select the address above."}
        </p>
      )}
    </div>
  );
}
