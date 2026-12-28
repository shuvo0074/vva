import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { ARTICLES } from "@/data/general";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = find((await params).slug);
  return a ? pageMeta(a.title, a.description, `/insights/${a.slug}`) : {};
}

export default async function Page({ params }: Props) {
  const a = find((await params).slug);
  if (!a) notFound();
  const path = `/insights/${a.slug}`;
  const org = { "@id": `${SITE.url}/#organization` };
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, url: SITE.url + path, image: `${SITE.url}/og.png`, author: org, publisher: org }} />
      <PageHead title={a.title} trail={[{ name: "Insights", path: "/insights" }, { name: a.topic, path }]}><p className="lead">{a.description}</p></PageHead>
      <article className="wrap band article">
        {a.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        <p className="after"><Link className="text-link" href="/insights">All guides</Link></p>
      </article>
      <Closing />
    </>
  );
}
