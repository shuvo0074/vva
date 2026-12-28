"use client";

import { useState } from "react";
import { ALL_WORK, CATEGORIES, type Category } from "@/data/work";
import { ProjectList } from "./ProjectList";

const USED = CATEGORIES.filter((c) => ALL_WORK.some((p) => p.categories.includes(c)));

export function WorkFilter() {
  const [category, setCategory] = useState<Category | null>(null);
  const shown = category ? ALL_WORK.filter((p) => p.categories.includes(category)) : ALL_WORK;
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter projects">
        <button type="button" aria-pressed={!category} onClick={() => setCategory(null)}>All</button>
        {USED.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
      <p className="hint" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      <ProjectList projects={shown} />
    </>
  );
}
