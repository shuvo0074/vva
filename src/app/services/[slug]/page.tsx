import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { ProjectList } from "@/components/ProjectList";
import { SERVICES, getService } from "@/data/services";
import { SITE } from "@/data/site";
import { getProject } from "@/data/work";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMeta(s.metaTitle, s.metaDescription, `/services/${s.slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const projects = (s.work ?? []).flatMap((w) => getProject(w) ?? []);
  const related = s.related.flatMap((r) => getService(r) ?? []);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          url: SITE.url + path,
          areaServed: { "@type": "Country", name: "United States" },
          provider: { "@id": `${SITE.url}/#organization` },
        }}
      />
      <PageHead title={s.headline} trail={[{ name: "Services", path: "/services" }, { name: s.name, path }]}>
        <p className="lead">{s.short}</p>
      </PageHead>

      <section className="band wrap split">
        <div className="prose">
          {s.intro.map((t) => <p key={t}>{t}</p>)}
          <p><strong>A good fit for:</strong> {s.fit}</p>
        </div>
        <div>
          <h2>What we take on</h2>
          <dl className="tasks">
            {s.tasks.map((t) => (
              <div key={t.title}><dt>{t.title}</dt><dd>{t.body}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="tint">
          <div className="band wrap">
            <h2>Related work</h2>
            <ProjectList projects={projects} level="h3" />
          </div>
        </section>
      )}

      <section className="band wrap split">
        <h2>Common questions</h2>
        <div className="faqs">
          {s.faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>

      <section className="band wrap related">
        <h2>Often combined with</h2>
        <ul>
          {related.map((r) => (
            <li key={r.slug}><Link href={`/services/${r.slug}`}>{r.name}<Arrow /></Link></li>
          ))}
        </ul>
      </section>

      <Closing />
    </>
  );
}
