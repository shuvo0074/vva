import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Calculator } from "@/components/Calculator";
import { Closing } from "@/components/Closing";
import { DivisionStory } from "@/components/DivisionStory";
import { FaqSearch } from "@/components/FaqSearch";
import { Handoff } from "@/components/Handoff";
import { HeroStage } from "@/components/HeroStage";
import { Industries } from "@/components/Industries";
import { InvoiceDemo } from "@/components/InvoiceDemo";
import { PricingOverview } from "@/components/Pricing";
import { Spot } from "@/components/Spot";
import { Steps } from "@/components/Steps";
import { Words } from "@/components/Words";
import { WorkStage } from "@/components/WorkStage";
import { DIVISIONS } from "@/data/divisions";
import { TESTIMONIALS } from "@/data/general";
import { SITE } from "@/data/site";
import { WORK, getProject } from "@/data/work";
import { pageMeta } from "@/lib/seo";

const title = "Virtual Assistants, Custom Software & AI Automation | VVA";
export const metadata = { ...pageMeta(title, SITE.description, "/"), title: { absolute: title } };

const FEATURED = ["otoride", "fleet-manager", "convay-web"].flatMap((s) => getProject(s) ?? []);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1><span>People.</span> <span>Software.</span> <span className="lime">AI.</span></h1>
            <p className="hero-sub">One partner for your next stage of growth.</p>
            <p>Professional virtual assistance, custom software and intelligent automation that help you streamline operations and grow more efficiently.</p>
            <div className="actions">
              <Link className="button" href="/book">Book a Discovery Call</Link>
              <Link className="button button-line" href="/start">Tell Us What You Need</Link>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="trust" aria-label="Experience">
        <div className="wrap trust-grid">
          <p className="trust-big"><strong>9</strong><span>years of software development experience</span></p>
          <p><strong>6+ years</strong> supporting business operations</p>
          <p><strong>{WORK.length} projects</strong> you can open and try yourself</p>
          <p><strong>4 regions</strong> served: USA, UK, Australia and Europe</p>
        </div>
      </section>

      <section className="navy story-band">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><Words>Assist. Build. Automate.</Words></h2>
            <p>Three divisions, one team. Take the one you need today and add the others when they start to make sense.</p>
          </div>
          <DivisionStory />
        </div>
      </section>

      <section className="wrap band">
        <div className="band-head rise">
          <h2><Words>The real gains are where they meet</Words></h2>
          <p>Automation takes the routine steps and people take the judgment calls. Pick a process, then press any label to hand that step over.</p>
        </div>
        <Handoff />
      </section>

      <section className="work-band">
        <div className="wrap">
          <div className="band-head">
            <h2>Real products, in real hands</h2>
            <p>Apps and sites our team has worked on, live for you to try.</p>
          </div>
          <WorkStage />
        </div>
      </section>

      <section className="mist">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><Words>Watch an automation ask for help</Words></h2>
            <p>Good automation knows when to stop. Run this simulated example: it reads an invoice, notices a problem, and waits for you.</p>
          </div>
          <InvoiceDemo />
          <p className="after"><Link className="text-link" href="/services/automate">What else we can automate</Link></p>
        </div>
      </section>

      <section className="warm">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><Words>Hand over more than your inbox</Words></h2>
            <p>Virtual assistance that covers the daily running of a business, part-time, full-time or by project.</p>
          </div>
          <Spot className="bento">
            <div className="tile tile-photo" data-spot>
              <Image src="/photos/desk.jpg" alt="A person working at a laptop beside handwritten notes" width={1600} height={1067} sizes="(max-width: 800px) 100vw, 620px" />
            </div>
            {DIVISIONS[0].offers.map((o) => {
              const body = <><h3>{o.name}</h3><p>{o.body}</p></>;
              return o.href ? <Link key={o.name} href={o.href} className="tile" data-spot>{body}<Arrow /></Link> : <div key={o.name} className="tile" data-spot>{body}</div>;
            })}
          </Spot>
          <div className="calc-wrap">
            <h3>What is that work costing you now?</h3>
            <Calculator />
          </div>
        </div>
      </section>

      <section className="navy">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><Words>Industries we work with</Words></h2>
            <p>The tools differ, but the pressure is familiar: more work, the same number of hours.</p>
          </div>
          <Industries />
        </div>
      </section>

      <section className="wrap band">
        <div className="band-head rise">
          <h2><Words>Case studies</Words></h2>
          <p>What each product had to solve, and how it was built. <Link className="text-link" href="/work">See all projects</Link></p>
        </div>
        <div className="features">
          {FEATURED.map((p) => (
            <div key={p.slug} className="feature-slot">
            <Link href={`/work/${p.slug}`} className={`feature f-${p.slug}`}>
              <div className="feature-copy">
                <h3>{p.name}</h3>
                <p>{p.challenge}</p>
                <span className="feature-more">Read the case study<Arrow /></span>
              </div>
              <div className="feature-shots">
                {p.images.map((i) => <Image key={i.src} src={i.src} alt="" width={i.w} height={i.h} sizes="280px" />)}
              </div>
            </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="indigo">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><Words>How we work</Words></h2>
            <p>Small, visible stages, so you are never waiting months to see something. <Link className="text-link" href="/how-we-work">The full process</Link></p>
          </div>
          <Steps />
        </div>
      </section>

      <section className="warm">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><Words>Pricing that follows the work</Words></h2>
            <p>You get a written scope and a clear quote before you commit. <Link className="text-link" href="/pricing">Compare the options</Link></p>
          </div>
          <PricingOverview />
        </div>
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="wrap band">
          <h2>What clients say</h2>
          <div className="quotes">
            {TESTIMONIALS.map((t) => <figure key={t.quote}><blockquote>{t.quote}</blockquote><figcaption>{t.name}, {t.role}</figcaption></figure>)}
          </div>
        </section>
      )}

      <section className="wrap band split">
        <div className="rise">
          <h2><Words>Questions, answered</Words></h2>
          <p className="after">Can&rsquo;t find yours? <Link className="text-link" href="/contact">Ask us directly</Link></p>
        </div>
        <FaqSearch />
      </section>

      <Closing />
    </>
  );
}
