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
import ProjectModal from "@/components/ProjectModal";
import Link from "next/link";
import { featured, designWork, type ProjectDetail } from "@/lib/projects";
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

type Localised = Record<Lang, string>;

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
      company: "XELENTIX SOLUTIONS PVT LTD",
      period: { en: "Jan 2026 — Present" },
      location: { en: "Hybrid · Hyderabad, India" },
      summary: {
        en: "I build and maintain enterprise web applications across multiple production modules with Java, Spring Boot, Hibernate/JPA and MySQL, using a layered, object-oriented design that keeps services testable and easy to extend.",
      },
      bullets: [
        { en: "RESTful APIs for the web frontend and third-party integrations, documented with Swagger/OpenAPI." },
        { en: "Internal and external endpoints secured with Spring Security, JWT and role-based authorization." },
        { en: "Sped up the legacy global search across equipment and users with database indexes and pagination." },
        { en: "Tuned schemas and SQL/JPA queries to cut response times on data-heavy screens." },
        { en: "Docker, Jenkins CI/CD and production support; JUnit and Mockito tests, and code reviews against SOLID principles." },
      ],
      stack: ["Java", "Spring Boot", "Spring Security", "Hibernate/JPA", "MySQL", "Docker", "Jenkins"],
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
        { en: "Led the real-time service outage tracker end to end: architecture diagrams, data flow and database schema." },
        { en: "Engineered a Fetch Bulk Action in legacy Struts2 modules that loads data in batches of thousands, so owners, admins and managers can pull all their customer data, potentially millions of records, with fewer database calls." },
        { en: "JMeter load tests on production-scale scenarios with the bottlenecks fixed; production incidents resolved through root-cause analysis." },
        { en: "Spring APIs for an Android payments client; Git + Jenkins CI/CD to AWS EC2, with S3 for assets." },
      ],
      stack: ["Java", "Spring Boot", "Hibernate", "Struts2", "JMeter", "Jenkins", "AWS"],
    },
  ];

// Education and certificates, in the same order and wording as the CV.
const EDUCATION = [
  {
    degree: "PG-Diploma in Advanced Computing (PG-DAC)",
    school: "Centre for Development of Advanced Computing (C-DAC)",
    period: "Mar 2023 — Oct 2023",
    grade: "7.4 / 10",
  },
  {
    degree: "Bachelor of Engineering in Mechanical Engineering",
    school: "R C Patel Institute of Technology, Shirpur",
    period: "Jun 2018 — Jun 2022",
    grade: "8.7 / 10 CGPA",
  },
];

const CERTIFICATES = [
  {
    name: "Building Scalable Java Microservices with Spring Boot and Spring Cloud",
    issuer: "Coursera, 2024",
    url: "https://www.coursera.org/account/accomplishments/verify/AZ5RT3X9Q37K",
  },
  {
    name: "Agentic AI Foundations: Build RAG & MCP Chatbots",
    issuer: "Coursera",
    url: "https://coursera.org/share/d2a2a9cf1e690a3795e8b9e1ebdf6097",
  },
  {
    name: "Data Structures and Algorithms",
    issuer: "2024",
    url: "https://drive.google.com/file/d/158dyG-Rg2Ee6g1llPlbGho7yYRjJa9w-/view?usp=drive_link",
  },
];

// Track-record tiles: live use first, then figures counted from the test suites.
const PROOF: Array<{ value: string; label: string; source: string }> = [
  { value: "3", label: "businesses running on ServiceHub every day", source: "ServiceHub" },
  { value: "146", label: "backend tests on a hospital system", source: "MediCore" },
  { value: "257", label: "backend tests passing", source: "PulseOps" },
  { value: "33", label: "tables under fail-closed row-level security", source: "PulseOps" },
  { value: "7", label: "staff roles, checked on every request", source: "MediCore" },
  { value: "241", label: "backend tests on real PostgreSQL and Redis", source: "OmniPost" },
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
  const [activeProject, setActiveProject] = useState<ProjectDetail | null>(null);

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
        <header className="site-header fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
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
              <h1 className="text-[3.4rem] sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] 2xl:text-[8.5rem] font-bold tracking-[-0.03em] text-ice-50 leading-[0.92] whitespace-nowrap">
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
                {/* The stack as plain text, so it can be read at a glance (and
                    by search engines) without hovering the 3D keys. */}
                <Reveal delay={200}>
                  <ul
                    aria-label="Tech stack"
                    className="hidden md:flex mt-5 mx-auto max-w-3xl flex-wrap justify-center gap-1.5 pointer-events-auto"
                  >
                    {SKILLS_FLAT.map((s) => (
                      <li key={s.slug} className="frost-chip">
                        {s.title}
                      </li>
                    ))}
                  </ul>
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
                  className="relative rounded-2xl bg-ink-1 border border-ink-3 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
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

              {/* Education and certificates */}
              <Reveal
                as="article"
                className="relative rounded-2xl bg-ink-1 border border-ink-3 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                  {t("education.title")}
                </h3>
                <ul className="mt-5 space-y-5">
                  {EDUCATION.map((e) => (
                    <li key={e.degree} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div className="max-w-md">
                        <p className="text-ice-50 font-medium leading-snug">{e.degree}</p>
                        <p className="mt-1 text-sm text-ice-300">{e.school}</p>
                      </div>
                      <div className="sm:text-right">
                        <p className="font-mono text-xs text-ice-100">{e.period}</p>
                        <p className="mt-1 font-mono text-xs text-ice-400">{e.grade}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <h4 className="mt-8 pt-6 border-t border-ink-3 text-lg font-semibold text-ice-50">
                  {t("education.certificates")}
                </h4>
                <ul className="mt-4 space-y-3">
                  {CERTIFICATES.map((c) => (
                    <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="text-ice-100 leading-snug max-w-lg">
                        {c.name}
                        <span className="text-ice-400">{" · "}{c.issuer}</span>
                      </p>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="certificate"
                        data-cursor="hover"
                        aria-label={`${t("education.view")}: ${c.name}`}
                        className="text-sm text-ice-200 underline underline-offset-4 decoration-ice-600 hover:text-ice-50"
                      >
                        {t("education.view")}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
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
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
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
                    <Link
                      href={`/projects/${p.slug}`}
                      data-track={`case-study:${p.slug}`}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn frost-btn--primary"
                    >
                      {t("projects.caseStudy")}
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
                    </Link>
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
