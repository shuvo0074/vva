import { Legal } from "@/components/Legal";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms of Use", "The terms that apply when you use the Visionaries Virtual Aid website.", "/terms");

export default function Page() {
  return (
    <Legal title="Terms of use" path="/terms">
      <section><h2>About these terms</h2><p>They cover your use of this website. Any services we provide are covered by a separate written agreement.</p></section>
      <section><h2>Information on this site</h2><p>We try to keep it accurate, but it is general information and not a binding offer. The calculator and interactive demonstrations are illustrations based on example data or the figures you enter.</p></section>
      <section><h2>Names and content</h2><p>Our name, logo and text belong to {SITE.name}. Product names, logos and screenshots shown in our work belong to their respective owners.</p></section>
      <section><h2>Links</h2><p>We link to other websites and app stores. We don&rsquo;t control them and are not responsible for their content.</p></section>
      <section><h2>Fair use</h2><p>Please don&rsquo;t try to disrupt the site, access it without permission, or use it for anything unlawful.</p></section>
      <section><h2>Contact</h2><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></section>
    </Legal>
  );
}
