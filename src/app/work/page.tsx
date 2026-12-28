import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { WorkFilter } from "@/components/WorkFilter";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Work: Apps, Platforms and Websites", "Case studies of mobile apps, meeting platforms, fleet tools and websites our team has worked on, with links to try them.", "/work");

export default function Work() {
  return (
    <>
      <PageHead title="Software our team has shipped" trail={[{ name: "Our Work", path: "/work" }]}>
        <p className="lead">Mobile apps, a meeting platform, fleet tools and websites. Follow the links and try them.</p>
      </PageHead>
      <section className="wrap band"><WorkFilter /></section>
      <Closing title="Have something to build?" />
    </>
  );
}
