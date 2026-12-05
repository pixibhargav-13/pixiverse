import { PageHero } from "@/components/sections/PageHero";

export function LegalPage({
  title,
  path,
  updated,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  sections: { h: string; p: string[] }[];
}) {
  return (
    <>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} crumbs={[{ href: path, label: title }]} />
      <section className="container-x pb-24 md:pb-36">
        <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-12">
          <nav className="hidden lg:col-span-3 lg:block" aria-label="On this page">
            <ol className="sticky top-28 space-y-2 text-sm text-muted">
              {sections.map((s, i) => (
                <li key={s.h}><a href={`#s${i}`} className="hover:text-ink">{s.h}</a></li>
              ))}
            </ol>
          </nav>
          <div className="max-w-2xl space-y-12 lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) => (
              <section key={s.h} id={`s${i}`} className="scroll-mt-28">
                <h2 className="text-2xl font-medium tracking-tight">{s.h}</h2>
                {s.p.map((p, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-ink-2">{p}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
