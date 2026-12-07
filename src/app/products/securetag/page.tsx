import type { Metadata } from "next";
import { Bell, Car, Download, HeartPulse, Lock, MapPin, PawPrint, QrCode, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { SecureTagStory } from "@/components/sections/SecureTagStory";
import { CtaSection } from "@/components/sections/CtaSection";
import { Faq } from "@/components/sections/Faq";
import { Showcase } from "@/components/screens/Showcase";
import { Screen } from "@/components/screens/Screen";
import { ScreenGallery } from "@/components/screens/ScreenGallery";
import { shots } from "@/lib/screens";
import { ButtonLink } from "@/components/ui/Button";
import { Chips, SectionHeader } from "@/components/ui/Primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getCase } from "@/lib/content";

export const metadata: Metadata = {
  title: "SecureTag",
  description: "SecureTag is a privacy-first QR tag platform by Pixiverse. Finders reach owners without seeing their number, with live alerts, consent-based sharing and Lost Mode.",
  alternates: { canonical: "/products/securetag" },
};

const problems = [
  "A car is blocking a gate and nobody knows whose it is.",
  "A bag is found at the airport with no way to reach the owner.",
  "A lost pet is found but its collar has no working contact.",
  "Medical information is needed fast and is not to hand.",
  "Printing a phone number on a tag exposes it to everyone.",
];

const features = [
  { icon: QrCode, title: "Unique QR per tag", body: "Every tag carries its own code, generated and exported in bulk by admins." },
  { icon: Bell, title: "Live owner alerts", body: "In-app and email alerts the moment a tag is scanned." },
  { icon: Lock, title: "Consent before contact", body: "Owners accept or decline every request. Numbers stay hidden by default." },
  { icon: MapPin, title: "Lost Mode", body: "Auto-share contact and receive the finder's live location." },
  { icon: Users, title: "Roles managed in-app", body: "Promote or demote admins without touching config files." },
  { icon: Download, title: "Bulk export", body: "Download batches of codes as ZIP or PNG for printing." },
  { icon: ShieldCheck, title: "Row-level security", body: "Every table protected so users only ever see their own data." },
  { icon: HeartPulse, title: "Medical alert tags", body: "Emergency information available to responders when it matters." },
];

const uses = [
  { icon: Car, label: "Vehicles" },
  { icon: PawPrint, label: "Pets" },
  { icon: QrCode, label: "Luggage and keys" },
  { icon: HeartPulse, label: "Medical alerts" },
];

const productFaq = [
  { q: "Does the person who scans see my phone number?", a: "No. In normal mode they only see a request screen. Your number is shared only if you tap Accept. In Lost Mode, contact is shared automatically to speed up recovery, and you can turn it off at any time." },
  { q: "What happens if a tag is not registered yet?", a: "The person scanning is asked to sign in or register and can then activate the tag as its owner." },
  { q: "Do I need the app to get alerts?", a: "No. Alerts also arrive by email. The mobile app adds instant notifications even when it is closed." },
  { q: "Why are there two versions?", a: "Version one proved the idea on a Java and AWS stack. Version two rebuilt it on Next.js and Supabase to add real-time alerts, consent-first sharing and simpler operations." },
];

const capitalise = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export default function SecureTagPage() {
  const v1 = getCase("securetag-v1")!;
  const v2 = getCase("securetag-v2")!;
  return (
    <>
      <PageHero
        eyebrow="Our product"
        title="SecureTag. Reach the owner,"
        em="never the number."
        lead="Privacy-first QR tags for vehicles, pets, luggage and medical alerts. Anyone can scan. Only the owner decides what is shared."
        crumbs={[{ href: "/products/securetag", label: "SecureTag" }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="https://securetag.in">Visit securetag.in</ButtonLink>
          <ButtonLink href="/contact?service=product-engineering" variant="secondary">Build a product like this</ButtonLink>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">
          {uses.map((u) => (
            <li key={u.label} className="chip"><u.icon className="h-3.5 w-3.5 text-accent" />{u.label}</li>
          ))}
        </ul>
      </PageHero>

      <section className="container-x pb-24 md:pb-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-line bg-[#eeeefb] px-4 pt-10 sm:px-10 md:pt-16">
            <div className="absolute inset-0 dot-bg opacity-70" />
            <Screen shot={shots["st-dashboard"]} className="relative mx-auto hidden w-[78%] md:block" />
            <div className="relative mx-auto flex max-w-4xl items-end justify-center gap-3 sm:gap-6 md:-mt-[30%]">
              <Screen shot={shots["st-scan-reason"]} className="w-[31%] max-w-[250px] translate-y-[8%]" />
              <Screen shot={shots["st-owner-alert"]} className="w-[34%] max-w-[270px]" />
              <Screen shot={shots["st-contact-shared"]} className="w-[31%] max-w-[250px] translate-y-[8%]" />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal><span className="eyebrow">The problem</span></Reveal>
            <Reveal delay={0.1}><h2 className="h3 mt-5">Everyday moments where reaching someone matters, and privacy matters too.</h2></Reveal>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {problems.map((p, i) => (
              <li key={p}>
                <Reveal delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-5 text-lg text-ink-2">
                  <span className="font-mono text-sm text-faint">0{i + 1}</span>
                  <span>{p}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <SectionHeader eyebrow="How it works" title="Four steps, with the owner" em="in control." />
        <div className="mt-14"><SecureTagStory /></div>
      </section>

      <section className="border-y border-line bg-surface section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Two generations" title="Built twice, so it could" em="get better." lead="We launched SecureTag on a Java and AWS platform, learned from real users, then rebuilt it for real-time, consent-first sharing." />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {[{ c: v1, tag: "Version 1", period: "2024" }, { c: v2, tag: "Version 2", period: "2025 to now" }].map(({ c, tag, period }, i) => (
              <Reveal key={c.slug} delay={i * 0.1} className="flex flex-col overflow-hidden rounded-[28px] border border-line bg-paper">
                <div className="aspect-[16/10] border-b border-line"><Showcase slug={c.slug} variant="card" /></div>
                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">{tag}</span>
                    <span className="font-mono text-xs text-muted">{period}</span>
                  </div>
                  <h3 className="h3 mt-6">{capitalise(c.title.replace(/^SecureTag v\d: /, ""))}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{c.summary}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-line py-5">
                    {c.results.map((r) => (
                      <div key={r.label}>
                        <dt className="text-xl font-medium tracking-tight">{r.value}</dt>
                        <dd className="mt-1 text-xs leading-snug text-muted">{r.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <Chips items={c.stack} className="mt-6" />
                  <div className="mt-auto pt-8">
                    <ButtonLink href={`/work/${c.slug}`} variant="secondary" size="sm">Read the {tag.toLowerCase()} case study</ButtonLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHeader eyebrow="Product tour" title="Every screen, from scan" em="to safe return." lead="Hover the numbered points to see how each screen protects the owner while still getting the finder an answer." />
        <Reveal className="mt-14">
          <ScreenGallery
            tint="#eeeefb"
            shots={(["st-scan-reason", "st-owner-alert", "st-accept", "st-contact-shared", "st-accident-alert", "st-lost-finder", "st-dashboard", "st-landing-sos"] as const).map((id) => shots[id])}
          />
        </Reveal>
      </section>

      <section className="container-x pb-24 md:pb-36">
        <SectionHeader eyebrow="Features" title="Everything owners and admins" em="need." />
        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <StaggerItem key={f.title} className="bg-surface p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent"><f.icon className="h-5 w-5" /></span>
              <h3 className="mt-8 font-medium">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><span className="eyebrow">Analytics</span></Reveal>
            <Reveal delay={0.1}>
              <h2 className="h2 mt-5">The business view, <span className="serif-em">in one report.</span></h2>
              <p className="lead mt-6">A Power BI dashboard tracks product performance, customer activity and inventory across regions, refreshed automatically.</p>
              <div className="mt-8"><ButtonLink href="/work/securetag-analytics" variant="secondary">See the analytics case study</ButtonLink></div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-line bg-[#fdf3e4] p-5 sm:p-8"><Screen shot={shots["bi-securetag"]} /></div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal><span className="eyebrow">FAQ</span></Reveal>
            <Reveal delay={0.1}><h2 className="h2 mt-5">SecureTag <span className="serif-em">questions.</span></h2></Reveal>
          </div>
          <Reveal className="lg:col-span-8"><Faq items={productFaq} /></Reveal>
        </div>
      </section>

      <CtaSection title="Have a product idea" em="like this?" body="We build our own products the same way we build yours: a senior team, weekly demos, and security from the first sprint." />
    </>
  );
}
