import { STEPS } from "@/data/general";
import { FadeUpReveal } from "./motion/Reveal";

export function Steps({ detail = false }: { detail?: boolean }) {
  return (
    <ol className="steps">
      {STEPS.map((s, i) => (
        <li key={s.title}>
          <FadeUpReveal delay={i * 0.14}>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
          {detail && <dl><div><dt>From you</dt><dd>{s.you}</dd></div><div><dt>You get</dt><dd>{s.get}</dd></div></dl>}
          </FadeUpReveal>
        </li>
      ))}
    </ol>
  );
}
