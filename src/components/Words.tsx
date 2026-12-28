import { Fragment } from "react";

/** Splits a heading so each word can arrive on its own. Plain text to search engines and screen readers. */
export function Words({ children }: { children: string }) {
  return children.split(" ").map((w, i) => (
    <Fragment key={i}>{i > 0 && " "}<span className="word" style={{ "--i": i } as React.CSSProperties}>{w}</span></Fragment>
  ));
}
