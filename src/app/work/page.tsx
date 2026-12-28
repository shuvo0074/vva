import { ClientWork } from "@/components/ClientWork";
import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { WorkFilter } from "@/components/WorkFilter";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Work: Apps, Platforms and Websites", "Apps, platforms and websites our team has worked on, plus engineering, 3D design and business support work for clients.", "/work");

export default function Work() {
  return (
    <>
      <PageHead title="Work our team has delivered" trail={[{ name: "Our Work", path: "/work" }]}>
        <p className="lead">Apps and platforms you can try, 3D design and engineering, and day-to-day support for clients.</p>
      </PageHead>
      <section className="wrap band"><WorkFilter /></section>
      <section className="night" id="clients"><div className="wrap band"><ClientWork /></div></section>
      <Closing title="Have something to build?" />
    </>
  );
}
