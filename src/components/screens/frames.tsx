"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export const DESKTOP = { w: 1280, h: 800 } as const;
export const PHONE = { w: 390, h: 844 } as const;

/**
 * Renders children at a fixed design size and scales them to the container width,
 * so a full app screen reads like a real screenshot at any breakpoint.
 */
export function Canvas({ w, h, children, className }: { w: number; h: number; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  return (
    <div ref={ref} className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <div
        className="absolute top-0 left-0 origin-top-left transition-opacity duration-500"
        style={{ width: w, height: h, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

/** Browser chrome only: traffic lights and the address bar. */
function BrowserChrome({ url, className, children }: { url: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("overflow-hidden rounded-[14px] border border-line bg-surface shadow-[0_40px_100px_-40px_rgba(14,17,22,0.35)]", className)}>
      <div className="flex items-center gap-3 border-b border-line bg-[#f4f4f1] px-3.5 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex w-full max-w-sm items-center justify-center gap-1.5 truncate rounded-md bg-white px-3 py-1 font-mono text-[10px] text-muted">
          <Lock className="h-2.5 w-2.5 shrink-0" />
          <span className="truncate">{url}</span>
        </div>
        <span className="w-10" />
      </div>
      {children}
    </div>
  );
}

/** Desktop browser chrome around a 1280x800 screen. */
export function BrowserFrame({ url, children, className, overlay }: { url: string; children: React.ReactNode; className?: string; overlay?: React.ReactNode }) {
  return (
    <BrowserChrome url={url} className={className}>
      <div className="relative">
        <Canvas w={1280} h={800}>{children}</Canvas>
        {overlay}
      </div>
    </BrowserChrome>
  );
}

type Img = { src: string; w: number; h: number };

/** Browser chrome around a real screenshot, sized to the screenshot's own aspect ratio. */
export function BrowserImage({ url, image, alt, className, overlay }: { url: string; image: Img; alt: string; className?: string; overlay?: React.ReactNode }) {
  return (
    <BrowserChrome url={url} className={className}>
      <div className="relative">
        <Image src={image.src} alt={alt} width={image.w} height={image.h} sizes="(min-width: 1024px) 900px, 100vw" className="block h-auto w-full" />
        {overlay}
      </div>
    </BrowserChrome>
  );
}

/** Phone bezel around a real screenshot that already includes its own status bar. */
export function PhoneImage({ image, alt, className, overlay }: { image: Img; alt: string; className?: string; overlay?: React.ReactNode }) {
  return (
    <div className={cn("rounded-[13%/6%] bg-[#111418] p-[3.2%] shadow-[0_40px_90px_-30px_rgba(14,17,22,0.45)]", className)}>
      <div className="relative overflow-hidden rounded-[10.5%/4.9%] bg-white">
        <Image src={image.src} alt={alt} width={image.w} height={image.h} sizes="(min-width: 768px) 320px, 45vw" className="block h-auto w-full" />
        {overlay}
      </div>
    </div>
  );
}

/** Phone bezel around a 390x844 screen. */
export function PhoneFrame({ children, className, overlay }: { children: React.ReactNode; className?: string; overlay?: React.ReactNode }) {
  return (
    <div className={cn("rounded-[13%/6%] bg-[#111418] p-[3.2%] shadow-[0_40px_90px_-30px_rgba(14,17,22,0.45)]", className)}>
      <div className="relative overflow-hidden rounded-[10.5%/4.9%] bg-white">
        <Canvas w={390} h={844}>
          <div className="relative h-full w-full">
            <div className="flex h-[46px] items-center justify-between px-7 pt-1 text-[14px] font-semibold text-ink">
              <span>9:41</span>
              <span className="absolute top-[10px] left-1/2 h-[28px] w-[110px] -translate-x-1/2 rounded-full bg-[#111418]" />
              <span className="flex items-center gap-1">
                <span className="flex items-end gap-[2px]">
                  {[5, 7, 9, 11].map((h) => <span key={h} className="w-[3px] rounded-sm bg-ink" style={{ height: h }} />)}
                </span>
                <span className="ml-1 h-[11px] w-[22px] rounded-[3px] border border-ink p-[1.5px]"><span className="block h-full w-[75%] rounded-[1px] bg-ink" /></span>
              </span>
            </div>
            <div className="h-[798px]">{children}</div>
          </div>
        </Canvas>
        {overlay}
      </div>
    </div>
  );
}
