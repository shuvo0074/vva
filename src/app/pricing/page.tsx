import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { PricingDetail } from "@/components/Pricing";
import { DIVISIONS } from "@/data/divisions";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Pricing for Assist, Build and Automate", "How virtual assistance, software development and automation are priced, and what each option includes.", "/pricing");

export default function Page() {
  return (
    <>
      <PageHead title="Pricing that follows the work" trail={[{ name: "Pricing", path: "/pricing" }]}>
        <p className="lead">Every quote comes with a written scope. Tell us what you need and we will price that, not a package that almost fits.</p>
        <ul className="routes">{DIVISIONS.map((d) => <li key={d.id}><Link className={`route on-${d.id}`} href={`#${d.id}`}>{d.name}</Link></li>)}</ul>
      </PageHead>
      <PricingDetail />
      <section className="wrap band"><h2>What is that work costing you now?</h2><Calculator /></section>
      <Closing title="Want a number for your project?" />
    </>
  );
}
