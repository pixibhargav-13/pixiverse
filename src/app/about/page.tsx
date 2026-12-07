import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { ScrollSentence } from "@/components/sections/ScrollSentence";
import { SectionHeader } from "@/components/ui/Primitives";
import { GlobalReach, PartnerSection, StatsGrid } from "@/components/sections/Marketing";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { process, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Pixiverse Technology is a senior, experienced team of engineers, designers and data specialists based in Gandhinagar, India.",
  alternates: { canonical: "/about" },
};

const experience = [
  { area: "Enterprise software", body: "Product engineering and cloud services for a global enterprise software vendor, including centralised application logging on Elastic Stack." },
  { area: "E-commerce at scale", body: "Application development for high-traffic, customer-facing systems." },
  { area: "Manufacturing ERP", body: "Principal-level engineering on enterprise resource planning software." },
  { area: "IT services", body: "Several years across client projects in analytics and software delivery." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Pixiverse"
        title="A senior, experienced team that builds"
        em="for the long run."
        lead="Pixiverse Technology is an engineering studio in Gandhinagar, India. We partner with founders and product teams to design, build and run software that has to be secure, fast and dependable."
        crumbs={[{ href: "/about", label: "About" }]}
      />

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-3"><span className="eyebrow">Our story</span></Reveal>
          <div className="lg:col-span-9">
            <ScrollSentence
              text="We started Pixiverse after years inside large enterprise and product companies. We saw how much better software gets when the same people own the design, the code and the outcome. So we built a studio around that idea, and we test it on our own product, SecureTag."
              highlight={["outcome", "SecureTag"]}
            />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Values" title="How we" em="work." />
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <StaggerItem key={v.title} className="bg-paper p-8">
                <span className="font-mono text-xs text-faint">0{i + 1}</span>
                <h3 className="h3 mt-10">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHeader
          eyebrow="Team experience"
          title="Experience from"
          em="large-scale systems."
          lead="Before Pixiverse, our engineers spent more than a decade building at global enterprise software, e-commerce and IT services companies. That experience shows up in how we design, test and operate."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {experience.map((e, i) => (
            <Reveal key={e.area} delay={(i % 2) * 0.08} className="card p-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{e.area}</p>
              <p className="mt-4 text-lg leading-relaxed">{e.body}</p>
            </Reveal>
          ))}
        </div>
        <StatsGrid className="mt-16" />
      </section>

      <GlobalReach />

      <PartnerSection className="section-y" />

      <section className="container-x pb-24 md:pb-32">
        <SectionHeader eyebrow="Process" title="Five steps," em="every time." />
        <ol className="mt-14 grid gap-4 md:grid-cols-5">
          {process.map((p, i) => (
            <li key={p.index}>
              <Reveal delay={i * 0.06} className="h-full rounded-[22px] border border-line bg-surface p-6">
                <span className="font-mono text-xs text-faint">{p.index}</span>
                <h3 className="mt-8 text-xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaSection title="Want to work" em="with us?" />
    </>
  );
}
