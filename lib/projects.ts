// Project data, shared by the homepage cards, the pop-up for design work and
// the case-study pages at /projects/<slug>. Copy lives in per-language objects
// (English only for now). Tech names stay plain strings.
import type { Lang } from "@/lib/i18n";

export type Localised = Record<Lang, string>;

export type ProjectDetail = {
  num: string;
  name: Localised;
  // Main technologies, shown on the card, in the pop-up and on the case-study page.
  stack: string[];
  desc: Localised; // short card copy
  details: Localised; // longer pop-up / case-study intro
  url?: string;
  github?: string;
  badge?: Localised;
  // simple-icons slugs from the 3D keyboard to light up + animate when
  // this project's section is active.
  highlights?: string[];
  // Optional structured case study (Problem / What I built / Hardest
  // decision / Result), rendered as labelled bullet lists under the intro.
  caseStudy?: { label: string; items: string[] }[];
  // Diagram / screenshot URLs for the carousel. When missing the pop-up falls
  // back to stylised placeholder slides.
  media?: string[];
  // One description per `media` entry, used as alt text and as captions.
  mediaAlt?: string[];
};

export type Project = ProjectDetail & {
  align: "left" | "right";
  // Featured case studies get a full-screen section each; "design" projects
  // are grouped into one card grid so the page stays short.
  section: "project1" | "project2" | "project3" | "project4" | "design";
  // Featured projects have their own page at /projects/<slug>.
  slug?: string;
  // Short name without the tagline, for titles and links.
  short?: string;
  // Real product screens shown on the case-study page.
  shots?: { src: string; caption: string }[];
  // One line under the screens' heading, e.g. what data they show.
  shotsNote?: string;
};

export const projects: Project[] = [
  {
    num: "01",
    name: { en: "MediCore — Hospital Management System" },
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Docker"],
    desc: {
      en: "A team project for a 62-bed hospital. I built most of the backend modules of a system covering OPD, inpatients, lab, pharmacy, operation theatre, ICU, billing and claims, in English and Marathi.",
    },
    details: {
      en: "Hospital management system for a 62-bed hospital, in English and Marathi. It is a team project, and I built most of the backend modules. The system covers OPD, inpatients, lab, pharmacy, operation theatre, ICU, billing and insurance claims.",
    },
    caseStudy: [
      {
        label: "Problem",
        items: [
          "Reception, doctors, nurses, the lab, the pharmacy and billing all work on the same patient. Nobody should type the same thing twice, and nobody should see more than their job needs.",
        ],
      },
      {
        label: "What I built",
        items: [
          "Most of the backend modules, in Java 21, Spring Boot and PostgreSQL, as part of a team.",
          "Inpatient care from admission to discharge: a live bed board, NEWS2 early-warning scores, medicine rounds and a running bill.",
          "GST pharmacy billing, and insurance claims from pre-authorisation to payment for PM-JAY, MJPJAY and private cover, with Tally export.",
          "Role checks on every request for seven staff roles, each hospital’s data kept separate, and a log of every sensitive action.",
        ],
      },
      {
        label: "Hardest decision",
        items: [
          "Signed records are never edited. A consultation, report or register entry can only be corrected by an amendment with a reason, so the history always stays complete.",
          "Payments are safe to retry: if the network drops and the request is sent again, the payment is still recorded once. Patient, token, bill and receipt numbers never repeat.",
        ],
      },
      {
        label: "The full system",
        items: [
          "One patient record for every department: a test ordered by the doctor reaches the lab, the bill and the patient’s timeline on its own.",
          "Legal registers filled from daily work, including PC&PNDT Form F, medico-legal cases, Schedule H1, narcotics and biomedical waste.",
          "Online booking without sign-in, a waiting-room token screen, and prescriptions with dose directions in Marathi.",
        ],
      },
      {
        label: "Result",
        items: [
          "The first client, a 62-bed hospital, has approved the first version. It runs on demo data today and is not in live use yet.",
          "146 automated backend tests check the main rules, and the whole system ships as one Docker setup with HTTPS.",
        ],
      },
    ],
    media: [
      "/projects/medicore/request-path.svg",
      "/projects/medicore/safeguards.svg",
    ],
    mediaAlt: [
      "MediCore request path: from a staff screen through role and hospital checks to one shared patient record",
      "MediCore safeguards and proof: signed records, safe payments, consent checks and tests",
    ],
    highlights: ["openjdk", "springboot", "postgresql", "docker"],
    badge: { en: "Client project · team · first version approved" },
    align: "left",
    section: "project1",
    slug: "medicore",
    short: "MediCore",
    shotsNote:
      "The first version, running on made-up demo data. Hospital and doctor names and phone numbers are hidden.",
    shots: [
      { src: "/projects/medicore/dashboard.webp", caption: "Owner's day book: beds in use by ward, visits, collections and what needs attention" },
      { src: "/projects/medicore/bed-board.webp", caption: "Bed board: 62 beds across 8 wards, with who is in each bed and for how long" },
      { src: "/projects/medicore/appointments.webp", caption: "Reception: online bookings and today's queue, with check-in and WhatsApp confirmation" },
      { src: "/projects/medicore/claims.webp", caption: "Claims by payer, the monthly Form F deadline, and stock that is low or expired" },
    ],
  },
  {
    num: "02",
    name: { en: "PulseOps — Observability & Incident Intelligence" },
    stack: [
      "Java 21",
      "Spring Boot 3.5",
      "PostgreSQL 16",
      "OpenTelemetry",
      "FastAPI",
      "React",
      "TypeScript",
    ],
    desc: {
      en: "Multi-tenant APM SaaS. Connect any app through the OpenTelemetry Java agent, OTLP or REST, and watch latency, errors, logs, traces and slow SQL from one dashboard.",
    },
    details: {
      en: 'Multi-tenant APM SaaS: connect any app through the OpenTelemetry Java agent, OTLP or REST, then watch latency, errors, logs, traces and slow SQL from one dashboard.',
    },
    github: "https://github.com/Saurabh-Chaudhari-18/PULSEOPS",
    caseStudy: [
      {
        label: "Problem",
        items: [
          'Teams need latency, errors, logs, traces and slow SQL per service, from any app, without one tenant ever seeing another tenant’s data.',
        ],
      },
      {
        label: "What I built",
        items: [
          'OTLP/HTTP protobuf ingestion for traces, logs and metrics, with a decompression-bomb cap, per-key rate limits and hashed, rotatable API keys.',
          'Per-minute aggregates with p50/p95/p99 computed from mergeable histograms.',
          'A Python FastAPI ML service with robust median/MAD baselines, plus an incident correlator that groups anomalies into deduplicated incidents with timelines and evidence.',
        ],
      },
      {
        label: "Hardest decision",
        items: [
          'Tenant isolation in depth: per-transaction tenant context in a Spring Boot modular monolith, plus fail-closed PostgreSQL row-level security on 33 tables. A bug in app code returns nothing, never someone else’s rows.',
          'JWT with rotating refresh tokens and reuse detection, RBAC and audit logging.',
        ],
      },
      {
        label: "Result",
        items: [
          'Against an instrumented Spring Boot service, an injected slow-database fault opened exactly one critical incident grouping its four anomalies.',
          '257 backend tests (JUnit 5, Mockito, PostgreSQL integration) and 31 ML tests passing.',
        ],
      },
    ],
    media: [
      "/projects/pulseops/request-path.svg",
      "/projects/pulseops/safeguards.svg",
    ],
    mediaAlt: [
      "PulseOps request path: how telemetry moves from an app to the dashboard",
      "PulseOps safeguards and proof: tenant isolation and test coverage",
    ],
    highlights: ["openjdk", "springboot", "postgresql", "opentelemetry", "fastapi"],
    badge: { en: "Personal project · in progress" },
    align: "right",
    section: "project2",
    slug: "pulseops",
    short: "PulseOps",
  },
  {
    num: "03",
    name: { en: "ServiceHub — Repairs & GST Billing" },
    stack: [
      "Django REST",
      "PostgreSQL",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "TanStack Query",
    ],
    desc: {
      en: "Subscription SaaS for computer and laptop service centers that I built and run, in daily use at three businesses: job intake, diagnostics, GST invoicing and delivery across 20+ pages.",
    },
    details: {
      en: 'Subscription SaaS for computer and laptop service centers that I built and run, in daily use at three businesses: job intake, diagnostics, GST invoicing and delivery across 20+ pages.',
    },
    github: "https://github.com/Saurabh-Chaudhari-18/Service_center_management",
    caseStudy: [
      {
        label: "Problem",
        items: [
          'Repair shops run intake, diagnostics, GST invoicing and delivery across branches, and every invoice has to be tax-compliant.',
        ],
      },
      {
        label: "What I built",
        items: [
          'Django REST + Next.js platform with JWT, database-driven RBAC, tenant isolation through PostgreSQL row-level security, Fernet-encrypted device and BIOS passwords, and a job-status state machine with enforced transitions.',
          'GST billing with automatic CGST/SGST/IGST split, PDF invoices, Excel exports, GSTR-1/3B reports and sequential branch-scoped invoice numbers.',
        ],
      },
      {
        label: "Hardest decision",
        items: [
          'Pessimistic row locking (SELECT … FOR UPDATE) for inventory rather than optimistic retries: a lost race here means selling stock you don’t have.',
        ],
      },
      {
        label: "Result",
        items: [
          'Live on a subscription and in daily use at three businesses. I run hosting, updates and support; customers just log in.',
          'About 275 backend tests (including tenant-isolation, concurrency and RBAC checks) and 41 Vitest test files, run in CI on every push.',
        ],
      },
    ],
    media: [
      "/projects/service-center/request-path.svg",
      "/projects/service-center/safeguards.svg",
    ],
    mediaAlt: [
      "ServiceHub request path: Next.js app, Django REST, row lock, GST engine, PostgreSQL and exports",
      "ServiceHub safeguards and proof: tenant isolation, encryption and tests",
    ],
    url: "https://service-center-management.vercel.app/login",
    highlights: ["django", "postgresql", "nextdotjs", "react", "typescript"],
    badge: { en: "Live · 3 businesses subscribed" },
    align: "left",
    section: "project3",
    slug: "servicehub",
    short: "ServiceHub",
    shots: [
      { src: "/projects/servicehub/dashboard.webp", caption: "Dashboard: today's jobs, quick actions, revenue and pending payments" },
      { src: "/projects/servicehub/job-card.webp", caption: "Job card: customer, device, diagnosis, parts and status" },
      { src: "/projects/servicehub/gst-invoice.webp", caption: "GST invoice with HSN/SAC codes, tax and payment summary" },
      { src: "/projects/servicehub/inventory.webp", caption: "Inventory: parts catalogue, stock levels, cost and selling price" },
    ],
  },
  {
    num: "04",
    name: { en: "OmniPost — B2B Social Media SaaS" },
    stack: [
      "FastAPI",
      "Python 3.12",
      "PostgreSQL 16",
      "Celery + Redis",
      "Cloudflare R2",
      "React",
      "TypeScript",
      "Tailwind",
    ],
    desc: {
      en: "Built end to end for a client: agencies manage brands, route posts through approval, then schedule or publish to Facebook, Instagram and LinkedIn.",
    },
    details: {
      en: 'B2B social media SaaS built end to end for a client: agencies manage brands, route posts through approval, then schedule or publish to Facebook, Instagram and LinkedIn.',
    },
    caseStudy: [
      {
        label: "Problem",
        items: [
          'Agencies need client sign-off before anything goes out, and every scheduled post must publish exactly once, on every account.',
        ],
      },
      {
        label: "What I built",
        items: [
          'Approval workflow with an enforced status state machine and approver ≠ creator separation of duties.',
          'No-login client approval links, deadlines with email reminders, a printable approval certificate and a staff admin console.',
          'Meta Graph API OAuth with appsecret_proof and signed webhooks, Fernet-encrypted tokens, workspace multi-tenancy, RBAC and an append-only audit log.',
        ],
      },
      {
        label: "Hardest decision",
        items: [
          'Approvals are bound to a fingerprint of the caption and media IDs, so any later edit invalidates the approval and cancels queued jobs.',
          'Publishing uses a row-locked finalizer, a commit barrier and a needs-review state for unknown outcomes instead of blind retries, so nothing double-posts.',
        ],
      },
      {
        label: "Result",
        items: [
          'Every P0/P1 finding from a full product audit fixed, including two concurrency paths that could skip or double-post.',
          '241 backend tests on real PostgreSQL and Redis, Playwright E2E on five browser configurations, and a Docker Compose deployment stack with Caddy TLS, daily backups and Sentry.',
        ],
      },
    ],
    media: [
      "/projects/omnipost/request-path.svg",
      "/projects/omnipost/safeguards.svg",
    ],
    mediaAlt: [
      "OmniPost request path: from draft and approval to scheduled publishing",
      "OmniPost safeguards and proof: approval integrity and exactly-once publishing",
    ],
    highlights: ["fastapi", "python", "postgresql", "redis", "react", "typescript"],
    badge: { en: "Freelance · client project · code private" },
    align: "right",
    section: "project4",
    slug: "omnipost",
    short: "OmniPost",
  },
  {
    num: "05",
    name: { en: "Véloura — Editorial E-Commerce Storefront" },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Zustand",
      "Framer Motion",
    ],
    desc: {
      en: "High-speed headless retail storefront featuring instant faceted filtering, URL-synced search, multi-variant product galleries and an optimistic slide-out cart drawer.",
    },
    details: {
      en: "High-speed editorial storefront built with Next.js App Router, React Server Components and streaming product detail pages. Includes a responsive megamenu, Embla carousels, nuqs URL state for sub-second discovery across categories, price ranges and ratings, optimistic slide-out cart drawer updates, and standalone catalog, review and category datasets.",
    },
    media: [
      "/projects/veloura/shot-1.webp",
      "/projects/veloura/shot-2.webp",
      "/projects/veloura/preview.svg",
      "/projects/veloura/highlights.svg",
    ],
    mediaAlt: [
      "Véloura storefront home page",
      "Véloura product listing with filters",
      "Véloura preview",
      "Véloura feature highlights",
    ],
    url: "https://veloura-commerce.vercel.app/",
    github: "https://github.com/Saurabh-Chaudhari-18/veloura-commerce",
    highlights: ["nextdotjs", "react", "typescript"],
    badge: { en: "Web design · e-commerce" },
    align: "left",
    section: "design",
  },
  {
    num: "06",
    name: { en: "StayNest — Boutique Hotel & Stay Booking UI" },
    stack: [
      "React 19",
      "Vite 8",
      "Tailwind CSS v4",
      "Framer Motion",
      "Radix UI",
      "React Router",
    ],
    desc: {
      en: "Modern luxury hospitality and resort booking experience with editorial Cormorant Garamond typography, smart stay discovery, interactive room selection and reservation checkout.",
    },
    details: {
      en: "Boutique hospitality booking experience featuring eight curated properties across Mumbai, Goa, Jaipur, Kyoto, Bali, New Delhi and Santorini. Includes rotating photo carousels, price/rating/city filtering, natural-language stay search, hotel Q&A assistant, localStorage wishlist persistence and a complete reservation-to-confirmation flow.",
    },
    media: [
      "/projects/staynest/shot-1.webp",
      "/projects/staynest/shot-2.webp",
      "/projects/staynest/preview.svg",
      "/projects/staynest/highlights.svg",
    ],
    mediaAlt: [
      "StayNest home page with stay search",
      "StayNest stay listing",
      "StayNest preview",
      "StayNest feature highlights",
    ],
    url: "https://staynest-stays.vercel.app/",
    github: "https://github.com/Saurabh-Chaudhari-18/staynest-stays",
    highlights: ["react"],
    badge: { en: "Web design · hospitality" },
    align: "left",
    section: "design",
  },
  {
    num: "07",
    name: { en: "Kettle & Crumb — Café Website with QR Table Ordering" },
    stack: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
    ],
    desc: {
      en: "Demo café site built to pitch café owners: menu with veg marks and search, QR table ordering, a WhatsApp order cart and table booking.",
    },
    details: {
      en: "A café website designed and developed to pitch café owners. Guests scan the QR code on their table and the menu opens with the table number filled in; they add items, leave a note for the kitchen and send the order to the café's WhatsApp, with no app, login or delivery-app commission. Includes table booking sent to WhatsApp, printable QR cards for staff, veg/egg/non-veg marks, search and a veg-only filter. Name, phone, hours and address all come from one config file, so it can be set up for a real café in minutes.",
    },
    media: [
      "/projects/kettle-and-crumb/shot-1.webp",
      "/projects/kettle-and-crumb/shot-2.webp",
      "/projects/kettle-and-crumb/shot-3.webp",
      "/projects/kettle-and-crumb/shot-4.webp",
    ],
    mediaAlt: [
      "Kettle & Crumb café home page",
      "Kettle & Crumb menu with categories and veg marks",
      "Kettle & Crumb order cart sent on WhatsApp",
      "Kettle & Crumb printable table QR codes",
    ],
    url: "https://kettle-and-crumb-cafe.vercel.app/",
    github: "https://github.com/Saurabh-Chaudhari-18/kettle-and-crumb-cafe",
    highlights: ["nextdotjs", "react", "typescript"],
    badge: { en: "Web design · café" },
    align: "right",
    section: "design",
  },
];

export const featured = projects.filter((p) => p.section !== "design");
export const designWork = projects.filter((p) => p.section === "design");


export const caseStudies = featured.filter(
  (p): p is Project & { slug: string; short: string } => Boolean(p.slug && p.short)
);

export function caseStudyBySlug(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}
