import Link from "next/link";
import { getProject } from "@/data/work";
import { FadeUpReveal, HeadlineReveal } from "./motion/Reveal";
import { ProjectList } from "./ProjectList";
import { Steps } from "./Steps";

export function ProblemSolution({ problem, solution }: { problem: string; solution: string }) {
  return (
    <section className="wrap band duo">
      <FadeUpReveal className="duo-problem"><h2><HeadlineReveal>The problem</HeadlineReveal></h2><p>{problem}</p></FadeUpReveal>
      <FadeUpReveal className="duo-solution" delay={0.12}><h2><HeadlineReveal>What we do about it</HeadlineReveal></h2><p>{solution}</p></FadeUpReveal>
    </section>
  );
}

export function UseCases({ items, tools, toolsTitle }: { items: string[]; tools: string[]; toolsTitle: string }) {
  return (
    <section className="navy">
      <div className="wrap band split">
        <div><h2><HeadlineReveal>Where it helps</HeadlineReveal></h2><ul className="big-list">{items.map((u) => <li key={u}>{u}</li>)}</ul></div>
        <div><h2><HeadlineReveal>{toolsTitle}</HeadlineReveal></h2><ul className="tags">{tools.map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </section>
  );
}

export function RelatedWork({ slugs }: { slugs: string[] }) {
  const projects = slugs.flatMap((s) => getProject(s) ?? []);
  if (!projects.length) return null;
  return <section className="wrap band"><h2><HeadlineReveal>Related work</HeadlineReveal></h2><ProjectList projects={projects} level="h3" /></section>;
}

export function ProcessBand() {
  return (
    <section className="indigo">
      <div className="wrap band">
        <div className="band-head"><h2><HeadlineReveal>How we work</HeadlineReveal></h2><p><Link className="text-link" href="/how-we-work">The full process</Link></p></div>
        <Steps />
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="wrap band split">
      <h2><HeadlineReveal>Common questions</HeadlineReveal></h2>
      <div className="faqs">{items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </section>
  );
}
