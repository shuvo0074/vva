import { Closing } from "@/components/Closing";
import { PageHead } from "@/components/PageHead";
import { ProjectList } from "@/components/ProjectList";
import { WORK } from "@/data/work";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Our Work: Apps, Platforms and Websites",
  "Mobile apps, video meeting platforms, fleet tools and websites our team has worked on, with links to try them yourself.",
  "/work",
);

export default function Work() {
  return (
    <>
      <PageHead title="Software our team has shipped" trail={[{ name: "Work", path: "/work" }]}>
        <p className="lead">Mobile apps, a meeting platform, fleet tools and websites. Follow the links and try them.</p>
      </PageHead>
      <section className="band wrap"><ProjectList projects={WORK} /></section>
      <Closing title="Have something to build?" body="Tell us what it should do and who will use it. We will reply with questions before anything else." />
    </>
  );
}
