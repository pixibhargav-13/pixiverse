import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { CaseCard } from "@/components/sections/CaseCard";
import { ButtonLink } from "@/components/ui/Button";
import { Chips, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/motion/Reveal";
import { getCase, getService, services, site } from "@/lib/content";

// Whole page depends on the slug and every slug is prerendered, so a blocking navigation is intended.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = s.related.map(getCase).filter((c) => c !== undefined);
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.summary,
    provider: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={`Service ${s.index}`}
        title={s.title}
        lead={s.summary}
        crumbs={[{ href: "/services", label: "Services" }, { href: `/services/${s.slug}`, label: s.title }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/contact?service=${s.slug}`}>Discuss your project</ButtonLink>
          <ButtonLink href="/work" variant="secondary">See related work</ButtonLink>
        </div>
      </PageHero>

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><span className="eyebrow">Our approach</span></Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="text-[clamp(1.4rem,2.4vw,2.1rem)] font-medium leading-snug tracking-[-0.02em]">{s.intro}</p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line md:grid-cols-2">
          {s.capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.08} className="bg-surface p-8 md:p-10">
              <span className="font-mono text-xs text-faint">0{i + 1}</span>
              <h2 className="h3 mt-8">{c.title}</h2>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{c.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">What you get</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {s.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 py-4 text-lg">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-50 text-accent"><Check className="h-3.5 w-3.5" /></span>
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Technology</h2>
            <Chips items={s.stack} className="mt-6" />
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-y border-line bg-surface section-y">
          <div className="container-x">
            <SectionHeader eyebrow="Related work" title="Where we have" em="done this before." />
            <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {related.map((c, i) => (
                <Reveal key={c.slug} delay={i * 0.08}><CaseCard study={c} /></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-16">
        <Link href={`/services/${next.slug}`} className="group flex items-center justify-between gap-6 border-b border-line pb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Next service</p>
            <p className="mt-3 text-[clamp(2rem,5vw,4rem)] font-medium tracking-[-0.04em] transition-colors group-hover:text-accent">{next.title}</p>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-ink group-hover:text-white">
            <ArrowUpRight className="h-6 w-6" />
          </span>
        </Link>
      </section>

      <CtaSection />
    </>
  );
}
