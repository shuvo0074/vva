import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { DivisionPanels } from "@/components/DivisionPanels";
import { PageHead } from "@/components/PageHead";
import { Spot } from "@/components/Spot";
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
      <section className="warm"><div className="wrap band"><h2>Three divisions</h2><DivisionPanels /></div></section>
      {DIVISIONS.map((d) => (
        <section key={d.id} className="wrap band">
          <div className="band-head"><h2>{d.name}</h2><p>{d.solution}</p></div>
          <Spot className="bento bento-even">
            {d.offers.map((o) => {
              const body = <><h3>{o.name}</h3><p>{o.body}</p></>;
              return o.href ? <Link key={o.name} href={o.href} className="tile" data-spot>{body}<Arrow /></Link> : <div key={o.name} className="tile" data-spot>{body}</div>;
            })}
          </Spot>
        </section>
      ))}
      <Closing />
    </>
  );
}
