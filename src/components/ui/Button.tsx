import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-accent",
  secondary: "bg-surface text-ink border border-line-strong hover:border-ink",
  ghost: "text-ink hover:bg-sunken",
  light: "bg-white text-ink hover:bg-accent hover:text-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  arrow = true,
  size = "md",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-5 text-[0.95rem]", lg: "h-13 px-6 text-base" };
  const external = /^https?:\/\//.test(href);
  const Comp = external ? "a" : Link;
  return (
    <Comp
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300",
        sizes[size],
        styles[variant],
        className,
      )}
    >
      <span>{children}</span>
      {arrow && (
        <span className="relative -mr-1 inline-flex h-5 w-5 overflow-hidden" aria-hidden>
          <ArrowUpRight className="absolute h-5 w-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-5 group-hover:-translate-y-5" />
          <ArrowUpRight className="absolute h-5 w-5 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </Comp>
  );
}
