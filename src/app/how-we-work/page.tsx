import { Closing } from "@/components/Closing";
import { Handoff } from "@/components/Handoff";
import { HeadlineReveal } from "@/components/motion/Reveal";
import { PageHead } from "@/components/PageHead";
import { Steps } from "@/components/Steps";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("How We Work", "Discover, plan, deliver and support: what happens at each stage, what we need from you and what you get back.", "/how-we-work");

export default function Page() {
  return (
    <>
      <PageHead title="Small stages. Clear scope. No surprises." trail={[{ name: "How We Work", path: "/how-we-work" }]}>
        <p className="lead">The same four stages apply whether you need an assistant, an app or an automation.</p>
      </PageHead>
      <section className="indigo"><div className="wrap band"><h2><HeadlineReveal>Four stages</HeadlineReveal></h2><Steps detail /></div></section>
      <section className="wrap band">
        <div className="band-head"><h2><HeadlineReveal>Who does what</HeadlineReveal></h2><p>Part of planning is deciding which steps belong to people and which to software.</p></div>
        <Handoff />
      </section>
      <section className="night">
        <div className="wrap band split">
          <h2><HeadlineReveal>What you can expect</HeadlineReveal></h2>
          <dl className="tasks">
            <div><dt>Scope in writing</dt><dd>You know what is included before you agree to anything.</dd></div>
            <div><dt>Careful access</dt><dd>We ask for user invitations and the least access needed, never for passwords by email or form.</dd></div>
            <div><dt>Straight answers</dt><dd>We tell you what we can do, what we can&rsquo;t, and when something has gone wrong.</dd></div>
          </dl>
        </div>
      </section>
      <Closing title="Ready for the first stage?" />
    </>
  );
}
