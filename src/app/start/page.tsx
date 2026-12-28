import { PageHead } from "@/components/PageHead";
import { Wizard } from "@/components/Wizard";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Tell Us What You Need", "Answer a few quick questions and see whether assistance, software, automation or a mix is the right place to start.", "/start");

export default function Page() {
  return (
    <>
      <PageHead title="Find your starting point" trail={[{ name: "Project guide", path: "/start" }]}><p className="lead">A few quick questions. You will see our suggestion before you share any details.</p></PageHead>
      <section className="night"><div className="wrap band"><Wizard /></div></section>
    </>
  );
}
