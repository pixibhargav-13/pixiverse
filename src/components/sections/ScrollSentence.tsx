"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Words brighten one by one as the paragraph scrolls through the viewport. */
export function ScrollSentence({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const words = ref.current?.querySelectorAll("[data-w]");
      if (!words?.length) return;
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className="text-[clamp(1.75rem,3.8vw,3.4rem)] font-medium leading-[1.15] tracking-[-0.03em]">
      <span className="sr-only">{text}</span>
      {text.split(" ").map((w, i) => {
        const clean = w.replace(/[.,]/g, "");
        const isEm = highlight.includes(clean);
        return (
          <span key={i} data-w aria-hidden className={isEm ? "serif-em text-accent" : undefined}>
            {w}{" "}
          </span>
        );
      })}
    </p>
  );
}
