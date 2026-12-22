"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// The 3D scene (three.js, ~1.1 MB of JS) is split into its own chunk and only
// mounted once the browser is idle after first paint, so the text and buttons
// appear immediately and the keyboard fades in a moment later.
const FrozenKeyboard = dynamic(() => import("@/components/FrozenKeyboard"), {
  ssr: false,
});

function useIdleMount(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setReady(true), 300);
    return () => window.clearTimeout(t);
  }, []);
  return ready;
}
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import CopyEmail from "@/components/CopyEmail";
import SeasonPicker from "@/components/SeasonPicker";
import ProjectModal, {
  type ProjectDetail,
} from "@/components/ProjectModal";
import { useLanguage } from "@/components/LanguageProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { SKILLS_FLAT } from "@/lib/skills";
import type { Lang } from "@/lib/i18n";

const EMAIL = "saurabh@saurabhbuilds.co.in";

const PHONE = { display: "+91 79726 37505", tel: "+917972637505" };

const LINKS = {
  github: "https://github.com/Saurabh-Chaudhari-18",
  linkedin: "https://www.linkedin.com/in/saurabh-chaudhari18",
};

// Copy lives in per-language objects (English only for now) so the page stays
// a straightforward array.map() at render time. Tech names stay plain strings.
type Localised = Record<Lang, string>;

type Project = ProjectDetail & {
  align: "left" | "right";
  // Featured case studies get a full-screen section each; "design" projects
  // are grouped into one card grid so the page stays short.
  section: "project1" | "project2" | "project3" | "design";
};

const projects: Project[] = [
  {
    num: "01",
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
    highlights: ["openjdk", "springboot", "postgresql", "opentelemetry", "fastapi"],
    badge: { en: "Personal project · in progress" },
    align: "left",
    section: "project1",
  },
  {
    num: "02",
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
    highlights: ["fastapi", "python", "postgresql", "redis", "react", "typescript"],
    badge: { en: "Freelance · client project · code private" },
    align: "right",
    section: "project2",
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
    url: "https://service-center-management.vercel.app/login",
    highlights: ["django", "postgresql", "nextdotjs", "react", "typescript"],
    badge: { en: "Live · 3 businesses subscribed" },
    align: "left",
    section: "project3",
  },
  {
    num: "04",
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
    url: "https://veloura-commerce.vercel.app/",
    github: "https://github.com/Saurabh-Chaudhari-18/veloura-commerce",
    highlights: ["nextdotjs", "react", "typescript"],
    badge: { en: "Web design · e-commerce" },
    align: "left",
    section: "design",
  },
  {
    num: "05",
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
    url: "https://staynest-stays.vercel.app/",
    github: "https://github.com/Saurabh-Chaudhari-18/staynest-stays",
    highlights: ["react"],
    badge: { en: "Web design · hospitality" },
    align: "left",
    section: "design",
  },
  {
    num: "06",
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
    url: "https://kettle-and-crumb-cafe.vercel.app/",
    github: "https://github.com/Saurabh-Chaudhari-18/kettle-and-crumb-cafe",
    highlights: ["nextdotjs", "react", "typescript"],
    badge: { en: "Web design · café" },
    align: "right",
    section: "design",
  },
];

const featured = projects.filter((p) => p.section !== "design");
const designWork = projects.filter((p) => p.section === "design");

const experiences: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
}> = [
  {
    role: { en: "Software Engineer" },
    company: "TRUEBLUE IT Consulting Services",
    period: { en: "Jan 2026 — Present" },
    location: { en: "Hybrid · Bengaluru, India" },
    summary: {
      en: "I build and maintain enterprise web applications across multiple production modules with Java, Spring Boot, Hibernate/JPA and MySQL, using a layered, object-oriented design that keeps services testable and easy to extend.",
    },
    bullets: [
      { en: "RESTful APIs for the web frontend and third-party integrations, documented with Swagger/OpenAPI." },
      { en: "Internal and external endpoints secured with Spring Security, JWT and role-based authorization." },
      { en: "Apache Kafka for event-driven communication, so a traffic spike in one module doesn’t cascade." },
      { en: "Tuned schemas and SQL/JPA queries on data-heavy screens; Docker, Jenkins CI/CD, JUnit and Mockito." },
    ],
    stack: ["Java", "Spring Boot", "Hibernate/JPA", "MySQL", "Kafka", "Docker", "Jenkins"],
  },
  {
    role: { en: "Full Stack Developer" },
    company: "Sun-Net Inc.",
    period: { en: "Jan 2025 — Dec 2025" },
    location: { en: "Onsite · Pune, India" },
    summary: {
      en: "RESTful APIs with Java, Spring Boot, Hibernate and Struts2 for high-traffic enterprise applications, on a Java EE MVC architecture with JSP, JavaScript and jQuery frontends.",
    },
    bullets: [
      { en: "Fetch Bulk Action for legacy Struts2 modules: fewer redundant DB calls, faster loads under concurrent use." },
      { en: "Led the real-time service outage tracker end to end: architecture, data flow and schema." },
      { en: "JMeter load tests on production-scale scenarios; bottlenecks fixed, incidents closed by root-cause analysis." },
      { en: "Spring APIs for an Android payments client; Git + Jenkins CI/CD to AWS EC2, with S3 for assets." },
    ],
    stack: ["Java", "Spring Boot", "Hibernate", "Struts2", "JMeter", "Jenkins", "AWS"],
  },
];

// Track-record tiles: every figure comes straight from the CV.
const PROOF: Array<{ value: string; label: string; source: string }> = [
  { value: "257", label: "backend tests passing", source: "PulseOps" },
  { value: "31", label: "ML tests passing", source: "PulseOps" },
  { value: "241", label: "backend tests on real PostgreSQL and Redis", source: "OmniPost" },
  { value: "33", label: "tables under fail-closed row-level security", source: "PulseOps" },
  { value: "5", label: "browsers in Playwright end-to-end tests", source: "OmniPost" },
  { value: "0", label: "open P0/P1 findings after a full audit", source: "OmniPost" },
];

function pick<T>(loc: Record<Lang, T>, lang: Lang): T {
  return loc[lang];
}

// Hero name split per word so each can rise independently. Whitespace
// preserved as its own span so the line wraps naturally if needed.
function HeroWord({
  text,
  delay,
  className = "",
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();
  const isMobile = useIsMobile();
  const show3d = useIdleMount();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <SmoothScroll>
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content. On mobile
            the canvas lives inside the hero instead (see below) so it scrolls
            away and the rest of the page is clean, fast 2D. */}
        {!isMobile && show3d && (
          <div className="fixed inset-0 z-0 kb-fade-in">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span className="monogram" aria-hidden>
              SC
            </span>
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap"
            >
              Saurabh Chaudhari
            </span>
            {/* Wrapper (not the pill itself) carries the hide: .status-pill
                hard-sets display:inline-flex, which beats Tailwind's .hidden
                due to CSS source order, so hiding must happen on a parent. */}
            <span className="hidden md:inline-flex">
              <span className="status-pill">{t("header.availability")}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <SeasonPicker />
            <span className="hidden md:inline-flex">
            <a
              href={LINKS.github}
                  data-track="github"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="frost-btn !py-1.5 !px-3 !text-xs"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>GitHub</span>
            </a>
            </span>
          </div>
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14"
          >
            {/* Mobile-only 3D centerpiece. Lives inside the hero (scrolls away
                with it) and takes pointer events so keycaps are tappable. */}
            {isMobile && (
              <div className="w-full h-[34vh] mt-12 -mb-4 pointer-events-auto">
                {show3d && (
                  <div className="w-full h-full kb-fade-in">
                    <FrozenKeyboard mobile />
                  </div>
                )}
              </div>
            )}
            <div className="mt-2 md:mt-20">
              <p
                className="font-mono text-sm text-ice-300 mb-5 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
                <span className="caret" aria-hidden />
              </p>
              <h1 className="text-[3.4rem] sm:text-7xl md:text-8xl lg:text-[8.5rem] font-bold tracking-[-0.03em] text-ice-50 leading-[0.92] whitespace-nowrap">
                <HeroWord text="Saurabh" delay={120} />
                <br />
                <HeroWord text="Chaudhari" delay={260} className="text-ice-400" />
              </h1>
              <p
                className="mt-8 text-base sm:text-lg md:text-xl text-ice-200 max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "520ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>
              <p
                className="mt-4 font-mono text-xs sm:text-sm text-ice-300 fade-in-up"
                style={{ ["--d" as string]: "620ms" }}
              >
                {t("hero.meta")}
              </p>

              {/* CTAs */}
              <div
                className="mt-10 flex flex-wrap items-center gap-3 pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "700ms" }}
              >
                <a
                  href="/cv.pdf"
                  data-track="cv"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn frost-btn--primary"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                    <path d="M14 3v5h5" />
                  </svg>
                  {t("hero.cv")}
                </a>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>(
                        '[data-kb-section="contact"]'
                      )
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  {t("hero.hire")}
                </button>
                {/* Mobile-only full-width break: forces the social icons onto
                    their own row below the two primary buttons. Hidden on md+
                    so desktop keeps everything on a single line. */}
                <div className="basis-full h-0 md:hidden" aria-hidden />
                <a
                  href={LINKS.linkedin}
                  data-track="linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <a
                  href={LINKS.github}
                  data-track="github"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Animated scroll indicator at bottom */}
            <div
              className="mt-10 md:mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "900ms" }}
            >
              <span className="scroll-indicator">
                <span>{t("hero.scroll")}</span>
                <span className="scroll-indicator__rail" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-ice-400 hidden sm:inline">
                {t("hero.keysHint")}
              </span>
            </div>
          </section>

          {/* Stack — compact sticky dwell (145vh total, 68vh sticky track) so
              visitors pause to hover the 3D keys, and the Tech Stack header
              scrolls smoothly off-screen before Experience rises into view. */}
          <section
            data-kb-section="stack"
            className="relative md:min-h-[145vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative md:h-[68vh]">
              <div className="md:sticky md:top-20 text-center">
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {t("stack.kicker")}
                  </p>
                </Reveal>
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <div className="mt-4 flex justify-center">
                    <p className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink-1/90 border border-ice-500/30 px-4 py-1.5 text-xs sm:text-sm text-ice-200 shadow-[0_0_24px_rgba(108,173,239,0.12)]">
                      <span
                        className="h-2 w-2 rounded-full bg-ice-400 animate-pulse"
                        aria-hidden
                      />
                      <span>{t("stack.hint")}</span>
                    </p>
                    <p className="md:hidden text-sm sm:text-base text-ice-400">
                      {t("stack.hintMobile")}
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Mobile skills grid (recovers the hover interaction as static
                  content the keyboard can't surface on touch). */}
              {isMobile && (
                <div className="md:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pointer-events-auto">
                  {SKILLS_FLAT.map((s) => (
                    <div
                      key={s.slug}
                      className="flex items-start gap-3 rounded-xl bg-ink-1/90 border border-ink-3 p-4"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={`#${s.hex}`}
                        className="flex-none mt-0.5"
                        aria-hidden
                      >
                        <path d={s.path} />
                      </svg>
                      <div>
                        <p className="text-ice-50 font-medium text-sm">
                          {s.title}
                        </p>
                        <p className="text-ice-400 text-xs mt-0.5 leading-snug">
                          {t(`keyboard.taglines.${s.slug}`)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Experience — title is sticky at top-24 (feels anchored) but sits
              BEHIND the cards (z-0 vs. card wrapper's z-10), so as you scroll
              the card slides over the title. The section has no extra filler
              beyond the cards, so when you scroll past the last card the
              section ends and the title un-pins and exits the viewport at the
              same time — giving the "anchored then both disappear" feel. */}
          <section
            data-kb-section="experience"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("experience.kicker")}
                </p>
              </Reveal>
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("experience.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("experience.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {experiences.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-ink-1/90 border border-ink-3 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location, lang)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary, lang)}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-ice-100 leading-relaxed"
                      >
                        <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Track record — real numbers from the CV, as glass tiles. No
              data-kb-section, so the keyboard keeps its experience pose. */}
          <section
            data-kb-section="proof"
            data-kb-highlights="springboot,postgresql,fastapi,redis"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="max-w-5xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("proof.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">
                  {t("proof.title")}
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-3 text-ice-300">{t("proof.subtitle")}</p>
              </Reveal>
              <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                {PROOF.map((m, i) => (
                  <Reveal
                    key={m.label}
                    delay={i * 70}
                    className="rounded-2xl bg-ink-1/90 border border-ink-3 p-5 sm:p-6 pointer-events-auto"
                  >
                    <p className="font-mono text-4xl sm:text-5xl font-semibold text-ice-50 tracking-tight">
                      {m.value}
                    </p>
                    <p className="mt-2 text-sm text-ice-200 leading-snug">
                      {m.label}
                    </p>
                    <p className="mt-1 font-mono text-xs text-ice-400">
                      {m.source}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Projects */}
          {featured.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={(p.highlights ?? []).join(",")}
              className="relative py-20 md:min-h-screen flex items-center p-6 sm:p-10 md:p-14 overflow-hidden"
            >
              <span
                aria-hidden
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${
                  p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative"
                    : // Right-aligned cards get extra right padding on md+ so
                      // the action buttons ("Ver más") don't sit under the
                      // fixed SectionNav dots on the right edge. On mobile they
                      // collapse to a normal left-aligned full-width card.
                      "max-w-xl relative md:ml-auto md:text-right md:mr-16 lg:mr-24"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {t("projects.kicker")} {p.num}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4">
                    {pick(p.name, lang)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2 py-0.5 mb-4">
                      {pick(p.badge, lang)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc, lang)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-1.5 md:justify-end pointer-events-auto mb-5"
                        : "flex flex-wrap gap-1.5 pointer-events-auto mb-5"
                    }
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-3 md:justify-end pointer-events-auto"
                        : "flex flex-wrap gap-3 pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn"
                    >
                      {t("projects.viewMore")}
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track={`code:${p.num}`}
                        data-cursor="hover"
                        className="frost-btn"
                      >
                        {t("projects.viewCode")}
                      </a>
                    )}
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track={`demo:${p.num}`}
                        data-cursor="hover"
                        className="frost-btn"
                      >
                        {t("projects.openSite")}
                      </a>
                    )}
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Frontend & design work — three UI builds as one compact grid so
              the backend case studies above stay the headline. */}
          <section
            data-kb-section="design"
            data-kb-highlights="react,typescript,nextdotjs"
            className="relative p-6 sm:p-10 md:p-14 py-24"
          >
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("design.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">
                  {t("design.title")}
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-3 text-ice-300 max-w-2xl">{t("design.subtitle")}</p>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
                {designWork.map((p, i) => (
                  <Reveal
                    key={p.num}
                    delay={i * 90}
                    as="article"
                    className="flex flex-col rounded-2xl overflow-hidden bg-ink-1/90 border border-ink-3 pointer-events-auto"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      className="block aspect-[16/9] overflow-hidden bg-ink-2"
                      aria-label={`${t("projects.viewMore")}: ${pick(p.name, lang)}`}
                    >
                      {p.media?.[0] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.media[0]}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.04]"
                        />
                      )}
                    </button>
                    <div className="flex flex-col flex-1 p-5">
                      <h3 className="text-xl font-semibold text-ice-50 leading-snug">
                        {pick(p.name, lang)}
                      </h3>
                      <p className="mt-2 text-sm text-ice-200 leading-relaxed flex-1">
                        {pick(p.desc, lang)}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.slice(0, 4).map((s) => (
                          <span key={s} className="frost-chip">
                            {s}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveProject(p)}
                          data-cursor="hover"
                          className="frost-btn !py-1.5 !px-3 !text-xs"
                        >
                          {t("projects.viewMore")}
                        </button>
                        {p.url && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-track={`demo:${p.num}`}
                            data-cursor="hover"
                            className="frost-btn !py-1.5 !px-3 !text-xs"
                          >
                            {t("projects.openSite")}
                          </a>
                        )}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Contact — copy pinned to the left so the (large, hero-posed)
              keyboard on the right has room to bob its random keys. */}
          <section
            data-kb-section="contact"
            className="relative py-24 md:min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="max-w-xl relative">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("contact.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-6">
                  {t("contact.title")}
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-ice-200 mb-10">{t("contact.body")}</p>
              </Reveal>
              <Reveal delay={240}>
                <div className="flex flex-wrap gap-3 pointer-events-auto">
                  <CopyEmail
                    email={EMAIL}
                    className="frost-btn frost-btn--primary"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                    {EMAIL}
                  </CopyEmail>
                  <a
                    href={`mailto:${EMAIL}`}
                    data-track="email"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.openMail")}
                  </a>
                  <a
                    href={LINKS.github}
                  data-track="github"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.github")}
                  </a>
                  <a
                    href={LINKS.linkedin}
                  data-track="linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.linkedin")}
                  </a>
                  <a
                    href={`tel:${PHONE.tel}`}
                    data-track="phone"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.call")} · {PHONE.display}
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={320}>
              <p className="mt-10 text-sm text-ice-300 pointer-events-auto">
                Need something built for your business?{" "}
                <a
                  href="/work-with-me"
                  data-track="nav:freelance"
                  data-cursor="hover"
                  className="underline underline-offset-4 decoration-ice-600 hover:text-ice-100"
                >
                  Work with me as a freelancer →
                </a>
              </p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.25em] text-ice-400">
                {t("contact.footer")}
              </p>
            </Reveal>
          </section>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
