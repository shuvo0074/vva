import Link from "next/link";
import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Visionaries Virtual Aid",
  "A remote team with 6+ years in business support and 9 years in software development, working mostly with US businesses.",
  "/about",
);

export default function About() {
  return (
    <>
      <PageHead title="An extension of your team, not another vendor" trail={[{ name: "About", path: "/about" }]}>
        <p className="lead">Visionaries Virtual Aid is a remote business support and software team working mostly with businesses in the US.</p>
      </PageHead>
      <section className="band wrap split">
        <h2>Our mission</h2>
        <div className="prose">
          <p>To provide dependable, professional and efficient support that helps businesses operate better and grow with confidence.</p>
          <p>We support administration, operations, documentation, research and coordination, so you can handle essential work without a large in-house team. We also assist with government and private-sector bids, from research to submission.</p>
        </div>
      </section>
      <section className="tint">
        <div className="band wrap split">
          <h2>What we bring</h2>
          <dl className="tasks">
            <div><dt>6+ years in business support</dt><dd>Administration, customer care, data and coordination.</dd></div>
            <div><dt>9 years in software development</dt><dd>Mobile apps, web platforms, custom systems and AI. <Link href="/work">See the work</Link>.</dd></div>
            <div><dt>40+ hours a week of dedicated support</dt><dd>Part-time, full-time or by project, depending on what you need.</dd></div>
          </dl>
        </div>
      </section>
      <section className="band wrap split">
        <h2>How we work</h2>
        <dl className="tasks">
          <div><dt>Confidentiality</dt><dd>Your information is used for your work and nothing else.</dd></div>
          <div><dt>Integrity</dt><dd>We tell you what we can do, what we can&rsquo;t, and when something has gone wrong.</dd></div>
          <div><dt>Long-term relationships</dt><dd>The better we know your business, the less you have to explain.</dd></div>
        </dl>
      </section>
      <Closing />
    </>
  );
}
