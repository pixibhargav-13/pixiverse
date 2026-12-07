"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, MessageSquare, Users } from "lucide-react";
import { process } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Desktop: section pins and the steps slide sideways. Mobile and reduced motion: a plain stacked list. */
export function ProcessTrack({ title }: { title: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
        return () => tween.kill();
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className="relative overflow-hidden bg-ink text-white lg:h-screen">
      <div className="flex h-full flex-col justify-center section-y lg:py-0">
        <div className="container-x">{title}</div>
        <div ref={track} className="mt-14 flex flex-col gap-4 px-[clamp(1.25rem,4vw,2.5rem)] lg:w-max lg:flex-row lg:gap-5 lg:pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]">
          {process.map((p) => (
            <article key={p.index} className="flex flex-col rounded-[22px] border border-white/10 bg-white/[0.04] p-7 lg:h-[min(470px,62vh)] lg:w-[430px]">
              <div className="flex items-center justify-between">
                <span className="font-pixel text-2xl text-white/45">{p.index}</span>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">{p.time}</span>
              </div>
              <h3 className="mt-6 text-3xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{p.body}</p>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-white/80">
                {p.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{d}</li>
                ))}
              </ul>
              <dl className="mt-auto grid gap-3 pt-5 text-xs leading-relaxed">
                <div className="flex gap-2.5"><dt className="flex items-center gap-1.5 text-white/40"><Users className="h-3.5 w-3.5" /><span className="sr-only">Who is involved</span></dt><dd className="text-white/60">{p.team}</dd></div>
                <div className="flex gap-2.5"><dt className="flex items-center gap-1.5 text-white/40"><MessageSquare className="h-3.5 w-3.5" /><span className="sr-only">Your part</span></dt><dd className="text-white/60">{p.you}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <div className="container-x mt-10 hidden lg:block">
          <div className="h-px w-full bg-white/10">
            <div ref={bar} className="h-px origin-left bg-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
