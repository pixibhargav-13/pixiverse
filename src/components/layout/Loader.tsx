"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { markPaths, wordPaths } from "@/components/ui/logo-paths";

const ease = [0.19, 1, 0.22, 1] as const;
const COLS = 12;
const ROWS = 8;
/** Deterministic 0..1 noise so the dissolve pattern is the same on every visit. */
const noise = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};

/**
 * First-visit intro. The pixel mark assembles cell by cell (P I X / I V E / R S E),
 * the wordmark types in, then the cover dissolves into pixels. Shown once per session.
 */
export function Loader() {
  // Server-rendered as "in" so the cover is there from the very first paint (no flash of the hero).
  // Returning visitors are hidden before paint by the inline script in the layout (html[data-intro=skip]).
  const [phase, setPhase] = useState<"off" | "in" | "out">("in");

  useEffect(() => {
    const seen = sessionStorage.getItem("pv-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      // sessionStorage is only readable on the client, so the decision to skip is made after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("off");
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t1 = window.setTimeout(() => setPhase("out"), 1900);
    const t2 = window.setTimeout(() => {
      sessionStorage.setItem("pv-intro", "1");
      document.documentElement.style.overflow = "";
      setPhase("off");
    }, 2900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "off") return null;
  const out = phase === "out";

  return (
    <div className="pv-intro fixed inset-0 z-[200]" aria-hidden>
      {/* Pixel cover */}
      <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}>
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <motion.span
            key={i}
            className="bg-brand shadow-[0_0_0_1px_var(--color-brand)]"
            initial={false}
            animate={out ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.18, delay: out ? 0.25 + noise(i) * 0.55 : 0 }}
          />
        ))}
      </div>

      {/* Logo */}
      <AnimatePresence>
        {!out && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-8 text-white"
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease }}
          >
            <svg viewBox="0 0 161.2 161.2" className="h-28 w-28 overflow-visible md:h-36 md:w-36" fill="currentColor">
              {markPaths.map((p, i) => {
                const dx = (noise(i + 3) - 0.5) * 120;
                const dy = (noise(i + 11) - 0.5) * 120;
                return (
                  <motion.path
                    key={i}
                    d={p.d}
                    initial={{ opacity: 0, x: dx, y: dy, scale: 0.4 }}
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, ease, delay: 0.1 + p.cell * 0.07 }}
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                );
              })}
            </svg>
            <svg viewBox="0 0 250.8 16.8" className="h-3.5 w-auto md:h-4" fill="currentColor">
              {wordPaths.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.85 + i * 0.06 }}
                />
              ))}
            </svg>
            <div className="h-px w-40 overflow-hidden bg-white/15">
              <motion.div className="h-full origin-left bg-white" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
