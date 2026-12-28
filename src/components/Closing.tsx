import Link from "next/link";
import { DIVISIONS } from "@/data/divisions";
import { Arrow } from "./Arrow";
import { FlowLines } from "./FlowLines";
import { Words } from "./Words";

export function Closing({ title = "What would you like off your plate?" }: { title?: string }) {
  return (
    <section className="closing">
      <FlowLines />
      <div className="wrap">
        <h2><Words>{title}</Words></h2>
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
