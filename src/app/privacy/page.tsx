import Link from "next/link";
import { Legal } from "@/components/Legal";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy Policy", "How Visionaries Virtual Aid handles personal information from this website and from inquiries.", "/privacy");

export default function Page() {
  return (
    <Legal title="Privacy policy" path="/privacy">
      <section><h2>Who we are</h2><p>{SITE.name} is responsible for the personal information described here. Contact us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></section>
      <section><h2>What this website collects</h2><p>Our forms open a message in your own email app. What you type is not stored on this website, and nothing reaches us until you send the email.</p><p>Our web server may keep standard technical logs, such as IP address, time and page requested, to keep the site secure and working.</p><p>If analytics are in use, they run only after you allow them. See our <Link href="/cookies">cookie policy</Link>.</p></section>
      <section><h2>What we do with your email</h2><p>We use your name, contact details and message to answer you and, if you ask, to prepare a quote or agreement. Our legal basis is taking steps at your request before a contract, and our legitimate interest in answering business inquiries.</p><p>Please don&rsquo;t send passwords or sensitive personal information.</p></section>
      <section><h2>Who can see it</h2><p>Our team, and the providers that run our email and hosting. We don&rsquo;t sell personal information. Some providers may process information outside your country; where the law requires it, we rely on appropriate safeguards.</p></section>
      <section><h2>How long we keep it</h2><p>Inquiries are kept for as long as needed to deal with them and to meet legal obligations. You can ask us to delete yours sooner.</p></section>
      <section><h2>Your rights</h2><p>Depending on where you live, including the UK and the EU, you may ask for access to your information, a copy, a correction or deletion. You may also object to how it is used, ask us to restrict it, or withdraw consent.</p><p>Email us to use any of these rights. You can also complain to your local data protection authority.</p></section>
    </Legal>
  );
}
