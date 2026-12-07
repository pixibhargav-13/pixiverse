"use client";

import Image from "next/image";
import Link from "next/link";
import { shots, type ScreenId } from "@/lib/screens";
import { gardenPhotos, workPhotos, type Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { Screen } from "./Screen";
import { CodeCard, snippets } from "./CodeCard";

type Item =
  | { kind: "web"; id: ScreenId; href: string; label: string }
  | { kind: "phones"; ids: [ScreenId, ScreenId]; href: string; label: string }
  | { kind: "photo"; photo: Photo; href: string; label: string; contain?: boolean }
  | { kind: "code"; snippet: keyof typeof snippets; href: string; label: string };

const rowA: Item[] = [
  { kind: "phones", ids: ["st-scan-reason", "st-owner-alert"], href: "/products/securetag", label: "SecureTag: web scan and Android app" },
  { kind: "photo", photo: workPhotos.pairing, href: "/about", label: "Pairing on a release" },
  { kind: "web", id: "edc-dashboard", href: "/work/edc-platform", label: "Clinical data capture" },
  { kind: "phones", ids: ["cy-home", "cy-booking"], href: "/work/caringyard", label: "CaringYard gardener booking app" },
  { kind: "code", snippet: "api", href: "/work/threat-intel-modernisation", label: "Intel 471: database calls moved behind REST" },
  { kind: "photo", photo: gardenPhotos.lawn, href: "/work/caringyard", label: "Garden visits booked through CaringYard" },
];
const rowB: Item[] = [
  { kind: "photo", photo: { src: "/work/securetag/tag-photo.webp", alt: "A SecureTag luggage tag" }, href: "/products/securetag", label: "SecureTag luggage tag" },
  { kind: "code", snippet: "consent", href: "/work/securetag-v2", label: "SecureTag: consent before contact" },
  { kind: "web", id: "st-dashboard", href: "/work/securetag-v2", label: "SecureTag owner dashboard" },
  { kind: "photo", photo: workPhotos.team, href: "/careers", label: "Workshops with the client team" },
  { kind: "phones", ids: ["cy-review", "st-lost-finder"], href: "/work", label: "Job photos, reviews and Lost Mode" },
  { kind: "web", id: "ai-vector", href: "/work/ai-multimedia", label: "AI image vectorisation" },
];

const widths = {
  web: "w-[300px] sm:w-[420px] md:w-[520px]",
  phones: "w-[200px] sm:w-[270px] md:w-[330px]",
  photo: "w-[280px] sm:w-[380px] md:w-[460px]",
  code: "w-[300px] sm:w-[400px] md:w-[480px]",
};

function Body({ it }: { it: Item }) {
  switch (it.kind) {
    case "web":
      return <Screen shot={shots[it.id]} />;
    case "phones":
      return (
        <div className="flex h-full items-center justify-center gap-[6%]">
          <Screen shot={shots[it.ids[0]]} className="w-[46%]" />
          <Screen shot={shots[it.ids[1]]} className="w-[46%] translate-y-3" />
        </div>
      );
    case "photo":
      return (
        <div className="relative h-full overflow-hidden rounded-[14px] border border-line">
          <Image src={it.photo.src} alt={it.photo.alt} fill sizes="460px" className="object-cover" />
        </div>
      );
    case "code":
      return <CodeCard snippet={it.snippet} className="h-full" />;
  }
}

function Row({ items, reverse, duration }: { items: Item[]; reverse?: boolean; duration: number }) {
  const row = [...items, ...items];
  return (
    <div className="group flex overflow-hidden" style={{ ["--marquee-duration" as string]: `${duration}s` }}>
      <ul className={cn("flex w-max shrink-0 animate-marquee gap-5 pr-5 group-hover:[animation-play-state:paused] md:gap-8 md:pr-8", reverse && "[animation-direction:reverse]")}>
        {row.map((it, i) => (
          <li key={i} aria-hidden={i >= items.length} className={cn("shrink-0", widths[it.kind])}>
            <Link href={it.href} tabIndex={i >= items.length ? -1 : undefined} className="group/item block">
              <div className="flex h-[210px] items-center transition-transform duration-700 ease-out-expo group-hover/item:-translate-y-1.5 sm:h-[290px] md:h-[355px]">
                <div className={cn("w-full", (it.kind === "photo" || it.kind === "code" || it.kind === "phones") && "h-full")}><Body it={it} /></div>
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted transition-colors group-hover/item:text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {it.label}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two counter-scrolling rows: apps, phones, code, the physical tag and the people behind them. Pauses on hover. */
export function ScreenStrip() {
  return (
    <div className="space-y-8 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <Row items={rowA} duration={75} />
      <Row items={rowB} duration={85} reverse />
    </div>
  );
}
