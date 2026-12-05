"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

const ease = [0.19, 1, 0.22, 1] as const;

export function ServicesList() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <ul className="border-t border-line" onMouseLeave={() => setActive(null)}>
      {services.map((s, i) => (
        <li key={s.slug} className="border-b border-line" onMouseEnter={() => setActive(i)}>
          <Link href={`/services/${s.slug}`} className="group relative grid grid-cols-12 items-center gap-4 py-7 md:py-9" onFocus={() => setActive(i)}>
            <motion.span
              className="absolute inset-y-0 -inset-x-4 -z-10 rounded-2xl bg-surface md:-inset-x-6"
              initial={false}
              animate={{ opacity: active === i ? 1 : 0, scaleY: active === i ? 1 : 0.85 }}
              transition={{ duration: 0.5, ease }}
            />
            <span className="col-span-2 font-mono text-sm text-faint md:col-span-1">{s.index}</span>
            <span
              className={cn(
                "col-span-10 text-[clamp(1.5rem,3vw,2.6rem)] font-medium leading-tight tracking-[-0.03em] transition-all duration-500 ease-out-expo md:col-span-5",
                active !== null && active !== i && "text-faint",
                active === i && "md:translate-x-2",
              )}
            >
              {s.title}
            </span>
            <span className="col-span-10 col-start-3 text-[0.95rem] leading-relaxed text-muted md:col-span-5 md:col-start-auto">
              {s.short}
              <AnimatePresence>
                {active === i && (
                  <motion.span
                    className="mt-3 hidden flex-wrap gap-1.5 md:flex"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    {s.stack.slice(0, 5).map((t) => (
                      <span key={t} className="chip !py-0.5 !text-xs">{t}</span>
                    ))}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className="col-span-1 hidden justify-end md:flex">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
