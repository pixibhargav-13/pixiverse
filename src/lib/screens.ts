/* Screen metadata for case studies. Screens are fictional recreations: no client data or branding. */

export type ScreenId =
  | "edc-dashboard"
  | "edc-form"
  | "edc-audit"
  | "tag1-admin"
  | "tag1-scan"
  | "tag1-owner"
  | "tag2-alert"
  | "tag2-chat"
  | "tag2-web"
  | "cy-home"
  | "cy-booking"
  | "cy-admin"
  | "bi-securetag"
  | "apparel-overview"
  | "pipeline-runs"
  | "chapters-overview"
  | "ti-console"
  | "ti-api"
  | "ai-vector"
  | "ai-voice";

export type Note = { x: number; y: number; text: string };

export type Shot = {
  id: ScreenId;
  device: "desktop" | "phone";
  title: string;
  caption: string;
  url?: string;
  notes: Note[];
};

export const shots: Record<ScreenId, Shot> = {
  "edc-dashboard": {
    id: "edc-dashboard",
    device: "desktop",
    title: "Study overview",
    url: "app.studyline.example/cardio-301",
    caption: "Sponsors and CROs see enrolment, visits, open queries and verification progress across every site in one place.",
    notes: [
      { x: 38, y: 17, text: "Live KPIs across every site" },
      { x: 42, y: 47, text: "Enrolment tracked against plan" },
      { x: 88, y: 47, text: "Per-site progress and targets" },
      { x: 55, y: 88, text: "Activity feed by form and visit" },
    ],
  },
  "edc-form": {
    id: "edc-form",
    device: "desktop",
    title: "Electronic case report form",
    url: "app.studyline.example/subjects/S-01-0142",
    caption: "Site staff enter visit data with edit checks running as they type. Monitors raise queries right next to the field.",
    notes: [
      { x: 28, y: 26, text: "Form status per visit" },
      { x: 43, y: 65, text: "Edit checks flag out-of-range values" },
      { x: 88, y: 30, text: "Queries raised in context" },
      { x: 88, y: 70, text: "Role-based electronic signatures" },
    ],
  },
  "edc-audit": {
    id: "edc-audit",
    device: "desktop",
    title: "Audit trail",
    url: "app.studyline.example/audit",
    caption: "Every create, edit, query and signature is logged with old value, new value, user, time and reason.",
    notes: [
      { x: 60, y: 22, text: "Filter by change type" },
      { x: 58, y: 45, text: "Old value, new value and reason" },
      { x: 58, y: 88, text: "Hash-chained, tamper-evident log" },
    ],
  },
  "tag1-admin": {
    id: "tag1-admin",
    device: "desktop",
    title: "Operations console",
    url: "admin.securetag.in/dashboard",
    caption: "The v1 admin console tracks tag batches, scans and lost-mode alerts, served by Spring Boot services on AWS.",
    notes: [
      { x: 36, y: 17, text: "Tag, scan and response KPIs" },
      { x: 42, y: 48, text: "Daily scan volume" },
      { x: 86, y: 48, text: "Scans by item category" },
      { x: 55, y: 88, text: "Live scan feed with outcomes" },
    ],
  },
  "tag1-scan": {
    id: "tag1-scan",
    device: "phone",
    title: "Public scan page",
    caption: "Whoever scans a tag sees what the owner chose to share and can call or message without seeing a phone number.",
    notes: [
      { x: 30, y: 28, text: "Lost mode shown at a glance" },
      { x: 50, y: 78, text: "Masked calls and messages" },
      { x: 50, y: 95, text: "Owner number never revealed" },
    ],
  },
  "tag1-owner": {
    id: "tag1-owner",
    device: "phone",
    title: "Owner app",
    caption: "Owners manage every tag, switch on lost mode and see scan counts from one screen.",
    notes: [
      { x: 50, y: 22, text: "Summary of protected items" },
      { x: 80, y: 62, text: "Lost mode per tag" },
    ],
  },
  "tag2-alert": {
    id: "tag2-alert",
    device: "phone",
    title: "Contact request",
    caption: "In v2 nothing is shared until the owner accepts. The request shows the reason, the message and roughly where the scan happened.",
    notes: [
      { x: 50, y: 6, text: "Realtime push via Supabase" },
      { x: 50, y: 35, text: "Approximate scan location" },
      { x: 50, y: 80, text: "Consent before any contact" },
    ],
  },
  "tag2-chat": {
    id: "tag2-chat",
    device: "phone",
    title: "Private chat",
    caption: "Once accepted, both sides talk through a relay that closes on its own, with optional live location for a short time.",
    notes: [
      { x: 50, y: 15, text: "Chat expires automatically" },
      { x: 62, y: 72, text: "Time-limited location sharing" },
    ],
  },
  "tag2-web": {
    id: "tag2-web",
    device: "desktop",
    title: "Owner web dashboard",
    url: "securetag.in/app",
    caption: "The Next.js web app gives owners their tags, scan history and privacy controls in one place.",
    notes: [
      { x: 55, y: 22, text: "Every tag with its status" },
      { x: 42, y: 70, text: "Full scan history" },
      { x: 86, y: 66, text: "Owner-controlled privacy" },
    ],
  },
  "cy-home": {
    id: "cy-home",
    device: "phone",
    title: "Family app home",
    caption: "Families see the next visit, browse services and book trusted caregivers nearby.",
    notes: [
      { x: 50, y: 28, text: "Next visit with live tracking" },
      { x: 50, y: 52, text: "Care services in one tap" },
      { x: 50, y: 78, text: "Verified, rated caregivers" },
    ],
  },
  "cy-booking": {
    id: "cy-booking",
    device: "phone",
    title: "Booking flow",
    caption: "Booking takes a day, a time and a confirmation. Taken slots are shown so there is no back and forth.",
    notes: [
      { x: 50, y: 33, text: "Real availability" },
      { x: 50, y: 74, text: "Clear price before you book" },
    ],
  },
  "cy-admin": {
    id: "cy-admin",
    device: "desktop",
    title: "Care operations dashboard",
    url: "ops.caringyard.example",
    caption: "Coordinators run the week from one dashboard: schedule, caregiver availability, ratings and anything that needs attention.",
    notes: [
      { x: 38, y: 17, text: "Weekly service KPIs" },
      { x: 50, y: 62, text: "Visits by caregiver and day" },
      { x: 88, y: 56, text: "Exceptions surfaced first" },
    ],
  },
  "bi-securetag": {
    id: "bi-securetag",
    device: "desktop",
    title: "Product analytics report",
    url: "reports.securetag.in/insights",
    caption: "Sales, activations and scans in one report, so the team can see which channels and cities drive real usage.",
    notes: [
      { x: 40, y: 14, text: "Slicers for date, city and plan" },
      { x: 50, y: 22, text: "Funnel from sale to return" },
      { x: 33, y: 50, text: "Weekly trend" },
      { x: 70, y: 82, text: "Channel performance" },
    ],
  },
  "apparel-overview": {
    id: "apparel-overview",
    device: "desktop",
    title: "Sales performance report",
    url: "reports.example/sales-performance",
    caption: "One trusted view of revenue, margin and top styles, refreshed every morning from the warehouse.",
    notes: [
      { x: 45, y: 22, text: "Revenue, units and margin" },
      { x: 33, y: 50, text: "Monthly revenue" },
      { x: 50, y: 86, text: "Top styles by SKU" },
    ],
  },
  "pipeline-runs": {
    id: "pipeline-runs",
    device: "desktop",
    title: "Pipeline monitoring",
    url: "data.example/pipelines/daily_sales_refresh",
    caption: "The daily load runs in stages with quality checks before the report refreshes, and lineage shows where every number comes from.",
    notes: [
      { x: 42, y: 40, text: "Staged daily run" },
      { x: 80, y: 30, text: "Quality checks gate the refresh" },
      { x: 60, y: 90, text: "Lineage from ERP to report" },
    ],
  },
  "chapters-overview": {
    id: "chapters-overview",
    device: "desktop",
    title: "Chapter events report",
    url: "reports.example/chapter-events",
    caption: "Organisers compare chapters, follow people from registration to feedback, and see which days draw the best turnout.",
    notes: [
      { x: 45, y: 22, text: "Events, registrations, attendance" },
      { x: 30, y: 52, text: "Chapters ranked" },
      { x: 78, y: 52, text: "Registration funnel" },
      { x: 50, y: 85, text: "Turnout by weekday" },
    ],
  },
  "ti-console": {
    id: "ti-console",
    device: "desktop",
    title: "Analyst search console",
    url: "intel.example/search",
    caption: "Analysts query forum posts, reports and indicators with a field-based syntax and pivot straight into an alert.",
    notes: [
      { x: 50, y: 13, text: "Field-based query syntax" },
      { x: 38, y: 50, text: "Ranked results with severity" },
      { x: 84, y: 60, text: "Indicators ready to act on" },
    ],
  },
  "ti-api": {
    id: "ti-api",
    device: "desktop",
    title: "REST API reference",
    url: "intel.example/developers/v2",
    caption: "The refactored REST API is documented in OpenAPI and responds several times faster than the old service.",
    notes: [
      { x: 30, y: 28, text: "Documented endpoints" },
      { x: 50, y: 74, text: "Typed JSON responses" },
      { x: 84, y: 74, text: "Latency before and after" },
    ],
  },
  "ai-vector": {
    id: "ai-vector",
    device: "desktop",
    title: "Raster to vector",
    url: "studio.example/vectorize",
    caption: "Upload a logo or icon and get a clean, editable SVG with controls for detail, smoothing and colour palette.",
    notes: [
      { x: 30, y: 50, text: "Blurry raster in" },
      { x: 62, y: 50, text: "Clean SVG out" },
      { x: 89, y: 40, text: "Tunable tracing" },
    ],
  },
  "ai-voice": {
    id: "ai-voice",
    device: "desktop",
    title: "Text to speech studio",
    url: "studio.example/voice",
    caption: "Write a script, pick a voice, add pauses and emphasis, and export narration scene by scene.",
    notes: [
      { x: 40, y: 32, text: "Script with inline controls" },
      { x: 40, y: 80, text: "Scene-based timeline" },
      { x: 89, y: 30, text: "Voice and pacing" },
    ],
  },
};

export const caseShots: Record<string, { tint: string; ids: ScreenId[] }> = {
  "edc-platform": { tint: "#eef0ff", ids: ["edc-dashboard", "edc-form", "edc-audit"] },
  "securetag-v1": { tint: "#ecf4ef", ids: ["tag1-admin", "tag1-scan", "tag1-owner"] },
  "securetag-v2": { tint: "#e8f5ef", ids: ["tag2-web", "tag2-alert", "tag2-chat"] },
  caringyard: { tint: "#f3eefb", ids: ["cy-admin", "cy-home", "cy-booking"] },
  "securetag-analytics": { tint: "#fdf3e4", ids: ["bi-securetag", "tag1-admin"] },
  "threat-intel-modernisation": { tint: "#eef0f3", ids: ["ti-console", "ti-api"] },
  "apparel-sales-analytics": { tint: "#ebf0ff", ids: ["apparel-overview", "pipeline-runs"] },
  "chapter-analytics": { tint: "#e9f4fa", ids: ["chapters-overview"] },
  "ai-multimedia": { tint: "#fcedf2", ids: ["ai-vector", "ai-voice"] },
};

export const getShots = (slug: string) => {
  const entry = caseShots[slug];
  if (!entry) return null;
  return { tint: entry.tint, shots: entry.ids.map((id) => shots[id]) };
};
