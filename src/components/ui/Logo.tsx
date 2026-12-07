import Link from "next/link";
import { cn } from "@/lib/utils";
import { markPaths, wordPaths } from "./logo-paths";

/** The square PIX / IVE / RSE pixel mark. Inherits colour from `currentColor`. */
export function LogoMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 161.2 161.2" className={cn("h-8 w-8", className)} fill="currentColor" aria-hidden>
      {markPaths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          className={animated ? "logo-cell" : undefined}
          style={animated ? { animationDelay: `${p.cell * 45}ms` } : undefined}
        />
      ))}
    </svg>
  );
}

/** The spaced PIXIVERSE wordmark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 250.8 16.8" className={cn("h-3 w-auto", className)} fill="currentColor" aria-hidden>
      {wordPaths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3", tone === "dark" ? "text-brand" : "text-white", className)}
      aria-label="Pixiverse Technology home"
    >
      <LogoMark animated className="h-8 w-8" />
      <Wordmark className="h-[11px]" />
    </Link>
  );
}
