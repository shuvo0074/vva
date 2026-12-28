import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { WORK, getProject } from "@/data/work";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => WORK.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? pageMeta(`${p.name}: ${p.kind}`, `${p.summary} Built with ${p.tech.join(", ")}.`, `/work/${p.slug}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = WORK[(WORK.indexOf(p) + 1) % WORK.length];

  return (
    <>
      <PageHead title={p.name} trail={[{ name: "Work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }]}>
        <p className="lead">{p.summary}</p>
        <div className="actions">
          {p.links.map((l) => (
            <a key={l.url} className="button" href={l.url} target="_blank" rel="noopener">{l.label}<Arrow out /></a>
          ))}
        </div>
      </PageHead>
      <section className="band wrap project-body">
        <div className="shots" data-count={p.images.length}>
          {p.images.map((img, i) => (
            <Image key={img.src} src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 700px) 70vw, 320px" preload={i === 0} />
          ))}
        </div>
        <div>
          <h2>What it does</h2>
          <ul className="plain">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <h2>Built with</h2>
          <p>{p.tech.join(", ")}</p>
          <p className="next"><Link className="text-link" href={`/work/${next.slug}`}>Next project: {next.name}</Link></p>
        </div>
      </section>
      <Closing title="Need something like this?" body="Tell us what yours should do. We will reply with questions before anything else." />
    </>
  );
}
