import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { CaseCard } from "@/components/sections/CaseCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies, getIndustry, industries } from "@/lib/content";

// Whole page depends on the slug and every slug is prerendered, so a blocking navigation is intended.
export const instant = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return { title: ind.name, description: ind.body, alternates: { canonical: `/industries/${ind.slug}` } };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const work = caseStudies.filter((c) => c.industrySlug === ind.slug);

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={ind.name}
        lead={ind.body}
        crumbs={[{ href: "/industries", label: "Industries" }, { href: `/industries/${ind.slug}`, label: ind.name }]}
      >
        <ButtonLink href="/contact">Talk about your project</ButtonLink>
      </PageHero>

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><span className="eyebrow">What we build here</span></Reveal>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {ind.needs.map((n, i) => (
              <li key={n}>
                <Reveal delay={i * 0.05} className="card flex items-center gap-3 p-5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent"><Check className="h-4 w-4" /></span>
                  <span className="font-medium">{n}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-surface section-y">
        <div className="container-x">
          <Reveal><span className="eyebrow">Case studies</span></Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {work.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 2) * 0.08}><CaseCard study={c} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24 md:pt-32" />
      <CtaSection />
    </>
  );
}
