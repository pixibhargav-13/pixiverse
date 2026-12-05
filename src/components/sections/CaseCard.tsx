import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content";
import { Showcase } from "@/components/screens/Showcase";
import { cn } from "@/lib/utils";

export function CaseCard({ study, size = "md", className }: { study: CaseStudy; size?: "md" | "lg"; className?: string }) {
  return (
    <Link href={`/work/${study.slug}`} className={cn("group block", className)}>
      <div className={cn("overflow-hidden rounded-[22px] border border-line", size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <div className="h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]">
          <Showcase slug={study.slug} variant="card" />
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
            {study.industry} <span className="text-faint">/ {study.year}</span>
          </p>
          <h3 className={cn("mt-2 font-medium leading-snug tracking-tight", size === "lg" ? "text-2xl" : "text-xl")}>{study.title}</h3>
          <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-muted">{study.summary}</p>
        </div>
        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
