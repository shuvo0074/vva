import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Calculator } from "@/components/Calculator";
import { ClientWork } from "@/components/ClientWork";
import { Closing } from "@/components/Closing";
import { InvoiceDemo } from "@/components/InvoiceDemo";
import { JsonLd } from "@/components/JsonLd";
import { HeadlineReveal } from "@/components/motion/Reveal";
import { OfferGrid } from "@/components/OfferGrid";
import { PageHead } from "@/components/PageHead";
import { Faqs, ProblemSolution, ProcessBand, RelatedWork, UseCases } from "@/components/ServiceParts";
import { ServiceScene } from "@/components/scenes/ServiceScene";
import { DIVISIONS, type Division, getDivision } from "@/data/divisions";
import { SERVICES, type Service, getService } from "@/data/services";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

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
  const path = `/services/${d.id}`;
  return (
    <>
      <ServiceData name={d.subtitle} description={d.metaDescription} path={path} />
      <PageHead title={d.headline} trail={[{ name: "Services", path: "/services" }, { name: d.name, path }]} aside={<ServiceScene division={d.id} />} tone={d.id}>
        <p className="lead">{d.line}</p>
        <div className="actions">
          <Link className="button" href={`/start/${d.id}`}>{d.action}</Link>
          <Link className="button button-line" href="/book">Book a Discovery Call</Link>
        </div>
      </PageHead>
      <ProblemSolution problem={d.problem} solution={d.solution} />
      <section className="night">
        <div className="wrap band">
          <h2><HeadlineReveal>What we deliver</HeadlineReveal></h2>
          <OfferGrid items={d.offers} />
        </div>
      </section>
      {d.id === "assist" && <section className="wrap band"><h2><HeadlineReveal>What is that work costing you now?</HeadlineReveal></h2><Calculator /></section>}
      {d.id === "automate" && <section className="night"><div className="wrap band"><h2><HeadlineReveal>Try a simulated run</HeadlineReveal></h2><InvoiceDemo /></div></section>}
      <UseCases items={d.useCases} tools={d.tools} toolsTitle={d.id === "assist" ? "Tools we work in" : "What we build with"} />
      <RelatedWork slugs={d.work} />
      {d.id === "assist" && <section className="night"><div className="wrap band"><ClientWork /></div></section>}
      <ProcessBand />
      <Faqs items={d.faqs} />
      <Closing />
    </>
  );
}

function ServicePage({ s }: { s: Service }) {
  const d = getDivision(s.division)!;
  const path = `/services/${s.slug}`;
  return (
    <>
      <ServiceData name={s.name} description={s.metaDescription} path={path} />
      <PageHead title={s.headline} trail={[{ name: "Services", path: "/services" }, { name: d.name, path: `/services/${d.id}` }, { name: s.name, path }]} aside={<ServiceScene division={d.id} service={s.slug} />} tone={d.id}>
        <p className="lead">{s.short}</p>
        <div className="actions">
          <Link className="button" href={`/start/${d.id}`}>{s.action ?? d.action}</Link>
          <Link className="button button-line" href="/book">Book a Discovery Call</Link>
        </div>
      </PageHead>
      <ProblemSolution problem={s.problem} solution={s.solution} />
      <section className="night">
        <div className="wrap band">
          <div className="band-head"><h2><HeadlineReveal>What you get</HeadlineReveal></h2><p><strong>A good fit for:</strong> {s.fit}</p></div>
          <OfferGrid items={s.tasks.map((t) => ({ name: t.title, body: t.body }))} />
        </div>
      </section>
      <UseCases items={s.useCases} tools={s.tech} toolsTitle={s.toolsTitle ?? (s.division === "assist" ? "Tools we work in" : "What we build with")} />
      <RelatedWork slugs={s.work ?? []} />
      <ProcessBand />
      <Faqs items={s.faqs} />
      <section className="wrap band related">
        <h2><HeadlineReveal>Often combined with</HeadlineReveal></h2>
        <ul>{s.related.flatMap((r) => getService(r) ?? []).map((r) => <li key={r.slug}><Link href={`/services/${r.slug}`}>{r.name}<Arrow /></Link></li>)}</ul>
      </section>
      <Closing />
    </>
  );
}
