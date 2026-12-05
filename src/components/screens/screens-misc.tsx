import {
  AudioLines,
  Bookmark,
  Code2,
  Download,
  FileSearch,
  Gauge,
  Globe,
  ImageIcon,
  Layers,
  LayoutDashboard,
  Mic,
  Pause,
  Play,
  Radar,
  Search,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Upload,
  Wand2,
} from "lucide-react";
import { Badge, Btn, Card, Shell, type NavItem } from "./kit";
import { cn } from "@/lib/utils";

/* ---------- Threat intelligence ---------- */

const tiNav: NavItem[] = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: Search, label: "Search" },
  { icon: Radar, label: "Actors" },
  { icon: ShieldAlert, label: "Alerts", count: "32" },
  { icon: FileSearch, label: "Reports" },
  { icon: Bookmark, label: "Watchlists" },
  { icon: Code2, label: "API" },
];

export function ThreatConsole() {
  const C = "#d64545";
  const results = [
    { t: "Credential dump advertised on underground forum", a: "Actor: brokr_77", s: "High", tone: "red", when: "12 min ago", tags: ["finance", "credentials"] },
    { t: "New loader variant targeting logistics firms", a: "Malware family: ShadeLoad", s: "High", tone: "red", when: "1 h ago", tags: ["malware", "logistics"] },
    { t: "Access to retail VPN offered for sale", a: "Actor: n0rthgate", s: "Medium", tone: "amber", when: "3 h ago", tags: ["initial access"] },
    { t: "Phishing kit update mimics payroll portal", a: "Kit: PayStub v4", s: "Medium", tone: "amber", when: "5 h ago", tags: ["phishing"] },
    { t: "Chatter about exploit for file transfer tool", a: "Source: closed channel", s: "Low", tone: "blue", when: "Yesterday", tags: ["vulnerability"] },
  ] as const;
  return (
    <Shell brand="Sentinel" color={C} nav={tiNav} active="Search" title="Intelligence search" crumbs="Analyst workspace" user="Analyst" role="Tier 2" dark>
      <div className="flex items-center gap-2 rounded-[10px] border border-[#e2e2dd] bg-white px-4 py-3 font-mono text-[13px]">
        <Search className="h-4 w-4 text-[#9aa0aa]" />
        <span><span className="text-[#2446c7]">sector:</span>finance <span className="text-[#2446c7]">AND</span> <span className="text-[#2446c7]">type:</span>credentials <span className="text-[#2446c7]">since:</span>7d</span>
        <span className="ml-auto font-sans text-[12px] text-[#9aa0aa]">1,284 results · 180 ms</span>
      </div>
      <div className="mt-4 grid h-[560px] grid-cols-[1.25fr_1fr] gap-4">
        <Card pad={false} className="overflow-hidden">
          {results.map((r, i) => (
            <div key={r.t} className={cn("border-b border-[#f0f0ee] px-5 py-3.5", i === 0 && "bg-[#fdf6f6]")}>
              <div className="flex items-center gap-2">
                <Badge tone={r.tone} dot>{r.s}</Badge>
                <span className="ml-auto text-[11.5px] text-[#9aa0aa]">{r.when}</span>
              </div>
              <p className="mt-2 text-[14px] font-medium">{r.t}</p>
              <p className="mt-0.5 text-[12px] text-[#6b7280]">{r.a}</p>
              <div className="mt-2 flex gap-1.5">{r.tags.map((t) => <span key={t} className="rounded-[5px] bg-[#f3f3f0] px-2 py-0.5 font-mono text-[10.5px] text-[#5b6270]">{t}</span>)}</div>
            </div>
          ))}
        </Card>
        <Card>
          <Badge tone="red" dot>High confidence</Badge>
          <p className="mt-3 text-[17px] leading-snug font-semibold">Credential dump advertised on underground forum</p>
          <p className="mt-2 text-[13px] leading-relaxed text-[#5b6270]">Seller claims 41,000 corporate logins from a regional bank. Sample rows match known employee email formats.</p>
          <p className="mt-5 text-[11px] font-medium tracking-wide text-[#9aa0aa] uppercase">Indicators</p>
          <div className="mt-2 space-y-1.5 font-mono text-[12px]">
            {[["domain", "corp-login[.]example"], ["ip", "185.220.xx.41"], ["hash", "a91f...7c0e"], ["email", "*@bank.example"]].map(([k, v]) => (
              <div key={k} className="flex justify-between rounded-[7px] bg-[#f6f6f3] px-3 py-2"><span className="text-[#9aa0aa]">{k}</span><span>{v}</span></div>
            ))}
          </div>
          <div className="mt-5 flex gap-2"><Btn color={C}>Create alert</Btn><Btn ghost>Add to watchlist</Btn></div>
        </Card>
      </div>
    </Shell>
  );
}

export function ThreatApi() {
  const C = "#d64545";
  const eps = [
    ["GET", "/v2/search", "Full-text and field search"],
    ["GET", "/v2/actors/{id}", "Actor profile and history"],
    ["GET", "/v2/indicators", "Paged indicators feed"],
    ["POST", "/v2/watchlists", "Create a watchlist"],
    ["GET", "/v2/reports/{id}", "Finished intelligence report"],
  ];
  return (
    <Shell brand="Sentinel" color={C} nav={tiNav} active="API" title="API reference" crumbs="Developers / v2" user="Analyst" role="Tier 2" dark>
      <div className="grid h-full grid-cols-[280px_1fr] gap-4">
        <Card pad={false} className="h-fit">
          <p className="px-4 pt-4 text-[11px] font-medium tracking-wide text-[#9aa0aa] uppercase">Endpoints</p>
          <div className="p-2">
            {eps.map(([m, p], i) => (
              <div key={p} className={cn("flex items-center gap-2 rounded-[8px] px-2.5 py-2 font-mono text-[12px]", i === 0 && "bg-[#f6f6f3]")}>
                <span className={cn("w-11 rounded-[4px] py-0.5 text-center text-[10px] font-semibold", m === "GET" ? "bg-[#e7f6ee] text-[#0b7a47]" : "bg-[#e8eeff] text-[#2446c7]")}>{m}</span>
                <span className="truncate">{p}</span>
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-4">
          <Card>
            <div className="flex items-center gap-3">
              <span className="rounded-[5px] bg-[#e7f6ee] px-2 py-1 font-mono text-[12px] font-semibold text-[#0b7a47]">GET</span>
              <span className="font-mono text-[15px]">/v2/search</span>
              <span className="ml-auto flex gap-2"><Badge tone="green">Stable</Badge><Badge tone="gray">OpenAPI 3.1</Badge></span>
            </div>
            <p className="mt-3 text-[13px] text-[#5b6270]">Search across forum posts, reports, indicators and actor profiles. Results are paged and sorted by relevance.</p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-[12.5px]">
              {[["q", "string", "Query in the search syntax"], ["since", "duration", "For example 7d or 24h"], ["limit", "integer", "1 to 100, default 25"]].map(([n, t, d]) => (
                <div key={n} className="rounded-[9px] border border-[#ececea] p-3"><p className="font-mono font-semibold">{n} <span className="font-normal text-[#9aa0aa]">{t}</span></p><p className="mt-1 text-[#6b7280]">{d}</p></div>
              ))}
            </div>
          </Card>
          <div className="grid grid-cols-[1.3fr_1fr] gap-4">
            <div className="rounded-[12px] bg-[#0f1318] p-5 font-mono text-[12px] leading-[1.7] text-[#c7cbd3]">
              <p className="mb-2 text-[11px] text-[#6b7280]">200 OK · application/json</p>
              <p>{"{"}</p>
              <p className="pl-4"><span className="text-[#7cc4ff]">&quot;total&quot;</span>: <span className="text-[#f5c26b]">1284</span>,</p>
              <p className="pl-4"><span className="text-[#7cc4ff]">&quot;took_ms&quot;</span>: <span className="text-[#f5c26b]">180</span>,</p>
              <p className="pl-4"><span className="text-[#7cc4ff]">&quot;results&quot;</span>: [{"{"}</p>
              <p className="pl-8"><span className="text-[#7cc4ff]">&quot;id&quot;</span>: <span className="text-[#9be29b]">&quot;evt_8Hk2...&quot;</span>,</p>
              <p className="pl-8"><span className="text-[#7cc4ff]">&quot;severity&quot;</span>: <span className="text-[#9be29b]">&quot;high&quot;</span>,</p>
              <p className="pl-8"><span className="text-[#7cc4ff]">&quot;title&quot;</span>: <span className="text-[#9be29b]">&quot;Credential dump...&quot;</span>,</p>
              <p className="pl-8"><span className="text-[#7cc4ff]">&quot;tags&quot;</span>: [<span className="text-[#9be29b]">&quot;finance&quot;</span>]</p>
              <p className="pl-4">{"}"}, ...]</p>
              <p>{"}"}</p>
            </div>
            <Card title="Latency after refactor" action={<Gauge className="h-4 w-4 text-[#9aa0aa]" />}>
              {[["p50", 62, 140], ["p95", 180, 610], ["p99", 340, 1200]].map(([k, now, before]) => (
                <div key={k as string} className="mt-2.5 text-[12.5px]">
                  <div className="flex justify-between"><span className="font-mono">{k}</span><span><span className="text-[#9aa0aa] line-through">{before} ms</span> <span className="font-semibold">{now} ms</span></span></div>
                  <div className="mt-1.5 h-2 rounded-full bg-[#f0f0ee]"><div className="h-full rounded-full" style={{ width: `${((now as number) / (before as number)) * 100}%`, background: C }} /></div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- AI multimedia ---------- */

function Studio({ active, title, children, right }: { active: string; title: string; children: React.ReactNode; right: React.ReactNode }) {
  const C = "#e0457b";
  return (
    <div className="flex h-full flex-col bg-[#f4f3f1] font-sans text-[#0e1116]">
      <div className="flex h-[56px] items-center gap-4 border-b border-[#e2e2dd] bg-white px-5">
        <span className="flex items-center gap-2 text-[15px] font-semibold"><span className="flex h-7 w-7 items-center justify-center rounded-[8px] text-white" style={{ background: C }}><Sparkles className="h-4 w-4" /></span>Canvas AI</span>
        <div className="ml-4 flex gap-1 rounded-[9px] bg-[#f4f3f1] p-1 text-[12.5px]">
          {["Vectorize", "Voice", "Batch"].map((t) => (
            <span key={t} className={cn("rounded-[7px] px-3 py-1.5", t === active ? "bg-white font-medium shadow-sm" : "text-[#6b7280]")}>{t}</span>
          ))}
        </div>
        <p className="mx-auto text-[13px] text-[#6b7280]">{title}</p>
        <Btn ghost icon={Upload}>Import</Btn>
        <Btn color={C} icon={Download}>Export</Btn>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="flex w-[56px] flex-col items-center gap-3 border-r border-[#e2e2dd] bg-white py-4 text-[#6b7280]">
          {[ImageIcon, Layers, Wand2, SlidersHorizontal, Settings].map((I, i) => (
            <span key={i} className={cn("flex h-9 w-9 items-center justify-center rounded-[9px]", i === 2 && "bg-[#fde9f0] text-[#e0457b]")}><I className="h-[18px] w-[18px]" /></span>
          ))}
        </div>
        <div className="min-w-0 flex-1 p-6">{children}</div>
        <div className="w-[280px] shrink-0 border-l border-[#e2e2dd] bg-white p-5">{right}</div>
      </div>
    </div>
  );
}

const Slider = ({ label, v, suffix = "" }: { label: string; v: number; suffix?: string }) => (
  <div className="text-[12.5px]">
    <div className="flex justify-between"><span>{label}</span><span className="font-mono text-[#6b7280]">{v}{suffix}</span></div>
    <div className="relative mt-2 h-1.5 rounded-full bg-[#eeeeec]">
      <div className="h-full rounded-full bg-[#e0457b]" style={{ width: `${Math.min(v, 100)}%` }} />
      <span className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-[#e0457b] bg-white" style={{ left: `calc(${Math.min(v, 100)}% - 8px)` }} />
    </div>
  </div>
);

export function AiVector() {
  const px = [
    "..........",
    "...####...",
    "..#oooo#..",
    ".#oo##oo#.",
    ".#o#..#o#.",
    ".#o#..#o#.",
    ".#oo##oo#.",
    "..#oooo#..",
    "...####...",
    "..........",
  ];
  return (
    <Studio active="Vectorize" title="logo-final-v3.png · 512 x 512" right={
      <div className="space-y-5">
        <p className="text-[13px] font-semibold">Trace settings</p>
        <div>
          <p className="text-[12.5px]">Colour palette</p>
          <div className="mt-2 flex gap-2">{["#0e1116", "#e0457b", "#f6b4c9", "#ffffff"].map((c) => <span key={c} className="h-7 w-7 rounded-[7px] border border-[#e2e2dd]" style={{ background: c }} />)}<span className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-dashed border-[#c9ccd3] text-[#9aa0aa]">+</span></div>
        </div>
        <Slider label="Detail" v={72} suffix="%" />
        <Slider label="Corner smoothing" v={45} suffix="%" />
        <Slider label="Noise removal" v={30} suffix=" px" />
        <div className="rounded-[10px] bg-[#f7f6f4] p-3 text-[12px]">
          <div className="flex justify-between"><span className="text-[#6b7280]">Paths</span><span className="font-medium">38</span></div>
          <div className="mt-1.5 flex justify-between"><span className="text-[#6b7280]">Nodes</span><span className="font-medium">412</span></div>
          <div className="mt-1.5 flex justify-between"><span className="text-[#6b7280]">File size</span><span className="font-medium">6.2 KB</span></div>
        </div>
        <span className="flex items-center justify-center gap-2 rounded-[10px] bg-[#0e1116] py-2.5 text-[13px] font-medium text-white"><Wand2 className="h-4 w-4" /> Re-trace</span>
      </div>
    }>
      <div className="grid h-full grid-cols-2 gap-5">
        {[
          { l: "Original raster", tag: "PNG · 248 KB" },
          { l: "Vector output", tag: "SVG · 6.2 KB" },
        ].map((p, k) => (
          <div key={p.l} className="flex flex-col rounded-[14px] border border-[#e2e2dd] bg-white">
            <div className="flex items-center justify-between border-b border-[#f0f0ee] px-4 py-2.5 text-[12.5px]"><span className="font-medium">{p.l}</span><Badge tone={k ? "green" : "gray"}>{p.tag}</Badge></div>
            <div className="flex flex-1 items-center justify-center bg-[linear-gradient(45deg,#f6f6f4_25%,transparent_25%,transparent_75%,#f6f6f4_75%),linear-gradient(45deg,#f6f6f4_25%,transparent_25%,transparent_75%,#f6f6f4_75%)] bg-[length:20px_20px] bg-[position:0_0,10px_10px]">
              {k === 0 ? (
                <div className="grid grid-cols-10 gap-0" style={{ width: 300 }}>
                  {px.join("").split("").map((ch, i) => (
                    <span key={i} className="aspect-square" style={{ background: ch === "#" ? "#0e1116" : ch === "o" ? "#e0457b" : "transparent", filter: ch !== "." ? "blur(0.6px)" : undefined }} />
                  ))}
                </div>
              ) : (
                <svg viewBox="0 0 100 100" width={300} height={300}>
                  <circle cx="50" cy="50" r="38" fill="#0e1116" />
                  <circle cx="50" cy="50" r="29" fill="#e0457b" />
                  <rect x="34" y="34" width="32" height="32" rx="12" fill="#0e1116" />
                  <rect x="42" y="42" width="16" height="16" rx="6" fill="#fff" />
                  {[[50, 12], [88, 50], [50, 88], [12, 50], [77, 23], [23, 77]].map(([x, y]) => (
                    <rect key={`${x}${y}`} x={x - 1.6} y={y - 1.6} width="3.2" height="3.2" fill="#fff" stroke="#2f5bff" strokeWidth="0.8" />
                  ))}
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>
    </Studio>
  );
}

export function AiVoice() {
  const wave = Array.from({ length: 120 }, (_, i) => Math.round(12 + Math.abs(Math.sin(i * 0.37) * 34 + Math.sin(i * 1.3) * 14)));
  return (
    <Studio active="Voice" title="Product walkthrough · Scene 2 of 5" right={
      <div className="space-y-5">
        <p className="text-[13px] font-semibold">Voice</p>
        <div className="space-y-2">
          {[["Aditi", "Warm, Indian English", true], ["Marcus", "Calm, US English", false], ["Lena", "Bright, UK English", false]].map(([n, d, on]) => (
            <div key={n as string} className={cn("flex items-center gap-3 rounded-[10px] border p-2.5", on ? "border-[#e0457b] bg-[#fdf2f6]" : "border-[#ececea]")}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0e1116] text-white"><Mic className="h-3.5 w-3.5" /></span>
              <div className="text-[12.5px]"><p className="font-medium">{n as string}</p><p className="text-[11.5px] text-[#8a909b]">{d as string}</p></div>
            </div>
          ))}
        </div>
        <Slider label="Speed" v={52} suffix="%" />
        <Slider label="Pitch" v={40} suffix="%" />
        <Slider label="Pause between sentences" v={35} suffix="%" />
        <div className="flex items-center gap-2 text-[12px] text-[#6b7280]"><Globe className="h-4 w-4" /> 12 languages available</div>
      </div>
    }>
      <div className="flex h-full flex-col gap-4">
        <div className="flex-1 rounded-[14px] border border-[#e2e2dd] bg-white p-6">
          <p className="text-[11px] font-medium tracking-wide text-[#9aa0aa] uppercase">Script</p>
          <p className="mt-3 text-[19px] leading-[1.7]">
            Welcome back. In this short tour we will show you how to <span className="rounded bg-[#fde9f0] px-1">set up your first project</span>, invite your team and publish your work in under five minutes.
            <span className="mx-1 rounded bg-[#f0f0ee] px-1.5 font-mono text-[12px] text-[#6b7280]">pause 0.6s</span>
            Let&apos;s start with the dashboard.
          </p>
          <div className="mt-6 flex gap-2 text-[12px]">
            {["Emphasis", "Pause", "Pronunciation", "Spell out"].map((t) => <span key={t} className="rounded-[7px] border border-[#e2e2dd] px-2.5 py-1 text-[#5b6270]">{t}</span>)}
          </div>
        </div>
        <div className="rounded-[14px] border border-[#e2e2dd] bg-white p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e0457b] text-white"><Pause className="h-4 w-4" /></span>
            <span className="font-mono text-[12.5px]">00:07.4 <span className="text-[#9aa0aa]">/ 00:14.9</span></span>
            <span className="ml-auto flex items-center gap-1.5 text-[12px] text-[#6b7280]"><AudioLines className="h-4 w-4" /> 48 kHz · WAV, MP3</span>
          </div>
          <div className="mt-4 flex h-[80px] items-center gap-[3px]">
            {wave.map((h, i) => <span key={i} className="flex-1 rounded-full" style={{ height: h, background: i < 60 ? "#e0457b" : "#e5e5e2" }} />)}
          </div>
          <div className="mt-3 flex gap-2">
            {["Scene 1", "Scene 2", "Scene 3", "Scene 4", "Scene 5"].map((s, i) => (
              <span key={s} className={cn("flex flex-1 items-center gap-1.5 rounded-[8px] px-3 py-2 text-[12px]", i === 1 ? "bg-[#0e1116] text-white" : "bg-[#f4f3f1] text-[#6b7280]")}><Play className="h-3 w-3" />{s}</span>
            ))}
          </div>
        </div>
      </div>
    </Studio>
  );
}
