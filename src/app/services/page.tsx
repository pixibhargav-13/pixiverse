import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Promises } from "@/components/sections/Marketing";
import { SectionHeader } from "@/components/ui/Primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { engagement, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Product engineering, mobile apps, backend and APIs, data engineering and BI, cloud and DevOps, AI solutions and UI/UX design.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything a product needs,"
        em="from one team."
        lead="Seven connected services. Use one for a focused piece of work, or all of them to take a product from idea to steady state."
        crumbs={[{ href: "/services", label: "Services" }]}
      />

      <section className="container-x pb-24 md:pb-32">
        <Stagger className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-2">
          {services.map((s) => (
            <StaggerItem key={s.slug} className="bg-surface">
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col justify-between gap-10 p-8 transition-colors duration-500 hover:bg-paper md:p-10">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-faint">{s.index}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div>
                  <h2 className="text-3xl font-medium tracking-[-0.03em]">{s.title}</h2>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{s.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {s.stack.slice(0, 6).map((t) => (
                      <li key={t} className="chip !text-xs">{t}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            </StaggerItem>
          ))}
          <StaggerItem className="flex flex-col justify-between gap-8 bg-ink p-8 text-white md:p-10">
            <p className="font-mono text-sm text-white/40">Not sure?</p>
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.03em]">Tell us the problem. We will suggest the shape of the work.</h2>
              <Link href="/contact" className="mt-6 inline-flex items-center gap-1.5 font-medium text-white underline-offset-4 hover:underline">
                Talk to an engineer <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="border-y border-line bg-surface section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Engagement models" title="Three ways to" em="work together." lead="Pick the model that fits your stage. Many clients start with a fixed-scope project and move to a dedicated team." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {engagement.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08} className="card p-8">
                <span className="font-mono text-sm text-faint">0{i + 1}</span>
                <h3 className="h3 mt-10">{e.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{e.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24 md:pt-32" />
      <Promises />

      <CtaSection />
    </>
  );
}
