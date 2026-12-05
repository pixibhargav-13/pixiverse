import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project, book a call or ask a question. Pixiverse Technology replies within one business day.",
  alternates: { canonical: "/contact" },
};

const next = [
  { t: "We reply within one business day", b: "An engineer, not a sales script, reads every message." },
  { t: "A 30-minute discovery call", b: "We talk through goals, users, constraints and timeline." },
  { t: "A written proposal", b: "Scope, approach, team, timeline and cost, usually within a week." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let us build something"
        em="that lasts."
        lead="Tell us about your product or problem. Share as much or as little as you like. We will come back with questions and a clear next step."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />
      <section className="container-x pb-24 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><ContactForm /></Reveal>
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.1}>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted">Email</p>
                    <a href={`mailto:${site.email}`} className="text-lg font-medium link-underline">{site.email}</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted">Studio</p>
                    <p className="text-lg font-medium">{site.location}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted">Hours</p>
                    <p className="text-lg font-medium">Mon to Fri, 10:00 to 19:00 IST</p>
                    <p className="text-sm text-muted">Overlap available for Europe and North America</p>
                  </div>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="mt-12 border-t border-line pt-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">What happens next</p>
              <ol className="mt-6 space-y-6">
                {next.map((n, i) => (
                  <li key={n.t} className="grid grid-cols-[2.5rem_1fr]">
                    <span className="font-mono text-sm text-faint">0{i + 1}</span>
                    <div>
                      <p className="font-medium">{n.t}</p>
                      <p className="mt-1 text-sm text-muted">{n.b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
