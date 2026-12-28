"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { INDUSTRIES } from "@/data/general";
import { getProject } from "@/data/work";

/** Large industry names; the active one opens to show how each division helps. */
export function Industries() {
  const [active, setActive] = useState(INDUSTRIES[0].id);
  return (
    <div className="industries">
      {INDUSTRIES.map((n) => {
        const on = n.id === active;
        const project = getProject(n.work[0] ?? "");
        return (
          <div key={n.id} className="industry" data-active={on}>
            <h3><button type="button" aria-expanded={on} aria-controls={`ind-${n.id}`} onClick={() => setActive(n.id)}>{n.name}</button></h3>
            <div id={`ind-${n.id}`} className="industry-body" hidden={!on}>
              <div>
                <p className="industry-line">{n.line}</p>
                <dl>
                  <div><dt>Assist</dt><dd>{n.assist}</dd></div>
                  <div><dt>Build</dt><dd>{n.build}</dd></div>
                  <div><dt>Automate</dt><dd>{n.automate}</dd></div>
                </dl>
              </div>
              {project && (
                <Link href={`/work/${project.slug}`} className="industry-shot">
                  <Image src={project.images[0].src} alt="" width={project.images[0].w} height={project.images[0].h} sizes="240px" />
                  <span>{project.name}</span>
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
