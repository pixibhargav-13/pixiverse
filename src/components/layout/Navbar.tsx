"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { caseStudies, industries, partner, services } from "@/lib/content";
import { cn } from "@/lib/utils";
import { getLenis } from "@/components/motion/SmoothScroll";

const ease = [0.19, 1, 0.22, 1] as const;

type MenuKey = "services" | "work" | null;

const links = [
  { href: "/services", label: "Services", menu: "services" as const },
  { href: "/work", label: "Work", menu: "work" as const },
  { href: "/products/securetag", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/careers", label: "Careers" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 240 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus when the route changes (state-from-props pattern, no effect needed).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const lenis = getLenis();
    if (mobile) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (key: MenuKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(key);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo",
          hidden && !open && !mobile ? "-translate-y-full" : "translate-y-0",
        )}
        onMouseLeave={leave}
      >
        <div
          className={cn(
            "overflow-hidden bg-ink text-white transition-[max-height] duration-500 ease-out-expo",
            scrolled || mobile ? "max-h-0" : "max-h-12",
          )}
        >
          <div className="container-x flex h-9 items-center justify-center gap-2 text-[0.78rem] sm:gap-3 sm:text-[0.82rem]">
            <span className="hidden rounded-full bg-white/10 px-2 py-0.5 font-mono text-[0.65rem] tracking-[0.12em] text-white/70 uppercase sm:inline">Academic partner</span>
            <span className="truncate text-white/80">
              <span className="sm:hidden">Academic partner: </span>
              <span className="font-medium text-white">{partner.name}</span>
              <span className="hidden md:inline"> · {partner.tagline}</span>
            </span>
            <a
              href={partner.url}
              target="_blank"
              rel="noopener"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              {partner.domain} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
        <div
          className={cn(
            "border-b transition-colors duration-300",
            open ? "border-line bg-paper" : scrolled ? "border-line bg-paper/85 backdrop-blur-xl" : "border-transparent bg-transparent",
          )}
        >
          <nav className="container-x flex h-16 items-center justify-between gap-6 md:h-[72px]" aria-label="Main">
            <Logo />
            <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
              {links.map((l) => (
                <li key={l.href} onMouseEnter={() => enter(l.menu ?? null)}>
                  <Link
                    href={l.href}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[0.9rem] whitespace-nowrap transition-colors xl:px-3.5 xl:text-[0.92rem]",
                      isActive(l.href) ? "text-ink" : "text-ink-2 hover:text-ink",
                    )}
                    aria-expanded={l.menu ? open === l.menu : undefined}
                    onFocus={() => l.menu && enter(l.menu)}
                  >
                    {l.label}
                    {l.menu && (
                      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open === l.menu && "rotate-180")} aria-hidden />
                    )}
                    {isActive(l.href) && <span className="ml-1 h-1 w-1 rounded-full bg-accent" aria-hidden />}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden items-center gap-2 lg:flex">
              <ButtonLink href="/contact?type=call" variant="ghost" size="sm" arrow={false} className="hidden whitespace-nowrap xl:inline-flex">
                Book a call
              </ButtonLink>
              <ButtonLink href="/contact" size="sm" className="whitespace-nowrap">
                Get a quote
              </ButtonLink>
            </div>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface lg:hidden"
              onClick={() => setMobile((v) => !v)}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
            >
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              key={open}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-paper shadow-[0_30px_60px_-30px_rgba(14,17,22,0.18)] lg:block"
              onMouseEnter={() => enter(open)}
            >
              <div className="container-x grid grid-cols-12 gap-10 py-10">
                {open === "services" ? <ServicesMenu /> : <WorkMenu />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-paper pt-20 lg:hidden"
            data-lenis-prevent
          >
            <div className="container-x pb-10">
              <ul className="divide-y divide-line border-y border-line">
                {[{ href: "/", label: "Home" }, ...links, { href: "/contact", label: "Contact" }].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.6, ease }}
                  >
                    <Link href={l.href} className="flex items-center justify-between py-4 text-2xl font-medium tracking-tight">
                      {l.label}
                      <ArrowUpRight className="h-5 w-5 text-muted" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <ButtonLink href="/contact" size="lg">Get a quote</ButtonLink>
                <ButtonLink href="/contact?type=call" variant="secondary" size="lg" arrow={false}>Book a call</ButtonLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ServicesMenu() {
  return (
    <>
      <div className="col-span-3">
        <p className="eyebrow">Services</p>
        <p className="mt-4 text-2xl font-medium leading-tight tracking-tight">
          Seven ways we help teams <span className="serif-em">ship.</span>
        </p>
        <Link href="/services" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          All services <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      <ul className="col-span-9 grid grid-cols-3 gap-2">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className="group block rounded-2xl p-4 transition-colors hover:bg-surface">
              <span className="font-mono text-xs text-faint">{s.index}</span>
              <span className="mt-1 flex items-center gap-1.5 font-medium">
                {s.title}
                <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </span>
              <span className="mt-1 block text-sm leading-snug text-muted">{s.short}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function WorkMenu() {
  const featured = caseStudies.filter((c) => c.featured);
  return (
    <>
      <div className="col-span-3">
        <p className="eyebrow">Selected work</p>
        <ul className="mt-5 space-y-2 text-sm">
          {industries.map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="text-ink-2 hover:text-ink">{i.name}</Link>
            </li>
          ))}
        </ul>
        <Link href="/work" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          All case studies <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      <ul className="col-span-9 grid grid-cols-2 gap-3">
        {featured.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-ink">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">{c.industry}</span>
              <span className="mt-3 font-medium leading-snug">{c.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
