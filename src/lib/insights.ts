export type CoverArt = "checklist" | "audit" | "consent" | "warehouse";

/* Insights (blog) articles. Dates and authorship are PLACEHOLDER until the owner confirms. */

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO, PLACEHOLDER
  readTime: string;
  author: string;
  service: string;
  keywords: string[];
  art: CoverArt;
  body: { h?: string; p: string[]; list?: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "choosing-a-software-development-company-in-ahmedabad-gandhinagar",
    title: "How to choose a software development company in Ahmedabad and Gandhinagar",
    excerpt: "Ten questions that separate a dependable engineering partner from a team that only looks good in a proposal.",
    category: "Buying guide",
    date: "2026-11-18",
    readTime: "6 min read",
    author: "Pixiverse Engineering",
    service: "product-engineering",
    keywords: ["software development company in Ahmedabad", "software company in Gandhinagar", "hire developers Gujarat", "custom software development India"],
    art: "checklist",
    body: [
      {
        p: [
          "Gujarat now has hundreds of software firms, from two-person studios to large IT services companies. Most proposals look similar: a tech stack, a timeline and a price. The differences show up months later, when the product meets real users. These are the questions we would ask if we were on your side of the table.",
        ],
      },
      {
        h: "1. Who will actually write the code?",
        p: ["Ask for the names and experience of the engineers who will work on your product, not the sales team. A senior team that stays for the whole project is worth more than a larger team that rotates."],
      },
      {
        h: "2. Can they show something that runs in production?",
        p: ["Screenshots are easy. Ask for a live product, an architecture diagram and the numbers that matter for it: users, uptime, response times or data volumes."],
      },
      {
        h: "3. How often will you see working software?",
        p: ["Good teams demo every one or two weeks on a staging link. If the first demo is planned for month three, the risk sits with you."],
      },
      {
        h: "4. Where does the code live?",
        p: ["It should live in your repository from the first commit, with IP transferring to you on payment. Avoid arrangements where the code is handed over only at the end."],
      },
      {
        h: "5. How do they handle security and personal data?",
        p: ["Ask about access control, encryption, audit logs and how secrets are stored. If you handle health, financial or identity data, ask which of these are in the first sprint."],
      },
      {
        h: "More questions worth asking",
        p: ["The remaining five are quicker to check but just as telling:"],
        list: [
          "What does testing look like, and who writes the tests?",
          "How are estimates produced, and what happens when scope changes?",
          "Who supports the product after launch, and on what terms?",
          "What time-zone overlap will you get for calls and reviews?",
          "Can you speak to a client whose project went wrong, and hear how it was fixed?",
        ],
      },
      {
        h: "Local partner, global standards",
        p: [
          "Working with a team in Gandhinagar or Ahmedabad gives you face-to-face workshops when they matter and Indian cost structures, but you should still expect the documentation, testing and security practices of a global product company. That is the standard we hold ourselves to at Pixiverse.",
        ],
      },
    ],
  },
  {
    slug: "audit-trails-in-clinical-data-capture",
    title: "What an audit trail really needs in a clinical data capture platform",
    excerpt: "Old value, new value, who, when and why. A practical look at building audit trails that stand up to sponsor and regulator review.",
    category: "Healthcare",
    date: "2026-10-29",
    readTime: "7 min read",
    author: "Pixiverse Engineering",
    service: "backend-apis",
    keywords: ["EDC audit trail", "clinical trial software development", "21 CFR Part 11 audit trail", "electronic data capture platform"],
    art: "audit",
    body: [
      {
        p: [
          "In clinical research, the data is only as credible as the record of how it changed. Regulators such as the US FDA expect electronic records to carry secure, computer-generated, time-stamped audit trails, and sponsors check them closely during monitoring and inspections. Here is how we approach them when building an electronic data capture (EDC) platform.",
        ],
      },
      {
        h: "Capture every change, not just the latest state",
        p: ["Each create, edit and delete should produce an entry with the user, the timestamp, the field, the old value, the new value and the reason for the change. A later edit must never overwrite or hide an earlier one."],
      },
      {
        h: "Make the reason for change mandatory",
        p: ["After a form is submitted, any change should require a reason chosen from a controlled list, with free text where needed. This one rule answers most of the questions a monitor will ask."],
      },
      {
        h: "Make the log tamper-evident",
        p: ["Store audit entries in an append-only table and chain them with hashes, so any alteration breaks the chain and shows up in a routine integrity check. Restrict database roles so that no application user can update or delete audit rows."],
      },
      {
        h: "Design for the reader",
        p: ["An audit trail is read by monitors, data managers and auditors, often under time pressure. Filters by subject, form, user and change type, plus clear before-and-after values, matter as much as the storage design."],
        list: [
          "Filter by subject, visit, form, user and change type",
          "Show old and new values side by side",
          "Export to CSV or PDF for inspections",
          "Keep entries readable for the full retention period",
        ],
      },
      {
        h: "Test it like a feature",
        p: ["We write automated tests that edit data through the API and assert the exact audit entries produced. Audit behaviour is too important to verify only by hand before a release."],
      },
    ],
  },
  {
    slug: "privacy-first-qr-tags-consent-before-contact",
    title: "Consent before contact: designing privacy-first QR tags",
    excerpt: "Why we rebuilt SecureTag so that nothing is shared until the owner says yes, and what that changed in the architecture.",
    category: "Product",
    date: "2026-10-08",
    readTime: "5 min read",
    author: "Pixiverse Engineering",
    service: "product-engineering",
    keywords: ["privacy-first QR code", "QR tag for vehicles", "lost and found QR tag", "Supabase realtime app"],
    art: "consent",
    body: [
      {
        p: [
          "The first version of SecureTag let anyone who scanned a tag call or message the owner through a masked channel. It worked, but owners told us they still felt exposed: a stranger could start a conversation at any time. For version two we flipped the model.",
        ],
      },
      {
        h: "The owner decides, every time",
        p: ["A scan now creates a request with a reason and an optional message. The owner gets a realtime alert and chooses to accept or decline. Until they accept, the person scanning sees nothing personal at all."],
      },
      {
        h: "Short-lived by design",
        p: ["Accepted conversations run through a relay that closes on its own. Live location, if shared, expires after a set time. Messages are deleted a day after the chat ends. Privacy is the default, not a setting to find."],
      },
      {
        h: "What changed in the stack",
        p: ["Version one ran on Java and Spring Boot services on AWS. Version two moved to Next.js and Supabase, using realtime channels for alerts and row-level security so each owner can only ever read their own tags and requests."],
        list: [
          "Realtime alerts instead of polling",
          "Row-level security on every table",
          "Lost Mode as the one deliberate exception, chosen by the owner",
        ],
      },
      {
        h: "The lesson",
        p: ["Privacy features are easiest to build when they shape the data model from the start. Retrofitting consent onto a system designed for open contact would have taken longer than the rebuild."],
      },
    ],
  },
  {
    slug: "move-bi-transforms-into-the-warehouse",
    title: "Move your BI transforms into the warehouse: a practical checklist",
    excerpt: "Slow reports and numbers that disagree usually come from logic scattered across dashboards. Here is how we consolidate it.",
    category: "Data",
    date: "2026-09-16",
    readTime: "6 min read",
    author: "Pixiverse Engineering",
    service: "data-engineering",
    keywords: ["Power BI consulting India", "Snowflake data engineering", "data warehouse modernisation", "BI performance"],
    art: "warehouse",
    body: [
      {
        p: [
          "When every report carries its own copy of the business logic, numbers drift apart and refreshes slow down. Moving that logic into the warehouse gives one tested definition of each metric. This is the checklist we follow.",
        ],
      },
      {
        h: "Start with the metrics people argue about",
        p: ["List the five numbers leadership disagrees on most often, such as net revenue or active customers. Write down one agreed definition for each before touching any code."],
      },
      {
        h: "Build in layers",
        p: ["Keep raw data untouched, clean it in a staging layer, and build business-ready tables in a mart layer. Reports should read only from the mart."],
        list: ["raw: exactly as loaded", "staging: typed, deduplicated, validated", "mart: business definitions, ready for reporting"],
      },
      {
        h: "Gate refreshes on quality checks",
        p: ["Run checks for duplicates, missing keys and reconciliation with the source system before a report refreshes. A failed check should stop the refresh and alert the team, rather than publish wrong numbers."],
      },
      {
        h: "Measure the result",
        p: ["Track refresh time, warehouse cost and the number of report-level calculations removed. In our projects, moving transforms into the warehouse has typically cut daily run times substantially while making reports easier to maintain."],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
};
