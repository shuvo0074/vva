import Link from "next/link";
import { BUILD, RUN } from "@/data/services";
import { NAV, SITE } from "@/data/site";
import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <LogoMark className="footer-mark" />
          <p>Elevating the way you do business.</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <FooterList title="Business support" items={RUN.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))} />
        <FooterList title="Software" items={BUILD.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))} />
        <FooterList title="Company" items={NAV} />
      </div>
      <p className="wrap footer-legal">&copy; {SITE.name}</p>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {items.map((i) => (
          <li key={i.href}><Link href={i.href}>{i.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
