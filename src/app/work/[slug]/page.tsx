import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { ALL_WORK, STUDIO, getProject } from "@/data/work";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ALL_WORK.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? pageMeta(`${p.name}: ${p.kind}`, `${p.summary} Built with ${p.tech.join(", ")}.`, `/work/${p.slug}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const wide = p.images.some((i) => i.w > i.h);
  const next = ALL_WORK[(ALL_WORK.indexOf(p) + 1) % ALL_WORK.length];

  return (
    <>
      <PageHead title={p.name} trail={[{ name: "Our Work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }]}>
        <p className="lead">{p.summary}</p>
        <div className="actions">
          {p.links.map((l) => (
            <a key={l.url} className="button" href={l.url} target="_blank" rel="noopener">{l.label}<Arrow out /></a>
          ))}
        </div>
      </PageHead>
      <section className="wrap band project-body">
        <div className="shots" data-count={p.images.length} data-wide={wide ? (p.images[0].h > p.images[0].w ? "mixed" : "all") : undefined}>
          {p.images.map((img, i) => (
            <ViewTransition key={img.src} name={i === 0 ? `shot-${p.slug}` : undefined} share="morph" default="none">
              <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes={img.w > img.h ? "(max-width: 700px) 92vw, 720px" : "(max-width: 700px) 70vw, 320px"} style={wide ? { maxWidth: img.w } : undefined} preload={i === 0} />
            </ViewTransition>
          ))}
        </div>
        <div className="case">
          <h2>The challenge</h2>
          <p>{p.challenge}</p>
          <h2>The solution</h2>
          <p>{p.solution}</p>
          <h2>What was delivered</h2>
          <ul className="plain">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <h2>{STUDIO.includes(p) ? "About this work" : "Where it is now"}</h2>
          <p>{p.outcome}</p>
          <h2>Built with</h2>
          <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="after"><Link className="text-link" href={`/work/${next.slug}`}>Next project: {next.name}</Link></p>
        </div>
      </section>
      <Closing title="Need something like this?" />
    </>
  );
}
