"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ease = [0.19, 1, 0.22, 1] as const;

/** First-visit intro: logo tiles assemble, then the cover lifts. Shown once per session. */
export function Loader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("pv-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return;
    // sessionStorage is only readable on the client, so the intro is switched on after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true);
    const t = window.setTimeout(() => {
      sessionStorage.setItem("pv-intro", "1");
      setShow(false);
    }, 1250);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-paper"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease }}
          aria-hidden
        >
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 32 32" className="h-14 w-14">
              <motion.rect x="1" y="1" width="30" height="30" rx="9" fill="#0E1116" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease }} style={{ originX: "50%", originY: "50%" }} />
              {[
                { x: 8, y: 8, fill: "#FFFFFF", o: 1 },
                { x: 17, y: 8, fill: "#2F5BFF", o: 1 },
                { x: 8, y: 17, fill: "#FFFFFF", o: 0.55 },
              ].map((r, i) => (
                <motion.rect key={i} x={r.x} y={r.y} width="7" height="7" rx="2" fill={r.fill} initial={{ opacity: 0, y: 4 }} animate={{ opacity: r.o, y: 0 }} transition={{ delay: 0.25 + i * 0.1, duration: 0.6, ease }} />
              ))}
            </svg>
            <div className="overflow-hidden">
              <motion.p className="text-4xl font-semibold tracking-tight" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.35, duration: 0.8, ease }}>
                pixiverse<span className="text-accent">.</span>
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
