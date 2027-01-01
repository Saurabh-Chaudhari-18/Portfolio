"use client";

import Link from "next/link";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SeasonPicker from "@/components/SeasonPicker";
import { caseStudies, caseStudyBySlug } from "@/lib/projects";

// One page per featured project, at /projects/<slug>, so a case study has its
// own address: it can be linked from the CV, LinkedIn or a message, and found
// through search. The content is the same data the homepage cards use
// (lib/projects.ts), laid out to be read top to bottom.

const EMAIL = "saurabh@saurabhbuilds.co.in";
const LINKEDIN = "https://www.linkedin.com/in/saurabh-chaudhari18";

const card = "rounded-2xl bg-ink-1/90 border border-ink-3";
const kicker = "font-mono text-sm text-ice-400 mb-3";
const h2 = "text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ice-50 leading-[1.05]";
const section = "p-6 sm:p-10 md:p-14 py-14 sm:py-16";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function CaseStudyPage({ slug }: { slug: string }) {
  const p = caseStudyBySlug(slug);
  if (!p) return null;
  const others = caseStudies.filter((o) => o.slug !== p.slug);
  const [problem, ...rest] = p.caseStudy ?? [];

  return (
    <SmoothScroll>
      <div className="relative">
        <header className="site-header fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" data-cursor="hover">
            <span className="monogram" aria-hidden>
              SC
            </span>
            <span className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap">Saurabh Chaudhari</span>
          </Link>
          <div className="flex items-center gap-2">
            <SeasonPicker />
            {/* The wrapper carries the hide: .frost-btn sets its own display,
                which would beat Tailwind's .hidden on the link itself. */}
            <span className="hidden sm:inline-flex">
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-track={`cv:case-study-${p.slug}`}
                data-cursor="hover"
                className="frost-btn !py-1.5 !px-3 !text-xs whitespace-nowrap"
              >
                Download CV
              </a>
            </span>
          </div>
        </header>

        <main className="relative z-10">
          {/* Intro */}
          <section className="p-6 sm:p-10 md:p-14 pt-28 sm:pt-32 md:pt-36 pb-10">
            <div className="max-w-5xl mx-auto">
              <p className="font-mono text-sm text-ice-300 mb-5 fade-in-up" style={{ ["--d" as string]: "0ms" }}>
                <Link href="/" className="hover:text-ice-50 transition-colors" data-cursor="hover">
                  ← all projects
                </Link>
                <span className="mx-3 text-ice-600">/</span>
                case study {p.num}
              </p>
              <h1
                className="text-[2.3rem] sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] text-ice-50 leading-[1.04] fade-in-up"
                style={{ ["--d" as string]: "100ms" }}
              >
                {p.name.en}
              </h1>
              {p.badge && (
                <p className="mt-5 fade-in-up" style={{ ["--d" as string]: "180ms" }}>
                  <span className="inline-block text-[11px] uppercase tracking-widest text-ice-200 border border-ice-700 rounded-full px-3 py-1">
                    {p.badge.en}
                  </span>
                </p>
              )}
              <p className="mt-6 text-lg sm:text-xl text-ice-200 max-w-3xl leading-relaxed fade-in-up" style={{ ["--d" as string]: "260ms" }}>
                {p.details.en}
              </p>
              <div className="mt-8 flex flex-wrap gap-3 fade-in-up" style={{ ["--d" as string]: "340ms" }}>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`demo:case-study-${p.slug}`}
                    data-cursor="hover"
                    data-magnetic
                    className="frost-btn frost-btn--primary"
                  >
                    <Arrow /> Open the live system
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`code:case-study-${p.slug}`}
                    data-cursor="hover"
                    data-magnetic
                    className={p.url ? "frost-btn" : "frost-btn frost-btn--primary"}
                  >
                    View the code
                  </a>
                )}
                <a href="#contact" data-cursor="hover" className="frost-btn">
                  Talk to me about it
                </a>
              </div>
              <ul aria-label="Stack" className="mt-8 flex flex-wrap gap-1.5 fade-in-up" style={{ ["--d" as string]: "420ms" }}>
                {p.stack.map((s) => (
                  <li key={s} className="frost-chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Problem */}
          {problem && (
            <section className={section}>
              <div className="max-w-5xl mx-auto">
                <Reveal>
                  <p className={kicker}>{"// the problem"}</p>
                </Reveal>
                {problem.items.map((it) => (
                  <Reveal key={it} delay={80}>
                    <p className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] text-ice-50 leading-[1.2] max-w-4xl">{it}</p>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Diagrams */}
          {p.media && p.media.length > 0 && (
            <section className={section}>
              <div className="max-w-5xl mx-auto">
                <Reveal>
                  <p className={kicker}>{"// how it fits together"}</p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className={h2}>Architecture and safeguards</h2>
                </Reveal>
                <div className="mt-8 space-y-6">
                  {p.media.map((src, i) => (
                    <Reveal key={src} delay={i * 80} as="figure">
                      <a href={src} target="_blank" rel="noopener noreferrer" data-track={`diagram:${p.slug}`} data-cursor="hover" className="block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={p.mediaAlt?.[i] ?? `${p.short} diagram ${i + 1}`}
                          width={1600}
                          height={800}
                          loading={i === 0 ? "eager" : "lazy"}
                          className="w-full h-auto rounded-2xl border border-ink-3"
                        />
                      </a>
                      {p.mediaAlt?.[i] && <figcaption className="mt-2 text-xs text-ice-400">{p.mediaAlt[i]}</figcaption>}
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* What I built / Hardest decision / Result */}
          {rest.length > 0 && (
            <section className={section}>
              <div className="max-w-5xl mx-auto grid grid-cols-1 gap-4">
                {rest.map((sec, i) => (
                  <Reveal
                    key={sec.label}
                    delay={i * 60}
                    as="article"
                    className={`${card} grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-4 md:gap-8 p-6 sm:p-8`}
                  >
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-ice-50 leading-[1.1]">{sec.label}</h2>
                    <ul className="space-y-3">
                      {sec.items.map((it) => (
                        <li key={it} className="flex gap-3 text-ice-100 leading-relaxed">
                          <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Product screens */}
          {p.shots && (
            <section className={section}>
              <div className="max-w-5xl mx-auto">
                <Reveal>
                  <p className={kicker}>{"// the product"}</p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className={h2}>Screens from the real system</h2>
                </Reveal>
                {p.shotsNote && (
                  <Reveal delay={120}>
                    <p className="mt-4 text-ice-200 max-w-2xl leading-relaxed">{p.shotsNote}</p>
                  </Reveal>
                )}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {p.shots.map((g, i) => (
                    <Reveal key={g.src} delay={i * 60} as="figure">
                      <a href={g.src} target="_blank" rel="noopener noreferrer" data-track={`shot:case-study-${p.slug}`} data-cursor="hover" className="block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={g.src}
                          alt={`${p.short}: ${g.caption}`}
                          loading="lazy"
                          className="w-full aspect-[2/1] object-contain rounded-xl border border-ink-3 bg-[#eef0fb]"
                        />
                      </a>
                      <figcaption className="mt-2 text-xs text-ice-400">{g.caption}</figcaption>
                    </Reveal>
                  ))}
                </div>
                {p.slug === "servicehub" && (
                  <Reveal delay={120}>
                    <p className="mt-6 text-sm text-ice-300">
                      Run a service center?{" "}
                      <Link
                        href="/service-center-software"
                        data-track="industry:case-study-servicehub"
                        className="underline underline-offset-4 decoration-ice-600 hover:text-ice-50"
                      >
                        See what ServiceHub does for your shop
                      </Link>
                    </p>
                  </Reveal>
                )}
              </div>
            </section>
          )}

          {/* Contact */}
          <section id="contact" className={section}>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
              <Reveal className={`${card} p-6 sm:p-8`}>
                <p className={kicker}>{"// hiring?"}</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-ice-50 leading-[1.1]">
                  Hiring for a backend or full-stack role?
                </h2>
                <p className="mt-3 text-ice-200 leading-relaxed">
                  I’m a Java backend and full-stack engineer with 2 years of experience, based in Pune and open to roles anywhere in India.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="/cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`cv:case-study-${p.slug}-footer`}
                    data-cursor="hover"
                    className="frost-btn frost-btn--primary"
                  >
                    Download CV
                  </a>
                  <a href={`mailto:${EMAIL}`} data-track={`email:case-study-${p.slug}`} data-cursor="hover" className="frost-btn">
                    {EMAIL}
                  </a>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" data-track={`linkedin:case-study-${p.slug}`} data-cursor="hover" className="frost-btn">
                    LinkedIn
                  </a>
                </div>
              </Reveal>
              <Reveal delay={80} className={`${card} p-6 sm:p-8`}>
                <p className={kicker}>{"// need one built?"}</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-ice-50 leading-[1.1]">
                  Need something like this for your business?
                </h2>
                <p className="mt-3 text-ice-200 leading-relaxed">
                  I take on a small number of client projects: websites, web apps and business software, with a free call and a fixed quote in writing.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/work-with-me" data-track={`freelance:case-study-${p.slug}`} data-cursor="hover" className="frost-btn">
                    Work with me →
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Other case studies */}
          <section className="p-6 sm:p-10 md:p-14 pt-6 pb-24">
            <div className="max-w-5xl mx-auto">
              <Reveal>
                <p className={kicker}>{"// more case studies"}</p>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {others.map((o, i) => (
                  <Reveal key={o.slug} delay={i * 80}>
                    <Link
                      href={`/projects/${o.slug}`}
                      data-track={`case-study:${o.slug}`}
                      data-cursor="hover"
                      className={`group block h-full ${card} p-6 transition-colors hover:border-ice-500/60`}
                    >
                      <p className="font-mono text-xs text-ice-400">{o.badge?.en}</p>
                      <h3 className="mt-2 text-xl font-semibold text-ice-50">{o.name.en}</h3>
                      <p className="mt-2 text-sm text-ice-200 leading-relaxed">{o.desc.en}</p>
                      <p className="mt-3 text-sm font-semibold text-ice-300 group-hover:text-ice-50 transition-colors">Read the case study →</p>
                    </Link>
                  </Reveal>
                ))}
              </div>
              <p className="mt-14 text-center text-[11px] uppercase tracking-[0.25em] text-ice-400">
                © 2026 Saurabh Chaudhari · Saurabh Builds
              </p>
            </div>
          </section>
        </main>
      </div>
    </SmoothScroll>
  );
}
