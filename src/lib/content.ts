export const site = {
  name: "Pixiverse Technology",
  short: "Pixiverse",
  url: "https://pixiverse.in",
  email: "contact@pixiverse.in",
  location: "Gandhinagar, Gujarat, India",
  year: 2026,
  description:
    "Pixiverse Technology is a product engineering partner. We design, build and run secure web platforms, mobile apps, data pipelines and AI features for teams that need software to hold up in production.",
  social: {
    linkedin: "https://www.linkedin.com/company/pixiverse-tech/",
  },
};

export type Visual =
  | "edc"
  | "securetag-v1"
  | "securetag-v2"
  | "dashboard"
  | "caringyard"
  | "security"
  | "ai"
  | "chapters";

export type Service = {
  slug: string;
  index: string;
  title: string;
  short: string;
  summary: string;
  intro: string;
  capabilities: { title: string; body: string }[];
  stack: string[];
  deliverables: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "product-engineering",
    index: "01",
    title: "Product engineering",
    short: "Web platforms and SaaS, from first sketch to scale.",
    summary:
      "We take a product from idea to a running platform: discovery, architecture, design, build, launch and the support that follows.",
    intro:
      "Most products fail in the gap between a good idea and a system that survives real users. We close that gap with a senior, experienced team that owns architecture, delivery and quality together.",
    capabilities: [
      { title: "Discovery and scoping", body: "Workshops, user journeys and a delivery plan with clear milestones, so the first release is the right size." },
      { title: "Architecture", body: "Modular services, clean domain boundaries and an API-first approach that keeps the product easy to extend." },
      { title: "Full-stack delivery", body: "React and Next.js front ends on Java, Spring Boot or Node back ends, shipped in short, reviewable increments." },
      { title: "Quality built in", body: "Automated tests, code review, API documentation and load testing before launch, not after." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Java", "Spring Boot", "Node.js", "PostgreSQL", "Supabase"],
    deliverables: ["Product roadmap", "System architecture", "Customer and admin portals", "Documented APIs", "Launch and handover"],
    related: ["edc-platform", "securetag-v2", "caringyard"],
  },
  {
    slug: "mobile-apps",
    index: "02",
    title: "Mobile apps",
    short: "Cross-platform apps that feel native.",
    summary:
      "Flutter and React Native apps that share one codebase across iOS and Android, connected to secure, well-documented back ends.",
    intro:
      "We build mobile apps as part of the whole system: the app, the APIs it relies on, the notifications it sends and the admin tools behind it.",
    capabilities: [
      { title: "Cross-platform builds", body: "One Flutter or React Native codebase for iOS and Android, with platform details handled properly." },
      { title: "Real-time features", body: "Live updates, push notifications and background alerts that reach users even when the app is closed." },
      { title: "Secure sign-in", body: "JWT and session-based auth, role-based access and careful handling of personal data." },
      { title: "Store release", body: "Build pipelines, store listings, staged rollouts and crash monitoring." },
    ],
    stack: ["Flutter", "React Native", "Dart", "Firebase", "Supabase Realtime", "REST", "JWT"],
    deliverables: ["iOS and Android apps", "Push and in-app notifications", "Release pipeline", "Store submission"],
    related: ["caringyard", "securetag-v2"],
  },
  {
    slug: "backend-apis",
    index: "03",
    title: "Backend and APIs",
    short: "Services that stay fast, secure and documented.",
    summary:
      "Java and Spring Boot microservices, event streaming with Kafka, and clean REST APIs documented with OpenAPI.",
    intro:
      "The back end is where products earn trust. We design services that are secure by default, observable in production and easy for the next engineer to understand.",
    capabilities: [
      { title: "Microservices", body: "Spring Boot services with clear ownership, shared contracts and independent deployment." },
      { title: "Event streaming", body: "Kafka-based pipelines for audit, notifications and data that has to arrive in order." },
      { title: "API design", body: "Contract-first REST APIs with OpenAPI, generated clients and versioning that does not break consumers." },
      { title: "Security", body: "Spring Security, JWT, encryption at rest and in transit, and audit trails that stand up to review." },
    ],
    stack: ["Java 21", "Spring Boot", "Spring Cloud", "Hibernate", "Kafka", "PostgreSQL", "MySQL", "OpenAPI"],
    deliverables: ["Service architecture", "OpenAPI contracts", "Generated API clients", "Audit and logging", "Runbooks"],
    related: ["edc-platform", "threat-intel-modernisation", "securetag-v1"],
  },
  {
    slug: "data-engineering",
    index: "04",
    title: "Data engineering and BI",
    short: "Pipelines and dashboards that people actually use.",
    summary:
      "Databricks and Snowflake pipelines, SQL and Python transformations, and Power BI dashboards that turn raw data into decisions.",
    intro:
      "Reliable reporting starts long before the dashboard. We model the data, build the pipelines that feed it and then design dashboards around the decisions people need to make.",
    capabilities: [
      { title: "Pipelines and ETL", body: "Spark-based processing on Databricks and Python jobs that move and clean data on a schedule." },
      { title: "Warehousing", body: "Snowflake models designed for the questions the business asks, tuned for cost and speed." },
      { title: "Dashboards", body: "Power BI reports with DAX measures, row-level security and layouts built for executives and operators." },
      { title: "Data quality", body: "Validation, lineage and documentation so the numbers on screen can be trusted." },
    ],
    stack: ["Power BI", "DAX", "Snowflake", "Databricks", "SQL", "Python", "PostgreSQL", "Azure", "AWS"],
    deliverables: ["Data model", "ETL pipelines", "Executive and operational dashboards", "KPI definitions", "Data documentation"],
    related: ["securetag-analytics", "apparel-sales-analytics", "chapter-analytics"],
  },
  {
    slug: "cloud-devops",
    index: "05",
    title: "Cloud and DevOps",
    short: "Infrastructure that ships safely, every day.",
    summary:
      "AWS and Azure environments, Docker, CI/CD and monitoring, set up so releases are routine rather than risky.",
    intro:
      "We treat infrastructure as part of the product. Environments are reproducible, deployments are automated and every service reports its own health.",
    capabilities: [
      { title: "Cloud setup", body: "AWS and Azure accounts, networking and managed services sized for today with room to grow." },
      { title: "Containers", body: "Docker images and compose files that make local, staging and production behave the same." },
      { title: "CI/CD", body: "Pipelines that test, build and deploy on every merge, with simple rollback." },
      { title: "Observability", body: "Centralised logs, metrics and alerts using the Elastic stack and cloud-native tools." },
    ],
    stack: ["AWS", "Azure", "Docker", "GitHub Actions", "Vercel", "Elastic Stack", "Kibana", "Flyway"],
    deliverables: ["Cloud architecture", "Infrastructure setup", "CI/CD pipelines", "Monitoring and alerts", "Cost review"],
    related: ["securetag-v1", "edc-platform", "threat-intel-modernisation"],
  },
  {
    slug: "ai-solutions",
    index: "06",
    title: "AI solutions",
    short: "Practical AI inside real products.",
    summary:
      "LLM features, automation and media processing added to existing products where they save real time.",
    intro:
      "We add AI where it removes work: summarising, classifying, generating and converting. Each feature is measured, monitored and has a fallback when the model is unsure.",
    capabilities: [
      { title: "LLM features", body: "Search, summaries, assistants and document extraction built on modern language models." },
      { title: "Automation", body: "Workflows that hand repetitive steps to software and keep a person in the loop for decisions." },
      { title: "Media AI", body: "Image vectorisation, text-to-speech and other processing modules wired into existing apps." },
      { title: "Evaluation", body: "Test sets, quality checks and cost tracking so AI features improve instead of drifting." },
    ],
    stack: ["Python", "LLM APIs", "NLTK", "Java", "Spring Boot", "Dropwizard", "React"],
    deliverables: ["Use-case assessment", "Prototype", "Production feature", "Evaluation set", "Monitoring"],
    related: ["ai-multimedia", "securetag-analytics"],
  },
  {
    slug: "ui-ux-design",
    index: "07",
    title: "UI and UX design",
    short: "Interfaces that make complex work feel simple.",
    summary:
      "Research, flows, design systems and high-fidelity Figma prototypes, made with the engineers who will build them.",
    intro:
      "Our designers and engineers work in the same sprint. That keeps designs realistic, components reusable and the final product close to the prototype.",
    capabilities: [
      { title: "Research and flows", body: "User interviews, journey maps and task flows for every role in the system." },
      { title: "Design systems", body: "Tokens, components and documentation shared between Figma and code." },
      { title: "Prototyping", body: "Clickable prototypes to test ideas with users before anything is built." },
      { title: "Accessibility", body: "Contrast, keyboard and screen reader support checked against WCAG 2.2 AA." },
    ],
    stack: ["Figma", "Design tokens", "Tailwind CSS", "Storybook", "WCAG 2.2"],
    deliverables: ["User flows", "Wireframes", "Design system", "High-fidelity prototype", "Developer handoff"],
    related: ["securetag-v1", "caringyard", "edc-platform"],
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  industrySlug: string;
  services: string[];
  year: string;
  visual: Visual;
  summary: string;
  challenge: string;
  solution: string[];
  architecture: { label: string; items: string[] }[];
  results: { value: string; label: string }[];
  highlights: string[];
  stack: string[];
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "edc-platform",
    title: "A clinical trial data capture platform built for audit",
    client: "Clinical research technology company",
    industry: "Healthcare and life sciences",
    industrySlug: "healthcare",
    services: ["backend-apis", "product-engineering", "cloud-devops"],
    year: "2024 to 2025",
    visual: "edc",
    summary:
      "An electronic data capture (EDC) platform for clinical studies: study and form design, subject visits, data queries, a full audit trail and controlled exports.",
    challenge:
      "Clinical teams needed to capture trial data across many sites while keeping every change traceable. The platform had to support study set-up, site and CRO organisations, form queries and secure exports, with an audit trail that could stand up to sponsor and regulator review.",
    solution: [
      "Split the platform into focused Spring Boot services: user management, study forms, subjects and visits, form queries, audit, encryption, export and notifications.",
      "Defined every service contract in OpenAPI first, then generated typed clients for the React front end so the UI and APIs could not drift apart.",
      "Built a dedicated audit service that records who changed what, when and why, and an encryption service for sensitive fields.",
      "Added PDF exports through server-side templates and managed schema changes with Flyway migrations.",
    ],
    architecture: [
      { label: "Front end", items: ["React 18", "Redux", "Tailwind CSS", "Generated API clients"] },
      { label: "Services", items: ["User management", "Study forms", "Subjects and visits", "Form queries", "Audit", "Encryption", "Export", "Notifications"] },
      { label: "Platform", items: ["Java 21", "Spring Boot", "Spring Cloud", "PostgreSQL", "Flyway", "Docker", "AWS"] },
    ],
    results: [
      { value: "8", label: "Independent services behind one platform" },
      { value: "Full", label: "Audit trail: who, what, when and why for each change" },
      { value: "1", label: "Shared OpenAPI contract per service" },
    ],
    highlights: ["Role-based access for sponsors, CROs and sites", "Query workflow between monitors and site staff", "PDF and data exports", "Notification preferences per user"],
    stack: ["Java 21", "Spring Boot", "Spring Cloud", "Hibernate", "MapStruct", "PostgreSQL", "Flyway", "OpenAPI", "React", "Redux", "Docker", "AWS"],
    featured: true,
  },
  {
    slug: "securetag-v1",
    title: "SecureTag v1: QR tags for lost items, pets and medical alerts",
    client: "SecureTag (our product)",
    industry: "Consumer safety and asset tracking",
    industrySlug: "asset-tracking",
    services: ["product-engineering", "backend-apis", "cloud-devops", "ui-ux-design"],
    year: "2024",
    visual: "securetag-v1",
    summary:
      "The first SecureTag platform: QR tags for luggage, ID cards, pets and medical information, with a customer portal, admin portal and Java back end on AWS.",
    challenge:
      "People lose things that matter, and finders rarely have a safe way to reach the owner. SecureTag needed a tag that anyone could scan, a way for owners to mark an item as lost, and a private channel between finder and owner that never exposed personal details.",
    solution: [
      "Turned the founder's concept into Figma designs for the website, customer portal and admin portal.",
      "Built the marketing site in Next.js for fast, static pages, and both portals in React 18 with Tailwind CSS.",
      "Wrote the back end in Java and Spring Boot, documented every endpoint with Swagger and deployed on AWS.",
      "Load-tested the full flow with 1,000 users before launch.",
    ],
    architecture: [
      { label: "Web", items: ["Next.js marketing site", "React customer portal", "React admin portal", "Tailwind CSS"] },
      { label: "Back end", items: ["Java", "Spring Boot", "REST APIs", "Swagger"] },
      { label: "Cloud", items: ["AWS hosting", "Managed database", "Email notifications"] },
    ],
    results: [
      { value: "1,000", label: "Users in pre-launch load testing" },
      { value: "3", label: "Apps: website, customer portal, admin portal" },
      { value: "4", label: "Tag uses: items, pets, ID, medical" },
    ],
    highlights: ["Lost mode activates a tag on demand", "Private finder-to-owner contact", "Bulk tag generation in the admin portal", "Live at securetag.in"],
    stack: ["Java", "Spring Boot", "Next.js", "React 18", "Tailwind CSS", "Swagger", "AWS", "Figma"],
    featured: false,
  },
  {
    slug: "securetag-v2",
    title: "SecureTag v2: consent-first, real-time vehicle tags",
    client: "SecureTag (our product)",
    industry: "Consumer safety and asset tracking",
    industrySlug: "asset-tracking",
    services: ["product-engineering", "mobile-apps"],
    year: "2025 to 2026",
    visual: "securetag-v2",
    summary:
      "A rebuild of SecureTag on Next.js and Supabase. Scans now alert the owner instantly, and contact details are shared only after the owner accepts.",
    challenge:
      "Version one proved the idea. Version two had to make it faster and safer: owners wanted alerts the moment a tag was scanned, and nobody should see a phone number unless the owner agreed.",
    solution: [
      "Rebuilt the platform on Next.js with Supabase for auth, Postgres, row-level security and real-time events.",
      "Designed a consent flow: the scanner picks a reason, the owner is alerted live in the app and by email, and nothing is shared until the owner taps Accept.",
      "Added Lost Mode, which shares contact details automatically and lets the finder send their live location.",
      "Gave admins bulk code generation, ZIP and PNG downloads, and in-app role management with no credentials in config files.",
    ],
    architecture: [
      { label: "App", items: ["Next.js", "React", "Mobile app", "Server actions"] },
      { label: "Data and auth", items: ["Supabase Auth", "Postgres", "Row-level security", "Realtime"] },
      { label: "Messaging", items: ["In-app alerts", "Email via Resend", "Background notifications"] },
    ],
    results: [
      { value: "0", label: "Numbers shared without owner consent" },
      { value: "Live", label: "Owner alerts in app and by email" },
      { value: "RLS", label: "Row-level security on every table" },
    ],
    highlights: ["Accept or decline each contact request", "Lost Mode with live location sharing", "Admin role management in-app", "Bulk QR export as ZIP or PNG"],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Postgres", "Realtime", "Resend"],
    featured: true,
  },
  {
    slug: "caringyard",
    title: "CaringYard: booking trusted gardeners in a few taps",
    client: "CaringYard",
    industry: "Home and garden services",
    industrySlug: "home-garden-services",
    services: ["backend-apis", "mobile-apps", "product-engineering"],
    year: "2023",
    visual: "caringyard",
    summary:
      "A marketplace that connects homeowners with local gardeners: lawn mowing, hedge trimming, planting and garden design, booked and paid for in an app, with before and after photos and ratings for every visit.",
    challenge:
      "Finding a reliable gardener still runs on word of mouth and phone calls. Homeowners could not see prices, availability or reviews, and gardeners lost hours to back and forth and no-shows. CaringYard needed one place to list services, book visits, prove the work was done and keep quality high as more gardeners joined.",
    solution: [
      "Designed REST APIs in Spring Boot and Hibernate for homeowners, gardeners, service listings, bookings, photos and reviews.",
      "Priced jobs by service and lawn size with add-ons, and showed real availability so booking takes a day, a time and a confirmation.",
      "Let gardeners upload before and after photos at the end of each visit, followed by a rating and one-tap rebooking for the homeowner.",
      "Secured every endpoint with JWT and role-based access for homeowners, gardeners and the operations team, packaged in Docker on AWS.",
      "Delivered a Flutter app for homeowners and gardeners and a React console for operations on the same APIs.",
    ],
    architecture: [
      { label: "Apps", items: ["Flutter homeowner app", "Flutter gardener app", "React operations console"] },
      { label: "Back end", items: ["Spring Boot", "Hibernate", "JWT", "REST", "Photo storage"] },
      { label: "Platform", items: ["MySQL", "Docker", "AWS"] },
    ],
    results: [
      { value: "6", label: "Garden services bookable in the app" },
      { value: "3", label: "Apps on one API: homeowner, gardener, operations" },
      { value: "Every visit", label: "Closed with before and after photos and a rating" },
    ],
    highlights: ["Lawn mowing, hedges, planting, design, clean-up and irrigation", "Prices by lawn size with add-ons", "Before and after photos for every job", "Ratings and one-tap rebooking"],
    stack: ["Spring Boot", "Hibernate", "MySQL", "JWT", "AWS", "Docker", "React", "Flutter"],
    featured: true,
  },
  {
    slug: "securetag-analytics",
    title: "SecureTag analytics: one view of sales, stock and activity",
    client: "SecureTag (our product)",
    industry: "Consumer safety and asset tracking",
    industrySlug: "asset-tracking",
    services: ["data-engineering"],
    year: "2025",
    visual: "dashboard",
    summary:
      "A Power BI dashboard that tracks product performance, customer activity and inventory across regions for the SecureTag team.",
    challenge:
      "Sales, activations and stock lived in different places. The team needed a single, trusted view to plan inventory and see which products and regions were growing.",
    solution: [
      "Modelled operational and sales data from PostgreSQL with SQL and Python.",
      "Built a Power BI report with KPI cards, regional breakdowns, trend lines and drill-through to product level.",
      "Connected the data through an API gateway so the report refreshes without manual exports.",
    ],
    architecture: [
      { label: "Sources", items: ["PostgreSQL", "API Gateway"] },
      { label: "Processing", items: ["SQL", "Python"] },
      { label: "Reporting", items: ["Power BI", "DAX measures"] },
    ],
    results: [
      { value: "1", label: "Report replacing manual spreadsheets" },
      { value: "3", label: "Views: products, customers, inventory" },
      { value: "Auto", label: "Scheduled data refresh" },
    ],
    highlights: ["KPI tracking by region", "Inventory levels against sales", "Customer activity trends"],
    stack: ["Power BI", "SQL", "PostgreSQL", "Python", "API Gateway"],
  },
  {
    slug: "threat-intel-modernisation",
    title: "Intel 471: modernising a cyber threat intelligence platform",
    client: "Intel 471",
    industry: "Cybersecurity",
    industrySlug: "cybersecurity",
    services: ["backend-apis", "cloud-devops"],
    year: "2023",
    visual: "security",
    summary:
      "For Intel 471, a cyber threat intelligence company, we moved parts of the platform off direct database access and behind secure REST APIs, and raised test coverage along the way.",
    challenge:
      "Parts of the platform talked straight to shared databases, which made every change risky and slow. The goal was to move those interactions behind APIs without disrupting the analysts and customers who rely on the product every day.",
    solution: [
      "Mapped every direct database call and replaced each with a versioned REST endpoint in Spring Boot.",
      "Secured the new APIs with Spring Security and documented them with Swagger.",
      "Raised automated test coverage around the refactored paths before switching traffic.",
      "Monitored the rollout in Kibana and supported the team after release.",
    ],
    architecture: [
      { label: "Before", items: ["Shared database access", "Tight coupling", "Low test coverage"] },
      { label: "After", items: ["REST APIs", "Spring Security", "Swagger", "Expanded tests"] },
      { label: "Operations", items: ["Kibana dashboards", "Post-release support"] },
    ],
    results: [
      { value: "REST", label: "Database dependencies moved behind APIs" },
      { value: "Up", label: "Automated test coverage on changed paths" },
      { value: "0", label: "Planned downtime for analysts" },
    ],
    highlights: ["Strangler-style migration", "Security-reviewed endpoints", "Observability during rollout"],
    stack: ["Java", "Spring Boot", "Spring Security", "Swagger", "Kibana"],
    featured: true,
  },
  {
    slug: "apparel-sales-analytics",
    title: "Sales performance analytics for an apparel manufacturer",
    client: "Apparel manufacturer",
    industry: "Retail and apparel",
    industrySlug: "retail",
    services: ["data-engineering"],
    year: "2025",
    visual: "dashboard",
    summary:
      "Turned raw sales data into a Snowflake model and Power BI dashboards covering products, categories, regions and top sellers.",
    challenge:
      "Management had years of sales records but no quick way to see which products, categories and regions were driving revenue.",
    solution: [
      "Loaded and cleaned sales data into Snowflake with SQL and Python.",
      "Modelled products, categories, regions and time for fast analysis.",
      "Designed Power BI dashboards for management and operations, with drill-down to individual items.",
    ],
    architecture: [
      { label: "Ingest", items: ["Sales exports", "Python"] },
      { label: "Warehouse", items: ["Snowflake", "SQL models"] },
      { label: "Reporting", items: ["Power BI", "DAX"] },
    ],
    results: [
      { value: "4", label: "Lenses: product, category, region, time" },
      { value: "Top-N", label: "Best and worst sellers at a glance" },
      { value: "2", label: "Audiences: management and operations" },
    ],
    highlights: ["Revenue trend monitoring", "Top performer ranking", "Regional comparison"],
    stack: ["Power BI", "Snowflake", "SQL", "Python"],
  },
  {
    slug: "chapter-analytics",
    title: "Registration and chapter analytics for a business network",
    client: "Business networking organisation",
    industry: "Associations and events",
    industrySlug: "events",
    services: ["data-engineering"],
    year: "2025",
    visual: "chapters",
    summary:
      "A Power BI dashboard tracking event registrations, revenue and engagement for every chapter of a business network.",
    challenge:
      "Chapter leaders could not compare registrations or revenue across events, and planning relied on manual counts.",
    solution: [
      "Combined registration and business data from PostgreSQL with SQL and Python.",
      "Built chapter-level KPIs for registrations, revenue and engagement.",
      "Designed dashboards that let leaders compare chapters and spot trends between events.",
    ],
    architecture: [
      { label: "Sources", items: ["Registrations", "Business data", "PostgreSQL"] },
      { label: "Processing", items: ["SQL", "Python"] },
      { label: "Reporting", items: ["Power BI"] },
    ],
    results: [
      { value: "Per chapter", label: "Registrations, revenue and engagement" },
      { value: "1", label: "Shared view for all chapter leaders" },
      { value: "Trend", label: "Event-over-event comparison" },
    ],
    highlights: ["Chapter leaderboards", "Event performance", "Revenue tracking"],
    stack: ["Power BI", "SQL", "Python", "PostgreSQL"],
  },
  {
    slug: "ai-multimedia",
    title: "Image vectorisation and text-to-speech for a multimedia tool",
    client: "Multimedia software product",
    industry: "Media and creative software",
    industrySlug: "media",
    services: ["ai-solutions", "backend-apis"],
    year: "2022",
    visual: "ai",
    summary:
      "Built modules that convert raster images to clean SVG and turn text into natural speech inside an existing multimedia application.",
    challenge:
      "Users wanted to scale images without losing quality and to add voice-over without leaving the app.",
    solution: [
      "Built a raster-to-SVG conversion module as a Java service.",
      "Integrated text-to-speech with selectable voices and output formats.",
      "Exposed both through APIs and a React interface inside the existing product.",
    ],
    architecture: [
      { label: "Interface", items: ["React"] },
      { label: "Services", items: ["Java", "Spring Boot", "Dropwizard"] },
      { label: "Processing", items: ["Raster to SVG", "Text to speech"] },
    ],
    results: [
      { value: "2", label: "New modules shipped into the product" },
      { value: "SVG", label: "Resolution-independent output" },
      { value: "API", label: "Both features available to other services" },
    ],
    highlights: ["Vector output for print and web", "Voice-over inside the editor"],
    stack: ["Java", "Spring Boot", "Dropwizard", "React"],
  },
];

export type Industry = {
  slug: string;
  name: string;
  summary: string;
  body: string;
  needs: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare and life sciences",
    summary: "Clinical data, audit trails and privacy by design.",
    body: "Clinical and health software has to be correct, traceable and private. We build platforms with audit trails, encryption and role-based access from day one.",
    needs: ["Electronic data capture", "Audit and compliance trails", "Encrypted personal data", "Role-based access for sites and sponsors"],
  },
  {
    slug: "asset-tracking",
    name: "Consumer safety and asset tracking",
    summary: "QR, real-time alerts and consent-first sharing.",
    body: "From luggage to vehicles to pets, tracking products only work if people trust them. We build scan flows, alerts and privacy controls that keep owners in charge.",
    needs: ["QR and tag generation", "Real-time owner alerts", "Consent-based contact sharing", "Sales and inventory analytics"],
  },
  {
    slug: "home-garden-services",
    name: "Home and garden services",
    summary: "Marketplaces that book trusted local pros.",
    body: "Gardeners, cleaners and repair pros win work on trust. We build booking apps, provider listings, job photos and ratings that make that trust visible, on web and mobile.",
    needs: ["Provider listings and pricing", "Booking and scheduling", "Job photos and ratings", "Apps for customers and providers"],
  },
  {
    slug: "retail",
    name: "Retail and apparel",
    summary: "Sales analytics from raw data to decisions.",
    body: "Retailers and manufacturers sit on rich sales data. We model it, clean it and turn it into dashboards that show what sells, where and why.",
    needs: ["Sales performance dashboards", "Product and category analysis", "Regional comparison", "Snowflake data models"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    summary: "Secure APIs and safe modernisation.",
    body: "Security products must be held to a higher standard. We modernise platforms carefully, with secure APIs, strong tests and close monitoring.",
    needs: ["API modernisation", "Spring Security", "Test coverage", "Observability"],
  },
];

export const process = [
  {
    index: "01",
    title: "Discover",
    body: "We learn the business, the users and the constraints, then agree on what the first release must prove.",
    time: "1 to 2 weeks",
    deliverables: ["Workshop notes and user goals", "Scope and first-release plan", "Fixed or monthly estimate"],
    team: "Lead engineer, product designer",
    you: "Two or three workshops and access to the people who know the problem.",
  },
  {
    index: "02",
    title: "Design",
    body: "Flows, architecture and a clickable prototype, reviewed with you before code is written.",
    time: "2 to 3 weeks",
    deliverables: ["User flows and wireframes", "Clickable Figma prototype", "Architecture and data model"],
    team: "Designer, architect, lead engineer",
    you: "Weekly reviews and quick feedback on the prototype.",
  },
  {
    index: "03",
    title: "Build",
    body: "Two-week sprints with a working demo at the end of each one, tested and documented as we go.",
    time: "Sprint by sprint",
    deliverables: ["Demo on a staging link every sprint", "Automated tests and code review", "Code in your repository from day one"],
    team: "Engineers, QA, lead engineer",
    you: "A demo every two weeks and a say in what comes next.",
  },
  {
    index: "04",
    title: "Launch",
    body: "Load testing, security checks, staged rollout and monitoring from the first hour.",
    time: "1 week",
    deliverables: ["Load and security test results", "Staged rollout plan", "Monitoring and alerting live"],
    team: "DevOps, lead engineer, QA",
    you: "Final sign-off and a launch date that suits your users.",
  },
  {
    index: "05",
    title: "Support",
    body: "We stay on to fix, improve and scale, or hand over cleanly to your own team.",
    time: "Ongoing",
    deliverables: ["Agreed response times", "Monthly health report", "Roadmap for the next release"],
    team: "A named engineer who knows your system",
    you: "Tell us what users need next. We handle the rest.",
  },
];

export const stats = [
  { value: 10, suffix: "+", label: "Years of engineering experience across the team" },
  { value: 9, suffix: "", label: "Platforms and products shown in our work" },
  { value: 1000, suffix: "", label: "Users in SecureTag pre-launch load testing" },
  { value: 5, suffix: ".0", label: "Average rating from delivered client projects" },
];

export const testimonials = [
  {
    quote:
      "It was an absolute pleasure working with Ashish. I will definitely rehire for the next React and Next.js project. To anyone looking for a developer with excellent full-stack skills, he is the one.",
    name: "Verified client",
    role: "Dashboard front end with React and Next.js",
  },
  {
    quote: "Very professional and expert developer.",
    name: "Verified client",
    role: "Enterprise Java mentorship",
  },
];

export const faqs = [
  { q: "What kind of projects do you take on?", a: "Web platforms, mobile apps, back-end services, data pipelines and dashboards, and AI features inside existing products. We do best with products that have real users, real data and a need to be secure." },
  { q: "How do engagements usually work?", a: "Three ways: a fixed-scope project with agreed milestones, a dedicated team that works as an extension of yours, or individual engineers added to your team. We recommend one after a short discovery call." },
  { q: "Can you take over an existing codebase?", a: "Yes. We start with a short technical review covering architecture, security, tests and deployment, then agree on what to fix first before adding new features." },
  { q: "Who owns the code and IP?", a: "You do. Code lives in your repositories from the first commit, and all IP transfers to you on payment." },
  { q: "Do you sign NDAs and work with sensitive data?", a: "Yes. We sign NDAs before detailed discussions and follow least-privilege access, encryption and audit logging for sensitive systems such as clinical data." },
  { q: "Where is Pixiverse based?", a: "Our team is in Gandhinagar, Gujarat, close to Ahmedabad. We meet clients in person across Gujarat and work remotely with teams across India and abroad." },
  // PLACEHOLDER: confirm pricing and timeline answers below.
  { q: "How much does a custom software project cost?", a: "It depends on scope. Small focused builds often start around USD 10,000, while full platforms with web, mobile and admin tools cost more. After a discovery call we send a fixed or monthly price within two working days." },
  { q: "How long does it take to launch a first version?", a: "Most first releases take 8 to 14 weeks, with a working demo every two weeks so you can see progress and change direction early." },
  { q: "Which time zones do you work with?", a: "We are based in India and regularly overlap with teams in Europe, the Middle East and North America for daily stand-ups and reviews." },
];

export const techLogos = [
  "Java", "Spring Boot", "React", "Next.js", "TypeScript", "Flutter", "PostgreSQL", "Snowflake",
  "Databricks", "Power BI", "Kafka", "AWS", "Azure", "Docker", "Supabase", "Python",
];

export const engagement = [
  { title: "Fixed scope", body: "A clear brief, agreed milestones and a fixed price. Best for new products and well-defined features." },
  { title: "Dedicated team", body: "A cross-functional team working only on your product, managed with you sprint by sprint." },
  { title: "Team extension", body: "Senior engineers who join your team, follow your process and start contributing in the first week." },
];

export const values = [
  { title: "Own the outcome", body: "We measure our work by what it does in production, not by tickets closed." },
  { title: "Security by default", body: "Access control, encryption and audit trails are part of the first sprint, not a later phase." },
  { title: "Say it plainly", body: "Clear estimates, honest risks and weekly demos. No surprises at the end of a project." },
  { title: "Leave it better", body: "Documented APIs, tests and runbooks, so any team can carry the product forward." },
];

export const openRoles = [
  { title: "Senior Java Engineer", type: "Full time", location: "Gandhinagar or remote (India)", team: "Engineering" },
  { title: "Frontend Engineer, React and Next.js", type: "Full time", location: "Gandhinagar or remote (India)", team: "Engineering" },
  { title: "Data Engineer, Power BI and Snowflake", type: "Full time", location: "Remote (India)", team: "Data" },
  { title: "Product Designer", type: "Contract", location: "Remote", team: "Design" },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug);
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

/* ------------------------------------------------------------------ */
/* Academic partner (confirmed by the owner).                          */
/* ------------------------------------------------------------------ */

export const partner = {
  name: "InfiVidhya",
  domain: "infividhya.com",
  url: "https://infividhya.com",
  tagline: "Industry training in data, AI, full stack and cyber security",
  location: "Ahmedabad and Anand, Gujarat",
  summary:
    "InfiVidhya is our academic partner. They run hands-on programmes in data science, data engineering, full stack development, cyber security, Power BI, generative AI and clinical research. Together we bring real project briefs into the classroom and give trainees a route into live product work.",
  programs: ["Data Science", "Data Engineering", "Full Stack Development", "Cyber Security", "Power BI", "Gen AI and Agentic AI", "Clinical Research", "Digital Marketing"],
  // PLACEHOLDER: partnership figures, replace with real numbers.
  facts: [
    { value: 10, suffix: "", label: "Industry programmes we help shape" },
    { value: 30, suffix: "+", label: "Trainees mentored on live briefs" },
    { value: 12, suffix: "", label: "Capstone projects reviewed each year" },
  ],
};

/* ------------------------------------------------------------------ */
/* PLACEHOLDER marketing data. Every value below is a dummy figure     */
/* chosen to fill the layout. Replace before launch. See PLACEHOLDERS.md */
/* ------------------------------------------------------------------ */

export const company = {
  founded: 2019, // PLACEHOLDER
  team: "25+", // PLACEHOLDER
  timezoneOverlap: "4 to 6 hours with Europe, the Middle East and US East Coast", // PLACEHOLDER
};

/** Home and About "In numbers" grid. Items marked placeholder are dummy values. */
export const bigStats = [
  { value: 40, suffix: "+", label: "Projects delivered across web, mobile, data and AI", placeholder: true },
  { value: 10, suffix: "+", label: "Years of engineering experience across the team", placeholder: false },
  { value: 25, suffix: "+", label: "Engineers, designers and data specialists", placeholder: true },
  { value: 6, suffix: "", label: "Countries our clients operate from", placeholder: true },
  { value: 92, suffix: "%", label: "Of clients come back or refer us", placeholder: true },
  { value: 98, suffix: "%", label: "Sprint milestones delivered on time", placeholder: true },
  { value: 1000, suffix: "", label: "Users in SecureTag pre-launch load testing", placeholder: false },
  { value: 5, suffix: ".0", label: "Average rating from delivered client projects", placeholder: false },
];

// PLACEHOLDER
/** Anonymised client descriptors for the trust strip. PLACEHOLDER: swap for approved logos. */
export const clientTypes = [
  "Clinical research technology company",
  "Intel 471",
  "Apparel manufacturer and wholesaler",
  "Community care platform",
  "Global enterprise software vendor",
  "Professional association with 24 chapters",
  "Creative AI start-up",
  "Consumer safety product",
];

/** Where clients are. PLACEHOLDER counts. */
export const regions = [
  { name: "India", detail: "Gandhinagar, Ahmedabad, Pune, Bengaluru", count: 18 },
  { name: "United States", detail: "Healthcare, security and SaaS", count: 9 },
  { name: "United Kingdom", detail: "Data and analytics", count: 4 },
  { name: "United Arab Emirates", detail: "Retail and services", count: 4 },
  { name: "Germany", detail: "Enterprise software", count: 3 },
  { name: "Australia", detail: "Start-ups and AI", count: 2 },
];

/** Delivery guarantees shown on Home and Services. Mostly process facts; numbers are PLACEHOLDER. */
export const promises = [
  { title: "Proposal in 48 hours", body: "After a discovery call you get scope, timeline and a fixed or monthly price within two working days." },
  { title: "Demo every two weeks", body: "Working software at the end of every sprint, on a staging link you can click through." },
  { title: "Code in your repository", body: "From the first commit. You own the code and the IP from day one." },
  { title: "Free two-week trial", body: "For dedicated teams: if the fit is wrong in the first two weeks, you do not pay for them." },
];
