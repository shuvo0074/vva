"use client";

import { useState } from "react";
import { FAQS } from "@/data/general";

export function FaqSearch() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const match = (f: (typeof FAQS)[number]) => words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w));
  const count = FAQS.filter(match).length;
  return (
    <div className="faq-search">
      <label>Search the questions<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try cost, countries or AI" /></label>
      <p className="hint" role="status">{query && (count ? `${count} ${count === 1 ? "answer" : "answers"}` : "No answer matches. Try another word, or ask us by email.")}</p>
      <div className="faqs">
        {FAQS.map((f) => <details key={f.q} hidden={!match(f)}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
    </div>
  );
}
