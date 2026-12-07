import { useId, type ReactNode } from "react";
import type { Article, CoverArt } from "@/lib/insights";
import { cn } from "@/lib/utils";

/* Illustrated article covers, drawn in SVG so they stay sharp at any size and match the site palette.
   The art sits in a 1600x900 frame with the key content inside y 150-760, so it survives a 21:9 crop. */

const NAVY = "#0e0f24";
const MUTED = "#6b6f86";
const LINE = "#e2e3ee";
const SANS = { fontFamily: "var(--font-sans)" };
const MONO = { fontFamily: "var(--font-mono)" };
const PIXEL = { fontFamily: "var(--font-pixel)" };

const themes: Record<CoverArt, { bg: string; dot: string; accent: string }> = {
  checklist: { bg: "#eef0fb", dot: "#d5d8f2", accent: "#4f46e5" },
  audit: { bg: "#e8f3f0", dot: "#cbe3dc", accent: "#0f8a7a" },
  consent: { bg: "#eeeefb", dot: "#d6d6f2", accent: "#4f46e5" },
  warehouse: { bg: "#f6f1e7", dot: "#e8dcc4", accent: "#d9771a" },
};

/** 3x3 pixel pattern per category, in the spirit of the PIX / IVE / RSE logo cells. */
const patterns: Record<string, number[]> = {
  "Buying guide": [1, 1, 0, 1, 0, 1, 0, 1, 1],
  Healthcare: [0, 1, 0, 1, 1, 1, 0, 1, 0],
  Product: [1, 1, 1, 1, 0, 1, 1, 1, 0],
  Data: [0, 0, 1, 0, 1, 1, 1, 1, 1],
};

export function PixelGlyph({ category, className }: { category: string; className?: string }) {
  const cells = patterns[category] ?? [1, 0, 1, 0, 1, 0, 1, 0, 1];
  return (
    <span className={cn("grid grid-cols-3 gap-[3px]", className)} aria-hidden>
      {cells.map((on, i) => (
        <span key={i} className={cn("aspect-square", on ? "bg-ink" : "bg-ink/15")} />
      ))}
    </span>
  );
}

function Card({ x, y, w, h, shadow, fill = "#fff", r = 24, children }: { x: number; y: number; w: number; h: number; shadow: string; fill?: string; r?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={fill === "#fff" ? LINE : "none"} strokeWidth={2} filter={`url(#${shadow})`} />
      {children}
    </g>
  );
}

const tick = (x: number, y: number, color = "#fff") => (
  <path d={`M${x + 9} ${y + 19} l7 7 l12 -14`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
);

/* Buying guide: a partner checklist and a scorecard. */
function Checklist({ s, accent }: { s: string; accent: string }) {
  const rows = ["Who writes the code?", "A senior team, no rotation", "A demo every week", "Code and IP are yours", "Support after launch"];
  const bars = [["TEAM", 0.92], ["PROCESS", 0.8], ["SECURITY", 0.86], ["SUPPORT", 0.7]] as const;
  return (
    <>
      <Card x={250} y={170} w={640} h={570} shadow={s}>
        <text x={300} y={238} fontSize={34} fontWeight={600} fill={NAVY} style={SANS}>Partner checklist</text>
        <text x={300} y={278} fontSize={17} letterSpacing={3} fill={MUTED} style={MONO}>10 QUESTIONS TO ASK</text>
        {rows.map((t, i) => {
          const y = 320 + i * 80;
          const done = i < 4;
          return (
            <g key={t}>
              <rect x={300} y={y} width={38} height={38} rx={9} fill={done ? NAVY : "#fff"} stroke={done ? NAVY : accent} strokeWidth={3} />
              {done && tick(300, y)}
              <text x={364} y={y + 27} fontSize={25} fill={done ? NAVY : MUTED} style={SANS}>{t}</text>
              {i < rows.length - 1 && <line x1={300} x2={840} y1={y + 62} y2={y + 62} stroke={LINE} strokeWidth={2} />}
            </g>
          );
        })}
      </Card>
      <Card x={950} y={250} w={410} h={420} shadow={s}>
        <text x={995} y={310} fontSize={17} letterSpacing={3} fill={MUTED} style={MONO}>PARTNER SCORE</text>
        <text x={990} y={430} fontSize={120} fill={NAVY} style={PIXEL}>9/10</text>
        {bars.map(([label, v], i) => {
          const y = 480 + i * 44;
          return (
            <g key={label}>
              <text x={995} y={y} fontSize={14} letterSpacing={2} fill={MUTED} style={MONO}>{label}</text>
              <rect x={995} y={y + 9} width={320} height={12} rx={6} fill="#eef0fb" />
              <rect x={995} y={y + 9} width={320 * v} height={12} rx={6} fill={i === 0 ? accent : NAVY} />
            </g>
          );
        })}
      </Card>
    </>
  );
}

/* Healthcare: an audit log with old value, new value, who, when and why. */
function Audit({ s, accent }: { s: string; accent: string }) {
  const cols = [270, 380, 545, 715, 810, 915];
  const rows = [
    ["09:42", "dr.mehta", "bp_sys", "128", "132", "Re-measured"],
    ["10:05", "crc.shah", "weight", "71.0", "71.4", "Typo"],
    ["11:18", "dr.mehta", "ae_grade", "1", "2", "Follow-up"],
    ["14:30", "monitor", "query", "open", "closed", "Verified"],
    ["16:02", "dr.rao", "signature", "", "signed", "e-sign"],
  ];
  return (
    <>
      <Card x={220} y={170} w={900} h={570} shadow={s}>
        <circle cx={268} cy={220} r={8} fill={accent} />
        <text x={290} y={227} fontSize={19} fill={NAVY} style={MONO}>audit_log / visit_02 / subject 1043</text>
        <line x1={220} x2={1120} y1={258} y2={258} stroke={LINE} strokeWidth={2} />
        {["TIME", "USER", "FIELD", "OLD", "NEW", "REASON"].map((h, i) => (
          <text key={h} x={cols[i]} y={300} fontSize={14} letterSpacing={2} fill={MUTED} style={MONO}>{h}</text>
        ))}
        {rows.map((r, i) => {
          const y = 362 + i * 76;
          return (
            <g key={i}>
              {i > 0 && <line x1={260} x2={1080} y1={y - 44} y2={y - 44} stroke={LINE} strokeWidth={2} />}
              {r.map((v, j) => (
                <text key={j} x={cols[j]} y={y} fontSize={21} fontWeight={j === 4 ? 600 : 400} fill={j === 4 ? accent : j === 3 || j === 5 ? MUTED : NAVY} style={MONO}>{v || "-"}</text>
              ))}
              {r[3] && <line x1={cols[3] - 2} x2={cols[3] + r[3].length * 12.8 + 2} y1={y - 7} y2={y - 7} stroke={MUTED} strokeWidth={2} />}
            </g>
          );
        })}
      </Card>
      <Card x={1170} y={290} w={230} h={360} shadow={s}>
        <circle cx={1285} cy={370} r={42} fill={accent} />
        <rect x={1268} y={364} width={34} height={26} rx={5} fill="#fff" />
        <path d="M1274 364 v-9 a11 11 0 0 1 22 0 v9" fill="none" stroke="#fff" strokeWidth={5} />
        {["WHO", "WHEN", "WHY"].map((t, i) => {
          const y = 450 + i * 62;
          return (
            <g key={t}>
              <rect x={1205} y={y} width={160} height={46} rx={23} fill="#e8f3f0" />
              <circle cx={1232} cy={y + 23} r={11} fill={accent} />
              <path d={`M1226 ${y + 23} l4 4 l8 -8`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              <text x={1254} y={y + 30} fontSize={18} letterSpacing={2} fill={NAVY} style={MONO}>{t}</text>
            </g>
          );
        })}
      </Card>
    </>
  );
}

function qrCells(n = 21) {
  const cells: [number, number][] = [];
  const finder = (r: number, c: number) => {
    for (const [or, oc] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
      const lr = r - or, lc = c - oc;
      if (lr >= -1 && lr <= 7 && lc >= -1 && lc <= 7) {
        if (lr < 0 || lr > 6 || lc < 0 || lc > 6) return 0;
        return lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) ? 1 : 0;
      }
    }
    return -1;
  };
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const f = finder(r, c);
      const centre = r >= 8 && r <= 12 && c >= 8 && c <= 12;
      const on = f === -1 ? !centre && (r * 31 + c * 17 + r * c * 7) % 11 < 5 : f === 1;
      if (on) cells.push([r, c]);
    }
  return cells;
}
const QR = qrCells();

/* Product: a tag QR on one side, the owner's consent screen on the other. */
function Consent({ s, accent }: { s: string; accent: string }) {
  const m = 16, qx = 322, qy = 236;
  return (
    <>
      <Card x={280} y={190} w={420} h={510} shadow={s}>
        {QR.map(([r, c]) => <rect key={`${r}-${c}`} x={qx + c * m} y={qy + r * m} width={m} height={m} fill={NAVY} />)}
        <rect x={qx + 8 * m} y={qy + 8 * m} width={5 * m} height={5 * m} rx={10} fill={accent} />
        <rect x={qx + 9.6 * m} y={qy + 10.2 * m} width={1.8 * m} height={1.5 * m} rx={3} fill="#fff" />
        <path d={`M${qx + 9.95 * m} ${qy + 10.2 * m} v-6 a8 8 0 0 1 ${1.1 * m} 0 v6`} fill="none" stroke="#fff" strokeWidth={3.5} />
        <text x={490} y={636} textAnchor="middle" fontSize={24} fontWeight={600} fill={NAVY} style={SANS}>Scan to reach the owner</text>
        <text x={490} y={670} textAnchor="middle" fontSize={15} letterSpacing={3} fill={MUTED} style={MONO}>NO APP NEEDED</text>
      </Card>
      <path d="M728 450 H868" stroke={accent} strokeWidth={4} strokeDasharray="10 10" strokeLinecap="round" />
      <path d="M856 438 l14 12 l-14 12" fill="none" stroke={accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={900} y={140} width={380} height={620} rx={54} fill={NAVY} filter={`url(#${s})`} />
      <rect x={914} y={154} width={352} height={592} rx={42} fill="#fff" />
      <rect x={1050} y={170} width={80} height={14} rx={7} fill={NAVY} />
      <text x={944} y={232} fontSize={15} letterSpacing={3} fill={accent} style={MONO}>CONTACT REQUEST</text>
      <text x={944} y={274} fontSize={27} fontWeight={600} fill={NAVY} style={SANS}>Car is blocking the gate</text>
      <text x={944} y={308} fontSize={18} fill={MUTED} style={SANS}>&quot;Please move it, I will wait 5 min&quot;</text>
      <rect x={944} y={332} width={292} height={150} rx={18} fill="#eeeefb" />
      <path d="M944 420 C1010 380 1060 460 1120 400 S1210 370 1236 390" fill="none" stroke="#d6d6f2" strokeWidth={10} />
      <circle cx={1090} cy={400} r={18} fill={accent} />
      <circle cx={1090} cy={400} r={7} fill="#fff" />
      <rect x={944} y={510} width={292} height={56} rx={14} fill="#f6f6fb" />
      <rect x={962} y={530} width={18} height={14} rx={3} fill={MUTED} />
      <path d="M965 530 v-4 a6 6 0 0 1 12 0 v4" fill="none" stroke={MUTED} strokeWidth={2.5} />
      <text x={994} y={546} fontSize={20} fill={NAVY} style={MONO}>+91 ••••• •••••</text>
      <rect x={944} y={596} width={292} height={58} rx={29} fill={accent} />
      <text x={1090} y={633} textAnchor="middle" fontSize={21} fontWeight={600} fill="#fff" style={SANS}>Accept and share</text>
      <rect x={944} y={668} width={292} height={52} rx={26} fill="#fff" stroke={LINE} strokeWidth={2} />
      <text x={1090} y={701} textAnchor="middle" fontSize={20} fill={NAVY} style={SANS}>Decline</text>
    </>
  );
}

/* Data: sources flow into a layered warehouse, then into one dashboard. */
function Warehouse({ s, accent }: { s: string; accent: string }) {
  const sources = ["Sales database", "CRM", "Spreadsheets"];
  const heights = [120, 170, 140, 210, 180, 250];
  return (
    <>
      {sources.map((t, i) => {
        const y = 230 + i * 175;
        return (
          <g key={t}>
            <Card x={200} y={y} w={260} h={96} r={20} shadow={s}>
              <rect x={226} y={y + 28} width={40} height={40} rx={10} fill="#f6f1e7" />
              <ellipse cx={246} cy={y + 40} rx={11} ry={5} fill="none" stroke={accent} strokeWidth={3} />
              <path d={`M235 ${y + 40} v16 a11 5 0 0 0 22 0 v-16`} fill="none" stroke={accent} strokeWidth={3} />
              <text x={284} y={y + 42} fontSize={13} letterSpacing={2} fill={MUTED} style={MONO}>SOURCE</text>
              <text x={284} y={y + 70} fontSize={22} fontWeight={600} fill={NAVY} style={SANS}>{t}</text>
            </Card>
            <path d={`M460 ${y + 48} C560 ${y + 48} 560 450 640 450`} fill="none" stroke={accent} strokeWidth={3} strokeDasharray="8 8" />
          </g>
        );
      })}
      <Card x={640} y={250} w={320} h={400} fill={NAVY} r={28} shadow={s}>
        <text x={680} y={318} fontSize={40} fill="#fff" style={PIXEL}>warehouse</text>
        {["marts", "staging", "raw"].map((t, i) => (
          <g key={t}>
            <rect x={680} y={360 + i * 82} width={240} height={64} rx={14} fill="#fff" fillOpacity={0.08 + (2 - i) * 0.06} />
            <text x={704} y={400 + i * 82} fontSize={20} fill="#fff" style={MONO}>{t}</text>
            <circle cx={892} cy={392 + i * 82} r={7} fill={i === 0 ? accent : "#fff"} fillOpacity={i === 0 ? 1 : 0.35} />
          </g>
        ))}
      </Card>
      <path d="M960 450 H1036" stroke={accent} strokeWidth={4} strokeLinecap="round" />
      <path d="M1024 438 l14 12 l-14 12" fill="none" stroke={accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <Card x={1050} y={210} w={360} h={480} shadow={s}>
        <text x={1085} y={265} fontSize={15} letterSpacing={3} fill={MUTED} style={MONO}>REVENUE BY REGION</text>
        <text x={1082} y={340} fontSize={58} fill={NAVY} style={PIXEL}>+18.4%</text>
        <line x1={1085} x2={1375} y1={640} y2={640} stroke={LINE} strokeWidth={2} />
        {heights.map((h, i) => (
          <rect key={i} x={1092 + i * 47} y={640 - h} width={30} height={h} rx={6} fill={i === heights.length - 1 ? accent : NAVY} fillOpacity={i === heights.length - 1 ? 1 : 0.85 - (heights.length - i) * 0.08} />
        ))}
      </Card>
    </>
  );
}

const arts: Record<CoverArt, (p: { s: string; accent: string }) => ReactNode> = {
  checklist: Checklist,
  audit: Audit,
  consent: Consent,
  warehouse: Warehouse,
};

/** Illustrated cover: an SVG scene per article, a category chip and a pixel glyph. */
export function ArticleCover({ article, className, large }: { article: Article; className?: string; large?: boolean }) {
  const id = useId().replace(/:/g, "");
  const t = themes[article.art];
  const Art = arts[article.art];
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ backgroundColor: t.bg }}>
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Illustration for ${article.title}`}
        className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
      >
        <defs>
          <pattern id={`${id}d`} width={32} height={32} patternUnits="userSpaceOnUse">
            <circle cx={2} cy={2} r={2} fill={t.dot} />
          </pattern>
          <filter id={`${id}s`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx={0} dy={24} stdDeviation={28} floodColor={NAVY} floodOpacity={0.12} />
          </filter>
        </defs>
        <rect width={1600} height={900} fill={`url(#${id}d)`} />
        <g transform={large ? undefined : "translate(800 455) scale(1.14) translate(-800 -455)"}>
          <Art s={`${id}s`} accent={t.accent} />
        </g>
      </svg>
      <div className={cn("absolute inset-x-0 bottom-0 flex items-end justify-between gap-4", large ? "p-6 md:p-10" : "p-3 sm:p-5")}>
        <span className={cn("rounded-full border border-line bg-white font-medium text-ink", large ? "px-4 py-1.5 text-sm" : "px-2.5 py-0.5 text-[11px] sm:px-3 sm:py-1 sm:text-xs")}>{article.category}</span>
        <PixelGlyph category={article.category} className={large ? "w-10 md:w-12" : "hidden w-7 sm:grid"} />
      </div>
    </div>
  );
}
