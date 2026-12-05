import { ArrowUpRight, CalendarCheck, Code2, FileText, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { bigStats, clientTypes, partner, promises, regions } from "@/lib/content";
import { articles } from "@/lib/insights";
import { Counter } from "@/components/motion/Counter";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { ArticleCard } from "./ArticleCard";
import { cn } from "@/lib/utils";

/** Anonymised client types in a slow marquee. */
export function TrustStrip({ className }: { className?: string }) {
  const row = [...clientTypes, ...clientTypes];
  return (
    <div className={cn("container-x", className)}>
      <div className="flex flex-col gap-5 border-y border-line py-6 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 font-mono text-xs tracking-[0.14em] text-muted uppercase">Trusted by teams like</p>
        <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]" style={{ ["--marquee-duration" as string]: "55s" }}>
          <ul className="flex w-max shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]" aria-label="Types of clients we work with">
            {row.map((t, i) => (
              <li key={i} aria-hidden={i >= clientTypes.length} className="flex items-center gap-3 text-[0.95rem] whitespace-nowrap text-ink-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface font-mono text-[10px] text-muted">{t.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Eight-figure stats grid. */
export function StatsGrid({ className }: { className?: string }) {
  return (
    <Stagger className={cn("grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4", className)}>
      {bigStats.map((s) => (
        <StaggerItem key={s.label} className="bg-surface p-7 md:p-8">
          <Counter value={s.value} suffix={s.suffix} className="block text-5xl font-medium tracking-[-0.04em] md:text-6xl" />
          <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted">{s.label}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

const promiseIcons = [FileText, CalendarCheck, Code2, ShieldCheck];

export function Promises() {
  return (
    <section className="container-x section-y">
      <SectionHeader eyebrow="Our commitments" title="What you can count on" em="from day one." />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p, i) => {
          const Icon = promiseIcons[i % promiseIcons.length];
          return (
            <Reveal key={p.title} delay={i * 0.06} className="card h-full p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-8 text-lg font-medium tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function GlobalReach() {
  const total = regions.reduce((a, r) => a + r.count, 0);
  return (
    <section className="border-y border-line bg-surface section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow="Where we work" title="Built in Gujarat," em="shipped worldwide." lead="We work from Gandhinagar with clients across India and abroad, with daily overlap for stand-ups and reviews." />
          <Reveal delay={0.15} className="mt-10 flex items-center gap-4">
            <Counter value={total} suffix="+" className="text-6xl font-medium tracking-[-0.04em]" />
            <p className="max-w-[12rem] text-sm leading-relaxed text-muted">clients and partners across {regions.length} countries</p>
          </Reveal>
        </div>
        <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
          {regions.map((r, i) => (
            <li key={r.name}>
              <Reveal delay={i * 0.05} className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5">
                <span className="font-mono text-sm text-faint">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-lg font-medium tracking-tight">{r.name}</p>
                  <p className="text-sm text-muted">{r.detail}</p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm text-ink-2"><MapPin className="h-3.5 w-3.5 text-accent" />{r.count}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** InfiVidhya academic partnership. */
export function PartnerSection({ className }: { className?: string }) {
  return (
    <section className={cn("container-x", className)}>
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-ink p-8 text-white md:p-14">
          <div className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow !text-white/50">Academic partner</span>
              <h2 className="h2 mt-5">
                Growing the next engineers with <span className="serif-em">{partner.name}.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{partner.summary}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {partner.programs.map((p) => (
                  <li key={p} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80">{p}</li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={partner.url} variant="light">Visit {partner.domain}</ButtonLink>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:col-start-9">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10"><GraduationCap className="h-7 w-7" /></span>
              <dl className="space-y-6">
                {partner.facts.map((f) => (
                  <div key={f.label} className="border-t border-white/15 pt-5">
                    <dt className="sr-only">{f.label}</dt>
                    <dd><Counter value={f.value} suffix={f.suffix} className="text-4xl font-medium tracking-[-0.04em]" /></dd>
                    <dd className="mt-1 text-sm text-white/60">{f.label}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-white/40">{partner.location}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function LatestInsights({ className }: { className?: string }) {
  return (
    <section className={cn("container-x section-y", className)}>
      <SectionHeader
        eyebrow="Insights"
        title="Notes from"
        em="the team."
        aside={<ButtonLink href="/insights" variant="secondary">All articles</ButtonLink>}
      />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {articles.slice(0, 3).map((a, i) => (
          <Reveal key={a.slug} delay={i * 0.08}><ArticleCard article={a} /></Reveal>
        ))}
      </div>
    </section>
  );
}

export function PartnerLink() {
  return (
    <a href={partner.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-ink">
      Academic partner: {partner.name} <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}
