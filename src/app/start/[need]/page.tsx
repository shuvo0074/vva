import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Wizard } from "@/components/Wizard";
import { DIVISIONS, getDivision } from "@/data/divisions";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ need: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => DIVISIONS.map((d) => ({ need: d.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDivision((await params).need);
  return d ? pageMeta(d.action, `${d.line} Answer a few quick questions to begin.`, `/start/${d.id}`) : {};
}

export default async function Page({ params }: Props) {
  const d = getDivision((await params).need);
  if (!d) notFound();
  return (
    <>
      <PageHead title={d.action} tone={d.id} trail={[{ name: "Project guide", path: "/start" }, { name: d.name, path: `/start/${d.id}` }]}><p className="lead">{d.line}</p></PageHead>
      <section className="night"><div className="wrap band"><Wizard need={d.id} /></div></section>
    </>
  );
}
