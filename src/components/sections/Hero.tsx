"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Check, GitBranch, QrCode } from "lucide-react";
import { CodeCard } from "@/components/screens/CodeCard";
import { Screen } from "@/components/screens/Screen";
import { shots } from "@/lib/screens";
import { ButtonLink } from "@/components/ui/Button";
import { WordReveal } from "@/components/motion/Reveal";

const ease = [0.19, 1, 0.22, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.span className="eyebrow" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
            Product engineering partner
          </motion.span>
          <WordReveal as="h1" text="Software that holds up" em="in production." className="display mt-6" delay={0.15} />
          <motion.p
            className="lead mt-7 max-w-xl"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.55 }}
          >
            We design, build and run secure platforms, mobile apps, data pipelines and AI features, from clinical data capture to real-time consumer products.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
          >
            <ButtonLink href="/contact" size="lg">Start a project</ButtonLink>
            <ButtonLink href="/work" variant="secondary" size="lg">See our work</ButtonLink>
          </motion.div>
          <motion.dl
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            {[["10+", "Years engineering"], ["9", "Platforms shipped"], ["5.0", "Client rating"]].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-medium tracking-tight">{v}</dd>
                <dd className="mt-1 text-xs text-muted">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div className="relative lg:col-span-5" style={{ y, opacity: fade }}>
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

const pipeline = [
  ["Build", "38s"],
  ["Tests", "412 passed"],
  ["Security scan", "0 issues"],
  ["Deploy to production", "live"],
] as const;

function HeroVisual() {
  const reduce = useReducedMotion();
  const card = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 30, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 1.1, ease, delay },
  });
  return (
    <div className="relative mx-auto h-[440px] w-full sm:h-[520px] lg:h-[560px]" aria-hidden>
      <motion.div {...card(0.35)} className="absolute top-6 left-0 w-[92%] sm:w-[80%] lg:w-[96%]">
        <CodeCard snippet="consent" />
      </motion.div>

      <motion.div {...card(0.6)} className="absolute top-[22%] right-0 w-[40%] sm:w-[32%] lg:w-[40%]">
        <Screen shot={shots["st-owner-alert"]} />
      </motion.div>

      <motion.div {...card(0.8)} className="absolute bottom-2 left-0 w-60 animate-float rounded-2xl border border-line bg-surface p-4 shadow-xl sm:bottom-8 sm:w-64">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-widest text-faint">main · deploy #482</p>
          <GitBranch className="h-3.5 w-3.5 text-faint" />
        </div>
        <ul className="mt-3 space-y-2">
          {pipeline.map(([label, meta], i) => (
            <motion.li
              key={label}
              className="flex items-center gap-2.5 text-xs"
              initial={reduce ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease, delay: 1.1 + i * 0.25 }}
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-mint text-white"><Check className="h-2.5 w-2.5" strokeWidth={3} /></span>
              <span className="font-medium">{label}</span>
              <span className="ml-auto text-muted">{meta}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div {...card(0.95)} className="absolute top-0 right-[4%] hidden animate-float items-center gap-2.5 rounded-full border border-line bg-surface py-2 pr-4 pl-2 text-xs shadow-lg [animation-delay:1.5s] sm:flex lg:right-[2%]">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white"><QrCode className="h-3.5 w-3.5" /></span>
        <span className="whitespace-nowrap"><span className="font-medium">Tag scanned</span> <span className="text-muted">· owner alerted</span></span>
      </motion.div>
    </div>
  );
}
