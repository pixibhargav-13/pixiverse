import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
      <div className="container-x relative text-center">
        <p className="font-mono text-sm text-muted">Error 404</p>
        <h1 className="display mt-6">
          This page took a <span className="serif-em">wrong turn.</span>
        </h1>
        <p className="lead mx-auto mt-6 max-w-lg">The link may be old or mistyped. Here are some good places to go instead.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/work" variant="secondary">See our work</ButtonLink>
          <ButtonLink href="/contact" variant="ghost" arrow={false}>Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
