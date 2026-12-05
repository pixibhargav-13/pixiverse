import {
  ArrowLeft,
  BarChart3,
  Bell,
  Car,
  Check,
  ChevronRight,
  Clock,
  Dog,
  EyeOff,
  Home,
  Key,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Phone,
  Plus,
  QrCode,
  ScanLine,
  Send,
  Settings,
  Shield,
  ShieldCheck,
  Tag,
  User,
  Users,
} from "lucide-react";
import { Avatar, Badge, Btn, Card, Kpi, LineChart, Shell, TabBar, Table, type NavItem } from "./kit";

const C = "#0f8a6b";

/* ---------- v1: Java / AWS ---------- */

const adminNav: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: QrCode, label: "Tags", count: "12.4k" },
  { icon: ScanLine, label: "Scans" },
  { icon: Users, label: "Owners" },
  { icon: Bell, label: "Alerts", count: "6" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

export function TagV1Admin() {
  return (
    <Shell brand="SecureTag" color={C} nav={adminNav} active="Dashboard" title="Operations dashboard" crumbs="Admin console" user="Ops Team" role="Super admin" actions={<Btn color={C} icon={Plus}>Issue tag batch</Btn>}>
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Active tags" value="12,480" delta="6.2%" color={C} data={[8, 9, 9.5, 10, 10.8, 11.4, 12, 12.4]} />
        <Kpi label="Scans this month" value="3,912" delta="14%" color={C} data={[2, 3, 2.6, 3.1, 3.4, 3.2, 3.6, 3.9]} />
        <Kpi label="Items in lost mode" value="86" delta="-11" up={false} color="#d97706" data={[110, 104, 99, 97, 95, 92, 88, 86]} />
        <Kpi label="Median owner reply" value="4m 10s" delta="22s" color={C} data={[9, 8, 7, 6.5, 6, 5, 4.6, 4.2]} />
      </div>
      <div className="mt-4 grid grid-cols-[1.6fr_1fr] gap-4">
        <Card title="Scans per day">
          <LineChart color={C} w={640} h={200} data={[92, 110, 104, 131, 120, 148, 139, 160, 152, 171, 165, 188, 176, 204]} labels={["1 Nov", "4 Nov", "7 Nov", "10 Nov", "14 Nov"]} />
        </Card>
        <Card title="Scans by item type" action={<span />}>
          <div className="space-y-3">
            {[
              [Car, "Vehicles", 1480, 38],
              [Key, "Keys and bags", 1050, 27],
              [Dog, "Pets", 812, 21],
              [User, "ID and medical", 570, 14],
            ].map(([Icon, n, v, p]) => {
              const I = Icon as typeof Car;
              return (
                <div key={n as string} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#e2f5ef]"><I className="h-4 w-4" style={{ color: C }} /></span>
                  <div className="flex-1">
                    <div className="flex justify-between text-[13px]"><span>{n as string}</span><span className="font-medium">{(v as number).toLocaleString("en-IN")}</span></div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-[#f0f0ee]"><div className="h-full rounded-full" style={{ width: `${p}%`, background: C }} /></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
      <Card title="Latest scans" className="mt-4" pad={false} action={<span className="text-[12px] font-medium" style={{ color: C }}>View all</span>}>
        <div className="pt-3">
          <Table
            widths="1fr 1fr 1.2fr 1.3fr 0.9fr"
            cols={["Tag", "Item", "Location", "Outcome", "Time"]}
            rows={[
              [<span key="1" className="font-mono">ST-7F2K-91</span>, "Car", "Gandhinagar, GJ", <Badge key="a" tone="green" dot>Owner reached</Badge>, "Just now"],
              [<span key="2" className="font-mono">ST-3QX8-14</span>, "Pet collar", "Ahmedabad, GJ", <Badge key="b" tone="amber" dot>Lost mode alert</Badge>, "6 min ago"],
              [<span key="3" className="font-mono">ST-9LM2-07</span>, "Backpack", "Pune, MH", <Badge key="c" tone="blue" dot>Message sent</Badge>, "18 min ago"],
            ]}
          />
        </div>
      </Card>
    </Shell>
  );
}

export function TagV1Scan() {
  return (
    <div className="relative h-full bg-[#f6f7f5] px-5 font-sans">
      <div className="flex items-center justify-between py-3">
        <span className="flex items-center gap-2 text-[15px] font-semibold"><span className="flex h-7 w-7 items-center justify-center rounded-[8px] text-white" style={{ background: C }}><Shield className="h-4 w-4" /></span>SecureTag</span>
        <span className="font-mono text-[11px] text-[#9aa0aa]">ST-3QX8-14</span>
      </div>
      <div className="mt-2 overflow-hidden rounded-[20px] bg-white shadow-[0_1px_0_#eee]">
        <div className="relative flex h-[190px] items-end bg-gradient-to-br from-[#f2e3cf] to-[#e5cfb3] p-4">
          <Dog className="absolute top-8 left-1/2 h-24 w-24 -translate-x-1/2 text-[#a7825b]" strokeWidth={1.2} />
          <Badge tone="red" dot>Marked as lost</Badge>
        </div>
        <div className="p-5">
          <p className="text-[22px] font-semibold tracking-tight">Hi, I am Bruno.</p>
          <p className="mt-1 text-[14px] leading-relaxed text-[#5b6270]">I am a friendly beagle and my family is looking for me. Please help me get home.</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[12px]">
            <div className="rounded-[10px] bg-[#f6f7f5] p-3"><p className="text-[#9aa0aa]">Allergies</p><p className="mt-0.5 font-medium">Chicken</p></div>
            <div className="rounded-[10px] bg-[#f6f7f5] p-3"><p className="text-[#9aa0aa]">Reward</p><p className="mt-0.5 font-medium">Offered</p></div>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        <span className="flex items-center justify-center gap-2 rounded-[14px] py-3.5 text-[15px] font-medium text-white" style={{ background: C }}><Phone className="h-4 w-4" /> Call the owner</span>
        <span className="flex items-center justify-center gap-2 rounded-[14px] border border-[#e2e2dd] bg-white py-3.5 text-[15px] font-medium"><MessageCircle className="h-4 w-4" /> Send a message</span>
        <span className="flex items-center justify-center gap-2 rounded-[14px] border border-[#e2e2dd] bg-white py-3.5 text-[15px] font-medium"><MapPin className="h-4 w-4" /> Share my location</span>
      </div>
      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#8a909b]"><Lock className="h-3.5 w-3.5" /> Calls are masked. The owner&apos;s number stays private.</p>
    </div>
  );
}

const ownerTabs: NavItem[] = [
  { icon: Home, label: "Home" },
  { icon: Tag, label: "My tags" },
  { icon: Bell, label: "Alerts" },
  { icon: User, label: "Profile" },
];

export function TagV1Owner() {
  const tags = [
    { i: Car, n: "Hyundai Creta", s: "GJ 18 AB 4821", lost: false, scans: 14 },
    { i: Dog, n: "Bruno", s: "Pet collar", lost: true, scans: 3 },
    { i: Key, n: "House keys", s: "Key ring", lost: false, scans: 0 },
    { i: User, n: "Aarav's school bag", s: "Backpack", lost: false, scans: 1 },
  ];
  return (
    <div className="relative h-full bg-[#f6f7f5] font-sans">
      <div className="px-5 pt-3">
        <p className="text-[13px] text-[#8a909b]">Good evening,</p>
        <div className="flex items-center justify-between">
          <p className="text-[24px] font-semibold tracking-tight">Neha</p>
          <Avatar name="Neha Patel" color={C} size={38} />
        </div>
        <div className="mt-4 rounded-[18px] p-4 text-white" style={{ background: C }}>
          <p className="text-[12px] opacity-80">Protected items</p>
          <p className="text-[30px] font-semibold">4 tags</p>
          <div className="mt-3 flex gap-2 text-[11.5px]">
            <span className="rounded-full bg-white/20 px-2.5 py-1">18 scans this year</span>
            <span className="rounded-full bg-white/20 px-2.5 py-1">1 in lost mode</span>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <p className="text-[15px] font-semibold">My tags</p>
          <span className="flex items-center gap-1 text-[13px] font-medium" style={{ color: C }}><Plus className="h-4 w-4" /> Activate</span>
        </div>
        <div className="mt-3 space-y-2.5">
          {tags.map(({ i: I, n, s, lost, scans }) => (
            <div key={n} className="flex items-center gap-3 rounded-[16px] bg-white p-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#f0f4f2]"><I className="h-5 w-5" style={{ color: C }} /></span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14.5px] font-medium">{n}</p>
                <p className="text-[12px] text-[#8a909b]">{s} · {scans} scans</p>
              </div>
              {lost ? <Badge tone="red" dot>Lost</Badge> : (
                <span className="flex h-[26px] w-[44px] items-center rounded-full p-[3px]" style={{ background: C }}><span className="ml-auto h-5 w-5 rounded-full bg-white" /></span>
              )}
            </div>
          ))}
        </div>
      </div>
      <TabBar items={ownerTabs} active="Home" color={C} />
    </div>
  );
}

/* ---------- v2: Next.js / Supabase ---------- */

export function TagV2Alert() {
  return (
    <div className="relative h-full bg-white font-sans">
      <div className="px-5 pt-2">
        <div className="flex items-center gap-3 rounded-[18px] bg-[#f3f4f1] p-3 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] text-white" style={{ background: C }}><Shield className="h-4.5 w-4.5" /></span>
          <div className="min-w-0 flex-1 text-[12.5px]">
            <p className="flex justify-between font-semibold">SecureTag <span className="font-normal text-[#9aa0aa]">now</span></p>
            <p className="truncate text-[#5b6270]">Someone scanned your Creta tag</p>
          </div>
        </div>
      </div>
      <div className="mt-5 px-5">
        <p className="text-[12px] font-medium tracking-wide text-[#9aa0aa] uppercase">Contact request</p>
        <p className="mt-1 text-[24px] leading-tight font-semibold tracking-tight">Your car is blocking a gate</p>
        <div className="mt-4 overflow-hidden rounded-[18px] border border-[#ececea]">
          <div className="relative h-[170px] bg-[#e9efe9]">
            <svg viewBox="0 0 350 170" className="absolute inset-0 h-full w-full">
              <path d="M0 120 L350 70" stroke="#fff" strokeWidth="18" />
              <path d="M120 0 L170 170" stroke="#fff" strokeWidth="14" />
              <path d="M240 0 L260 170" stroke="#fff" strokeWidth="10" />
              <rect x="20" y="10" width="80" height="60" rx="6" fill="#dbe5db" />
              <rect x="190" y="110" width="50" height="50" rx="6" fill="#dbe5db" />
            </svg>
            <span className="absolute top-[78px] left-[150px] flex h-9 w-9 items-center justify-center rounded-full border-4 border-white text-white shadow" style={{ background: C }}><Car className="h-4 w-4" /></span>
          </div>
          <div className="flex items-center gap-2 px-4 py-3 text-[12.5px] text-[#5b6270]"><MapPin className="h-3.5 w-3.5" /> Sector 21, Gandhinagar · 120 m from you</div>
        </div>
        <div className="mt-4 rounded-[16px] bg-[#f6f7f5] p-4">
          <p className="text-[12px] text-[#9aa0aa]">Message from the person who scanned</p>
          <p className="mt-1 text-[14.5px] leading-relaxed">&ldquo;Hi, your car is parked in front of our society gate and an ambulance needs to get in. Could you move it?&rdquo;</p>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-[12px] border border-[#ececea] px-3.5 py-3 text-[12.5px] text-[#5b6270]">
          <EyeOff className="h-4 w-4" /> They cannot see your name or number until you accept.
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-8 grid grid-cols-2 gap-3">
        <span className="rounded-[14px] border border-[#e2e2dd] py-3.5 text-center text-[15px] font-medium">Decline</span>
        <span className="rounded-[14px] py-3.5 text-center text-[15px] font-medium text-white" style={{ background: "#0e1116" }}>Accept and reply</span>
      </div>
    </div>
  );
}

export function TagV2Chat() {
  const msgs = [
    { me: false, t: "Hi, your car is parked in front of our society gate. An ambulance needs to get in." },
    { me: true, t: "So sorry! Coming down right now, 2 minutes." },
    { me: false, t: "Thank you, really appreciate it." },
    { me: true, t: "Moved it. Hope everything is okay." },
  ];
  return (
    <div className="relative flex h-full flex-col bg-[#f6f7f5] font-sans">
      <div className="flex items-center gap-3 border-b border-[#ececea] bg-white px-4 pb-3">
        <ArrowLeft className="h-5 w-5" />
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e2f5ef]"><User className="h-4 w-4" style={{ color: C }} /></span>
        <div className="flex-1">
          <p className="text-[15px] font-semibold">Anonymous scanner</p>
          <p className="flex items-center gap-1 text-[11.5px]" style={{ color: C }}><span className="h-1.5 w-1.5 rounded-full" style={{ background: C }} /> Live · Creta tag</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0f0ee]"><Phone className="h-4 w-4" /></span>
        <MoreHorizontal className="h-5 w-5 text-[#9aa0aa]" />
      </div>
      <div className="mx-4 mt-3 flex items-center gap-2 rounded-[12px] bg-[#fff3dc] px-3 py-2.5 text-[12px] text-[#9a5b00]">
        <Clock className="h-3.5 w-3.5" /> Chat closes automatically in 28 min
      </div>
      <div className="flex-1 space-y-3 px-4 pt-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.me ? "justify-end" : ""}`}>
            <p className={`max-w-[78%] rounded-[18px] px-4 py-2.5 text-[14px] leading-snug ${m.me ? "rounded-br-[6px] text-white" : "rounded-bl-[6px] bg-white"}`} style={m.me ? { background: C } : undefined}>{m.t}</p>
          </div>
        ))}
        <div className="flex justify-end">
          <div className="w-[78%] overflow-hidden rounded-[18px] rounded-br-[6px] bg-white">
            <div className="flex h-[90px] items-center justify-center bg-[#e9efe9]"><MapPin className="h-6 w-6" style={{ color: C }} /></div>
            <p className="px-3.5 py-2 text-[12px] text-[#5b6270]">Live location shared for 15 min</p>
          </div>
        </div>
        <p className="flex items-center justify-center gap-1 text-[11px] text-[#9aa0aa]"><Check className="h-3 w-3" /> Seen 9:44</p>
      </div>
      <div className="flex items-center gap-2 border-t border-[#ececea] bg-white px-4 pt-3 pb-8">
        <span className="flex-1 rounded-full bg-[#f3f4f1] px-4 py-3 text-[14px] text-[#9aa0aa]">Message</span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full text-white" style={{ background: C }}><Send className="h-4 w-4" /></span>
      </div>
    </div>
  );
}

const webNav: NavItem[] = [
  { icon: Home, label: "Overview" },
  { icon: Tag, label: "My tags", count: "4" },
  { icon: ScanLine, label: "Scan history" },
  { icon: ShieldCheck, label: "Privacy" },
  { icon: Settings, label: "Settings" },
];

export function TagV2Web() {
  const tags = [
    { i: Car, n: "Hyundai Creta", s: "Vehicle", scans: 14, status: "Active" },
    { i: Dog, n: "Bruno", s: "Pet collar", scans: 3, status: "Lost mode" },
    { i: Key, n: "House keys", s: "Key ring", scans: 0, status: "Active" },
  ];
  return (
    <Shell brand="SecureTag" color={C} nav={webNav} active="Overview" title="Overview" user="Neha Patel" role="Personal plan" actions={<Btn color={C} icon={Plus}>Activate a tag</Btn>}>
      <div className="grid grid-cols-3 gap-4">
        {tags.map(({ i: I, n, s, scans, status }) => (
          <Card key={n}>
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#e2f5ef]"><I className="h-5 w-5" style={{ color: C }} /></span>
              <Badge tone={status === "Active" ? "green" : "red"} dot>{status}</Badge>
            </div>
            <p className="mt-4 text-[16px] font-semibold">{n}</p>
            <p className="text-[12.5px] text-[#8a909b]">{s} · {scans} scans</p>
            <div className="mt-4 flex items-center justify-between border-t border-[#efefeb] pt-3 text-[12.5px]">
              <span className="text-[#5b6270]">Contact by chat, call</span>
              <ChevronRight className="h-4 w-4 text-[#9aa0aa]" />
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-[1.4fr_1fr] gap-4">
        <Card title="Scan history" action={<span className="text-[12px] text-[#8a909b]">Last 30 days</span>}>
          <div className="space-y-0">
            {[
              ["Creta", "Car blocking a gate", "Accepted · chat closed", "green", "Today, 9:41"],
              ["Bruno", "Found your pet", "Accepted · location shared", "green", "Tue, 18:12"],
              ["Creta", "Lights left on", "Declined", "gray", "Sun, 21:05"],
              ["Creta", "Parking query", "Expired", "gray", "2 Nov, 11:30"],
            ].map(([t, r, o, tone, when]) => (
              <div key={when} className="flex items-center gap-3 border-b border-[#f3f3f0] py-3 last:border-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f4f1]"><ScanLine className="h-4 w-4 text-[#5b6270]" /></span>
                <div className="min-w-0 flex-1 text-[13px]"><p className="font-medium">{r}</p><p className="text-[12px] text-[#8a909b]">{t} · {when}</p></div>
                <Badge tone={tone as "green" | "gray"}>{o}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Privacy controls" action={<Lock className="h-4 w-4 text-[#9aa0aa]" />}>
          <div className="space-y-4 text-[13px]">
            {[
              ["Ask before sharing anything", true],
              ["Allow masked calls", true],
              ["Share live location on accept", false],
              ["Show emergency contact", true],
            ].map(([l, on]) => (
              <div key={l as string} className="flex items-center justify-between">
                <span>{l as string}</span>
                <span className="flex h-[22px] w-[38px] items-center rounded-full p-[3px]" style={{ background: on ? C : "#d9dbdf" }}>
                  <span className={`h-4 w-4 rounded-full bg-white ${on ? "ml-auto" : ""}`} />
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-[10px] bg-[#f6f7f5] p-3 text-[12px] text-[#5b6270]">Realtime alerts via Supabase. Messages are deleted 24 hours after a chat closes.</div>
        </Card>
      </div>
    </Shell>
  );
}
