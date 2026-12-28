import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Book a Discovery Call", "Tell us when suits you and what you would like to discuss: virtual assistance, custom software or AI automation.", "/book");

export default function Page() {
  return (
    <>
      <PageHead title="Book a discovery call" trail={[{ name: "Book a call", path: "/book" }]}>
        <p className="lead">A conversation about your problem, not a sales presentation.</p>
      </PageHead>
      <section className="wrap band split">
        <div>
          <h2>What we will cover</h2>
          <ul className="plain">
            <li>What you want to change, and why now</li>
            <li>How the work is done today</li>
            <li>Whether people, software or AI fits best</li>
            <li>What a sensible first step would be</li>
          </ul>
        </div>
        {SITE.bookingUrl
          ? <div><h2>Choose a time</h2><p className="after"><a className="button" href={SITE.bookingUrl} target="_blank" rel="noopener">Open the calendar</a></p></div>
          : <ContactForm call />}
      </section>
    </>
  );
}
