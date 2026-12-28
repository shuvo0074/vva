import { Closing } from "@/components/Closing";
import { Industries } from "@/components/Industries";
import { PageHead } from "@/components/PageHead";
import { INDUSTRIES } from "@/data/general";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Industries We Work With", "How people, software and AI help mobility, SaaS, retail, professional services, contractors and creative businesses.", "/industries");

export default function Page() {
  return (
    <>
      <PageHead title="Different industries, the same shortage of hours" trail={[{ name: "Industries", path: "/industries" }]}>
        <p className="lead">See how assistance, software and automation can work together in yours.</p>
      </PageHead>
      <section className="navy"><div className="wrap band"><h2>Choose your industry</h2><Industries /></div></section>
      <section className="wrap band">
        <h2>Side by side</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Industry comparison">
          <table>
            <thead><tr><th scope="col">Industry</th><th scope="col">Assist</th><th scope="col">Build</th><th scope="col">Automate</th></tr></thead>
            <tbody>{INDUSTRIES.map((i) => <tr key={i.id}><th scope="row">{i.name}</th><td>{i.assist}</td><td>{i.build}</td><td>{i.automate}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <Closing title="Don't see your industry? Ask us anyway." />
    </>
  );
}
