import Link from "next/link";
import { Closing } from "@/components/Closing";
import { Handoff } from "@/components/Handoff";
import { HeroStage } from "@/components/HeroStage";
import { ServiceArms } from "@/components/ServiceArms";
import { WorkStage } from "@/components/WorkStage";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const title = "Virtual Assistants, Custom Software & AI Automation | VVA";
export const metadata = { ...pageMeta(title, SITE.description, "/"), title: { absolute: title } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1><span>We run the work.</span> <span>We build the software.</span></h1>
            <p>Virtual assistance, business support, custom apps and AI automation from one team, for businesses across the US.</p>
            <div className="actions">
              <Link className="button" href="/contact">Start a conversation</Link>
              <Link className="text-link" href="/work">See our work</Link>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      <ServiceArms />

      <section className="band wrap">
        <div className="band-head">
          <h2>Software does the routine. People handle the rest.</h2>
          <p>Most business processes need both. Because we do both, nothing gets lost between your assistant and your developer. Pick a process to see how it can be shared.</p>
        </div>
        <Handoff />
      </section>

      <section className="work-band">
        <div className="wrap">
          <div className="band-head">
            <h2>Real products, in real hands</h2>
            <p>Apps and sites our team has worked on, most of them live for you to try.</p>
          </div>
          <WorkStage />
        </div>
      </section>

      <section className="band wrap about-band">
        <h2>Faithful, long-term working relationships</h2>
        <div className="prose">
          <p>Visionaries Virtual Aid brings together more than 6 years of business support and 9 years of software development. We offer 40 or more hours a week of dedicated support, and we work as an extension of your team.</p>
          <p>We value confidentiality, integrity and work you don&rsquo;t need to check twice.</p>
          <p><Link className="text-link" href="/about">More about us</Link></p>
        </div>
      </section>

      <Closing />
    </>
  );
}
