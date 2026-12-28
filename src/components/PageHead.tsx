import Link from "next/link";
import type { ReactNode } from "react";
import type { DivisionId } from "@/data/divisions";
import { breadcrumbs } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { NetField } from "./NetField";
import { Words } from "./Words";
import { FlowLines } from "./FlowLines";

export function PageHead({ title, trail, children, aside, tone }: { title: string; trail: { name: string; path: string }[]; children?: ReactNode; aside?: ReactNode; tone?: DivisionId }) {
  const parents = trail.slice(0, -1);
  return (
    <div className={`page-head${tone ? ` on-${tone}` : ""}${aside ? " has-aside" : ""}`}>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, ...trail])} />
      {aside ? <NetField /> : <FlowLines />}
      <div className="wrap head-grid">
        <div>
          {parents.length > 0 && (
            <nav aria-label="Breadcrumb" className="crumbs">
              {parents.map((p) => <Link key={p.path} href={p.path}>{p.name}</Link>)}
              <span aria-current="page">{trail[trail.length - 1].name}</span>
            </nav>
          )}
          <h1><Words>{title}</Words></h1>
          {children}
        </div>
        {aside && <div className="head-aside">{aside}</div>}
      </div>
    </div>
  );
}
