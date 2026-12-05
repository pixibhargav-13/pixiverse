import {
  AlertTriangle,
  CalendarCheck,
  ClipboardList,
  Download,
  FileClock,
  FlaskConical,
  LayoutDashboard,
  MessageSquareWarning,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Avatar, Badge, Bars, Btn, Card, Kpi, LineChart, Shell, Table, type NavItem } from "./kit";

const C = "#4f46e5";
const nav: NavItem[] = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: Users, label: "Subjects", count: "248" },
  { icon: CalendarCheck, label: "Visits" },
  { icon: ClipboardList, label: "Forms" },
  { icon: MessageSquareWarning, label: "Queries", count: "17" },
  { icon: FileClock, label: "Audit trail" },
  { icon: Download, label: "Exports" },
  { icon: Settings, label: "Study setup" },
];

const shell = { brand: "Studyline", color: C, nav, crumbs: "CARDIO-301 / Phase III" } as const;

export function EdcDashboard() {
  return (
    <Shell {...shell} active="Overview" title="Study overview" actions={<Btn color={C} icon={Plus}>Enrol subject</Btn>}>
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Subjects enrolled" value="248 / 300" delta="12" color={C} data={[4, 6, 9, 12, 14, 19, 22, 25]} />
        <Kpi label="Visits completed" value="1,906" delta="8.4%" color={C} data={[10, 12, 11, 15, 18, 17, 21, 24]} />
        <Kpi label="Open queries" value="17" delta="-9" up={false} color="#d97706" data={[30, 28, 26, 25, 22, 20, 19, 17]} />
        <Kpi label="Source verified" value="91.2%" delta="3.1%" color="#0b7a47" data={[70, 74, 77, 80, 84, 86, 89, 91]} />
      </div>
      <div className="mt-4 grid grid-cols-[1.55fr_1fr] gap-4">
        <Card title="Enrolment against target">
          <div className="flex gap-5 text-[12px] text-[#6b7280]">
            <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full" style={{ background: C }} /> Actual</span>
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 border-t-2 border-dashed border-[#c9ccd3]" /> Plan</span>
          </div>
          <div className="mt-3">
            <LineChart color={C} w={640} h={190} data={[8, 22, 41, 66, 92, 118, 151, 179, 204, 226, 248]} data2={[20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220]} labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]} />
          </div>
        </Card>
        <Card title="Enrolment by site" action={<span className="text-[12px] font-medium" style={{ color: C }}>View sites</span>}>
          <div className="space-y-3.5 pt-1">
            {[
              ["Site 01 · Ahmedabad", 64, 70],
              ["Site 02 · Pune", 58, 60],
              ["Site 03 · Hyderabad", 47, 60],
              ["Site 04 · Bengaluru", 44, 55],
              ["Site 05 · Kochi", 35, 55],
            ].map(([n, v, t]) => (
              <div key={n as string}>
                <div className="flex justify-between text-[12.5px]"><span>{n}</span><span className="text-[#6b7280]">{v} / {t}</span></div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#f0f0ee]">
                  <div className="h-full rounded-full" style={{ width: `${((v as number) / (t as number)) * 100}%`, background: C }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card title="Recent activity" className="mt-4" pad={false} action={<span className="text-[12px] text-[#8a909b]">Live</span>}>
        <div className="pt-3">
          <Table
            widths="1fr 1.1fr 1.6fr 1fr 0.9fr"
            cols={["Subject", "Visit", "Form", "Status", "Updated"]}
            rows={[
              ["S-01-0142", "Week 12", "Vital signs", <Badge key="a" tone="green" dot>Complete</Badge>, "2 min ago"],
              ["S-03-0087", "Week 8", "Adverse events", <Badge key="b" tone="amber" dot>Query open</Badge>, "11 min ago"],
              ["S-02-0119", "Baseline", "Medical history", <Badge key="c" tone="blue" dot>In progress</Badge>, "26 min ago"],
            ]}
          />
        </div>
      </Card>
    </Shell>
  );
}

const Field = ({ label, value, unit, error, hint }: { label: string; value: string; unit?: string; error?: string; hint?: string }) => (
  <div>
    <p className="text-[12.5px] font-medium text-[#3b414c]">{label}</p>
    <div className={`mt-1.5 flex items-center rounded-[9px] border px-3 py-2.5 text-[14px] ${error ? "border-[#e5484d] bg-[#fff7f7]" : "border-[#e2e2dd] bg-white"}`}>
      <span>{value}</span>
      {unit && <span className="ml-auto text-[12px] text-[#9aa0aa]">{unit}</span>}
    </div>
    {error && <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#b42318]"><AlertTriangle className="h-3 w-3" />{error}</p>}
    {hint && !error && <p className="mt-1 text-[11.5px] text-[#9aa0aa]">{hint}</p>}
  </div>
);

export function EdcForm() {
  return (
    <Shell {...shell} active="Forms" title="Vital signs · Week 12" crumbs="Subjects / S-01-0142 / Week 12" actions={<><Btn ghost>Save draft</Btn><Btn color={C} icon={Save}>Submit form</Btn></>}>
      <div className="grid h-full grid-cols-[200px_1fr_290px] gap-5">
        <div className="space-y-1 text-[13px]">
          <p className="mb-2 text-[11px] font-medium tracking-wide text-[#9aa0aa] uppercase">Visit forms</p>
          {[
            ["Demographics", "done"],
            ["Medical history", "done"],
            ["Vital signs", "active"],
            ["ECG", "todo"],
            ["Laboratory", "todo"],
            ["Concomitant meds", "todo"],
            ["Adverse events", "query"],
          ].map(([n, s]) => (
            <div key={n} className={`flex items-center gap-2 rounded-[8px] px-3 py-2 ${s === "active" ? "bg-white font-medium shadow-[0_1px_0_#e7e7e2,0_0_0_1px_#e7e7e2]" : "text-[#5b6270]"}`}>
              <span className={`h-2 w-2 rounded-full ${s === "done" ? "bg-[#12b76a]" : s === "query" ? "bg-[#f79009]" : s === "active" ? "bg-[#4f46e5]" : "bg-[#d5d7dc]"}`} />
              {n}
            </div>
          ))}
        </div>
        <Card className="h-fit">
          <div className="flex items-center justify-between border-b border-[#efefeb] pb-4">
            <div>
              <p className="text-[16px] font-semibold">Vital signs</p>
              <p className="text-[12px] text-[#8a909b]">Form v3.2 · Collected at site 01 · Visit window 80 to 88 days</p>
            </div>
            <Badge tone="blue" dot>Data entry</Badge>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Assessment date" value="14 Nov 2026" hint="Within visit window" />
            <Field label="Position" value="Seated, 5 min rest" />
            <Field label="Systolic BP" value="132" unit="mmHg" />
            <Field label="Diastolic BP" value="84" unit="mmHg" />
            <Field label="Heart rate" value="178" unit="bpm" error="Outside expected range (40 to 140). Confirm or correct." />
            <Field label="Temperature" value="36.8" unit="°C" />
            <Field label="Weight" value="72.4" unit="kg" hint="Baseline 73.1 kg" />
            <Field label="Respiratory rate" value="16" unit="/min" />
          </div>
          <div className="mt-5 rounded-[9px] border border-dashed border-[#d8d8d3] bg-[#fafaf8] p-3 text-[12.5px] text-[#5b6270]">
            Edit check <span className="font-mono">VS-HR-02</span> runs on save. Any change after submission needs a reason and is written to the audit trail.
          </div>
        </Card>
        <div className="space-y-4">
          <Card title="Open query" action={<Badge tone="amber">Q-2291</Badge>}>
            <p className="text-[13px] leading-relaxed text-[#3b414c]">Heart rate of 178 bpm is outside the protocol range. Please confirm against the source document.</p>
            <div className="mt-4 flex items-center gap-2.5 border-t border-[#efefeb] pt-3">
              <Avatar name="Rahul Mehta" color="#0f766e" size={26} />
              <div className="text-[12px]"><p className="font-medium">Rahul Mehta</p><p className="text-[#9aa0aa]">CRA · 9 min ago</p></div>
            </div>
            <div className="mt-3 rounded-[9px] border border-[#e2e2dd] px-3 py-2.5 text-[12.5px] text-[#9aa0aa]">Reply to the monitor...</div>
          </Card>
          <Card title="Signatures" action={<ShieldCheck className="h-4 w-4 text-[#0b7a47]" />}>
            <div className="space-y-2.5 text-[12.5px]">
              <div className="flex justify-between"><span className="text-[#6b7280]">Entered by</span><span>Dr. A. Nair</span></div>
              <div className="flex justify-between"><span className="text-[#6b7280]">Verified</span><span className="text-[#9aa0aa]">Pending</span></div>
              <div className="flex justify-between"><span className="text-[#6b7280]">PI sign-off</span><span className="text-[#9aa0aa]">Pending</span></div>
            </div>
          </Card>
        </div>
      </div>
    </Shell>
  );
}

export function EdcAudit() {
  const rows = [
    ["14 Nov 2026, 10:42", "Dr. A. Nair", "Heart rate", "182", "178", "Transcription error", "edit"],
    ["14 Nov 2026, 10:38", "Dr. A. Nair", "Vital signs", "", "Created", "Initial entry", "create"],
    ["13 Nov 2026, 17:05", "R. Mehta (CRA)", "Query Q-2287", "Open", "Closed", "Source verified", "query"],
    ["13 Nov 2026, 16:51", "System", "Export", "", "SDTM v1.8", "Scheduled job", "system"],
    ["13 Nov 2026, 15:20", "S. Iyer", "Weight", "73.4", "73.1", "Re-measured at visit", "edit"],
    ["13 Nov 2026, 11:02", "Dr. K. Rao (PI)", "Week 8 casebook", "", "Signed", "Electronic signature", "sign"],
    ["12 Nov 2026, 09:47", "S. Iyer", "AE onset date", "02 Nov", "01 Nov", "Patient diary checked", "edit"],
  ];
  const tone = { edit: "blue", create: "green", query: "amber", system: "gray", sign: "violet" } as const;
  return (
    <Shell {...shell} active="Audit trail" title="Audit trail" crumbs="Compliance" actions={<Btn ghost icon={Download}>Export CSV</Btn>}>
      <div className="flex items-center gap-2 text-[13px]">
        {["All changes", "Data edits", "Queries", "Signatures", "System"].map((t, i) => (
          <span key={t} className={`rounded-full px-3.5 py-1.5 ${i === 0 ? "bg-[#0e1116] text-white" : "border border-[#e2e2dd] bg-white text-[#5b6270]"}`}>{t}</span>
        ))}
        <span className="ml-auto text-[12px] text-[#8a909b]">Showing 7 of 48,213 entries · Tamper-evident log</span>
      </div>
      <Card className="mt-4" pad={false}>
        <div className="pt-4">
          <Table
            widths="1.25fr 1.1fr 1.1fr 0.7fr 0.8fr 1.4fr 0.8fr"
            cols={["Timestamp (IST)", "User", "Item", "Old", "New", "Reason", "Type"]}
            rows={rows.map(([t, u, it, o, n, r, k]) => [
              <span key="t" className="font-mono text-[12px] text-[#5b6270]">{t}</span>,
              u,
              <span key="i" className="font-medium">{it}</span>,
              <span key="o" className="text-[#b42318] line-through decoration-1">{o}</span>,
              <span key="n" className="text-[#0b7a47]">{n}</span>,
              <span key="r" className="text-[#5b6270]">{r}</span>,
              <Badge key="k" tone={tone[k as keyof typeof tone]}>{k}</Badge>,
            ])}
          />
        </div>
      </Card>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <Card title="Changes this week" action={<span />}>
          <Bars data={[120, 180, 140, 210, 260, 90, 60]} labels={["M", "T", "W", "T", "F", "S", "S"]} color={C} h={80} highlight={4} />
        </Card>
        <Card title="Integrity check" action={<Badge tone="green" dot>Passed</Badge>}>
          <p className="text-[13px] text-[#5b6270]">Hash chain verified for all 48,213 entries. Last check 4 minutes ago.</p>
          <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[#9aa0aa]"><FlaskConical className="h-3.5 w-3.5" /> sha256 · 9f2c...e41a</p>
        </Card>
        <Card title="Retention" action={<span />}>
          <p className="text-[28px] font-semibold tracking-tight">25 yrs</p>
          <p className="text-[12.5px] text-[#5b6270]">Encrypted at rest, read-only after study lock.</p>
        </Card>
      </div>
    </Shell>
  );
}
