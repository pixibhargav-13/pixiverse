import { cn } from "@/lib/utils";
import { Reveal, WordReveal } from "@/components/motion/Reveal";

export function SectionHeader({
  eyebrow,
  title,
  em,
  lead,
  className,
  align = "left",
  aside,
}: {
  eyebrow: string;
  title: string;
  em?: string;
  lead?: string;
  className?: string;
  align?: "left" | "center";
  aside?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <WordReveal text={title} em={em} className="h2 mt-5" />
        {lead && (
          <Reveal delay={0.15}>
            <p className="lead mt-6 max-w-2xl">{lead}</p>
          </Reveal>
        )}
      </div>
      {aside && <Reveal delay={0.2} className="shrink-0">{aside}</Reveal>}
    </div>
  );
}

export function Marquee({ items, duration = 40, className }: { items: string[]; duration?: number; className?: string }) {
  const row = [...items, ...items];
  return (
    <div
      className={cn("group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]", className)}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <ul className="flex w-max shrink-0 animate-marquee items-center gap-3 pr-3 group-hover:[animation-play-state:paused]" aria-label="Technologies we use">
        {row.map((t, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex h-12 items-center gap-2.5 rounded-full border border-line bg-surface px-5 text-[0.95rem] font-medium text-ink-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Chips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((t) => (
        <li key={t} className="chip">{t}</li>
      ))}
    </ul>
  );
}
