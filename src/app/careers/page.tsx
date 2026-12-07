import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { PartnerSection } from "@/components/sections/Marketing";
import { SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/motion/Reveal";
import { openRoles, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Pixiverse Technology. Open roles in Java, React, data engineering and product design.",
  alternates: { canonical: "/careers" },
};

const perks = [
  { title: "Real ownership", body: "Real products, senior colleagues and decisions that are yours to make." },
  { title: "Senior peers", body: "Work with engineers who have built at scale and review code with care." },
  { title: "Flexible work", body: "Office in Gandhinagar or remote across India, with core overlap hours." },
  { title: "Learning budget", body: "Courses, certifications and conference tickets each year." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do the best work of your"
        em="career here."
        lead="We are a senior, experienced team that cares about craft, clear communication and software that lasts. If that sounds like you, we would like to hear from you."
        crumbs={[{ href: "/careers", label: "Careers" }]}
      />

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-4 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="card p-7">
              <span className="font-mono text-xs text-faint">0{i + 1}</span>
              <h2 className="mt-8 text-xl font-medium tracking-tight">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Open roles" title="Current" em="openings." />
          <ul className="mt-12 border-t border-line">
            {openRoles.map((r, i) => (
              <li key={r.title} className="border-b border-line">
                <Reveal delay={i * 0.05}>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                    className="group grid items-center gap-3 py-7 md:grid-cols-12"
                  >
                    <span className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent md:col-span-5 md:text-2xl">{r.title}</span>
                    <span className="text-sm text-muted md:col-span-2">{r.team}</span>
                    <span className="text-sm text-muted md:col-span-2">{r.type}</span>
                    <span className="text-sm text-muted md:col-span-2">{r.location}</span>
                    <span className="hidden justify-end md:col-span-1 md:flex">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-ink group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-12 rounded-[24px] border border-line bg-paper p-8 md:flex md:items-center md:justify-between">
            <div>
              <h3 className="h3">Do not see your role?</h3>
              <p className="mt-2 text-muted">Send your CV and a short note about what you would like to build.</p>
            </div>
            <a href={`mailto:${site.email}?subject=Open%20application`} className="mt-6 inline-flex items-center gap-1.5 font-medium text-accent md:mt-0">
              {site.email} <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
      <PartnerSection className="section-y" />
    </>
  );
}
