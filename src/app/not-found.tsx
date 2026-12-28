import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page-head missing">
      <div className="wrap">
        <h1>This page isn&rsquo;t here</h1>
        <p className="lead">The address may have changed when we rebuilt the site.</p>
        <div className="actions">
          <Link className="button" href="/">Go to the home page</Link>
          <Link className="text-link" href="/services">Browse services</Link>
        </div>
      </div>
    </div>
  );
}
