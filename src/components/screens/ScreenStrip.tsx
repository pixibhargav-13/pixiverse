import Link from "next/link";
import { shots, type ScreenId } from "@/lib/screens";
import { cn } from "@/lib/utils";
import { Screen } from "./Screen";

type Item = { id: ScreenId; href: string; label: string };

const rowA: Item[] = [
  { id: "edc-dashboard", href: "/work/edc-platform", label: "Clinical data capture" },
  { id: "tag2-web", href: "/work/securetag-v2", label: "SecureTag web app" },
  { id: "bi-securetag", href: "/work/securetag-analytics", label: "Product analytics" },
  { id: "ti-console", href: "/work/threat-intel-modernisation", label: "Threat intelligence" },
  { id: "ai-vector", href: "/work/ai-multimedia", label: "AI vectorisation" },
];
const rowB: Item[] = [
  { id: "cy-admin", href: "/work/caringyard", label: "Care operations" },
  { id: "apparel-overview", href: "/work/apparel-sales-analytics", label: "Sales analytics" },
  { id: "edc-form", href: "/work/edc-platform", label: "Electronic case forms" },
  { id: "chapters-overview", href: "/work/chapter-analytics", label: "Event analytics" },
  { id: "tag1-admin", href: "/work/securetag-v1", label: "SecureTag admin" },
];

function Row({ items, reverse, duration }: { items: Item[]; reverse?: boolean; duration: number }) {
  const row = [...items, ...items];
  return (
    <div className="group flex overflow-hidden" style={{ ["--marquee-duration" as string]: `${duration}s` }}>
      <ul className={cn("flex w-max shrink-0 animate-marquee gap-5 pr-5 group-hover:[animation-play-state:paused] md:gap-8 md:pr-8", reverse && "[animation-direction:reverse]")}>
        {row.map((it, i) => (
          <li key={i} aria-hidden={i >= items.length} className="w-[300px] shrink-0 sm:w-[420px] md:w-[520px]">
            <Link href={it.href} tabIndex={i >= items.length ? -1 : undefined} className="group/item block">
              <div className="transition-transform duration-700 ease-out-expo group-hover/item:-translate-y-1.5">
                <Screen shot={shots[it.id]} />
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

/** Two counter-scrolling rows of product screens. Pauses on hover. */
export function ScreenStrip() {
  return (
    <div className="space-y-8 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <Row items={rowA} duration={70} />
      <Row items={rowB} duration={80} reverse />
    </div>
  );
}
