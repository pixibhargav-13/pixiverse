import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Showcase } from "@/components/screens/Showcase";
import { ScreenGallery } from "@/components/screens/ScreenGallery";
import { getShots } from "@/lib/screens";
import { cn } from "@/lib/utils";
import { Chips } from "@/components/ui/Primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { caseStudies, getCase, getService, site } from "@/lib/content";

// Whole page depends on the slug and every slug is prerendered, so a blocking navigation is intended.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return { title: c.title, description: c.summary, alternates: { canonical: `/work/${c.slug}` } };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const isSecureTag = c.slug.startsWith("securetag");
  const gallery = getShots(c.slug);
  const photos = gallery?.photos ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.title,
    description: c.summary,
    creator: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={c.industry}
        title={c.title}
        lead={c.summary}
        crumbs={[{ href: "/work", label: "Work" }, { href: `/work/${c.slug}`, label: c.client }]}
      />

      <section className="container-x">
        <Reveal>
          <div className="aspect-[4/3] overflow-hidden rounded-[28px] border border-line md:aspect-[16/8]">
            <Showcase slug={c.slug} />
          </div>
        </Reveal>
        <dl className="mt-10 grid grid-cols-2 gap-6 border-b border-line pb-10 md:grid-cols-4">
          {[
            ["Client", c.client],
            ["Industry", c.industry],
            ["Timeline", c.year],
            ["Services", c.services.map((s) => getService(s)?.title).filter(Boolean).join(", ")],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-faint">{k}</dt>
              <dd className="mt-2 text-[0.95rem] leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><span className="eyebrow">The challenge</span></Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="text-[clamp(1.35rem,2.2vw,2rem)] font-medium leading-snug tracking-[-0.02em]">{c.challenge}</p>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><span className="eyebrow">What we built</span></Reveal>
          <ol className="space-y-0 lg:col-span-8">
            {c.solution.map((s, i) => (
              <li key={i}>
                <Reveal delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-6 text-lg leading-relaxed text-ink-2">
                  <span className="font-mono text-sm text-faint">0{i + 1}</span>
                  <span>{s}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {gallery && (
        <section className="container-x pb-24 md:pb-36">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <span className="eyebrow">Inside the product</span>
              <h2 className="h2 mt-5">A closer look at <span className="serif-em">the screens.</span></h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="text-muted">Pick a screen and hover the numbered points to see what each part does and why it is there.</p>
            </Reveal>
          </div>
          <Reveal><ScreenGallery shots={gallery.shots} tint={gallery.tint} /></Reveal>
        </section>
      )}

      {photos.length > 0 && (
        <section className="container-x pb-24 md:pb-32">
          <Reveal className="mb-8 flex items-end justify-between gap-6">
            <h2 className="h3">{isSecureTag ? "The tag in the real world" : "Where the work happens"}</h2>
          </Reveal>
          <Stagger className={cn("grid grid-cols-2 gap-3 md:gap-4", photos.length >= 5 ? "md:grid-cols-4" : "md:grid-cols-2")}>
            {photos.map((p, i) => (
              <StaggerItem key={p.src} className={i === 0 && photos.length >= 5 ? "col-span-2 row-span-2" : undefined}>
                <figure className="group relative h-full min-h-[180px] overflow-hidden rounded-[20px] border border-line bg-sunken md:min-h-[260px]">
                  <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className={p.contain ? "object-contain p-6" : "object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"} />
                  <figcaption className="absolute inset-x-3 bottom-3 rounded-full bg-white/90 px-3 py-1.5 text-xs text-ink-2 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">{p.alt}</figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <section className="border-y border-line bg-surface section-y">
        <div className="container-x">
          <Reveal><span className="eyebrow">Architecture</span></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.architecture.map((layer, i) => (
              <Reveal key={layer.label} delay={i * 0.08} className="relative rounded-[22px] border border-line bg-paper p-7">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{layer.label}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {layer.items.map((it) => (
                    <li key={it} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm">{it}</li>
                  ))}
                </ul>
                {i < c.architecture.length - 1 && (
                  <span className="absolute top-1/2 -right-4 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-muted md:flex" aria-hidden>
                    &rarr;
                  </span>
                )}
              </Reveal>
            ))}
          </div>

          <Stagger className="mt-16 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-3">
            {c.results.map((r) => (
              <StaggerItem key={r.label} className="bg-surface p-8">
                <p className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">{r.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{r.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Highlights</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {c.highlights.map((h) => (
                <li key={h} className="py-4 text-lg">{h}</li>
              ))}
            </ul>
            {isSecureTag && (
              <Link href="/products/securetag" className="mt-8 inline-flex items-center gap-1.5 font-medium text-accent">
                See both SecureTag versions <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Technology</h2>
            <Chips items={c.stack} className="mt-6" />
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-16">
        <Link href={`/work/${next.slug}`} className="group grid items-center gap-8 rounded-[28px] border border-line bg-surface p-6 transition-colors hover:border-ink md:grid-cols-[1fr_320px] md:p-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Next case study</p>
            <p className="mt-3 text-[clamp(1.6rem,3.4vw,2.8rem)] font-medium leading-tight tracking-[-0.03em]">{next.title}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-accent">Read case study <ArrowUpRight className="h-4 w-4" /></span>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <div className="h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105">
              <Showcase slug={next.slug} variant="card" />
            </div>
          </div>
        </Link>
      </section>

      <CtaSection />
    </>
  );
}
