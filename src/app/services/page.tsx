import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { FadeUpReveal, HeadlineReveal } from "@/components/motion/Reveal";
import { OfferGrid } from "@/components/OfferGrid";
import { PageHead } from "@/components/PageHead";
import { ServiceScene } from "@/components/scenes/ServiceScene";
import { DIVISIONS } from "@/data/divisions";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services: Assist, Build and Automate", "Virtual assistance, custom software development and AI automation from one team. See everything we do in each division.", "/services");

export default function Services() {
  return (
    <>
      <PageHead title="One team for people, software and AI" trail={[{ name: "Services", path: "/services" }]}>
        <p className="lead">Choose a division, or combine them. If you are not sure, three questions will point you to a starting place.</p>
        <div className="actions"><Link className="button" href="/start">Find my starting point</Link></div>
      </PageHead>
      {DIVISIONS.map((d) => (
        <section key={d.id} className={`division on-${d.id}`}>
          <div className="wrap band">
            <div className="division-head">
              <div>
                <h2><HeadlineReveal>{d.name}</HeadlineReveal></h2>
                <p>{d.solution}</p>
                <p><Link className="chapter-link" href={`/services/${d.id}`}>See everything in {d.name}<Arrow /></Link></p>
              </div>
              <FadeUpReveal className="division-scene"><ServiceScene division={d.id} /></FadeUpReveal>
            </div>
            <OfferGrid items={d.offers} />
          </div>
        </section>
      ))}
      <Closing />
    </>
  );
}
