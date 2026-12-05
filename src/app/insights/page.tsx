import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { Reveal } from "@/components/motion/Reveal";
import { articles } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical notes from the Pixiverse team on product engineering, clinical data platforms, privacy-first design and data engineering.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes from the team,"
        em="written for builders."
        lead="What we learn while building platforms, apps and data systems, written up so it is useful to you."
        crumbs={[{ href: "/insights", label: "Insights" }]}
      />
      <section className="container-x pb-24 md:pb-36">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 2) * 0.08}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
