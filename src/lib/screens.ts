import { gardenPhotos, type Photo } from "./photos";

/* Screen metadata for case studies. Screens are fictional recreations: no client data or branding. */

export type ScreenId =
  | "edc-dashboard"
  | "edc-form"
  | "edc-audit"
  | "st-landing"
  | "st-landing-sos"
  | "st-landing-scenarios"
  | "st-dashboard"
  | "st-tag"
  | "st-mobile-landing"
  | "st-scan-reason"
  | "st-waiting"
  | "st-contact-shared"
  | "st-lost-finder"
  | "st-owner-home"
  | "st-owner-alert"
  | "st-accept"
  | "st-accident-alert"
  | "st-lost-alert"
  | "st-history"
  | "st-v1-activate"
  | "st-v1-reason"
  | "st-v1-waiting"
  | "cy-home"
  | "cy-booking"
  | "cy-admin"
  | "cy-review"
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
  /** Real screenshot. When set, the image is shown instead of a code-drawn screen. */
  image?: { src: string; w: number; h: number };
  device: "desktop" | "phone";
  title: string;
  caption: string;
  url?: string;
  notes: Note[];
};

const drawnShots = {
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






  "cy-home": {
    id: "cy-home",
    device: "phone",
    title: "Homeowner app",
    caption: "Homeowners see their next garden visit, browse services and book trusted, rated gardeners nearby.",
    notes: [
      { x: 50, y: 20, text: "Next visit at a glance" },
      { x: 50, y: 47, text: "Garden services in one tap" },
      { x: 50, y: 78, text: "Verified, rated gardeners" },
    ],
  },
  "cy-booking": {
    id: "cy-booking",
    device: "phone",
    title: "Booking flow",
    caption: "Booking takes a lawn size, a day, a start time and any add-ons. Taken slots are shown, and the price is clear before you confirm.",
    notes: [
      { x: 50, y: 25, text: "Priced by lawn size" },
      { x: 50, y: 44, text: "Real availability" },
      { x: 50, y: 70, text: "Add-ons with clear prices" },
    ],
  },
  "cy-review": {
    id: "cy-review",
    device: "phone",
    title: "Photos and review",
    caption: "When the visit ends, the gardener uploads before and after photos and the homeowner rates the job or rebooks in one tap.",
    notes: [
      { x: 50, y: 25, text: "Before and after photos" },
      { x: 50, y: 56, text: "Ratings that keep quality high" },
      { x: 80, y: 94, text: "Rebook the same gardener" },
    ],
  },
  "cy-admin": {
    id: "cy-admin",
    device: "desktop",
    title: "Operations console",
    url: "ops.caringyard.example",
    caption: "The operations team sees every garden job of the day on a route map, with gardener availability, ratings and repeat customers.",
    notes: [
      { x: 38, y: 17, text: "Daily jobs and ratings" },
      { x: 45, y: 62, text: "Jobs on a live route map" },
      { x: 88, y: 56, text: "Today's run sheet" },
    ],
  },
  "bi-securetag": {
    id: "bi-securetag",
    device: "desktop",
    title: "Product analytics report",
    url: "app.powerbi.com/securetag-insights",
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


const ST = "/work/securetag";
const phoneImg = (name: string) => ({ src: `${ST}/${name}.webp`, w: 390, h: 806 });
const v1Img = (name: string) => ({ src: `${ST}/${name}.webp`, w: 362, h: 760 });

/** Real SecureTag screenshots from securetag.in and the product demo (sample account data). */
const secureTagShots: Record<string, Shot> = {
  "st-landing": {
    id: "st-landing", device: "desktop", title: "Landing page", url: "securetag.in",
    image: { src: `${ST}/landing.webp`, w: 1920, h: 1200 },
    caption: "The public site explains the product in one line and backs it with the numbers people care about: three seconds, no app, private until you accept.",
    notes: [{ x: 47, y: 26, text: "One-line promise above the fold" }, { x: 50, y: 83, text: "Proof points in plain numbers" }],
  },
  "st-landing-sos": {
    id: "st-landing-sos", device: "desktop", title: "Emergency SOS", url: "securetag.in",
    image: { src: `${ST}/landing-sos.webp`, w: 1920, h: 1180 },
    caption: "Accident and emergency scans skip the wait. The emergency contacts are alerted at once with the scan location.",
    notes: [{ x: 60, y: 5, text: "Emergency path explained first" }, { x: 62, y: 28, text: "Instant SOS, location, family alerts" }, { x: 68, y: 66, text: "Three steps, under 30 seconds" }],
  },
  "st-landing-scenarios": {
    id: "st-landing-scenarios", device: "desktop", title: "Real-life scenarios", url: "securetag.in",
    image: { src: `${ST}/landing-scenarios.webp`, w: 1920, h: 1480 },
    caption: "Everyday situations on Indian streets, each with the outcome SecureTag changes.",
    notes: [{ x: 20, y: 29, text: "Wrong parking" }, { x: 66, y: 52, text: "Accident, driver injured" }, { x: 20, y: 71, text: "Lights left on" }],
  },
  "st-dashboard": {
    id: "st-dashboard", device: "desktop", title: "Owner dashboard", url: "securetag.in/dashboard",
    image: { src: `${ST}/web-dashboard.webp`, w: 1320, h: 736 },
    caption: "Owners see every vehicle and item they protect, with view, edit, QR download and Lost Mode one click away.",
    notes: [{ x: 50, y: 31, text: "Tags, active, Lost Mode, pending" }, { x: 37.5, y: 59, text: "One-click Lost Mode per tag" }, { x: 38, y: 69, text: "Items as well as vehicles" }],
  },
  "st-tag": {
    id: "st-tag", device: "desktop", title: "Live tag", url: "securetag.in/tag/DEMOJYQN",
    image: { src: `${ST}/web-tag.webp`, w: 1320, h: 660 },
    caption: "Once a tag is activated it is live straight away. The owner sees exactly what a scanner gets after they accept.",
    notes: [{ x: 69, y: 13, text: "Confirmation the tag is live" }, { x: 50, y: 52, text: "What a scanner sees after consent" }, { x: 68, y: 71, text: "Lost Mode in one tap" }],
  },
  "st-mobile-landing": {
    id: "st-mobile-landing", device: "phone", title: "Mobile landing", image: { src: `${ST}/mobile-landing.webp`, w: 780, h: 1688 },
    caption: "Most visitors arrive from a phone after scanning, so the landing page is built mobile first.",
    notes: [{ x: 85, y: 21, text: "Mobile-first layout" }],
  },
  "st-scan-reason": {
    id: "st-scan-reason", device: "phone", title: "Scan: pick a reason", image: phoneImg("scan-reason"),
    caption: "A stranger scans the sticker with their phone camera. No app: they pick a reason, add a note and send.",
    notes: [{ x: 50, y: 15, text: "Opens in the phone browser" }, { x: 50, y: 42, text: "Six reasons, one tap" }, { x: 50, y: 82, text: "Optional note for the owner" }],
  },
  "st-waiting": {
    id: "st-waiting", device: "phone", title: "Scan: waiting", image: phoneImg("waiting"),
    caption: "The person who scanned waits while the owner decides. Nothing about the owner is shown yet.",
    notes: [{ x: 72, y: 21, text: "Owner alerted, number still private" }],
  },
  "st-contact-shared": {
    id: "st-contact-shared", device: "phone", title: "Scan: contact shared", image: phoneImg("contact-shared"),
    caption: "After the owner accepts, the scanner gets the owner's name, number and vehicle, plus an emergency contact.",
    notes: [{ x: 42, y: 17, text: "Shared only after consent" }, { x: 9, y: 57, text: "Call the owner directly" }, { x: 9, y: 67, text: "Emergency contact as backup" }],
  },
  "st-lost-finder": {
    id: "st-lost-finder", device: "phone", title: "Scan: lost item", image: phoneImg("lost-finder"),
    caption: "For an item in Lost Mode, the finder sees the owner's message and contact straight away.",
    notes: [{ x: 60, y: 19, text: "Owner's Lost Mode message" }, { x: 50, y: 64, text: "Instant call or email" }],
  },
  "st-owner-home": {
    id: "st-owner-home", device: "phone", title: "App: home", image: phoneImg("owner-home"),
    caption: "The Android app opens on a simple status: everything protected, how many tags, anything in Lost Mode.",
    notes: [{ x: 88, y: 17, text: "Protection status at a glance" }, { x: 92, y: 59, text: "Every vehicle with QR and edit" }],
  },
  "st-owner-alert": {
    id: "st-owner-alert", device: "phone", title: "App: realtime alert", image: phoneImg("owner-alert"),
    caption: "The owner is alerted instantly with the reason, the note and where the scan happened.",
    notes: [{ x: 88, y: 6, text: "Realtime push with the reason" }, { x: 90, y: 54, text: "Their note in full" }, { x: 50, y: 82, text: "Scanner's location on a map" }],
  },
  "st-accept": {
    id: "st-accept", device: "phone", title: "App: accept or decline", image: phoneImg("accept"),
    caption: "Nothing is shared until the owner taps Accept. Declining keeps the number private.",
    notes: [{ x: 82, y: 21, text: "Reason and time" }, { x: 88, y: 46, text: "Their note" }, { x: 5, y: 92, text: "Accept or decline" }],
  },
  "st-accident-alert": {
    id: "st-accident-alert", device: "phone", title: "App: accident alert", image: phoneImg("accident-alert"),
    caption: "Accidents are different. Contact is shared at once and the emergency contact is alerted too.",
    notes: [{ x: 88, y: 5, text: "Urgent alert, own sound" }, { x: 50, y: 28, text: "No waiting in an emergency" }],
  },
  "st-lost-alert": {
    id: "st-lost-alert", device: "phone", title: "App: lost item found", image: phoneImg("lost-alert"),
    caption: "When a lost suitcase is scanned, the owner is told the moment it happens.",
    notes: [{ x: 88, y: 5, text: "Told the moment it is scanned" }, { x: 84, y: 37, text: "Lost Mode switch per item" }, { x: 50, y: 70, text: "Recent scans with outcome" }],
  },
  "st-history": {
    id: "st-history", device: "phone", title: "App: scan history", image: phoneImg("history"),
    caption: "Every scan is kept with its time and outcome, so owners always know what happened.",
    notes: [{ x: 88, y: 22, text: "Nothing left waiting" }, { x: 50, y: 50, text: "Every scan with its outcome" }],
  },
  "st-v1-activate": {
    id: "st-v1-activate", device: "phone", title: "Activate a new tag", image: v1Img("v1-activate"),
    caption: "The first scan of a new sticker leads the owner to register and activate it.",
    notes: [{ x: 78, y: 17, text: "Unregistered tag detected" }, { x: 50, y: 38, text: "Register or log in to activate" }],
  },
  "st-v1-reason": {
    id: "st-v1-reason", device: "phone", title: "Reach the owner", image: v1Img("v1-reason"),
    caption: "Version one introduced reason-based contact: the scanner picks why they need the owner.",
    notes: [{ x: 50, y: 31, text: "Reason picker" }, { x: 90, y: 86, text: "Request sent to the owner" }],
  },
  "st-v1-waiting": {
    id: "st-v1-waiting", device: "phone", title: "Waiting for the owner", image: v1Img("v1-waiting"),
    caption: "The scanner waits while the owner decides whether to share their number.",
    notes: [{ x: 72, y: 22, text: "Consent before contact" }],
  },
};

export const shots = { ...drawnShots, ...secureTagShots } as Record<ScreenId, Shot>;

const tagPhoto: Photo = { src: "/work/securetag/tag-photo.webp", alt: "A SecureTag luggage tag" };
const stickerPhoto: Photo = { src: "/work/securetag/sticker.webp", alt: "The printed SecureTag sticker with a unique QR code", contain: true };

export type CaseShots = {
  tint: string;
  ids: ScreenId[];
  /** Show the first three phones side by side instead of a desktop with a phone. */
  phones?: boolean;
  /** Photo behind the hero composition, and a photo strip on the case page. */
  photos?: Photo[];
};

export const caseShots: Record<string, CaseShots> = {
  "edc-platform": { tint: "#eef0ff", ids: ["edc-dashboard", "edc-form", "edc-audit"] },
  "securetag-v1": { tint: "#eeeefb", ids: ["st-v1-reason", "st-v1-activate", "st-v1-waiting"], photos: [tagPhoto, stickerPhoto] },
  "securetag-v2": { tint: "#eeeefb", photos: [stickerPhoto, tagPhoto], ids: ["st-dashboard", "st-owner-alert", "st-accept", "st-scan-reason", "st-contact-shared", "st-accident-alert", "st-lost-alert", "st-history", "st-tag", "st-landing"] },
  caringyard: {
    tint: "#e7f0e1",
    ids: ["cy-home", "cy-booking", "cy-review", "cy-admin"],
    phones: true,
    photos: [gardenPhotos.lawn, gardenPhotos.sod, gardenPhotos.digging, gardenPhotos.flowers, gardenPhotos.mower],
  },
  "securetag-analytics": { tint: "#fdf3e4", ids: ["bi-securetag", "st-dashboard"] },
  "threat-intel-modernisation": { tint: "#eef0f3", ids: ["ti-api", "ti-console"] },
  "apparel-sales-analytics": { tint: "#ebf0ff", ids: ["apparel-overview", "pipeline-runs"] },
  "chapter-analytics": { tint: "#e9f4fa", ids: ["chapters-overview"] },
  "ai-multimedia": { tint: "#fcedf2", ids: ["ai-vector", "ai-voice"] },
};

export const getShots = (slug: string) => {
  const entry = caseShots[slug];
  if (!entry) return null;
  return { ...entry, shots: entry.ids.map((id) => shots[id]) };
};
