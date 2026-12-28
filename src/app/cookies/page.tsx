import { Legal } from "@/components/Legal";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Cookie Policy", "Which cookies this website uses, and how to change your choice.", "/cookies");
const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

export default function Page() {
  return (
    <Legal title="Cookie policy" path="/cookies">
      <section><h2>What we use</h2>
        {analytics
          ? <><p>With your permission, we use Google Analytics to understand which pages are useful. It sets cookies whose names begin with <code>_ga</code>, which can last up to two years. They are not set unless you choose Allow.</p><p>Your choice is saved in your browser so that we don&rsquo;t ask again.</p></>
          : <p>This website does not currently set analytics, advertising or other optional cookies.</p>}
      </section>
      {analytics && <section><h2>Change your choice</h2><p>Select Cookie settings at the bottom of any page. If you withdraw permission, analytics stops and its cookies are removed.</p></section>}
      <section><h2>Questions</h2><p>Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></section>
    </Legal>
  );
}
