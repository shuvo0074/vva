import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { ARTICLES } from "@/data/general";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Insights on Outsourcing, Software and AI", "Practical guides to delegating work, planning software and choosing the right first AI automation.", "/insights");

export default function Page() {
  return (
    <>
      <PageHead title="Practical guides for busy teams" trail={[{ name: "Insights", path: "/insights" }]}>
        <p className="lead">Short reads on what to delegate, what to build and what to automate.</p>
      </PageHead>
      <section className="wrap band">
        <ul className="articles">{ARTICLES.map((a) => <li key={a.slug}><Link href={`/insights/${a.slug}`}><h2>{a.title}</h2><p>{a.description}</p><Arrow /></Link></li>)}</ul>
      </section>
      <Closing />
    </>
  );
}
