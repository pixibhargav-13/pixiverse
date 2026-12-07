/* CaringYard: a marketplace that connects homeowners with local gardeners and yard care pros. Sample data only. */
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  CalendarDays,
  Camera,
  Check,
  Clock,
  Droplets,
  Flower2,
  Home,
  LayoutDashboard,
  Leaf,
  MapPin,
  MessageCircle,
  Navigation,
  Plus,
  Scissors,
  Search,
  Settings,
  Shovel,
  Sprout,
  Star,
  Trees,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { Avatar, Badge, Btn, Card, Kpi, Shell, TabBar, type NavItem } from "./kit";
import { gardenPhotos } from "@/lib/photos";

const C = "#2f7d4a";
const tabs: NavItem[] = [
  { icon: Home, label: "Home" },
  { icon: CalendarDays, label: "Visits" },
  { icon: MessageCircle, label: "Chat" },
  { icon: User, label: "Profile" },
];

const photo = (src: string, w = 800) => `${src}?auto=format&fit=crop&w=${w}&q=70`;

export function CareHome() {
  const cats = [
    [Scissors, "Lawn mowing"],
    [Trees, "Hedge trimming"],
    [Sprout, "Planting"],
    [Flower2, "Garden design"],
    [Leaf, "Clean-up"],
    [Droplets, "Irrigation"],
  ] as const;
  return (
    <div className="relative h-full bg-[#f6f8f3] font-sans">
      <div className="relative h-[190px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo(gardenPhotos.lawn.src)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black/60" />
        <div className="absolute inset-x-5 top-2 flex items-center justify-between text-white">
          <div>
            <p className="text-[12px] opacity-85">Your garden</p>
            <p className="text-[19px] font-semibold tracking-tight">14 Palm Grove</p>
          </div>
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur"><Bell className="h-5 w-5" /><span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#9be37a]" /></span>
        </div>
        <div className="absolute inset-x-5 bottom-4 flex items-center gap-3 rounded-[16px] bg-white/95 p-3 shadow-lg">
          <Avatar name="Ramesh Patel" color="#c07a2c" size={40} />
          <div className="flex-1">
            <p className="text-[11px] text-[#7d8577]">Next visit · Sat, 8:00</p>
            <p className="text-[14px] font-semibold">Lawn mowing and edging</p>
          </div>
          <span className="rounded-full px-3 py-1.5 text-[12px] font-medium text-white" style={{ background: C }}>Details</span>
        </div>
      </div>

      <div className="px-5">
        <div className="mt-4 flex items-center gap-2 rounded-[14px] bg-white px-4 py-3 text-[14px] text-[#9aa0aa] shadow-[0_1px_0_#e9ece4]"><Search className="h-4 w-4" /> Search gardeners or services</div>

        <p className="mt-4 text-[15px] font-semibold">Services</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {cats.map(([I, l]) => (
            <div key={l} className="flex flex-col items-center gap-2 rounded-[16px] bg-white py-3 shadow-[0_1px_0_#e9ece4]">
              <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#e7f2e3]"><I className="h-5 w-5" style={{ color: C }} /></span>
              <span className="text-[11.5px] font-medium">{l}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between"><p className="text-[15px] font-semibold">Top rated near you</p><span className="text-[13px]" style={{ color: C }}>See all</span></div>
        <div className="mt-3 space-y-2.5">
          {[
            ["Ramesh Patel", "Lawn and hedges · 1.4 km", "4.9", "#c07a2c"],
            ["GreenLeaf Gardens", "Design and planting · 3.0 km", "4.8", "#4a8a3c"],
          ].map(([n, s, r, col]) => (
            <div key={n} className="flex items-center gap-3 rounded-[16px] bg-white p-3 shadow-[0_1px_0_#e9ece4]">
              <Avatar name={n} color={col} size={40} />
              <div className="flex-1"><p className="flex items-center gap-1 text-[14px] font-medium">{n}<BadgeCheck className="h-4 w-4" style={{ color: C }} /></p><p className="text-[12px] text-[#7d8577]">{s}</p></div>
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
  const days = [["Thu", "16"], ["Fri", "17"], ["Sat", "18"], ["Sun", "19"], ["Mon", "20"]];
  const slots = ["07:00", "08:00", "09:30", "16:00", "17:00", "18:00"];
  return (
    <div className="relative h-full bg-white font-sans">
      <div className="flex items-center justify-between px-5 pb-3">
        <ArrowLeft className="h-5 w-5" />
        <p className="text-[16px] font-semibold">Book lawn mowing</p>
        <span className="w-5" />
      </div>
      <div className="px-5">
        <div className="flex items-center gap-3 rounded-[16px] bg-[#f6f8f3] p-3.5">
          <Avatar name="Ramesh Patel" color="#c07a2c" size={50} />
          <div className="flex-1">
            <p className="text-[16px] font-semibold">Ramesh Patel</p>
            <p className="text-[12.5px] text-[#7d8577]">Lawn care · 11 yrs experience</p>
            <p className="mt-1 flex items-center gap-1 text-[12.5px]"><Star className="h-3.5 w-3.5 fill-[#f5a524] text-[#f5a524]" /> 4.9 <span className="text-[#9aa0aa]">(318 jobs)</span></p>
          </div>
        </div>

        <p className="mt-4 text-[14px] font-semibold">Lawn size</p>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-[13px]">
          {["Small", "Medium", "Large"].map((s, i) => (
            <span key={s} className="rounded-[12px] py-2.5 text-center" style={i === 1 ? { background: "#e7f2e3", color: C, boxShadow: `inset 0 0 0 1.5px ${C}`, fontWeight: 600 } : { boxShadow: "inset 0 0 0 1px #ececea" }}>{s}</span>
          ))}
        </div>

        <p className="mt-4 text-[14px] font-semibold">Choose a day</p>
        <div className="mt-2.5 grid grid-cols-5 gap-2">
          {days.map(([d, n], i) => (
            <div key={n} className={`flex flex-col items-center rounded-[14px] py-2 ${i === 2 ? "text-white" : "border border-[#ececea]"}`} style={i === 2 ? { background: C } : undefined}>
              <span className="text-[11px] opacity-80">{d}</span>
              <span className="text-[17px] font-semibold">{n}</span>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[14px] font-semibold">Start time</p>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {slots.map((s, i) => (
            <span key={s} className={`rounded-[12px] py-2 text-center text-[14px] ${i === 1 ? "font-semibold" : i === 2 ? "text-[#c3c6cc] line-through" : "border border-[#ececea]"}`} style={i === 1 ? { background: "#e7f2e3", color: C, boxShadow: `inset 0 0 0 1.5px ${C}` } : undefined}>{s}</span>
          ))}
        </div>

        <p className="mt-4 text-[14px] font-semibold">Add-ons</p>
        <div className="mt-2.5 space-y-2 text-[13.5px]">
          {[["Edging and trimming", "₹ 200", true], ["Green waste removal", "₹ 150", true], ["Fertiliser feed", "₹ 350", false]].map(([l, p, on]) => (
            <div key={l as string} className="flex items-center justify-between rounded-[12px] border border-[#ececea] px-3.5 py-2.5">
              <span className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-[6px]" style={on ? { background: C } : { boxShadow: "inset 0 0 0 1.5px #c9cdc4" }}>{on && <Check className="h-3.5 w-3.5 text-white" />}</span>
                {l}
              </span>
              <span className="text-[#7d8577]">{p}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-7">
        <span className="flex items-center justify-between rounded-[16px] px-5 py-4 text-[15px] font-semibold text-white" style={{ background: C }}><span>Sat 18, 08:00</span><span>Confirm · ₹ 1,150</span></span>
      </div>
    </div>
  );
}

/** After the visit: before and after photos from the gardener, then a rating. */
export function CareReview() {
  return (
    <div className="relative h-full bg-white font-sans">
      <div className="flex items-center justify-between px-5 pb-3">
        <ArrowLeft className="h-5 w-5" />
        <p className="text-[16px] font-semibold">Visit complete</p>
        <span className="w-5" />
      </div>
      <div className="px-5">
        <Badge tone="green" dot>Finished at 10:12 · 2 h 10 min</Badge>
        <p className="mt-3 text-[13px] text-[#7d8577]">Ramesh uploaded 2 photos from your garden</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            [gardenPhotos.overgrown.src, "Before"],
            [gardenPhotos.lawn.src, "After"],
          ].map(([src, label]) => (
            <div key={label} className="relative h-[150px] overflow-hidden rounded-[14px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo(src, 400)} alt="" className="h-full w-full object-cover" />
              <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10.5px] text-white"><Camera className="h-3 w-3" />{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-2 rounded-[16px] bg-[#f6f8f3] p-4 text-[13px]">
          {["Lawn mowed and edged", "Hedges along the gate trimmed", "Green waste taken away"].map((t) => (
            <p key={t} className="flex items-center gap-2"><Check className="h-4 w-4" style={{ color: C }} />{t}</p>
          ))}
        </div>

        <p className="mt-5 text-center text-[15px] font-semibold">How did Ramesh do?</p>
        <div className="mt-3 flex justify-center gap-2">
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-8 w-8 fill-[#f5a524] text-[#f5a524]" />)}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-[12px]">
          {["On time", "Tidy finish", "Friendly"].map((t, i) => (
            <span key={t} className="rounded-full px-3 py-1.5" style={i < 2 ? { background: "#e7f2e3", color: C } : { boxShadow: "inset 0 0 0 1px #ececea" }}>{t}</span>
          ))}
        </div>
        <div className="mt-4 rounded-[14px] border border-[#ececea] px-4 py-3 text-[13px] text-[#7d8577]">Lovely work, the lawn looks great. Same time next fortnight?</div>
      </div>
      <div className="absolute inset-x-5 bottom-7 grid grid-cols-[1fr_auto] gap-2">
        <span className="flex items-center justify-center rounded-[16px] py-4 text-[15px] font-semibold text-white" style={{ background: C }}>Submit review</span>
        <span className="flex items-center justify-center rounded-[16px] px-4 text-[13px] font-medium" style={{ boxShadow: `inset 0 0 0 1.5px ${C}`, color: C }}>Rebook</span>
      </div>
    </div>
  );
}

const adminNav: NavItem[] = [
  { icon: LayoutDashboard, label: "Today" },
  { icon: CalendarDays, label: "Schedule" },
  { icon: Users, label: "Gardeners", count: "48" },
  { icon: Home, label: "Customers" },
  { icon: Shovel, label: "Services" },
  { icon: Wallet, label: "Payouts" },
  { icon: Settings, label: "Settings" },
];

/** Operations view for the CaringYard team: today's jobs on a route map, crews and exceptions. */
export function CareAdmin() {
  const jobs = [
    { t: "08:00", s: "Lawn mowing", a: "14 Palm Grove", g: "Ramesh P.", st: "done" },
    { t: "09:30", s: "Hedge trimming", a: "Sector 21, Plot 7", g: "Ramesh P.", st: "live" },
    { t: "10:00", s: "Garden design visit", a: "Kudasan, B-402", g: "GreenLeaf", st: "live" },
    { t: "11:30", s: "Seasonal clean-up", a: "Sargasan, 12", g: "Imran S.", st: "next" },
    { t: "16:00", s: "Drip irrigation fit", a: "Raysan, 3", g: "Jaydeep M.", st: "next" },
  ];
  const pins = [
    [22, 30, "done"],
    [38, 52, "live"],
    [60, 34, "live"],
    [72, 64, "next"],
    [48, 76, "next"],
  ] as const;
  const tone = { done: "#9aa0aa", live: C, next: "#c07a2c" } as const;
  return (
    <Shell brand="CaringYard" color={C} nav={adminNav} active="Today" title="Today's garden jobs" crumbs="Gandhinagar and Ahmedabad" user="Ritika Desai" role="Operations" actions={<Btn color={C} icon={Plus}>New job</Btn>}>
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Jobs today" value="86" delta="12%" color={C} data={[60, 64, 70, 72, 78, 80, 86]} />
        <Kpi label="Gardeners out" value="31 / 48" color={C} data={[22, 25, 27, 26, 29, 30, 31]} />
        <Kpi label="Average rating" value="4.87" delta="0.03" color="#f5a524" data={[4.7, 4.74, 4.78, 4.8, 4.83, 4.85, 4.87]} />
        <Kpi label="Repeat customers" value="68%" delta="4%" color="#0b7a47" data={[55, 58, 60, 62, 64, 66, 68]} />
      </div>
      <div className="mt-4 grid grid-cols-[1fr_330px] gap-4">
        <Card title="Live route map" action={<span className="flex items-center gap-1 text-[12px] font-medium" style={{ color: C }}><Navigation className="h-3.5 w-3.5" />Optimise routes</span>} pad={false}>
          <div className="relative h-[330px] overflow-hidden rounded-b-[14px] bg-[#e9efe4]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path d="M0 40 C 20 35, 30 60, 50 55 S 80 30, 100 45" stroke="#fff" strokeWidth="3" fill="none" />
              <path d="M30 0 C 35 30, 25 60, 40 100" stroke="#fff" strokeWidth="2.4" fill="none" />
              <path d="M70 0 C 65 30, 80 70, 72 100" stroke="#fff" strokeWidth="2" fill="none" />
              <path d="M22 30 L38 52 L60 34 L72 64 L48 76" stroke={C} strokeWidth="0.8" strokeDasharray="2 1.5" fill="none" />
            </svg>
            <div className="absolute top-[12%] left-[44%] h-16 w-24 rounded-[40%] bg-[#cfe3c5]" />
            <div className="absolute top-[66%] left-[12%] h-14 w-20 rounded-[45%] bg-[#cfe3c5]" />
            {pins.map(([x, y, st], i) => (
              <span key={i} className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[11px] font-semibold text-white shadow" style={{ left: `${x}%`, top: `${y}%`, background: tone[st] }}>{i + 1}</span>
            ))}
          </div>
        </Card>
        <Card title="Today" action={<Badge tone="green">5 jobs</Badge>}>
          <div className="space-y-2.5 text-[12.5px]">
            {jobs.map((j, i) => (
              <div key={j.t} className="flex items-center gap-3 rounded-[10px] border border-[#efefeb] p-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white" style={{ background: tone[j.st as keyof typeof tone] }}>{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{j.s}</p>
                  <p className="flex items-center gap-1 truncate text-[11.5px] text-[#5b6270]"><MapPin className="h-3 w-3" />{j.a} · {j.g}</p>
                </div>
                <span className="flex items-center gap-1 text-[11.5px] text-[#5b6270]"><Clock className="h-3 w-3" />{j.t}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Shell>
  );
}
