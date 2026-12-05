import { Bell, Check, FileText, Lock, MapPin, QrCode, ShieldCheck, Star, Volume2 } from "lucide-react";
import type { Visual } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Code-drawn product mockups. No client branding or real data is shown. */
export function CaseVisual({ visual, className, large = false }: { visual: Visual; className?: string; large?: boolean }) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden [contain:inline-size]", bg[visual], className)}>
      <div className="absolute inset-0 dot-bg opacity-60" />
      <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-10">
        <div className={cn("flex w-full items-center justify-center", "max-sm:scale-[0.82]", large && "md:scale-[1.35] lg:scale-150")}>{render(visual)}</div>
      </div>
    </div>
  );
}

const bg: Record<Visual, string> = {
  edc: "bg-[#EEF2FF]",
  "securetag-v1": "bg-[#F1F5EF]",
  "securetag-v2": "bg-[#EAF6F1]",
  dashboard: "bg-[#FFF6E6]",
  caringyard: "bg-[#F5F0FA]",
  security: "bg-[#EEF1F5]",
  ai: "bg-[#FDEFEF]",
  chapters: "bg-[#EEF6FA]",
};

function render(v: Visual) {
  switch (v) {
    case "edc":
      return <EdcMock />;
    case "securetag-v1":
      return <TagV1Mock />;
    case "securetag-v2":
      return <TagV2Mock />;
    case "dashboard":
      return <DashboardMock />;
    case "chapters":
      return <ChaptersMock />;
    case "caringyard":
      return <CareMock />;
    case "security":
      return <SecurityMock />;
    case "ai":
      return <AiMock />;
  }
}

const Window = ({ children, className, title }: { children: React.ReactNode; className?: string; title?: string }) => (
  <div className={cn("w-full overflow-hidden rounded-xl border border-line bg-surface shadow-[0_20px_60px_-24px_rgba(14,17,22,0.25)]", className)}>
    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-line-strong" />
      <span className="h-2 w-2 rounded-full bg-line-strong" />
      <span className="h-2 w-2 rounded-full bg-line-strong" />
      {title && <span className="ml-2 font-mono text-[10px] text-faint">{title}</span>}
    </div>
    {children}
  </div>
);

const Bar = ({ w, className }: { w: string; className?: string }) => <span className={cn("block h-2 rounded-full bg-sunken", className)} style={{ width: w }} />;

function EdcMock() {
  const rows = [
    { id: "S-0142", visit: "Week 4", status: "Complete", tone: "bg-mint" },
    { id: "S-0143", visit: "Week 4", status: "Query open", tone: "bg-amber" },
    { id: "S-0147", visit: "Baseline", status: "Complete", tone: "bg-mint" },
    { id: "S-0151", visit: "Week 2", status: "In progress", tone: "bg-accent" },
  ];
  return (
    <div className="relative w-full max-w-md">
      <Window title="study / subjects">
        <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-2 border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-faint">
          <span>Subject</span><span>Visit</span><span>Status</span>
        </div>
        {rows.map((r) => (
          <div key={r.id} className="grid grid-cols-[1fr_1fr_1.2fr] items-center gap-2 border-b border-line px-4 py-2.5 text-xs last:border-0">
            <span className="font-mono">{r.id}</span>
            <span className="text-ink-2">{r.visit}</span>
            <span className="inline-flex items-center gap-1.5 text-ink-2"><span className={cn("h-1.5 w-1.5 rounded-full", r.tone)} />{r.status}</span>
          </div>
        ))}
      </Window>
      <div className="absolute -bottom-6 -right-3 w-52 rounded-xl border border-line bg-surface p-3 shadow-lg sm:-right-8">
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-faint"><FileText className="h-3 w-3" /> Audit trail</p>
        <p className="mt-2 text-[11px] leading-snug text-ink-2"><span className="font-medium text-ink">Site monitor</span> changed <span className="font-mono">HR</span> from 82 to 78</p>
        <p className="mt-1 text-[10px] text-faint">Reason: transcription error</p>
      </div>
    </div>
  );
}

function TagV1Mock() {
  return (
    <div className="relative flex w-full max-w-md items-center justify-center gap-5">
      <div className="flex h-40 w-40 shrink-0 flex-col items-center justify-center rounded-[28px] border border-line bg-surface shadow-lg">
        <QrCode className="h-20 w-20" strokeWidth={1.25} />
        <p className="mt-2 font-mono text-[10px] tracking-widest text-faint">TAG 7F2K-91</p>
      </div>
      <div className="w-48 space-y-2">
        {["Luggage", "Pet collar", "ID card", "Medical alert"].map((t, i) => (
          <div key={t} className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs">
            <span>{t}</span>
            <span className={cn("rounded-full px-2 py-0.5 text-[10px]", i === 1 ? "bg-amber/15 text-[#9a6200]" : "bg-sunken text-muted")}>{i === 1 ? "Lost mode" : "Active"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TagV2Mock() {
  return (
    <div className="relative w-full max-w-[19rem]">
      <div className="rounded-[2rem] border border-line bg-surface p-4 shadow-[0_30px_80px_-30px_rgba(14,17,22,0.35)]">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-sunken" />
        <div className="flex items-center gap-2 rounded-xl bg-accent-50 p-3">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
            <Bell className="h-4 w-4" />
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
          </span>
          <div>
            <p className="text-xs font-medium">Your tag was scanned</p>
            <p className="text-[10px] text-muted">Reason: car blocking the gate</p>
          </div>
        </div>
        <p className="mt-4 text-[11px] leading-snug text-ink-2">The person who scanned asks to contact you. Nothing is shared until you accept.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <span className="rounded-full border border-line py-2 text-center text-xs">Decline</span>
          <span className="rounded-full bg-ink py-2 text-center text-xs text-white">Accept</span>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-[10px] text-muted">
          <Lock className="h-3 w-3" /> Phone number hidden
        </div>
      </div>
      <div className="absolute -right-6 top-10 hidden rounded-xl border border-line bg-surface px-3 py-2 text-[10px] shadow-md sm:block">
        <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-accent" /> Live location shared</span>
      </div>
    </div>
  );
}

function DashboardMock() {
  const bars = [38, 52, 44, 68, 61, 80, 74, 92];
  return (
    <Window title="sales / overview" className="max-w-md">
      <div className="grid grid-cols-3 gap-2 p-4">
        {[["Revenue", "+18%"], ["Units", "+9%"], ["Regions", "6"]].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-line p-2.5">
            <p className="text-[10px] text-faint">{k}</p>
            <p className="mt-1 text-sm font-semibold">{v}</p>
          </div>
        ))}
      </div>
      <div className="flex h-32 items-end gap-2 px-4 pb-4">
        {bars.map((h, i) => (
          <span key={i} className={cn("flex-1 rounded-t-md", i === bars.length - 1 ? "bg-accent" : "bg-accent/25")} style={{ height: `${h}%` }} />
        ))}
      </div>
    </Window>
  );
}

function ChaptersMock() {
  const rows = [["North", 92], ["West", 78], ["Central", 64], ["South", 51], ["East", 43]] as const;
  return (
    <Window title="chapters / registrations" className="max-w-md">
      <div className="space-y-3 p-5">
        {rows.map(([n, v], i) => (
          <div key={n} className="flex items-center gap-3 text-xs">
            <span className="w-14 text-ink-2">{n}</span>
            <span className="h-3 flex-1 overflow-hidden rounded-full bg-sunken">
              <span className={cn("block h-full rounded-full", i === 0 ? "bg-accent" : "bg-accent/40")} style={{ width: `${v}%` }} />
            </span>
            <span className="w-8 text-right font-mono text-[10px] text-muted">{v}</span>
          </div>
        ))}
      </div>
    </Window>
  );
}

function CareMock() {
  return (
    <div className="w-full max-w-sm space-y-3">
      {[
        { n: "Home nursing", t: "Tue, 10:00", r: "4.9" },
        { n: "Physiotherapy", t: "Thu, 16:30", r: "4.8" },
        { n: "Elder companionship", t: "Sat, 09:00", r: "5.0" },
      ].map((s, i) => (
        <div key={s.n} className={cn("flex items-center gap-3 rounded-xl border border-line bg-surface p-3 shadow-sm", i === 0 && "translate-x-4")}>
          <span className="h-10 w-10 shrink-0 rounded-lg bg-[#E9DDF5]" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{s.n}</p>
            <p className="text-[11px] text-muted">{s.t}</p>
          </div>
          <span className="flex items-center gap-1 text-xs"><Star className="h-3 w-3 fill-amber text-amber" />{s.r}</span>
          {i === 0 && <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] text-white">Booked</span>}
        </div>
      ))}
    </div>
  );
}

function SecurityMock() {
  return (
    <div className="grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-3">
      <div className="space-y-2">
        {["Analyst UI", "Search", "Reports"].map((t) => (
          <div key={t} className="rounded-lg border border-line bg-surface px-3 py-2 text-xs">{t}</div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-white"><ShieldCheck className="h-5 w-5" /></span>
        <span className="font-mono text-[10px] text-muted">REST API</span>
      </div>
      <div className="space-y-2">
        {["Service A", "Service B", "Data store"].map((t) => (
          <div key={t} className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs">
            {t}<Check className="h-3 w-3 text-mint" />
          </div>
        ))}
      </div>
    </div>
  );
}

function AiMock() {
  return (
    <div className="flex w-full max-w-md items-center gap-4">
      <div className="grid aspect-square w-32 grid-cols-6 gap-0.5 overflow-hidden rounded-xl border border-line bg-surface p-2">
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i} className={cn("rounded-[2px]", [7, 8, 9, 13, 14, 15, 16, 19, 20, 21, 22, 26, 27].includes(i) ? "bg-[#E55B5B]" : "bg-sunken")} />
        ))}
      </div>
      <span className="font-mono text-xs text-muted">to</span>
      <div className="flex aspect-square w-32 items-center justify-center rounded-xl border border-line bg-surface">
        <svg viewBox="0 0 100 100" className="h-20 w-20"><path d="M20 70 C 20 20, 80 20, 80 55 S 45 85, 30 60" fill="none" stroke="#E55B5B" strokeWidth="6" strokeLinecap="round" /></svg>
      </div>
      <div className="hidden flex-1 space-y-2 sm:block">
        <span className="flex items-center gap-1.5 text-xs"><Volume2 className="h-3.5 w-3.5" /> Voice</span>
        <Bar w="100%" /><Bar w="70%" /><Bar w="85%" />
      </div>
    </div>
  );
}
