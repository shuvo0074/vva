import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./Arrow";
import { StaggerContainer, StaggerItem } from "./motion/Reveal";
import { Spot } from "./Spot";

type Offer = { name: string; body: string; href?: string };

/** Service cards that arrive in sequence, tilt and light up. `lead` fills a double-size first cell. */
export function OfferGrid({ items, lead }: { items: Offer[]; lead?: ReactNode }) {
  return (
    <Spot>
      <StaggerContainer className={`bento${lead ? "" : " bento-even"}`}>
        {lead && <StaggerItem className="cell-lead">{lead}</StaggerItem>}
        {items.map((o) => {
          const body = <><h3>{o.name}</h3><p>{o.body}</p></>;
          return (
            <StaggerItem key={o.name} className="cell">
              {o.href ? <Link href={o.href} className="tile" data-spot>{body}<Arrow /></Link> : <div className="tile" data-spot>{body}</div>}
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </Spot>
  );
}
