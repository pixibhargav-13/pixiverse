"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Bell, Check, Lock, MapPin, QrCode, ScanLine } from "lucide-react";
import { cn } from "@/lib/utils";

const ease = [0.19, 1, 0.22, 1] as const;

const steps = [
  { icon: ScanLine, title: "Someone scans the tag", body: "A passer-by scans the QR on a parked car, a bag or a pet collar and picks a reason, with an optional note." },
  { icon: Bell, title: "The owner is alerted live", body: "The owner gets an in-app alert and an email within seconds, even when the app is closed." },
  { icon: Lock, title: "Nothing is shared without consent", body: "The scanner sees no phone number until the owner taps Accept. Decline ends the request quietly." },
  { icon: MapPin, title: "Lost Mode speeds up recovery", body: "When an item is marked lost, contact is shared automatically and the finder can send a live location." },
];

/** Sticky scroll story: the phone on the right changes as each step scrolls into focus. */
export function SecureTagStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <div ref={ref} className="grid gap-12 lg:grid-cols-12">
      <ol className="lg:col-span-6">
        {steps.map((s, i) => (
          <li key={s.title} className="flex min-h-[38vh] items-center border-l border-line py-10 pl-8 lg:min-h-[60vh]">
            <div className={cn("transition-opacity duration-500", active === i ? "opacity-100" : "lg:opacity-35")}>
              <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-500", active === i ? "border-accent bg-accent text-white" : "border-line bg-surface")}>
                <s.icon className="h-5 w-5" />
              </span>
              <p className="mt-6 font-mono text-xs text-faint">0{i + 1} / 0{steps.length}</p>
              <h3 className="h3 mt-2">{s.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{s.body}</p>
              <div className="mt-8 lg:hidden"><Phone step={i} /></div>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-[18vh] flex h-[64vh] items-center justify-center rounded-[28px] border border-line bg-[#EAF6F1] dot-bg">
          <Phone step={active} />
        </div>
      </div>
    </div>
  );
}

function Phone({ step }: { step: number }) {
  return (
    <div className="mx-auto w-[260px] rounded-[2.2rem] border border-line bg-surface p-4 shadow-[0_40px_90px_-35px_rgba(14,17,22,0.4)]">
      <div className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-sunken" />
      <div className="relative h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease }}
            className="absolute inset-0"
          >
            {step === 0 && (
              <div className="flex h-full flex-col items-center">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-line">
                  <QrCode className="h-20 w-20" strokeWidth={1.2} />
                  <motion.span className="absolute inset-x-3 h-0.5 bg-accent" animate={{ top: ["15%", "85%", "15%"] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />
                </div>
                <p className="mt-5 text-xs font-medium">Why are you scanning?</p>
                <div className="mt-3 w-full space-y-1.5 text-[11px]">
                  {["Blocking my vehicle", "Lights left on", "Found this item"].map((r, i) => (
                    <div key={r} className={cn("rounded-lg border px-3 py-2", i === 0 ? "border-accent bg-accent-50" : "border-line")}>{r}</div>
                  ))}
                </div>
              </div>
            )}
            {step === 1 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 rounded-xl bg-accent-50 p-3">
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white">
                    <Bell className="h-4 w-4" />
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
                  </span>
                  <div>
                    <p className="text-xs font-medium">Your tag was scanned</p>
                    <p className="text-[10px] text-muted">Just now</p>
                  </div>
                </div>
                <div className="rounded-xl border border-line p-3 text-[11px] text-ink-2">Reason: blocking my vehicle<br /><span className="text-muted">Note: white hatchback near gate 2</span></div>
                <div className="rounded-xl border border-line p-3 text-[11px] text-muted">Email alert sent</div>
              </div>
            )}
            {step === 2 && (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="text-sm font-medium">Share your contact?</p>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted">The person who scanned will only see your number if you accept.</p>
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-line px-3 py-2.5 text-[11px] text-muted"><Lock className="h-3.5 w-3.5" /> +91 ••••• •••••</div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <span className="rounded-full border border-line py-2.5 text-center">Decline</span>
                  <span className="flex items-center justify-center gap-1 rounded-full bg-ink py-2.5 text-white"><Check className="h-3.5 w-3.5" /> Accept</span>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-amber/40 bg-amber/10 p-3 text-xs">
                  <span className="font-medium">Lost Mode</span>
                  <span className="flex h-5 w-9 items-center rounded-full bg-ink p-0.5"><span className="ml-auto h-4 w-4 rounded-full bg-white" /></span>
                </div>
                <div className="relative h-40 overflow-hidden rounded-xl border border-line bg-[#EEF1F5]">
                  <div className="absolute inset-0 grid-bg" />
                  <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white">
                    <MapPin className="h-4 w-4" />
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
                  </span>
                </div>
                <p className="text-[11px] text-muted">Finder shared a live location</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
