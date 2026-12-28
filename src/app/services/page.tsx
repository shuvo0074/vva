import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { ServiceArms } from "@/components/ServiceArms";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Business Support and Software Services",
  "Virtual assistance, admin, customer support, data, bid support, custom software, mobile apps and AI automation from one team.",
  "/services",
);

export default function Services() {
  return (
    <>
      <PageHead title="One team for the work and the tools behind it" trail={[{ name: "Services", path: "/services" }]}>
        <p className="lead">Take one service, or combine them. Support can be part-time, full-time or by project.</p>
      </PageHead>
      <ServiceArms />
      <Closing title="Not sure which one you need?" body="Describe the problem instead. We will tell you whether it needs a person, a piece of software, or both." />
    </>
  );
}
