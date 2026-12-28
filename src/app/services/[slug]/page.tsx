import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Calculator } from "@/components/Calculator";
import { Closing } from "@/components/Closing";
import { InvoiceDemo } from "@/components/InvoiceDemo";
import { JsonLd } from "@/components/JsonLd";
import { AssistMock, AutomateMock, BuildMock } from "@/components/Mocks";
import { PageHead } from "@/components/PageHead";
import { Faqs, ProblemSolution, ProcessBand, RelatedWork, UseCases } from "@/components/ServiceParts";
import { Spot } from "@/components/Spot";
import { DIVISIONS, type Division, getDivision } from "@/data/divisions";
import { SERVICES, type Service, getService } from "@/data/services";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const SCENES = { assist: AssistMock, build: BuildMock, automate: AutomateMock };

export const dynamicParams = false;
export const generateStaticParams = () => [...DIVISIONS.map((d) => ({ slug: d.id })), ...SERVICES.map((s) => ({ slug: s.slug }))];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getDivision(slug) ?? getService(slug);
  return s ? pageMeta(s.metaTitle, s.metaDescription, `/services/${slug}`) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const division = getDivision(slug);
  if (division) return <DivisionPage d={division} />;
  const service = getService(slug);
  if (!service) notFound();
  return <ServicePage s={service} />;
}

function ServiceData({ name, description, path }: { name: string; description: string; path: string }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name, serviceType: name, description, url: SITE.url + path, areaServed: SITE.regions, provider: { "@id": `${SITE.url}/#organization` } }} />;
}

function DivisionPage({ d }: { d: Division }) {
  const Scene = SCENES[d.id];
  const path = `/services/${d.id}`;
  return (
    <>
      <ServiceData name={d.subtitle} description={d.metaDescription} path={path} />
      <PageHead title={d.headline} trail={[{ name: "Services", path: "/services" }, { name: d.name, path }]} aside={<Scene />} tone={d.id}>
        <p className="lead">{d.line}</p>
        <div className="actions">
          <Link className="button" href={`/start/${d.id}`}>{d.action}</Link>
          <Link className="button button-line" href="/book">Book a Discovery Call</Link>
        </div>
      </PageHead>
      <ProblemSolution problem={d.problem} solution={d.solution} />
      <section className="warm">
        <div className="wrap band">
          <h2>What we deliver</h2>
          <Spot className="bento bento-even">
            {d.offers.map((o) => {
              const body = <><h3>{o.name}</h3><p>{o.body}</p></>;
              return o.href ? <Link key={o.name} href={o.href} className="tile" data-spot>{body}<Arrow /></Link> : <div key={o.name} className="tile" data-spot>{body}</div>;
            })}
          </Spot>
        </div>
      </section>
      {d.id === "assist" && <section className="wrap band"><h2>What is that work costing you now?</h2><Calculator /></section>}
      {d.id === "automate" && <section className="lime-band"><div className="wrap band"><h2>Try a simulated run</h2><InvoiceDemo /></div></section>}
      <UseCases items={d.useCases} tools={d.tools} toolsTitle={d.id === "assist" ? "Tools we work in" : "What we build with"} />
      <RelatedWork slugs={d.work} />
      <ProcessBand />
      <Faqs items={d.faqs} />
      <Closing />
    </>
  );
}

function ServicePage({ s }: { s: Service }) {
  const d = getDivision(s.division)!;
  const Scene = SCENES[s.division];
  const path = `/services/${s.slug}`;
  return (
    <>
      <ServiceData name={s.name} description={s.metaDescription} path={path} />
      <PageHead title={s.headline} trail={[{ name: "Services", path: "/services" }, { name: d.name, path: `/services/${d.id}` }, { name: s.name, path }]} aside={<Scene />} tone={d.id}>
        <p className="lead">{s.short}</p>
        <div className="actions">
          <Link className="button" href={`/start/${d.id}`}>{d.action}</Link>
          <Link className="button button-line" href="/book">Book a Discovery Call</Link>
        </div>
      </PageHead>
      <ProblemSolution problem={s.problem} solution={s.solution} />
      <section className="warm">
        <div className="wrap band">
          <div className="band-head"><h2>What you get</h2><p><strong>A good fit for:</strong> {s.fit}</p></div>
          <Spot className="bento bento-even">
            {s.tasks.map((t) => <div key={t.title} className="tile" data-spot><h3>{t.title}</h3><p>{t.body}</p></div>)}
          </Spot>
        </div>
      </section>
      <UseCases items={s.useCases} tools={s.tech} toolsTitle={s.division === "assist" ? "Tools we work in" : "What we build with"} />
      <RelatedWork slugs={s.work ?? []} />
      <ProcessBand />
      <Faqs items={s.faqs} />
      <section className="wrap band related">
        <h2>Often combined with</h2>
        <ul>{s.related.flatMap((r) => getService(r) ?? []).map((r) => <li key={r.slug}><Link href={`/services/${r.slug}`}>{r.name}<Arrow /></Link></li>)}</ul>
      </section>
      <Closing />
    </>
  );
}
