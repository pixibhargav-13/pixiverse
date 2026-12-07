"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bell, Lock, MapPin, ScanLine } from "lucide-react";
import { PhoneImage } from "@/components/screens/frames";
import { cn } from "@/lib/utils";

const ease = [0.19, 1, 0.22, 1] as const;
const ST = "/work/securetag";
const DURATION = 6000;

type Side = { shot: string; alt: string; caption: string };
const steps: { icon: typeof ScanLine; title: string; body: string; scanner: Side; owner: Side }[] = [
  {
    icon: ScanLine,
    title: "Someone scans the tag",
    body: "A passer-by scans the QR with their phone camera. No app: they pick a reason and add a note.",
    scanner: { shot: "scan-reason", alt: "Reach the car owner screen with six reasons", caption: "Picks a reason" },
    owner: { shot: "owner-home", alt: "Owner app home showing everything protected", caption: "Nothing yet" },
  },
  {
    icon: Bell,
    title: "The owner is alerted live",
    body: "Within seconds the owner gets the reason, the note and where the scan happened, in the app and by email.",
    scanner: { shot: "waiting", alt: "Waiting for the owner screen", caption: "Waits, number hidden" },
    owner: { shot: "owner-alert", alt: "Owner app with a vehicle blocked alert and map", caption: "Realtime alert" },
  },
  {
    icon: Lock,
    title: "Nothing is shared without consent",
    body: "The scanner sees no phone number until the owner taps Accept. Decline ends the request quietly.",
    scanner: { shot: "contact-shared", alt: "Owner contact shown after acceptance", caption: "Contact after Accept" },
    owner: { shot: "accept", alt: "Scan details with Accept and share or Decline", caption: "Accept or decline" },
  },
  {
    icon: MapPin,
    title: "Lost Mode speeds up recovery",
    body: "For an item marked lost, the finder sees the owner's message and contact at once, and the owner is told the moment it is scanned.",
    scanner: { shot: "lost-finder", alt: "Finder screen for a lost suitcase", caption: "Finder sees contact" },
    owner: { shot: "lost-alert", alt: "Owner app with a suitcase found alert", caption: "Told instantly" },
  },
];

function PhoneSide({ side, label, step }: { side: Side; label: string; step: number }) {
  return (
    <figure className="flex w-full min-w-0 max-w-[230px] flex-col items-center">
      <figcaption className="mb-3 flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-[#4f46e5]" />
        {label}
      </figcaption>
      <div className="relative w-full">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease }}
          >
            <PhoneImage image={{ src: `${ST}/${side.shot}.webp`, w: 390, h: 806 }} alt={side.alt} />
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-3 text-center text-sm font-medium text-ink-2">{side.caption}</p>
    </figure>
  );
}

/** How SecureTag works, shown from both sides: the person scanning and the owner. Auto-advances, click to jump. */
export function SecureTagStory() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const auto = !paused && !reduce;

  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => window.clearTimeout(t);
  }, [active, auto]);

  const s = steps[active];
  const list = useRef<HTMLOListElement>(null);

  // Keep the active pill visible in the horizontal row on small screens.
  useEffect(() => {
    const el = list.current;
    const item = el?.children[active] as HTMLElement | undefined;
    if (!el || !item || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: item.offsetLeft - 24, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  return (
    <div
      className="overflow-hidden rounded-[28px] border border-line bg-surface"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Steps */}
        <div className="min-w-0 border-b border-line p-6 md:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
          <p className="eyebrow">How it works</p>
          <h3 className="h3 mt-4">One scan, two phones, the owner in control.</h3>

          <ol ref={list} role="tablist" aria-label="SecureTag steps" className="-mx-6 mt-8 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:px-0 lg:flex-col lg:gap-0 lg:overflow-visible">
            {steps.map((st, i) => {
              const on = i === active;
              return (
                <li key={st.title} className="shrink-0 lg:border-t lg:border-line lg:last:border-b">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className={cn(
                      "relative flex w-full items-start gap-4 overflow-hidden rounded-full border px-4 py-2 text-left transition-colors lg:rounded-none lg:border-0 lg:px-0 lg:py-5",
                      on ? "border-ink bg-ink text-white lg:bg-transparent lg:text-ink" : "border-line text-ink-2 hover:text-ink",
                    )}
                  >
                    <span className={cn("hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors lg:flex", on ? "border-[#4f46e5] bg-[#4f46e5] text-white" : "border-line bg-paper text-muted")}>
                      <st.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium lg:text-base">
                        <span className={cn("font-pixel", on ? "text-white/60 lg:text-[#4f46e5]" : "text-faint")}>0{i + 1}</span>
                        {st.title}
                      </span>
                      <span className={cn("mt-1.5 hidden text-sm leading-relaxed text-muted", on && "lg:block")}>{st.body}</span>
                    </span>
                    {on && auto && (
                      <motion.span
                        key={active}
                        className="absolute bottom-0 left-0 hidden h-0.5 w-full origin-left bg-[#4f46e5] lg:block"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: DURATION / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <p className="mt-6 text-sm leading-relaxed text-muted lg:hidden">{s.body}</p>
        </div>

        {/* Two phones */}
        <div className="relative min-w-0 bg-[#eeeefb] px-4 py-8 sm:px-8 md:py-12 lg:col-span-7">
          <div className="pointer-events-none absolute inset-0 dot-bg opacity-60" />
          <div className="relative mx-auto grid max-w-[520px] grid-cols-2 items-start justify-items-center gap-4 sm:gap-8">
            <PhoneSide side={s.scanner} label="Person scanning" step={active} />
            <div className="flex w-full min-w-0 justify-center sm:pt-10">
              <PhoneSide side={s.owner} label="Owner" step={active} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
