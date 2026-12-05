import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ScrollSentence } from "@/components/sections/ScrollSentence";
import { ServicesList } from "@/components/sections/ServicesList";
import { CaseCard } from "@/components/sections/CaseCard";
import { SecureTagStory } from "@/components/sections/SecureTagStory";
import { ProcessTrack } from "@/components/sections/ProcessTrack";
import { Faq } from "@/components/sections/Faq";
import { CtaSection } from "@/components/sections/CtaSection";
import { Marquee, SectionHeader } from "@/components/ui/Primitives";
import { ScreenStrip } from "@/components/screens/ScreenStrip";
import { GlobalReach, LatestInsights, PartnerSection, Promises, StatsGrid, TrustStrip } from "@/components/sections/Marketing";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, WordReveal } from "@/components/motion/Reveal";
import { caseStudies, faqs, site, techLogos, testimonials } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const featured = caseStudies.filter((c) => c.featured);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <TrustStrip className="-mt-6 mb-16 md:mb-20" />

      <section className="border-y border-line bg-surface py-10" aria-label="Technologies">
        <div className="container-x mb-6 flex items-center justify-between gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">The stack we ship with</p>
          <Link href="/services" className="hidden text-sm text-muted hover:text-ink sm:inline">All capabilities</Link>
        </div>
        <Marquee items={techLogos} />
      </section>

      <section className="container-x section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3"><span className="eyebrow">Who we are</span></Reveal>
          <div className="lg:col-span-9">
            <ScrollSentence
              text="We are a small, senior team of engineers, designers and data specialists. We build software that teams trust with clinical records, private contact details and business decisions, and we stay to keep it running."
              highlight={["trust", "running"]}
            />
            <Reveal className="mt-10"><ButtonLink href="/about" variant="secondary">About Pixiverse</ButtonLink></Reveal>
          </div>
        </div>
      </section>

      <section className="container-x pb-24 md:pb-36">
        <SectionHeader
          eyebrow="What we do"
          title="Seven services, one team"
          em="accountable for all of it."
          aside={<ButtonLink href="/services" variant="secondary">Explore services</ButtonLink>}
        />
        <div className="mt-14"><ServicesList /></div>
      </section>

      <section className="bg-surface section-y border-y border-line">
        <div className="container-x">
          <SectionHeader
            eyebrow="Selected work"
            title="Platforms running in"
            em="the real world."
            lead="From clinical trial data to consumer safety tags, here is some of what we have designed, built and shipped."
            aside={<ButtonLink href="/work" variant="secondary">All case studies</ButtonLink>}
          />
          <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {featured.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "md:mt-24" : undefined}>
                <CaseCard study={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden section-y">
        <div className="container-x">
          <SectionHeader
            eyebrow="On screen"
            title="Dashboards, forms and apps"
            em="people use every day."
            lead="A look at the interfaces behind our case studies. Each screen is recreated with sample data so no client information is shown."
          />
        </div>
        <div className="mt-14"><ScreenStrip /></div>
      </section>

      <section className="container-x section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><span className="eyebrow">Our product</span></Reveal>
            <WordReveal text="SecureTag. Privacy-first QR tags," em="built in-house." className="h2 mt-5" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <p className="lead">We design and run our own product, which keeps our engineering honest. SecureTag lets anyone reach the owner of a car, bag or pet without ever seeing their phone number.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/products/securetag">Explore SecureTag</ButtonLink>
                <ButtonLink href="/work/securetag-v2" variant="secondary">Read the case study</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="mt-16"><SecureTagStory /></div>
      </section>

      <ProcessTrack
        title={
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="eyebrow !text-white/50">How we work</span>
              <h2 className="h2 mt-5">Five steps from first call to <span className="serif-em">steady state.</span></h2>
            </div>
            <p className="text-white/60 lg:col-span-4 lg:col-start-9">Every phase ends with something you can see and use: a plan, a prototype, a working demo, a launch, a report.</p>
          </div>
        }
      />

      <Promises />

      <section className="container-x section-y">
        <SectionHeader eyebrow="In numbers" title="Proof we can" em="stand behind." />
        <StatsGrid className="mt-14" />

        <div className="mt-8 grid gap-6 md:grid-cols-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.role} delay={i * 0.1} className={i === 0 ? "md:col-span-3" : "md:col-span-2"}>
              <figure className="card flex h-full flex-col justify-between p-8">
                <Quote className="h-6 w-6 text-accent" />
                <blockquote className={i === 0 ? "mt-6 text-xl leading-snug tracking-tight md:text-2xl" : "mt-6 text-xl leading-snug tracking-tight"}>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5 text-sm">
                  <span className="font-medium">{t.name}</span>
                  <span className="block text-muted">{t.role} · 5.0 rating</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <GlobalReach />

      <PartnerSection className="section-y" />

      <LatestInsights className="!pt-0" />

      <section className="container-x pb-24 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal><span className="eyebrow">Questions</span></Reveal>
            <WordReveal text="Things people ask" em="before we start." className="h2 mt-5" />
            <Reveal delay={0.15}>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-1.5 font-medium text-accent">
                Ask us something else <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8"><Faq items={faqs} /></Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
