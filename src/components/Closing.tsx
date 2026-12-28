import Link from "next/link";
import { SITE } from "@/data/site";
import { SWOOSH } from "./Logo";

export function Closing({ title = "Tell us what is taking up your time", body = "Describe the work or the software you have in mind. A few sentences is enough to start." }: { title?: string; body?: string }) {
  return (
    <section className="closing">
      <svg className="closing-swoosh" viewBox="0 40 512 260" preserveAspectRatio="none" aria-hidden="true"><path d={SWOOSH} /></svg>
      <div className="wrap">
        <h2>{title}</h2>
        <p>{body}</p>
        <div className="actions">
          <Link className="button" href="/contact">Start a conversation</Link>
          <a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </section>
  );
}
