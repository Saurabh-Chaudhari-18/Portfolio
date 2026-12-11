"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import CopyEmail from "@/components/CopyEmail";
import SeasonPicker from "@/components/SeasonPicker";
import EnquiryForm from "@/components/EnquiryForm";

// Freelance / client-facing page. Same look as the recruiter page (themes,
// background, fonts, 3D keyboard), but written for business owners: what I
// build, proof from real projects, how a project runs, and how to get a quote.

const FrozenKeyboard = dynamic(() => import("@/components/FrozenKeyboard"), {
  ssr: false,
});

const EMAIL = "saurabh@saurabhbuilds.co.in";
const PHONE = { display: "+91 79726 37505", tel: "+917972637505" };

const QUOTE_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Project enquiry"
)}&body=${encodeURIComponent(
  [
    "Hi Saurabh,",
    "",
    "About me / my business:",
    "",
    "What I want to build:",
    "",
    "Budget range (approx.):",
    "",
    "Ideal timeline:",
    "",
    "Links (current site, designs, examples I like):",
    "",
  ].join("\n")
)}`;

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

const SERVICES = [
  {
    title: "Business websites",
    body: "Fast, modern websites and landing pages that look premium on every phone and are easy for customers to act on.",
    proof: "Véloura · Velvet Roast · StayNest",
  },
  {
    title: "Custom business software",
    body: "Billing with GST invoices, inventory, job tracking and dashboards, built around how your business actually works.",
    proof: "ServiceHub, live with a paying client",
  },
  {
    title: "SaaS products & MVPs",
    body: "From idea to a working product: user accounts and roles, admin console, background jobs, emails and deployment.",
    proof: "OmniPost · PulseOps",
  },
  {
    title: "Backend, APIs & integrations",
    body: "APIs for your app, third-party integrations (social media, payments, SMS/WhatsApp), and speed or security fixes for an existing system.",
    proof: "2 years of enterprise Java & Spring Boot",
  },
];

type Work = {
  name: string;
  kind: string;
  problem: string;
  built: string;
  result: string;
  image?: string;
  live?: string;
};

const WORK: Work[] = [
  {
    name: "ServiceHub",
    kind: "Business software · computer & laptop service centers",
    problem:
      "Service centers juggle job cards, GST invoices and stock across several branches, and every invoice has to be tax-compliant.",
    built:
      "One system for intake, diagnostics, invoicing and delivery: GST-ready invoices (CGST/SGST/IGST), GSTR-1 and 3B reports, PDF invoices and Excel exports, branch-wise stock with transfers, and staff roles with the right access.",
    result: "Delivered to a paying client and live today.",
    live: "https://service-center-management.vercel.app",
  },
  {
    name: "OmniPost",
    kind: "SaaS · social media agencies",
    problem:
      "Agencies need their clients to sign off on posts before anything goes live, then publish on time to Facebook, Instagram and LinkedIn.",
    built:
      "An approval workflow with no-login client approval links, deadlines and reminders; scheduled publishing designed never to post twice; team roles and a staff admin console.",
    result: "In active development for a client (code private).",
  },
  {
    name: "Véloura",
    kind: "Website · e-commerce storefront",
    problem: "An online store needs a fast, editorial shop that makes browsing and buying effortless.",
    built: "Instant filtering with shareable links, rich product galleries and a slide-out cart.",
    result: "Live demo.",
    image: "/projects/veloura/shot-1.webp",
    live: "https://veloura-commerce.vercel.app/",
  },
  {
    name: "Velvet Roast",
    kind: "Website · café brand",
    problem: "A café brand wants a site that feels as crafted as its coffee.",
    built: "A scroll-driven story with video reveals, a pinned menu showcase and animated details.",
    result: "Live demo.",
    image: "/projects/velvet-roast/shot-1.webp",
    live: "https://velvet-roast-cafe.vercel.app/",
  },
  {
    name: "StayNest",
    kind: "Website · hotel & stays booking",
    problem: "Travellers want to find and book a stay quickly, on any device.",
    built: "Stay search and filters, photo carousels, a wishlist and a complete reservation flow.",
    result: "Live demo.",
    image: "/projects/staynest/shot-1.webp",
    live: "https://staynest-stays.vercel.app/",
  },
];

const STEPS = [
  { n: "01", title: "Free call", body: "We talk through your goals, users and must-haves. No cost, no commitment." },
  { n: "02", title: "Fixed quote", body: "You get the scope, timeline and price in writing before any work starts." },
  { n: "03", title: "Build with demos", body: "You see working progress regularly and can change direction early, not at the end." },
  { n: "04", title: "Launch & support", body: "I deploy it, hand over the code and access, and stay available for fixes and next steps." },
];

const WHY = [
  { title: "Enterprise-grade engineering", body: "Two years building Spring Boot systems for enterprise teams, now applied to your project." },
  { title: "Security from day one", body: "Role-based access, encrypted secrets and isolated customer data, not bolted on later." },
  { title: "Tested, not just demoed", body: "Automated tests on real databases catch problems before your customers do." },
  { title: "You talk to the developer", body: "No middle layer: the person you brief is the person writing the code." },
];

export default function WorkWithMe() {
  const show3d = useIdleMount();

  return (
    <SmoothScroll>
      <div className="relative">
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between">
          <Link href="/work-with-me" className="flex items-center gap-3" data-cursor="hover">
            <span className="monogram" aria-hidden>
              SC
            </span>
            <span className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap">
              Saurabh Builds
            </span>
            <span className="hidden md:inline-flex">
              <span className="status-pill">Available for freelance projects</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <SeasonPicker />
          </div>
        </header>

        <main className="relative z-10">
          {/* Hero */}
          <section className="min-h-screen flex items-center p-6 sm:p-10 md:p-14 pt-28">
            <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-8 items-center">
              <div>
                <p className="font-mono text-sm text-ice-300 mb-5 fade-in-up" style={{ ["--d" as string]: "0ms" }}>
                  $ hire --freelance
                  <span className="caret" aria-hidden />
                </p>
                <h1 className="text-[2.6rem] sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] text-ice-50 leading-[1.02] fade-in-up" style={{ ["--d" as string]: "120ms" }}>
                  Websites, web apps &amp; <span className="text-ice-400">business software</span>, built end to end.
                </h1>
                <p className="mt-6 text-base sm:text-lg text-ice-200 max-w-xl leading-relaxed fade-in-up" style={{ ["--d" as string]: "260ms" }}>
                  I’m Saurabh, a full-stack developer in Pune. I take projects from the first call to launch,
                  with the same engineering I use on enterprise Java systems.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 fade-in-up" style={{ ["--d" as string]: "400ms" }}>
                  <a href="#contact" data-track="quote:hero" data-cursor="hover" data-magnetic className="frost-btn frost-btn--primary">
                    Get a free quote
                  </a>
                  <a href="#work" data-cursor="hover" data-magnetic className="frost-btn">
                    See my work
                  </a>
                </div>
                <p className="mt-6 text-sm text-ice-400 fade-in-up" style={{ ["--d" as string]: "520ms" }}>
                  Free quote · fixed scope and price in writing · you own the result
                </p>
              </div>
              <div className="h-[34vh] md:h-[460px]">
                {show3d && (
                  <div className="w-full h-full kb-fade-in">
                    <FrozenKeyboard mobile />
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Services */}
          <section id="services" className="p-6 sm:p-10 md:p-14 py-20">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">{"// services"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">What I can build for you</h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map((s, i) => (
                  <Reveal key={s.title} delay={i * 80} className="rounded-2xl bg-ink-1/90 border border-ink-3 p-6 sm:p-7">
                    <h3 className="text-xl sm:text-2xl font-semibold text-ice-50">{s.title}</h3>
                    <p className="mt-3 text-ice-200 leading-relaxed">{s.body}</p>
                    <p className="mt-4 font-mono text-xs text-ice-400">proof: {s.proof}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Work */}
          <section id="work" className="p-6 sm:p-10 md:p-14 py-20">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">{"// work"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">Projects, in plain words</h2>
              </Reveal>
              <div className="mt-10 space-y-4">
                {WORK.map((w, i) => (
                  <Reveal
                    key={w.name}
                    delay={i * 60}
                    as="article"
                    className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] gap-6 rounded-2xl bg-ink-1/90 border border-ink-3 p-6 sm:p-8"
                  >
                    <div>
                      <p className="font-mono text-xs text-ice-400">{w.kind}</p>
                      <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-ice-50">{w.name}</h3>
                      <dl className="mt-4 space-y-3 text-ice-200 leading-relaxed">
                        <div>
                          <dt className="font-mono text-xs text-ice-400">{"// the need"}</dt>
                          <dd>{w.problem}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-xs text-ice-400">{"// what I built"}</dt>
                          <dd>{w.built}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-xs text-ice-400">{"// result"}</dt>
                          <dd className="text-ice-50">{w.result}</dd>
                        </div>
                      </dl>
                      {w.live && (
                        <a
                          href={w.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-track={`demo:${w.name}`}
                          data-cursor="hover"
                          className="frost-btn mt-5"
                        >
                          Open live demo
                        </a>
                      )}
                    </div>
                    {w.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={w.image}
                        alt={`${w.name} screenshot`}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover object-top rounded-xl border border-ink-3 self-center"
                      />
                    )}
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Process */}
          <section id="process" className="p-6 sm:p-10 md:p-14 py-20">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">{"// process"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">How a project runs</h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {STEPS.map((s, i) => (
                  <Reveal key={s.n} delay={i * 80} className="rounded-2xl bg-ink-1/90 border border-ink-3 p-6">
                    <p className="font-mono text-3xl text-ice-400">{s.n}</p>
                    <h3 className="mt-3 text-lg font-semibold text-ice-50">{s.title}</h3>
                    <p className="mt-2 text-sm text-ice-200 leading-relaxed">{s.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Why */}
          <section className="p-6 sm:p-10 md:p-14 py-20">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">{"// why me"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">Why work with me</h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY.map((w, i) => (
                  <Reveal key={w.title} delay={i * 80} className="rounded-2xl bg-ink-1/90 border border-ink-3 p-6">
                    <h3 className="text-lg font-semibold text-ice-50">{w.title}</h3>
                    <p className="mt-2 text-ice-200 leading-relaxed">{w.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="p-6 sm:p-10 md:p-14 py-24">
            <div className="max-w-3xl mx-auto text-center">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">{"// let's talk"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1.02]">Tell me about your project</h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-5 text-ice-200 leading-relaxed">
                  A few lines are enough. I’ll reply by email with next steps and a free quote.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8">
                  <EnquiryForm fallbackMailto={QUOTE_MAILTO} />
                </div>
                <p className="mt-8 text-sm text-ice-400">Prefer email or a call?</p>
                <div className="mt-3 flex flex-wrap justify-center gap-3">
                  <a href={QUOTE_MAILTO} data-track="quote:contact" data-cursor="hover" className="frost-btn">
                    Email me your project
                  </a>
                  <a href={`tel:${PHONE.tel}`} data-track="phone" data-cursor="hover" className="frost-btn">
                    Call · {PHONE.display}
                  </a>
                  <CopyEmail email={EMAIL} className="frost-btn">
                    {EMAIL}
                  </CopyEmail>
                </div>
              </Reveal>
              <Reveal delay={320}>
                <p className="mt-14 text-sm text-ice-400">
                  Hiring for a full-time role?{" "}
                  <Link href="/" data-track="nav:recruiter" className="underline underline-offset-4 decoration-ice-600 hover:text-ice-200">
                    See my engineering portfolio and CV
                  </Link>
                </p>
                <p className="mt-6 text-[11px] uppercase tracking-[0.25em] text-ice-400">
                  © 2026 Saurabh Builds · Saurabh Chaudhari · Pune, India
                </p>
              </Reveal>
            </div>
          </section>
        </main>
      </div>
    </SmoothScroll>
  );
}
