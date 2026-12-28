import Link from "next/link";
import { MotionButton } from "./MotionButton";
import { DIVISIONS } from "@/data/divisions";
import { byDivision } from "@/data/services";
import { NAV, SITE } from "@/data/site";
import { CookieSettings } from "./Analytics";
import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <LogoMark className="footer-mark" />
          <p>{SITE.message}</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        {DIVISIONS.map((d) => (
          <List key={d.id} title={d.name} items={[{ href: `/services/${d.id}`, label: "Overview" }, ...byDivision(d.id).map((s) => ({ href: `/services/${s.slug}`, label: s.name }))]} />
        ))}
        <List title="Company" items={NAV.slice(1)} />
      </div>
      <div className="wrap footer-legal">
        <p>&copy; {SITE.name}. Serving the USA, UK, Australia and Europe.</p>
        <ul>
          <li><Link href="/privacy">Privacy</Link></li>
          <li><Link href="/cookies">Cookies</Link></li>
          <li><Link href="/terms">Terms</Link></li>
          <CookieSettings />
          <MotionButton />
        </ul>
      </div>
    </footer>
  );
}

function List({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>{items.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}</ul>
    </nav>
  );
}
