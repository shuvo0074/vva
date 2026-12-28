import Link from "next/link";
import { getProject } from "@/data/work";
import { ProjectList } from "./ProjectList";
import { Steps } from "./Steps";

export function ProblemSolution({ problem, solution }: { problem: string; solution: string }) {
  return (
    <section className="wrap band duo">
      <div className="duo-problem"><h2>The problem</h2><p>{problem}</p></div>
      <div className="duo-solution"><h2>What we do about it</h2><p>{solution}</p></div>
    </section>
  );
}

export function UseCases({ items, tools, toolsTitle }: { items: string[]; tools: string[]; toolsTitle: string }) {
  return (
    <section className="navy">
      <div className="wrap band split">
        <div><h2>Where it helps</h2><ul className="big-list">{items.map((u) => <li key={u}>{u}</li>)}</ul></div>
        <div><h2>{toolsTitle}</h2><ul className="tags">{tools.map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </section>
  );
}

export function RelatedWork({ slugs }: { slugs: string[] }) {
  const projects = slugs.flatMap((s) => getProject(s) ?? []);
  if (!projects.length) return null;
  return <section className="wrap band"><h2>Related work</h2><ProjectList projects={projects} level="h3" /></section>;
}

export function ProcessBand() {
  return (
    <section className="indigo">
      <div className="wrap band">
        <div className="band-head"><h2>How we work</h2><p><Link className="text-link" href="/how-we-work">The full process</Link></p></div>
        <Steps />
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="wrap band split">
      <h2>Common questions</h2>
      <div className="faqs">{items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </section>
  );
}
