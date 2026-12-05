import { ButtonLink } from "@/components/ui/Button";
import { Reveal, WordReveal } from "@/components/motion/Reveal";
import { site } from "@/lib/content";

export function CtaSection({
  title = "Tell us what you are",
  em = "building.",
  body = "Share a few lines about the product, the users and the timeline. We reply within one business day with next steps and an honest first view.",
}: {
  title?: string;
  em?: string;
  body?: string;
}) {
  return (
    <section className="container-x pb-24 md:pb-32">
      <div className="relative overflow-hidden rounded-[32px] border border-line bg-surface px-6 py-16 sm:px-12 md:py-24">
        <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_60%_80%_at_100%_100%,black,transparent)]" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal><span className="eyebrow">Start a project</span></Reveal>
            <WordReveal text={title} em={em} className="display mt-6 !text-[clamp(2.4rem,5.4vw,4.8rem)]" />
            <Reveal delay={0.15}><p className="lead mt-6 max-w-xl">{body}</p></Reveal>
          </div>
          <Reveal delay={0.25} className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <ButtonLink href="/contact" size="lg">Get a quote</ButtonLink>
            <ButtonLink href="/contact?type=call" variant="secondary" size="lg" arrow={false}>Book a 30-minute call</ButtonLink>
            <a href={`mailto:${site.email}`} className="mt-2 text-sm text-muted link-underline">or email {site.email}</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
