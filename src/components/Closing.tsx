import Link from "next/link";
import { DIVISIONS } from "@/data/divisions";
import { Arrow } from "./Arrow";
import { SWOOSH } from "./Logo";

export function Closing({ title = "What would you like off your plate?" }: { title?: string }) {
  return (
    <section className="closing">
      <svg className="closing-swoosh" viewBox="0 40 512 260" aria-hidden="true">
        <defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stopColor="#2c3a96" /><stop offset="0.6" stopColor="#69afe1" /><stop offset="1" stopColor="#c8f542" /></linearGradient></defs>
        <path d={SWOOSH} fill="url(#sw)" />
      </svg>
      <div className="wrap">
        <h2>{title}</h2>
        <ul className="routes">
          {DIVISIONS.map((d) => <li key={d.id}><Link href={`/start/${d.id}`} className={`route on-${d.id}`}>{d.action}<Arrow /></Link></li>)}
        </ul>
        <div className="actions">
          <Link className="button" href="/book">Book a Discovery Call</Link>
          <Link className="button button-line" href="/start">Tell Us What You Need</Link>
        </div>
      </div>
    </section>
  );
}
