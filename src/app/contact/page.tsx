import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact Us", "Contact Visionaries Virtual Aid about virtual assistance, custom software or AI automation.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHead title="Tell us what you need" trail={[{ name: "Contact", path: "/contact" }]}>
        <p className="lead">A few sentences is enough. We will reply with questions, then a suggested way to start.</p>
      </PageHead>
      <section className="wrap band split">
        <div className="prose contact-side">
          <h2>Email us directly</h2>
          <p><a className="big-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          {SITE.otherEmails.map((e) => <p key={e}><a className="big-mail" href={`mailto:${e}`}>{e}</a></p>)}
          <h2>Call us</h2>
          <ul className="phones">
            {SITE.phones.map((p) => <li key={p.tel}><a className="big-mail" href={`tel:${p.tel}`}>{p.show}</a><span>{p.country}</span></li>)}
          </ul>
          <h2>Our second website</h2>
          <p><a className="big-mail" href={SITE.otherSite.url} target="_blank" rel="noopener">{SITE.otherSite.show}<Arrow out /></a></p>
          <h2>Prefer to talk?</h2>
          <p><Link className="text-link" href="/book">Book a Discovery Call</Link></p>
          <h2>Not sure what to ask for?</h2>
          <p><Link className="text-link" href="/start">Answer three questions</Link></p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
