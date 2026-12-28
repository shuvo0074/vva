import Link from "next/link";
import { DIVISIONS } from "@/data/divisions";
import { PRICING } from "@/data/pricing";
import { Tick } from "./Mocks";

export function PricingOverview() {
  return (
    <div className="price-cards">
      {DIVISIONS.map((d) => (
        <div key={d.id} className={`price-card on-${d.id}`}>
          <h3>{d.name}</h3>
          <p>{PRICING[d.id].intro}</p>
          <ul>{PRICING[d.id].plans.map((p) => <li key={p.name}><span>{p.name}</span><b>{p.price ?? "Custom quote"}</b></li>)}</ul>
          <Link className="button" href={`/start/${d.id}`}>Get a quote</Link>
        </div>
      ))}
    </div>
  );
}

export function PricingDetail() {
  return DIVISIONS.map((d) => (
    <section key={d.id} id={d.id} className={`price-block on-${d.id}`}>
      <div className="wrap band">
        <div className="band-head"><h2>{d.name}</h2><p>{PRICING[d.id].intro}</p></div>
        <div className="plans">
          {PRICING[d.id].plans.map((p) => (
            <div key={p.name} className="plan">
              <h3>{p.name}</h3>
              <p className="plan-price">{p.price ?? "Custom quote"}</p>
              <p>{p.terms}</p>
              <ul>{p.includes.map((i) => <li key={i}><Tick />{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <Link className="button" href={`/start/${d.id}`}>{d.action}</Link>
      </div>
    </section>
  ));
}
