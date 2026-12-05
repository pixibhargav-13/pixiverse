import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { industries, partner, services, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ink-2">
              Product engineering for teams that need software to hold up in production: secure platforms, mobile apps, data and AI.
            </p>
            <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-1.5 text-lg font-medium link-underline">
              {site.email}
            </a>
            <p className="mt-2 text-sm text-muted">{site.location}</p>
            <a href={partner.url} target="_blank" rel="noopener" className="mt-6 flex max-w-sm items-center gap-3 rounded-2xl border border-line bg-paper p-3 transition-colors hover:border-ink">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white"><GraduationCap className="h-5 w-5" /></span>
              <span className="text-sm">
                <span className="block font-mono text-[0.65rem] tracking-[0.12em] text-faint uppercase">Academic partner</span>
                <span className="font-medium">{partner.name}</span> <span className="text-muted">· {partner.domain}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-muted" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
          <FooterCol title="Services" links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))} />
          <FooterCol title="Industries" links={industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.name }))} />
          <FooterCol
            title="Company"
            links={[
              { href: "/about", label: "About" },
              { href: "/work", label: "Work" },
              { href: "/products/securetag", label: "SecureTag" },
              { href: "/insights", label: "Insights" },
              { href: "/careers", label: "Careers" },
              { href: "/contact", label: "Contact" },
            ]}
          />
          </div>
        </div>

        <p className="mt-16 max-w-4xl text-sm leading-relaxed text-muted">
          {site.name} is a software development company in Gandhinagar, Gujarat, serving clients in Ahmedabad, across India and worldwide. We offer custom software development, web and mobile app development, Java and Spring Boot back ends, React and Next.js front ends, Flutter apps, data engineering with Snowflake and Power BI, cloud and DevOps on AWS and Azure, and AI integration.
        </p>

        <div className="mt-12 overflow-hidden" aria-hidden>
          <p className="select-none whitespace-nowrap text-[18vw] font-semibold leading-[0.8] tracking-[-0.06em] text-sunken lg:text-[15.5vw]">
            pixiverse<span className="text-accent-100">.</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>&copy; {site.year} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/terms" className="hover:text-ink">Terms</Link>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={site.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-faint">{title}</p>
      <ul className="mt-5 space-y-3 text-[0.92rem]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-ink-2 transition-colors hover:text-ink">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
