import Image from "next/image";
import Link from "next/link";
import { ClientWork } from "@/components/ClientWork";
import { Closing } from "@/components/Closing";
import { CounterAnimation, HeadlineReveal, ParallaxSection } from "@/components/motion/Reveal";
import { PageHead } from "@/components/PageHead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Visionaries Virtual Aid", "A remote team with nine years in software development and 6+ years in business support, serving the USA, UK, Australia and Europe.", "/about");

export default function About() {
  return (
    <>
      <PageHead title="An extension of your team, not another vendor" trail={[{ name: "About Us", path: "/about" }]}>
        <p className="lead">Visionaries Virtual Aid brings operations people and software developers together in one remote team.</p>
      </PageHead>
      <ParallaxSection className="wide-photo"><Image src="/photos/team-skyline.jpg" alt="Three people talking beside tall windows above a city" width={2000} height={1334} sizes="100vw" preload /></ParallaxSection>
      <section className="wrap band split">
        <h2><HeadlineReveal>Our mission</HeadlineReveal></h2>
        <div className="prose big">
          <p>To provide dependable, professional and efficient support that helps businesses operate better and grow with confidence.</p>
          <p>Most companies hire an outsourcing firm for the work and a software firm for the tools. The two rarely talk. We put them side by side, so the people doing the work and the people improving it are the same team.</p>
        </div>
      </section>
      <section className="trust"><div className="wrap trust-grid">
        <p className="trust-big"><strong><CounterAnimation value={9} /></strong><span>years of software development experience</span></p>
        <p><strong><CounterAnimation value={6} suffix="+" /> years</strong> supporting business operations</p>
        <p><strong><CounterAnimation value={40} suffix="+" /> hours</strong> a week of dedicated support available</p>
        <p><strong>4 regions</strong> served: USA, UK, Australia and Europe</p>
      </div></section>
      <section className="wrap band split">
        <h2><HeadlineReveal>What we stand by</HeadlineReveal></h2>
        <dl className="tasks">
          <div><dt>Confidentiality</dt><dd>Your information is used for your work and nothing else.</dd></div>
          <div><dt>Integrity</dt><dd>We tell you what we can do, what we can&rsquo;t, and when something has gone wrong.</dd></div>
          <div><dt>Long-term relationships</dt><dd>The better we know your business, the less you have to explain.</dd></div>
          <div><dt>Work you can check</dt><dd>Our apps and sites are public. <Link href="/work">Try it yourself</Link>.</dd></div>
        </dl>
      </section>
      <section className="night"><div className="wrap band"><ClientWork /></div></section>
      <Closing />
    </>
  );
}
