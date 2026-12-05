import { CheckCircle2, ChevronDown, Circle, Database, Filter, Loader2, RefreshCw, Share2, Snowflake, Workflow } from "lucide-react";
import { Badge, Bars, Card, Donut, Kpi, Legend, LineChart, Table } from "./kit";
import { cn } from "@/lib/utils";

/** Report canvas in the style of a BI tool: title bar, slicers, visuals, page tabs. */
function Report({ title, color, slicers, pages, active, children }: { title: string; color: string; slicers: [string, string][]; pages: string[]; active: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-[#f3f3f0] font-sans text-[#0e1116]">
      <div className="flex h-[52px] items-center gap-3 border-b border-[#e2e2dd] bg-white px-6">
        <span className="h-6 w-1.5 rounded-full" style={{ background: color }} />
        <p className="text-[16px] font-semibold tracking-tight">{title}</p>
        <span className="text-[12px] text-[#9aa0aa]">Refreshed today 06:00</span>
        <span className="ml-auto flex items-center gap-1.5 rounded-[8px] border border-[#e2e2dd] px-3 py-1.5 text-[12.5px]"><RefreshCw className="h-3.5 w-3.5" /> Refresh</span>
        <span className="flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12.5px] text-white" style={{ background: color }}><Share2 className="h-3.5 w-3.5" /> Share</span>
      </div>
      <div className="flex items-center gap-3 px-6 pt-4">
        <Filter className="h-4 w-4 text-[#9aa0aa]" />
        {slicers.map(([k, v]) => (
          <span key={k} className="flex items-center gap-2 rounded-[8px] border border-[#e2e2dd] bg-white px-3 py-1.5 text-[12.5px]">
            <span className="text-[#9aa0aa]">{k}</span> {v} <ChevronDown className="h-3.5 w-3.5 text-[#9aa0aa]" />
          </span>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden p-6 pt-4">{children}</div>
      <div className="flex h-[38px] items-end gap-1 border-t border-[#e2e2dd] bg-white px-6">
        {pages.map((p) => (
          <span key={p} className={cn("rounded-t-[6px] px-4 py-2 text-[12px]", p === active ? "border-x border-t border-[#e2e2dd] bg-[#f3f3f0] font-medium" : "text-[#8a909b]")} style={p === active ? { color } : undefined}>{p}</span>
        ))}
      </div>
    </div>
  );
}

export function BiSecureTag() {
  const C = "#e8890c";
  return (
    <Report title="SecureTag Insights" color={C} slicers={[["Date", "Last 12 weeks"], ["City", "All"], ["Item type", "All"], ["Plan", "All"]]} pages={["Overview", "Scans", "Owners", "Retention"]} active="Overview">
      <div className="grid grid-cols-5 gap-3">
        {[["Tags sold", "14,206", "11%"], ["Activated", "12,480", "6.2%"], ["Activation rate", "87.9%", "2.4%"], ["Scans", "11,384", "18%"], ["Returned items", "1,092", "9%"]].map(([l, v, d]) => (
          <Kpi key={l} label={l} value={v} delta={d} color={C} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[1.5fr_1fr] gap-3">
        <Card title="Weekly scans and activations" action={<span />}>
          <div className="flex gap-4 text-[11.5px] text-[#6b7280]">
            <span className="flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm" style={{ background: C }} /> Scans</span>
            <span className="flex items-center gap-1.5"><span className="w-3 border-t-2 border-dashed border-[#9aa0aa]" /> Activations</span>
          </div>
          <LineChart color={C} color2="#9aa0aa" w={620} h={170} data={[620, 680, 710, 690, 760, 820, 880, 860, 940, 990, 1040, 1120]} data2={[540, 560, 600, 610, 640, 690, 720, 700, 760, 800, 820, 870]} labels={["W1", "W3", "W5", "W7", "W9", "W12"]} />
        </Card>
        <Card title="Scans by item type" action={<span />}>
          <div className="flex items-center gap-6">
            <Donut size={150} parts={[{ v: 38, color: C }, { v: 27, color: "#2f5bff" }, { v: 21, color: "#0f8a6b" }, { v: 14, color: "#c9ccd3" }]} label="11.4k" sub="scans" />
            <div className="flex-1"><Legend items={[{ label: "Vehicles", color: C, value: "38%" }, { label: "Keys and bags", color: "#2f5bff", value: "27%" }, { label: "Pets", color: "#0f8a6b", value: "21%" }, { label: "ID and medical", color: "#c9ccd3", value: "14%" }]} /></div>
          </div>
        </Card>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_1.5fr] gap-3">
        <Card title="Top cities" action={<span />}>
          <div className="space-y-2.5">
            {[["Ahmedabad", 100], ["Gandhinagar", 82], ["Pune", 64], ["Surat", 51], ["Vadodara", 40]].map(([c, v]) => (
              <div key={c} className="flex items-center gap-3 text-[12.5px]">
                <span className="w-24">{c}</span>
                <span className="h-4 flex-1 rounded-[4px] bg-[#f3f3f0]"><span className="block h-full rounded-[4px]" style={{ width: `${v}%`, background: C }} /></span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Channel performance" pad={false} action={<span />}>
          <div className="pt-3">
            <Table widths="1.3fr 1fr 1fr 1fr" cols={["Channel", "Sold", "Activated", "Rate"]} rows={[
              ["Online store", "6,240", "5,690", <Badge key="1" tone="green">91.2%</Badge>],
              ["Retail partners", "4,118", "3,502", <Badge key="2" tone="green">85.0%</Badge>],
              ["Corporate", "2,604", "2,198", <Badge key="3" tone="amber">84.4%</Badge>],
            ]} />
          </div>
        </Card>
      </div>
    </Report>
  );
}

export function ApparelOverview() {
  const C = "#2f5bff";
  return (
    <Report title="Sales Performance" color={C} slicers={[["Fiscal year", "FY 2025-26"], ["Region", "All"], ["Category", "All"], ["Channel", "Wholesale"]]} pages={["Summary", "Regions", "Products", "Customers"]} active="Summary">
      <div className="grid grid-cols-4 gap-3">
        <Kpi label="Net revenue" value="₹ 48.6 Cr" delta="18.4%" color={C} data={[30, 32, 35, 34, 38, 42, 45, 48]} />
        <Kpi label="Units sold" value="6.21 L" delta="9.1%" color={C} data={[4, 4.4, 4.8, 5, 5.3, 5.7, 6, 6.2]} />
        <Kpi label="Gross margin" value="34.8%" delta="1.6%" color="#0b7a47" data={[31, 32, 32.5, 33, 33.4, 34, 34.4, 34.8]} />
        <Kpi label="Avg order value" value="₹ 78,200" delta="-2.3%" up={false} color="#b42318" data={[82, 81, 80, 80.5, 79, 78.8, 78.4, 78.2]} />
      </div>
      <div className="mt-3 grid grid-cols-[1.4fr_1fr] gap-3">
        <Card title="Revenue by month (₹ Cr)" action={<span />}>
          <Bars color={C} h={180} highlight={11} data={[3.1, 3.4, 3.2, 3.8, 4.1, 3.9, 4.4, 4.2, 4.6, 4.9, 5.1, 5.6]} labels={["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"]} />
        </Card>
        <Card title="Revenue by region" action={<span />}>
          <div className="flex items-center gap-5">
            <Donut size={140} parts={[{ v: 34, color: C }, { v: 26, color: "#7a95ff" }, { v: 22, color: "#b7c6ff" }, { v: 18, color: "#e2e8ff" }]} label="₹48.6" sub="crore" />
            <div className="flex-1"><Legend items={[{ label: "West", color: C, value: "34%" }, { label: "North", color: "#7a95ff", value: "26%" }, { label: "South", color: "#b7c6ff", value: "22%" }, { label: "East", color: "#e2e8ff", value: "18%" }]} /></div>
          </div>
        </Card>
      </div>
      <Card title="Top styles" className="mt-3" pad={false} action={<span />}>
        <div className="pt-3">
          <Table widths="0.8fr 1.6fr 1fr 1fr 1fr 1fr" cols={["SKU", "Style", "Category", "Units", "Revenue", "Trend"]} rows={[
            [<span key="a" className="font-mono">KR-2041</span>, "Cotton kurta, indigo", "Ethnic", "18,420", "₹ 2.9 Cr", <Badge key="1" tone="green">+24%</Badge>],
            [<span key="b" className="font-mono">DN-1187</span>, "Slim denim, stone wash", "Denim", "15,960", "₹ 2.6 Cr", <Badge key="2" tone="green">+12%</Badge>],
            [<span key="c" className="font-mono">SH-0932</span>, "Linen shirt, white", "Shirts", "12,305", "₹ 1.8 Cr", <Badge key="3" tone="red">-4%</Badge>],
          ]} />
        </div>
      </Card>
    </Report>
  );
}

export function PipelineRuns() {
  const C = "#29b5e8";
  const steps = [
    { n: "Extract ERP orders", s: "done", t: "2m 14s", rows: "184,203" },
    { n: "Load to staging", s: "done", t: "48s", rows: "184,203" },
    { n: "Clean and deduplicate", s: "done", t: "1m 02s", rows: "181,977" },
    { n: "Build sales mart", s: "running", t: "0m 37s", rows: "..." },
    { n: "Refresh BI dataset", s: "queued", t: "", rows: "" },
  ];
  return (
    <div className="flex h-full bg-[#f7f7f4] font-sans text-[#0e1116]">
      <aside className="w-[232px] shrink-0 border-r border-[#e7e7e2] bg-white px-4 py-5">
        <p className="flex items-center gap-2 px-2 text-[15px] font-semibold"><Snowflake className="h-5 w-5" style={{ color: C }} /> Data platform</p>
        <div className="mt-7 space-y-0.5 text-[13.5px]">
          {["Pipelines", "Runs", "Datasets", "Quality checks", "Lineage", "Costs"].map((n, i) => (
            <div key={n} className={cn("rounded-[8px] px-3 py-2", i === 1 ? "bg-[#e6f6fc] font-medium text-[#0b7fa8]" : "text-[#5b6270]")}>{n}</div>
          ))}
        </div>
        <div className="mt-8 rounded-[10px] border border-[#e7e7e2] p-3 text-[12px]">
          <p className="text-[#9aa0aa]">Warehouse credits, Nov</p>
          <p className="mt-1 text-[20px] font-semibold">412 <span className="text-[12px] font-normal text-[#9aa0aa]">/ 600</span></p>
          <div className="mt-2 h-1.5 rounded-full bg-[#f0f0ee]"><div className="h-full w-[68%] rounded-full" style={{ background: C }} /></div>
        </div>
      </aside>
      <div className="flex-1 p-7">
        <div className="flex items-center gap-3">
          <Workflow className="h-5 w-5 text-[#5b6270]" />
          <p className="text-[18px] font-semibold">daily_sales_refresh</p>
          <Badge tone="blue" dot>Running</Badge>
          <span className="ml-auto text-[12.5px] text-[#8a909b]">Scheduled 05:30 daily · Started 05:30:02</span>
        </div>
        <div className="mt-5 grid grid-cols-[1.3fr_1fr] gap-4">
          <Card title="Run graph" action={<span className="text-[12px] text-[#8a909b]">Run #1,284</span>}>
            <div className="space-y-2.5">
              {steps.map((s, i) => (
                <div key={s.n} className="flex items-center gap-3">
                  <span className="flex w-6 justify-center">
                    {s.s === "done" ? <CheckCircle2 className="h-5 w-5 text-[#12b76a]" /> : s.s === "running" ? <Loader2 className="h-5 w-5" style={{ color: C }} /> : <Circle className="h-5 w-5 text-[#d0d3d8]" />}
                  </span>
                  <div className={cn("flex flex-1 items-center justify-between rounded-[10px] border px-4 py-3 text-[13px]", s.s === "running" ? "border-[#29b5e8] bg-[#f2fbfe]" : "border-[#ececea] bg-white")}>
                    <span className="font-medium">{i + 1}. {s.n}</span>
                    <span className="font-mono text-[11.5px] text-[#8a909b]">{s.rows && `${s.rows} rows`} {s.t && `· ${s.t}`}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <div className="space-y-4">
            <Card title="Quality checks" action={<Badge tone="green">24 / 24</Badge>}>
              <div className="space-y-2 text-[12.5px]">
                {["No duplicate order IDs", "Order date within fiscal year", "Every SKU in product master", "Revenue reconciles with ERP"].map((t) => (
                  <p key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#12b76a]" />{t}</p>
                ))}
              </div>
            </Card>
            <Card title="Run duration (min)" action={<span />}>
              <Bars color={C} h={70} highlight={9} data={[9, 8.6, 8.9, 7.2, 6.8, 6.1, 5.9, 5.6, 5.2, 4.9]} />
              <p className="mt-2 text-[12px] text-[#8a909b]">Down 46% after moving transforms into the warehouse.</p>
            </Card>
          </div>
        </div>
        <Card title="Lineage" className="mt-4" action={<span />}>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            {[["ERP export", Database], ["raw.orders", Database], ["stg.orders_clean", Database], ["mart.sales_daily", Database], ["Sales Performance report", Share2]].map(([n, I], i, a) => {
              const Icon = I as typeof Database;
              return (
                <div key={n as string} className="flex flex-1 items-center gap-3">
                  <span className="flex flex-1 items-center gap-2 rounded-[9px] border border-[#ececea] bg-white px-3 py-2.5"><Icon className="h-4 w-4 text-[#5b6270]" /><span className="truncate font-mono text-[11.5px]">{n as string}</span></span>
                  {i < a.length - 1 && <span className="text-[#c3c6cc]">&rarr;</span>}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function ChaptersOverview() {
  const C = "#0e7fb8";
  return (
    <Report title="Chapter Events Analytics" color={C} slicers={[["Period", "Jul to Dec 2026"], ["Chapter", "All 24"], ["Event type", "All"]]} pages={["Overview", "Chapters", "Members", "Feedback"]} active="Overview">
      <div className="grid grid-cols-4 gap-3">
        <Kpi label="Events held" value="186" delta="22" color={C} data={[20, 24, 28, 30, 38, 46]} />
        <Kpi label="Registrations" value="9,842" delta="14%" color={C} data={[1200, 1400, 1500, 1600, 1900, 2240]} />
        <Kpi label="Attendance rate" value="78.6%" delta="5.2%" color="#0b7a47" data={[70, 72, 74, 75, 77, 78.6]} />
        <Kpi label="Avg feedback" value="4.6 / 5" delta="0.2" color="#f5a524" data={[4.2, 4.3, 4.4, 4.4, 4.5, 4.6]} />
      </div>
      <div className="mt-3 grid grid-cols-[1.3fr_1fr] gap-3">
        <Card title="Registrations by chapter" action={<span />}>
          <div className="space-y-2.5">
            {[["Ahmedabad Central", 1240], ["Pune West", 1105], ["Bengaluru North", 980], ["Mumbai Suburban", 912], ["Hyderabad", 790], ["Jaipur", 640]].map(([n, v]) => (
              <div key={n} className="flex items-center gap-3 text-[12.5px]">
                <span className="w-36 truncate">{n}</span>
                <span className="h-5 flex-1 rounded-[4px] bg-[#f3f3f0]"><span className="flex h-full items-center justify-end rounded-[4px] pr-2 text-[10.5px] font-medium text-white" style={{ width: `${((v as number) / 1240) * 100}%`, background: C }}>{(v as number).toLocaleString("en-IN")}</span></span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Registration to attendance" action={<span />}>
          <div className="space-y-2">
            {[["Registered", 9842, 100], ["Confirmed", 8913, 90], ["Checked in", 7736, 78], ["Gave feedback", 4512, 46]].map(([l, v, p]) => (
              <div key={l as string} className="mx-auto rounded-[6px] py-2.5 text-center text-[12.5px] text-white" style={{ width: `${p}%`, background: C, opacity: 0.45 + (p as number) / 180 }}>
                {l as string} · {(v as number).toLocaleString("en-IN")}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card title="Attendance by weekday and month" className="mt-3" action={<span />}>
        <div className="grid grid-cols-[40px_repeat(6,1fr)] gap-1.5 text-[11px] text-[#8a909b]">
          <span />
          {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => <span key={m} className="text-center">{m}</span>)}
          {["Fri", "Sat", "Sun"].map((d, r) => (
            <div key={d} className="contents">
              <span>{d}</span>
              {Array.from({ length: 6 }).map((_, c) => {
                const v = [[0.3, 0.4, 0.35, 0.5, 0.55, 0.45], [0.6, 0.7, 0.75, 0.85, 0.95, 0.8], [0.5, 0.55, 0.6, 0.7, 0.8, 0.65]][r][c];
                return <span key={c} className="h-6 rounded-[4px]" style={{ background: C, opacity: v }} />;
              })}
            </div>
          ))}
        </div>
      </Card>
    </Report>
  );
}
