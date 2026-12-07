import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { ArticleCover } from "@/components/sections/ArticleCover";
import { Reveal } from "@/components/motion/Reveal";
import { articles, formatDate, getArticle } from "@/lib/insights";
import { getService, site } from "@/lib/content";

// Whole page depends on the slug and every slug is prerendered, so a blocking navigation is intended.
export const instant = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    keywords: a.keywords,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const service = getService(a.service);
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    image: `${site.url}/opengraph-image`,
    description: a.excerpt,
    datePublished: a.date,
    keywords: a.keywords.join(", "),
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/insights/${a.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={a.category} title={a.title} lead={a.excerpt} crumbs={[{ href: "/insights", label: "Insights" }, { href: `/insights/${a.slug}`, label: a.category }]}>
        <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">
          {a.author} <span className="text-faint">/</span> <time dateTime={a.date}>{formatDate(a.date)}</time> <span className="text-faint">/</span> {a.readTime}
        </p>
      </PageHero>

      <article className="container-x pb-24 md:pb-32">
        <Reveal>
          <ArticleCover article={a} large className="aspect-[16/9] rounded-[28px] md:aspect-[21/9]" />
        </Reveal>
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-xs tracking-[0.14em] text-faint uppercase">In this article</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {a.body.filter((b) => b.h).map((b) => <li key={b.h}>{b.h}</li>)}
              </ul>
              {service && (
                <Link href={`/services/${service.slug}`} className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  Related service: {service.title} <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </aside>
          <div className="max-w-2xl lg:col-span-8 lg:col-start-5">
            {a.body.map((b, i) => (
              <Reveal key={i} className="mb-10">
                {b.h && <h2 className="mb-4 text-2xl font-medium tracking-tight">{b.h}</h2>}
                {b.p.map((t) => <p key={t} className={i === 0 && !b.h ? "text-xl leading-relaxed text-ink-2" : "text-lg leading-relaxed text-ink-2"}>{t}</p>)}
                {b.list && (
                  <ul className="mt-5 space-y-2.5">
                    {b.list.map((l) => (
                      <li key={l} className="flex gap-3 text-lg text-ink-2"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{l}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </article>

      <section className="border-t border-line bg-surface section-y">
        <div className="container-x">
          <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Keep reading</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {more.map((m) => <ArticleCard key={m.slug} article={m} />)}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
