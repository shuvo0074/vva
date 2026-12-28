import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/work";

export function ProjectList({ projects, level = "h2" }: { projects: Project[]; level?: "h2" | "h3" }) {
  const H = level;
  return (
    <ul className="project-list">
      {projects.map((p) => (
        <li key={p.slug}>
          <Link href={`/work/${p.slug}`}>
            <span className="tilt"><Image src={p.images[0].src} alt="" width={p.images[0].w} height={p.images[0].h} sizes="(max-width: 640px) 45vw, 260px" /></span>
            <H>{p.name}</H>
            <span className="work-kind">{p.kind}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
