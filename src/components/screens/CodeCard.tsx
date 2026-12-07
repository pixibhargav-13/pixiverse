import { cn } from "@/lib/utils";

/* Short, illustrative excerpts written for the site. Not client source code. */
type Tok = [string, string?];
const k = (t: string): Tok => [t, "text-[#c792ea]"];
const f = (t: string): Tok => [t, "text-[#82aaff]"];
const s = (t: string): Tok => [t, "text-[#c3e88d]"];
const c = (t: string): Tok => [t, "text-[#676e95]"];
const p = (t: string): Tok => [t];

export const snippets = {
  consent: {
    file: "app/scans/actions.ts",
    lines: [
      [c("// Share contact only after the owner accepts")],
      [k("export async function "), f("acceptScan"), p("(scanId: "), k("string"), p(") {")],
      [p("  "), k("const "), p("scan = "), k("await "), p("db.scans."), f("find"), p("(scanId)")],
      [p("  "), k("if "), p("(scan.ownerId !== session.user.id)")],
      [p("    "), k("throw "), f("forbidden"), p("()")],
      [p("  "), k("await "), p("db.scans."), f("update"), p("(scanId, { status: "), s('"accepted"'), p(" })")],
      [p("  realtime."), f("notify"), p("(scan.channel, "), s('"contact_shared"'), p(")")],
      [p("}")],
    ] as Tok[][],
  },
  api: {
    file: "ReportController.java",
    lines: [
      [p("@"), k("RestController")],
      [p("@"), k("RequestMapping"), p("("), s('"/api/v2/reports"'), p(")")],
      [k("public class "), f("ReportController"), p(" {")],
      [p("  @"), k("PreAuthorize"), p("("), s("\"hasRole('ANALYST')\""), p(")")],
      [p("  @"), k("GetMapping"), p("("), s('"/{id}"'), p(")")],
      [p("  "), k("public "), p("ReportDto "), f("get"), p("(@PathVariable UUID id) {")],
      [p("    "), k("return "), p("reports."), f("findById"), p("(id)")],
      [p("      ."), f("orElseThrow"), p("(NotFound::"), k("new"), p(");")],
      [p("  }")],
      [p("}")],
    ] as Tok[][],
  },
  pipeline: {
    file: ".github/workflows/deploy.yml",
    lines: [
      [k("on"), p(": { push: { branches: ["), s("main"), p("] } }")],
      [k("jobs"), p(":")],
      [p("  "), k("test"), p(":   { run: "), s("./gradlew test"), p(" }")],
      [p("  "), k("scan"), p(":   { uses: "), s("security/scan"), p(" }")],
      [p("  "), k("deploy"), p(":")],
      [p("    "), k("needs"), p(": [test, scan]")],
      [p("    "), k("run"), p(": "), s("./deploy.sh --staged")],
    ] as Tok[][],
  },
};

/** A small dark editor window with a syntax-highlighted excerpt. */
export function CodeCard({ snippet, className }: { snippet: keyof typeof snippets; className?: string }) {
  const sn = snippets[snippet];
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[#0f1226] shadow-[0_40px_100px_-40px_rgba(14,15,36,0.6)]", className)}>
      <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[10px] text-white/45">{sn.file}</span>
      </div>
      <pre className="flex-1 overflow-hidden px-4 py-4 font-mono text-[10.5px] leading-[1.75] text-[#d6deeb] sm:text-[11.5px] md:text-[12.5px]">
        {sn.lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-4 w-4 shrink-0 text-right text-white/20 select-none">{i + 1}</span>
            <code className="whitespace-pre">
              {line.map(([t, cls], j) => <span key={j} className={cls}>{t}</span>)}
            </code>
          </div>
        ))}
      </pre>
    </div>
  );
}
