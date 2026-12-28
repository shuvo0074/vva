import { STEPS } from "@/data/general";

export function Steps({ detail = false }: { detail?: boolean }) {
  return (
    <ol className="steps">
      {STEPS.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
          {detail && <dl><div><dt>From you</dt><dd>{s.you}</dd></div><div><dt>You get</dt><dd>{s.get}</dd></div></dl>}
        </li>
      ))}
    </ol>
  );
}
