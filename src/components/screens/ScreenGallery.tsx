"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Shot } from "@/lib/screens";
import { cn } from "@/lib/utils";
import { Screen } from "./Screen";

const ease = [0.19, 1, 0.22, 1] as const;

function Markers({ shot, active, onHover }: { shot: Shot; active: number | null; onHover: (i: number | null) => void }) {
  return (
    <div className="absolute inset-0">
      {shot.notes.map((n, i) => (
        <button
          key={n.text}
          type="button"
          aria-label={`${i + 1}. ${n.text}`}
          onMouseEnter={() => onHover(i)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(i)}
          onBlur={() => onHover(null)}
          className="group absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <span className={cn("absolute inset-0 rounded-full bg-accent/40", active === i ? "animate-pulse-ring" : "")} />
          <span
            className={cn(
              "relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white font-mono text-[11px] font-semibold text-white shadow-lg transition-transform duration-300 md:h-7 md:w-7",
              active === i ? "scale-125 bg-ink" : "bg-accent",
            )}
          >
            {i + 1}
          </span>
          {shot.device === "desktop" && (
            <span
              className={cn(
                "pointer-events-none absolute top-1/2 left-full ml-2 hidden -translate-y-1/2 rounded-full bg-ink px-3 py-1.5 text-xs whitespace-nowrap text-white shadow-lg transition-opacity duration-200 md:block",
                active === i ? "opacity-100" : "opacity-0",
              )}
            >
              {n.text}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

/** Tabbed screen gallery with numbered annotations, used on case studies and the product page. */
export function ScreenGallery({ shots, tint }: { shots: Shot[]; tint: string }) {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const shot = shots[index];
  const phone = shot.device === "phone";

  const select = (i: number) => {
    setIndex(i);
    setHover(null);
  };

  return (
    <div>
      {shots.length > 1 && (
        <div role="tablist" aria-label="Product screens" className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1">
          {shots.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              type="button"
              aria-selected={i === index}
              onClick={() => select(i)}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                i === index ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink-2 hover:border-ink",
              )}
            >
              <span className={cn("font-mono text-[11px]", i === index ? "text-white/60" : "text-faint")}>{String(i + 1).padStart(2, "0")}</span>
              {s.title}
              <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[10px] uppercase", i === index ? "bg-white/15" : "bg-sunken text-muted")}>{s.device === "phone" ? "App" : "Web"}</span>
            </button>
          ))}
        </div>
      )}

      <div className="overflow-hidden rounded-[28px] border border-line" style={{ background: tint }}>
        <div className="relative dot-bg">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={shot.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease }}
              className={cn("grid gap-8 p-5 sm:p-10 md:p-14", phone && "items-center md:grid-cols-[minmax(0,320px)_1fr] md:gap-14 lg:px-24")}
            >
              <Screen
                shot={shot}
                className={phone ? "mx-auto w-full max-w-[280px] md:max-w-none" : "mx-auto w-full max-w-5xl"}
                overlay={<Markers shot={shot} active={hover} onHover={setHover} />}
              />
              <div className={cn(phone ? "" : "mx-auto w-full max-w-5xl")}>
                <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">{shot.title}</p>
                <p className={cn("mt-3 leading-relaxed text-ink-2", phone ? "text-lg md:text-xl" : "max-w-2xl text-lg")}>{shot.caption}</p>
                <ol className={cn("mt-6 grid gap-2", !phone && "sm:grid-cols-2 lg:grid-cols-4")}>
                  {shot.notes.map((n, i) => (
                    <li
                      key={n.text}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm transition-colors duration-200",
                        hover === i ? "border-ink" : "border-line",
                      )}
                    >
                      <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white", hover === i ? "bg-ink" : "bg-accent")}>{i + 1}</span>
                      {n.text}
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-4 text-xs text-faint">{shots.every((s) => s.image) ? "Real product screenshots, shown with a demo account and sample data." : "Screens are recreations with sample data. Client names, data and branding are not shown."}</p>
    </div>
  );
}
