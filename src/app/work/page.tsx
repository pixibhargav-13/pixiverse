import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies: clinical trial data capture, SecureTag, CaringYard, threat intelligence modernisation, sales analytics and AI media tools.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Work that is"
        em="out in the world."
        lead="Platforms, products and dashboards we have designed, built and shipped. Client names are withheld where agreements require it."
        crumbs={[{ href: "/work", label: "Work" }]}
      />
      <section className="container-x pb-24 md:pb-36">
        <WorkGrid />
      </section>
      <CtaSection title="Have something similar" em="in mind?" />
    </>
  );
}
