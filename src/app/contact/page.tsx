import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Contact Us",
  "Tell Visionaries Virtual Aid about the work you want off your plate or the software you want built.",
  "/contact",
);

export default function Contact() {
  return (
    <>
      <PageHead title="Tell us what you need done" trail={[{ name: "Contact", path: "/contact" }]}>
        <p className="lead">A few sentences is enough. We will reply with questions, then a suggested way to start.</p>
      </PageHead>
      <section className="band wrap split contact-split">
        <div className="prose">
          <h2>Email us directly</h2>
          <p><a className="big-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <h2>Useful to include</h2>
          <ul className="plain">
            <li>What you want done or built</li>
            <li>The tools you use today</li>
            <li>When you would like to start</li>
          </ul>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
