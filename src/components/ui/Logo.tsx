import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-7 w-7", className)} aria-hidden>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#0E1116" />
      <rect x="8" y="8" width="7" height="7" rx="2" fill="#FFFFFF" />
      <rect x="17" y="8" width="7" height="7" rx="2" fill="#2F5BFF" />
      <rect x="8" y="17" width="7" height="7" rx="2" fill="#FFFFFF" opacity="0.55" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Pixiverse Technology home">
      <LogoMark className="transition-transform duration-500 ease-out-expo group-hover:rotate-90" />
      <span className="text-[1.15rem] font-semibold tracking-tight">
        pixiverse<span className="text-accent">.</span>
      </span>
    </Link>
  );
}
