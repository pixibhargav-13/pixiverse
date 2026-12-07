import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies, industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description: "Healthcare and life sciences, consumer safety and asset tracking, home and garden services, retail and apparel, and cybersecurity.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Where our work"
        em="already runs."
        lead="We only list industries where we have shipped real projects. Each page shows the work behind it."
        crumbs={[{ href: "/industries", label: "Industries" }]}
      />
      <section className="container-x pb-24 md:pb-36">
        <ul className="border-t border-line">
          {industries.map((ind, i) => {
            const count = caseStudies.filter((c) => c.industrySlug === ind.slug).length;
            return (
              <li key={ind.slug} className="border-b border-line">
                <Reveal delay={i * 0.04}>
                  <Link href={`/industries/${ind.slug}`} className="group grid grid-cols-12 items-center gap-4 py-8 md:py-10">
                    <span className="col-span-2 font-mono text-sm text-faint md:col-span-1">0{i + 1}</span>
                    <span className="col-span-10 text-[clamp(1.5rem,3.2vw,2.8rem)] font-medium leading-tight tracking-[-0.03em] transition-transform duration-500 ease-out-expo group-hover:translate-x-2 md:col-span-6">{ind.name}</span>
                    <span className="col-span-10 col-start-3 text-muted md:col-span-4 md:col-start-auto">
                      {ind.summary}
                      <span className="mt-1 block font-mono text-xs text-faint">{count} {count === 1 ? "case study" : "case studies"}</span>
                    </span>
                    <span className="col-span-1 hidden justify-end md:flex">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-ink group-hover:text-white">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
      <CtaSection />
    </>
  );
}
