import type { ReactNode } from "react";
import { PageHead } from "./PageHead";

export function Legal({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHead title={title} trail={[{ name: title, path }]}><p className="lead">Last updated December 28, 2026</p></PageHead>
      <article className="wrap band article">{children}</article>
    </>
  );
}
