import { Fragment } from "react";

/** For headings visible at page load: words rise with CSS alone, so nothing waits for JavaScript. Plain text to search engines and screen readers. */
export function Words({ children }: { children: string }) {
  return children.split(" ").map((w, i) => (
    <Fragment key={i}>{i > 0 && " "}<span className="word" style={{ "--i": i } as React.CSSProperties}><span>{w}</span></span></Fragment>
  ));
}
