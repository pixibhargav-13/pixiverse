import type { LucideIcon } from "lucide-react";
import { Bell, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

/* Building blocks for the fictional product screens. Everything renders at a fixed design size. */

export type Tone = "green" | "amber" | "red" | "blue" | "gray" | "violet" | "teal";

const toneCls: Record<Tone, string> = {
  green: "bg-[#e7f6ee] text-[#0b7a47]",
  amber: "bg-[#fff3dc] text-[#9a5b00]",
  red: "bg-[#fde8e8] text-[#b42318]",
  blue: "bg-[#e8eeff] text-[#2446c7]",
  gray: "bg-[#f0f0ee] text-[#5b6270]",
  violet: "bg-[#f1eafd] text-[#6d28d9]",
  teal: "bg-[#e2f5f2] text-[#0f766e]",
};

export const Badge = ({ tone = "gray", children, dot = false }: { tone?: Tone; children: React.ReactNode; dot?: boolean }) => (
  <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12px] font-medium whitespace-nowrap", toneCls[tone])}>
    {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
    {children}
  </span>
);

export const Avatar = ({ name, color = "#2f5bff", size = 30 }: { name: string; color?: string; size?: number }) => (
  <span
    className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
    style={{ background: color, width: size, height: size, fontSize: size * 0.38 }}
  >
    {name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
  </span>
);

export const Card = ({ title, action, children, className, pad = true }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string; pad?: boolean }) => (
  <div className={cn("rounded-[12px] border border-[#e7e7e2] bg-white", className)}>
    {title && (
      <div className="flex items-center justify-between px-5 pt-4">
        <p className="text-[14px] font-semibold text-[#0e1116]">{title}</p>
        {action ?? <span className="text-[12px] text-[#8a909b]">This month <ChevronDown className="inline h-3 w-3" /></span>}
      </div>
    )}
    <div className={cn(pad && "p-5", title && pad && "pt-3")}>{children}</div>
  </div>
);

export const Kpi = ({ label, value, delta, up = true, color = "#2f5bff", data }: { label: string; value: string; delta?: string; up?: boolean; color?: string; data?: number[] }) => (
  <div className="rounded-[12px] border border-[#e7e7e2] bg-white p-4">
    <p className="text-[12px] text-[#6b7280]">{label}</p>
    <div className="mt-2 flex items-end justify-between gap-2">
      <p className="text-[26px] font-semibold leading-none tracking-[-0.02em] text-[#0e1116]">{value}</p>
      {data && <Spark data={data} color={color} />}
    </div>
    {delta && (
      <p className={cn("mt-2 text-[12px] font-medium", up ? "text-[#0b7a47]" : "text-[#b42318]")}>
        {up ? "+" : ""}{delta} <span className="font-normal text-[#8a909b]">vs last period</span>
      </p>
    )}
  </div>
);

function path(data: number[], w: number, h: number, pad = 4) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  return data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = pad + (1 - (v - min) / span) * (h - pad * 2);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export const Spark = ({ data, color, w = 80, h = 28 }: { data: number[]; color: string; w?: number; h?: number }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0">
    <path d={path(data, w, h)} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LineChart = ({
  data,
  data2,
  color,
  color2 = "#c9ccd3",
  w = 600,
  h = 200,
  labels,
  ticks = 4,
}: {
  data: number[];
  data2?: number[];
  color: string;
  color2?: string;
  w?: number;
  h?: number;
  labels?: string[];
  ticks?: number;
}) => {
  const id = `g${color.replace("#", "")}${w}`;
  const d = path(data, w, h, 10);
  return (
    <div>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ height: h }}>
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.18" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: ticks + 1 }).map((_, i) => (
          <line key={i} x1={0} x2={w} y1={(i / ticks) * (h - 1) + 0.5} y2={(i / ticks) * (h - 1) + 0.5} stroke="#efefeb" />
        ))}
        <path d={`${d} L${w} ${h} L0 ${h} Z`} fill={`url(#${id})`} />
        {data2 && <path d={path(data2, w, h, 10)} fill="none" stroke={color2} strokeWidth={2} strokeDasharray="5 5" />}
        <path d={d} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      {labels && (
        <div className="mt-2 flex justify-between text-[11px] text-[#9aa0aa]">
          {labels.map((l) => <span key={l}>{l}</span>)}
        </div>
      )}
    </div>
  );
};

export const Bars = ({ data, labels, color, h = 160, highlight, gap = 10 }: { data: number[]; labels?: string[]; color: string; h?: number; highlight?: number; gap?: number }) => {
  const max = Math.max(...data);
  return (
    <div>
      <div className="flex items-end" style={{ height: h, gap }}>
        {data.map((v, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-[5px]"
            style={{ height: `${(v / max) * 100}%`, background: color, opacity: highlight === undefined || highlight === i ? 1 : 0.28 }}
          />
        ))}
      </div>
      {labels && (
        <div className="mt-2 flex text-[11px] text-[#9aa0aa]" style={{ gap }}>
          {labels.map((l) => <span key={l} className="flex-1 text-center">{l}</span>)}
        </div>
      )}
    </div>
  );
};

export const Donut = ({ parts, size = 140, stroke = 22, label, sub }: { parts: { v: number; color: string }[]; size?: number; stroke?: number; label?: string; sub?: string }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = parts.reduce((a, p) => a + p.v, 0);
  const offsets = parts.map((_, i) => +parts.slice(0, i).reduce((a, p) => a + (p.v / total) * c, 0).toFixed(2));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f0f0ee" strokeWidth={stroke} />
        {parts.map((p, i) => {
          const len = +((p.v / total) * c).toFixed(2);
          return (
            <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={p.color} strokeWidth={stroke} strokeDasharray={`${(len - 2).toFixed(2)} ${(c - len + 2).toFixed(2)}`} strokeDashoffset={-offsets[i]} />
          );
        })}
      </svg>
      {label && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[22px] font-semibold tracking-tight">{label}</span>
          {sub && <span className="text-[11px] text-[#8a909b]">{sub}</span>}
        </div>
      )}
    </div>
  );
};

export const Legend = ({ items }: { items: { label: string; color: string; value?: string }[] }) => (
  <ul className="space-y-2.5">
    {items.map((it) => (
      <li key={it.label} className="flex items-center gap-2 text-[13px]">
        <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: it.color }} />
        <span className="text-[#4b5260]">{it.label}</span>
        {it.value && <span className="ml-auto font-medium">{it.value}</span>}
      </li>
    ))}
  </ul>
);

export type NavItem = { icon: LucideIcon; label: string; count?: string };

/** Desktop web-app layout: sidebar, top bar and content area. */
export function Shell({
  brand,
  color,
  nav,
  active,
  title,
  crumbs,
  actions,
  user = "Priya Shah",
  role = "Admin",
  dark = false,
  children,
}: {
  brand: string;
  color: string;
  nav: NavItem[];
  active: string;
  title: string;
  crumbs?: string;
  actions?: React.ReactNode;
  user?: string;
  role?: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full bg-[#f7f7f4] font-sans text-[#0e1116]">
      <aside className={cn("flex w-[232px] shrink-0 flex-col border-r px-4 py-5", dark ? "border-[#1f242c] bg-[#0f1318] text-[#c7cbd3]" : "border-[#e7e7e2] bg-white")}>
        <div className="flex items-center gap-2.5 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-[9px] text-[13px] font-bold text-white" style={{ background: color }}>
            {brand[0]}
          </span>
          <span className={cn("text-[15px] font-semibold tracking-tight", dark && "text-white")}>{brand}</span>
        </div>
        <nav className="mt-7 space-y-0.5">
          {nav.map(({ icon: Icon, label, count }) => {
            const on = label === active;
            return (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-3 rounded-[8px] px-3 py-2 text-[13.5px]",
                  on ? (dark ? "bg-white/10 font-medium text-white" : "font-medium") : dark ? "text-[#9aa0aa]" : "text-[#5b6270]",
                )}
                style={on && !dark ? { background: `${color}14`, color } : undefined}
              >
                <Icon className="h-[17px] w-[17px]" strokeWidth={1.8} />
                {label}
                {count && <span className={cn("ml-auto rounded-full px-1.5 text-[11px]", dark ? "bg-white/10" : "bg-[#f0f0ee] text-[#5b6270]")}>{count}</span>}
              </div>
            );
          })}
        </nav>
        <div className={cn("mt-auto flex items-center gap-2.5 rounded-[10px] border p-2.5", dark ? "border-[#1f242c]" : "border-[#e7e7e2]")}>
          <Avatar name={user} color={color} />
          <div className="min-w-0">
            <p className={cn("truncate text-[13px] font-medium", dark && "text-white")}>{user}</p>
            <p className="text-[11px] text-[#8a909b]">{role}</p>
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[64px] shrink-0 items-center gap-4 border-b border-[#e7e7e2] bg-white px-7">
          <div>
            {crumbs && <p className="text-[11px] text-[#9aa0aa]">{crumbs}</p>}
            <p className="text-[17px] font-semibold tracking-tight">{title}</p>
          </div>
          <div className="ml-auto flex items-center gap-2 rounded-[9px] border border-[#e7e7e2] bg-[#fafaf8] px-3 py-2 text-[13px] text-[#9aa0aa]" style={{ width: 260 }}>
            <Search className="h-4 w-4" /> Search
            <span className="ml-auto rounded border border-[#e7e7e2] bg-white px-1.5 font-mono text-[10px]">Ctrl K</span>
          </div>
          {actions}
          <span className="relative flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#e7e7e2]">
            <Bell className="h-4 w-4 text-[#5b6270]" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full border-2 border-white" style={{ background: color }} />
          </span>
        </header>
        <main className="min-h-0 flex-1 overflow-hidden p-7">{children}</main>
      </div>
    </div>
  );
}

export const Btn = ({ children, color, ghost = false, icon: Icon }: { children: React.ReactNode; color?: string; ghost?: boolean; icon?: LucideIcon }) => (
  <span
    className={cn("inline-flex items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-[13px] font-medium whitespace-nowrap", ghost ? "border border-[#e7e7e2] bg-white text-[#0e1116]" : "text-white")}
    style={ghost ? undefined : { background: color ?? "#0e1116" }}
  >
    {Icon && <Icon className="h-4 w-4" />}
    {children}
  </span>
);

/** Simple data table. */
export function Table({ cols, rows, widths }: { cols: string[]; rows: React.ReactNode[][]; widths?: string }) {
  const grid = { gridTemplateColumns: widths ?? `repeat(${cols.length}, minmax(0, 1fr))` };
  return (
    <div className="text-[13px]">
      <div className="grid gap-4 border-b border-[#efefeb] px-5 pb-2.5 text-[11px] font-medium tracking-wide text-[#9aa0aa] uppercase" style={grid}>
        {cols.map((c) => <span key={c}>{c}</span>)}
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid items-center gap-4 border-b border-[#f3f3f0] px-5 py-3 last:border-0" style={grid}>
          {r.map((cell, j) => <div key={j} className="min-w-0 truncate">{cell}</div>)}
        </div>
      ))}
    </div>
  );
}

/** Mobile app header used inside the phone frame. */
export const AppBar = ({ title, left, right }: { title: string; left?: React.ReactNode; right?: React.ReactNode }) => (
  <div className="flex items-center justify-between px-5 pt-2 pb-3">
    <span className="flex h-9 w-9 items-center justify-center">{left}</span>
    <p className="text-[16px] font-semibold">{title}</p>
    <span className="flex h-9 w-9 items-center justify-center">{right}</span>
  </div>
);

export const TabBar = ({ items, active, color }: { items: NavItem[]; active: string; color: string }) => (
  <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-[#eee] bg-white px-4 pt-2.5 pb-7">
    {items.map(({ icon: Icon, label }) => (
      <span key={label} className="flex flex-col items-center gap-1 text-[10.5px]" style={{ color: label === active ? color : "#9aa0aa" }}>
        <Icon className="h-[22px] w-[22px]" strokeWidth={label === active ? 2.2 : 1.8} />
        {label}
      </span>
    ))}
  </div>
);
