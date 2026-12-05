import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal, WordReveal } from "@/components/motion/Reveal";
import { site } from "@/lib/content";

export function PageHero({
  eyebrow,
  title,
  em,
  lead,
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  em?: string;
  lead?: string;
  crumbs?: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  const all = [{ href: "/", label: "Home" }, ...crumbs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
  };
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_70%_70%_at_20%_0%,black,transparent)]" />
      <div className="container-x relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {all.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-faint" aria-hidden />}
                  {i === all.length - 1 ? (
                    <span aria-current="page" className="text-ink">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="hover:text-ink">{c.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
        <WordReveal as="h1" text={title} em={em} className="display mt-6 max-w-5xl" />
        {lead && (
          <Reveal delay={0.2}>
            <p className="lead mt-7 max-w-2xl">{lead}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.3} className="mt-10">{children}</Reveal>}
      </div>
    </section>
  );
}
