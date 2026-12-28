"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { CLIENTS, JOBS, UPWORK_URL } from "@/data/clients";
import { Arrow } from "./Arrow";
import { HeadlineReveal } from "./motion/Reveal";

/** Named clients beside the contracts our team has completed on Upwork. One contract is open at a time. */
export function ClientWork() {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="client-work">
      <div className="client-side">
        <h2><HeadlineReveal>The people we do it for</HeadlineReveal></h2>
        <ul className="clients">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <div className="client-logo" aria-hidden="true">{c.logo ? <Image src={c.logo} alt="" fill sizes="140px" /> : <b>{c.name}</b>}</div>
              <div>
              {c.url ? <a href={c.url} target="_blank" rel="noopener">{c.name}<Arrow out /></a> : <span>{c.name}</span>}
              <p className="client-did">{c.work}</p>
              <p>{c.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="jobs-side">
        <h3>Work our team has done on Upwork</h3>
        <ul className="jobs">
          {JOBS.map((j, i) => (
            <li key={j.title} data-open={i === open}>
              <button type="button" aria-expanded={i === open} aria-controls={`${id}-${i}`} onClick={() => setOpen(i)}>
                <span>{j.title}</span><span className="job-when">{j.when}</span>
              </button>
              <div className="job-body" id={`${id}-${i}`} inert={i !== open}>
                <div>
                  <p>{j.note}</p>
                  {j.quote && <figure><blockquote>&ldquo;{j.quote}&rdquo;</blockquote><figcaption>Client review on Upwork</figcaption></figure>}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="jobs-more">Selected contracts and reviews. <a className="text-link" href={UPWORK_URL} target="_blank" rel="noopener">See the full Upwork profile</a></p>
      </div>
    </div>
  );
}
