import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Calculator } from "@/components/Calculator";
import { ClientWork } from "@/components/ClientWork";
import { Closing } from "@/components/Closing";
import { FaqSearch } from "@/components/FaqSearch";
import { Handoff } from "@/components/Handoff";
import { HeroStage } from "@/components/HeroStage";
import { Industries } from "@/components/Industries";
import { InvoiceDemo } from "@/components/InvoiceDemo";
import { HorizontalScrollGallery } from "@/components/motion/HorizontalScrollGallery";
import { CounterAnimation, FadeUpReveal, HeadlineReveal, ImageMaskReveal, StaggerContainer, StaggerItem, TextScramble } from "@/components/motion/Reveal";
import { StickyScrollStory } from "@/components/motion/StickyScrollStory";
import { OfferGrid } from "@/components/OfferGrid";
import { PricingOverview } from "@/components/Pricing";
import { AssistScene } from "@/components/scenes/AssistScene";
import { BuildScene } from "@/components/scenes/BuildScene";
import { Steps } from "@/components/Steps";
import { World } from "@/components/World";
import { WorkStage } from "@/components/WorkStage";
import { DIVISIONS } from "@/data/divisions";
import { CLIENTS } from "@/data/clients";
import { SITE } from "@/data/site";
import { WORK, getProject } from "@/data/work";
import { pageMeta } from "@/lib/seo";

const title = "Virtual Assistants, Custom Software & AI Automation | VVA";
export const metadata = { ...pageMeta(title, SITE.description, "/"), title: { absolute: title } };

const FEATURED = ["otoride", "fleet-manager", "convay-web"].flatMap((s) => getProject(s) ?? []);

/** Names in the section navigation, in the same order as the data-stop marks below. */
const STOPS = ["Home", "Experience", "People", "Software", "AI", "Process", "Idea to app", "Work", "Clients", "Demo", "Assist", "Cost", "Industries", "Case studies", "How we work", "Pricing", "Questions", "Start"];

export default function Home() {
  return (
    <div className="world-page">
      <World />
      <HorizontalScrollGallery stops={STOPS}>
      <section className="hero" data-stop="Home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1><span className="word" style={{ "--i": 0 } as React.CSSProperties}><span>People.</span></span> <span className="word" style={{ "--i": 2 } as React.CSSProperties}><span>Software.</span></span> <span className="word lime" style={{ "--i": 4 } as React.CSSProperties}><span><TextScramble text="AI." /></span></span></h1>
            <p className="hero-sub">One partner for your next stage of growth.</p>
            <p>Professional virtual assistance, custom software and intelligent automation that help you streamline operations and grow more efficiently.</p>
            <div className="actions">
              <Link className="button" href="/book">Book a Discovery Call</Link>
              <Link className="button button-line" href="/start">Tell Us What You Need</Link>
            </div>
            <div className="hero-clients">
              <p>Some of our clients</p>
              <ul>{CLIENTS.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="trust" aria-label="Experience" data-float="trust" data-stop="Experience">
        <div className="wrap trust-panel">
          <p className="trust-line"><HeadlineReveal>One remote team that runs the work and builds the tools behind it</HeadlineReveal></p>
          <StaggerContainer className="trust-grid">
            <StaggerItem><p className="trust-big"><strong><CounterAnimation value={9} /></strong><span>years of software development experience</span></p></StaggerItem>
            <StaggerItem><p><strong><CounterAnimation value={6} suffix="+" /> years</strong> supporting business operations</p></StaggerItem>
            <StaggerItem><p><strong><CounterAnimation value={WORK.length} /> projects</strong> you can open and try yourself</p></StaggerItem>
            <StaggerItem><p><strong><CounterAnimation value={4} /> regions</strong> served: USA, UK, Australia and Europe</p></StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      <section className="navy story-band">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><HeadlineReveal>Assist. Build. Automate.</HeadlineReveal></h2>
            <p>Three divisions, one team. Take the one you need today and add the others when they start to make sense.</p>
          </div>
          <StickyScrollStory />
        </div>
      </section>

      <section className="night" data-stop="Process"><div className="wrap band">
        <div className="band-head rise">
          <h2><HeadlineReveal>The real gains are where they meet</HeadlineReveal></h2>
          <p>Automation takes the routine steps and people take the judgment calls. Pick a process, then press any label to hand that step over.</p>
        </div>
        <Handoff />
      </div></section>

      <section className="night" data-stop="Idea to app">
        <div className="wrap band duet">
          <div className="rise">
            <h2><HeadlineReveal>One idea, shaped for every screen</HeadlineReveal></h2>
            <p>We start with the rough version, agree what matters, then build it where your people will use it. Press a stage to see it change.</p>
            <p><Link className="chapter-link" href="/services/build">What we build<Arrow /></Link></p>
          </div>
          <BuildScene />
        </div>
      </section>

      <section className="work-band" data-stop="Work">
        <div className="wrap">
          <div className="band-head">
            <h2><HeadlineReveal>Real products, in real hands</HeadlineReveal></h2>
            <p>Apps and sites you can try today, plus design, mapping and engineering work.</p>
          </div>
          <WorkStage />
        </div>
      </section>

      <section className="night" data-stop="Clients"><div className="wrap band"><ClientWork /></div></section>

      <section className="night" data-stop="Demo">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><HeadlineReveal>Watch an automation ask for help</HeadlineReveal></h2>
            <p>Good automation knows when to stop. Run this simulated example: it reads an invoice, notices a problem, and waits for you.</p>
          </div>
          <InvoiceDemo />
          <p className="after"><Link className="text-link" href="/services/automate">What else we can automate</Link></p>
        </div>
      </section>

      <section className="night" data-stop="Assist">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><HeadlineReveal>Hand over more than your inbox</HeadlineReveal></h2>
            <p>Virtual assistance that covers the daily running of a business, part-time, full-time or by project.</p>
          </div>
          <OfferGrid items={DIVISIONS[0].offers.slice(0, 8)} lead={<AssistScene />} />
        </div>
      </section>

      <section className="night" data-stop="Cost">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><HeadlineReveal>What is that work costing you now?</HeadlineReveal></h2>
            <p>Move the slider. The figure uses your numbers, not ours.</p>
          </div>
          <FadeUpReveal><Calculator /></FadeUpReveal>
        </div>
      </section>

      <section className="navy" data-float="industries" data-stop="Industries">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><HeadlineReveal>Industries we work with</HeadlineReveal></h2>
            <p>The tools differ, but the pressure is familiar: more work, the same number of hours.</p>
          </div>
          <Industries />
        </div>
      </section>

      <section className="night" data-stop="Case studies"><div className="wrap band">
        <div className="band-head rise">
          <h2><HeadlineReveal>Case studies</HeadlineReveal></h2>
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
              <ImageMaskReveal className="feature-window"><span className="feature-shots">
                {p.images.map((i) => <Image key={i.src} src={i.src} alt="" width={i.w} height={i.h} sizes="280px" />)}
              </span></ImageMaskReveal>
            </Link>
            </div>
          ))}
        </div>
      </div></section>

      <section className="indigo" data-float="steps" data-stop="How we work">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><HeadlineReveal>How we work</HeadlineReveal></h2>
            <p>Small, visible stages, so you are never waiting months to see something. <Link className="text-link" href="/how-we-work">The full process</Link></p>
          </div>
          <Steps />
        </div>
      </section>

      <section className="night" data-stop="Pricing">
        <div className="wrap band">
          <div className="band-head rise">
            <h2><HeadlineReveal>Pricing that follows the work</HeadlineReveal></h2>
            <p>You get a written scope and a clear quote before you commit. <Link className="text-link" href="/pricing">Compare the options</Link></p>
          </div>
          <PricingOverview />
        </div>
      </section>

      <section className="night" data-stop="Questions"><div className="wrap band split">
        <div className="rise">
          <h2><HeadlineReveal>Questions, answered</HeadlineReveal></h2>
          <p className="after">Can&rsquo;t find yours? <Link className="text-link" href="/contact">Ask us directly</Link></p>
        </div>
        <FaqSearch />
      </div></section>

      <Closing />
      </HorizontalScrollGallery>
    </div>
  );
}
