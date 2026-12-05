import {
  Activity,
  ArrowLeft,
  BadgeCheck,
  Bell,
  CalendarDays,
  ClipboardList,
  HeartHandshake,
  HeartPulse,
  Home,
  LayoutDashboard,
  MessageCircle,
  Plus,
  Search,
  Settings,
  Star,
  Stethoscope,
  TestTube,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { Avatar, Badge, Btn, Card, Kpi, Shell, TabBar, type NavItem } from "./kit";

const C = "#6d3fd1";
const tabs: NavItem[] = [
  { icon: Home, label: "Home" },
  { icon: CalendarDays, label: "Bookings" },
  { icon: MessageCircle, label: "Chat" },
  { icon: User, label: "Profile" },
];

export function CareHome() {
  const cats = [
    [Stethoscope, "Nursing"],
    [Activity, "Physio"],
    [HeartHandshake, "Elder care"],
    [HeartPulse, "Doctor visit"],
    [TestTube, "Lab tests"],
    [Users, "Companion"],
  ] as const;
  return (
    <div className="relative h-full bg-[#faf8fd] font-sans">
      <div className="px-5 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] text-[#8a909b]">Caring for</p>
            <p className="text-[20px] font-semibold tracking-tight">Mom, Kamala (72)</p>
          </div>
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"><Bell className="h-5 w-5" /><span className="absolute top-2 right-2.5 h-2 w-2 rounded-full" style={{ background: C }} /></span>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-[14px] bg-white px-4 py-3 text-[14px] text-[#9aa0aa] shadow-[0_1px_0_#eee]"><Search className="h-4 w-4" /> Search services or caregivers</div>

        <div className="mt-4 rounded-[20px] p-4 text-white" style={{ background: C }}>
          <div className="flex items-center justify-between text-[12px] opacity-85"><span>Next visit</span><span>Tomorrow, 10:00</span></div>
          <div className="mt-3 flex items-center gap-3">
            <Avatar name="Anita Joseph" color="#9b7be6" size={44} />
            <div className="flex-1">
              <p className="text-[16px] font-semibold">Anita Joseph, RN</p>
              <p className="text-[12px] opacity-85">Home nursing · 2 hours</p>
            </div>
            <span className="rounded-full bg-white/20 px-3 py-1.5 text-[12px]">Track</span>
          </div>
        </div>

        <p className="mt-5 text-[15px] font-semibold">Services</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {cats.map(([I, l]) => (
            <div key={l} className="flex flex-col items-center gap-2 rounded-[16px] bg-white py-3.5 shadow-[0_1px_0_#eee]">
              <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#f1eafd]"><I className="h-5 w-5" style={{ color: C }} /></span>
              <span className="text-[12px] font-medium">{l}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between"><p className="text-[15px] font-semibold">Top rated nearby</p><span className="text-[13px]" style={{ color: C }}>See all</span></div>
        <div className="mt-3 space-y-2.5">
          {[
            ["Dr. Vivek Shah", "Physiotherapist · 3.2 km", "4.9", "#e08a3c"],
            ["Meera Pillai", "Elder companion · 1.8 km", "5.0", "#3c8ae0"],
          ].map(([n, s, r, col]) => (
            <div key={n} className="flex items-center gap-3 rounded-[16px] bg-white p-3 shadow-[0_1px_0_#eee]">
              <Avatar name={n.replace("Dr. ", "")} color={col} size={42} />
              <div className="flex-1"><p className="flex items-center gap-1 text-[14px] font-medium">{n}<BadgeCheck className="h-4 w-4" style={{ color: C }} /></p><p className="text-[12px] text-[#8a909b]">{s}</p></div>
              <span className="flex items-center gap-1 text-[13px] font-medium"><Star className="h-3.5 w-3.5 fill-[#f5a524] text-[#f5a524]" />{r}</span>
            </div>
          ))}
        </div>
      </div>
      <TabBar items={tabs} active="Home" color={C} />
    </div>
  );
}

export function CareBooking() {
  const days = [["Mon", "16"], ["Tue", "17"], ["Wed", "18"], ["Thu", "19"], ["Fri", "20"]];
  const slots = ["08:00", "09:30", "11:00", "14:00", "16:30", "18:00"];
  return (
    <div className="relative h-full bg-white font-sans">
      <div className="flex items-center justify-between px-5 pb-3">
        <ArrowLeft className="h-5 w-5" />
        <p className="text-[16px] font-semibold">Book physiotherapy</p>
        <span className="w-5" />
      </div>
      <div className="px-5">
        <div className="flex items-center gap-3 rounded-[16px] bg-[#faf8fd] p-3.5">
          <Avatar name="Vivek Shah" color="#e08a3c" size={52} />
          <div className="flex-1">
            <p className="text-[16px] font-semibold">Dr. Vivek Shah</p>
            <p className="text-[12.5px] text-[#8a909b]">BPT, MPT · 9 yrs experience</p>
            <p className="mt-1 flex items-center gap-1 text-[12.5px]"><Star className="h-3.5 w-3.5 fill-[#f5a524] text-[#f5a524]" /> 4.9 <span className="text-[#9aa0aa]">(212 visits)</span></p>
          </div>
        </div>

        <p className="mt-5 text-[14px] font-semibold">Choose a day</p>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {days.map(([d, n], i) => (
            <div key={n} className={`flex flex-col items-center rounded-[14px] py-2.5 ${i === 1 ? "text-white" : "border border-[#ececea]"}`} style={i === 1 ? { background: C } : undefined}>
              <span className="text-[11px] opacity-80">{d}</span>
              <span className="text-[18px] font-semibold">{n}</span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-[14px] font-semibold">Available times</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {slots.map((s, i) => (
            <span key={s} className={`rounded-[12px] py-2.5 text-center text-[14px] ${i === 3 ? "font-semibold" : i === 1 ? "text-[#c3c6cc] line-through" : "border border-[#ececea]"}`} style={i === 3 ? { background: "#f1eafd", color: C, boxShadow: `inset 0 0 0 1.5px ${C}` } : undefined}>{s}</span>
          ))}
        </div>

        <p className="mt-5 text-[14px] font-semibold">Visit details</p>
        <div className="mt-3 space-y-2 rounded-[16px] border border-[#ececea] p-4 text-[13.5px]">
          <div className="flex justify-between"><span className="text-[#8a909b]">Patient</span><span>Kamala Iyer</span></div>
          <div className="flex justify-between"><span className="text-[#8a909b]">Address</span><span>Sector 7, Gandhinagar</span></div>
          <div className="flex justify-between"><span className="text-[#8a909b]">Session</span><span>45 min, knee rehab</span></div>
          <div className="flex justify-between border-t border-[#f0f0ee] pt-2 font-semibold"><span>Total</span><span>₹ 900</span></div>
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-8">
        <span className="flex items-center justify-center gap-2 rounded-[16px] py-4 text-[15px] font-semibold text-white" style={{ background: C }}>Confirm Tue 17, 14:00</span>
      </div>
    </div>
  );
}

const adminNav: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: CalendarDays, label: "Schedule" },
  { icon: Users, label: "Caregivers", count: "64" },
  { icon: User, label: "Families" },
  { icon: ClipboardList, label: "Care plans" },
  { icon: Wallet, label: "Payouts" },
  { icon: Settings, label: "Settings" },
];

export function CareAdmin() {
  const hours = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"];
  const cols = ["Mon 16", "Tue 17", "Wed 18", "Thu 19", "Fri 20"];
  const events = [
    { d: 0, s: 0, l: 1, t: "Home nursing", p: "K. Iyer", c: "#6d3fd1" },
    { d: 0, s: 3, l: 1, t: "Physio", p: "R. Desai", c: "#e08a3c" },
    { d: 1, s: 1, l: 1.5, t: "Elder care", p: "M. Bhatt", c: "#3c8ae0" },
    { d: 1, s: 3, l: 1, t: "Physio", p: "K. Iyer", c: "#e08a3c" },
    { d: 2, s: 0, l: 2, t: "Night nursing", p: "S. Khan", c: "#6d3fd1" },
    { d: 2, s: 4, l: 1, t: "Lab visit", p: "A. Rao", c: "#0f8a6b" },
    { d: 3, s: 2, l: 1, t: "Doctor visit", p: "P. Nair", c: "#d64545" },
    { d: 4, s: 1, l: 1, t: "Companion", p: "J. Shah", c: "#3c8ae0" },
    { d: 4, s: 3, l: 1.5, t: "Home nursing", p: "V. Gupta", c: "#6d3fd1" },
  ];
  return (
    <Shell brand="CaringYard" color={C} nav={adminNav} active="Dashboard" title="Care operations" crumbs="Gandhinagar region" user="Ritika Desai" role="Care coordinator" actions={<Btn color={C} icon={Plus}>New booking</Btn>}>
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Visits this week" value="312" delta="9%" color={C} data={[200, 230, 220, 260, 280, 290, 312]} />
        <Kpi label="Caregivers on duty" value="41 / 64" color={C} data={[30, 34, 38, 36, 40, 39, 41]} />
        <Kpi label="Average rating" value="4.86" delta="0.04" color="#f5a524" data={[4.7, 4.72, 4.78, 4.8, 4.83, 4.85, 4.86]} />
        <Kpi label="On-time arrivals" value="96.4%" delta="1.8%" color="#0b7a47" data={[90, 92, 93, 94, 95, 96, 96.4]} />
      </div>
      <div className="mt-4 grid grid-cols-[1fr_280px] gap-4">
        <Card title="This week's schedule" action={<span className="text-[12px] font-medium" style={{ color: C }}>Open calendar</span>}>
          <div className="grid grid-cols-[52px_repeat(5,1fr)] text-[11.5px]">
            <span />
            {cols.map((c) => <span key={c} className="pb-2 text-center font-medium text-[#5b6270]">{c}</span>)}
            <div className="relative col-span-6 grid grid-cols-[52px_repeat(5,1fr)]" style={{ height: 300 }}>
              <div className="flex flex-col justify-between text-[10.5px] text-[#9aa0aa]">{hours.map((h) => <span key={h}>{h}</span>)}</div>
              {cols.map((c, d) => (
                <div key={c} className="relative border-l border-[#f0f0ee]">
                  {events.filter((e) => e.d === d).map((e) => (
                    <div key={e.t + e.s} className="absolute inset-x-1 rounded-[7px] p-1.5" style={{ top: e.s * 52 + 4, height: e.l * 52 - 6, background: `${e.c}1a`, borderLeft: `3px solid ${e.c}` }}>
                      <p className="truncate text-[11px] font-semibold" style={{ color: e.c }}>{e.t}</p>
                      <p className="truncate text-[10.5px] text-[#5b6270]">{e.p}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card title="Needs attention" action={<Badge tone="amber">3</Badge>}>
          <div className="space-y-3 text-[12.5px]">
            {[
              ["Caregiver running late", "Anita J. · ETA 12 min", "amber"],
              ["Care plan review due", "K. Iyer · knee rehab", "blue"],
              ["Unassigned request", "Night nursing · Fri", "red"],
            ].map(([t, s, tone]) => (
              <div key={t} className="rounded-[10px] border border-[#efefeb] p-3">
                <Badge tone={tone as "amber"} dot>{t}</Badge>
                <p className="mt-1.5 text-[#5b6270]">{s}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Shell>
  );
}
