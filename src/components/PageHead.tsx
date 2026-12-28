import Link from "next/link";
import type { ReactNode } from "react";
import type { DivisionId } from "@/data/divisions";
import { breadcrumbs } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { SWOOSH } from "./Logo";

export function PageHead({ title, trail, children, aside, tone }: { title: string; trail: { name: string; path: string }[]; children?: ReactNode; aside?: ReactNode; tone?: DivisionId }) {
  const parents = trail.slice(0, -1);
  return (
    <div className={`page-head${tone ? ` on-${tone}` : ""}${aside ? " has-aside" : ""}`}>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, ...trail])} />
      {!aside && <svg className="head-swoosh" viewBox="0 40 512 260" aria-hidden="true"><path d={SWOOSH} /></svg>}
      <div className="wrap head-grid">
        <div>
          {parents.length > 0 && (
            <nav aria-label="Breadcrumb" className="crumbs">
              {parents.map((p) => <Link key={p.path} href={p.path}>{p.name}</Link>)}
              <span aria-current="page">{trail[trail.length - 1].name}</span>
            </nav>
          )}
          <h1>{title}</h1>
          {children}
        </div>
        {aside && <div className="head-aside">{aside}</div>}
      </div>
    </div>
  );
}
