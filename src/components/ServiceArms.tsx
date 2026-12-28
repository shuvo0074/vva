import Link from "next/link";
import { BUILD, RUN, type Service } from "@/data/services";
import { Arrow } from "./Arrow";

/** The two arms of the V: one runs the work, the other builds the software. */
export function ServiceArms() {
  return (
    <div className="arms">
      <Arm id="run" title="We run the work" body="Remote people who take on daily operations as an extension of your team." items={RUN} />
      <Arm id="build" title="We build the software" body="Web, mobile, browser and desktop apps, custom systems and AI automation." items={BUILD} />
    </div>
  );
}

function Arm({ id, title, body, items }: { id: string; title: string; body: string; items: Service[] }) {
  return (
    <section className={`arm arm-${id}`} aria-labelledby={`arm-${id}`}>
      <div className="arm-inner">
        <h2 id={`arm-${id}`}>{title}</h2>
        <p className="arm-lead">{body}</p>
        <ul>
          {items.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>
                <span className="arm-name">{s.name}</span>
                <span className="arm-short">{s.short}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
