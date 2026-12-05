"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { caseStudies, services } from "@/lib/content";
import { CaseCard } from "@/components/sections/CaseCard";
import { cn } from "@/lib/utils";

const ease = [0.19, 1, 0.22, 1] as const;

export function WorkGrid() {
  const [filter, setFilter] = useState<string>("all");
  const options = useMemo(
    () => [{ slug: "all", title: "All work" }, ...services.filter((s) => caseStudies.some((c) => c.services.includes(s.slug)))],
    [],
  );
  const list = filter === "all" ? caseStudies : caseStudies.filter((c) => c.services.includes(filter));

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by service">
        {options.map((o) => {
          const count = o.slug === "all" ? caseStudies.length : caseStudies.filter((c) => c.services.includes(o.slug)).length;
          return (
            <button
              key={o.slug}
              onClick={() => setFilter(o.slug)}
              aria-pressed={filter === o.slug}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                filter === o.slug ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink-2 hover:border-ink",
              )}
            >
              {o.title}
              <span className={cn("font-mono text-xs", filter === o.slug ? "text-white/60" : "text-faint")}>{count}</span>
            </button>
          );
        })}
      </div>
      <motion.div layout className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((c) => (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.6, ease }}
            >
              <CaseCard study={c} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
