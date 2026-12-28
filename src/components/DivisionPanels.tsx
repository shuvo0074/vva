"use client";

import Link from "next/link";
import { useState } from "react";
import { DIVISIONS, type DivisionId } from "@/data/divisions";
import { Arrow } from "./Arrow";
import { AssistMock, AutomateMock, BuildMock } from "./Mocks";

const SCENES = { assist: AssistMock, build: BuildMock, automate: AutomateMock };

export function DivisionPanels() {
  const [active, setActive] = useState<DivisionId>("build");
  return (
    <div className="panels">
      {DIVISIONS.map((d) => {
        const Scene = SCENES[d.id];
        return (
          <article key={d.id} className={`panel on-${d.id}`} data-active={d.id === active} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(d.id)} onFocus={() => setActive(d.id)}>
            <Scene />
            <div className="panel-copy">
              <h3>{d.name}</h3>
              <p>{d.line}</p>
              <Link href={`/services/${d.id}`}>{d.action}<Arrow /></Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
