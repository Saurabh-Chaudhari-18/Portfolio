"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import CopyEmail from "@/components/CopyEmail";
import SeasonPicker from "@/components/SeasonPicker";
import EnquiryForm from "@/components/EnquiryForm";
import { siWhatsapp } from "simple-icons";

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

const WHATSAPP = `https://wa.me/${PHONE.tel.replace("+", "")}?text=${encodeURIComponent(
  "Hi Saurabh, I found you on saurabhbuilds.co.in and I'd like a quote for: "
)}`;

// ── Slots that stay hidden until you fill them in ──────────────────────────
// Booking link (Cal.com / Calendly). When set, "Book a 20-min call" buttons appear.
const BOOKING_URL = "";
// Your photo, e.g. "/me.jpg" placed in /public. When empty the SC monogram shows.
const PHOTO = "/me.webp";
// Real client quotes only, with their permission. The section is hidden while empty.
type Testimonial = { quote: string; name: string; role: string };
const TESTIMONIALS: Testimonial[] = [];

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={siWhatsapp.path} />
    </svg>
  );
}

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
    proof: "Kettle & Crumb · Véloura · StayNest",
  },
  {
    title: "Custom business software",
    body: "Billing with GST invoices, inventory, job tracking and dashboards, built around how your business actually works.",
    proof: "ServiceHub, in daily use at three businesses",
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

// Pages written for one kind of business owner, linked from the services section.
const INDUSTRIES = [
  {
    href: "/service-center-software",
    kind: "For service centers",
    title: "Job cards, GST billing and stock in one system",
    body: "ServiceHub, my subscription software for repair and service centers. I host and maintain it; you just log in.",
    cta: "See the service center page",
  },
  {
    href: "/cafe-website",
    kind: "For cafés and restaurants",
    title: "A website that takes orders on WhatsApp",
    body: "Your menu online, a QR code on every table, and orders and bookings sent to your WhatsApp.",
    cta: "See the café page",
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
  gallery?: { src: string; caption: string }[];
  // Longer write-up on its own page.
  caseStudy?: string;
  // A page written for this kind of business owner.
  more?: { href: string; label: string };
};

const WORK: Work[] = [
  {
    name: "ServiceHub",
    kind: "Subscription software · computer & laptop service centers",
    problem:
      "Service centers juggle job cards, GST invoices and stock across several branches, and every invoice has to be tax-compliant.",
    built:
      "One system for intake, diagnostics, invoicing and delivery: GST-ready invoices (CGST/SGST/IGST), GSTR-1 and 3B reports, PDF invoices and Excel exports, branch-wise stock with transfers, and staff roles with the right access.",
    result: "In daily use at three businesses on a subscription. I host and maintain it; they just log in.",
    live: "https://service-center-management.vercel.app",
    caseStudy: "/projects/servicehub",
    more: { href: "/service-center-software", label: "For service centers" },
    gallery: [
      { src: "/projects/servicehub/dashboard.webp", caption: "Dashboard: today's jobs, quick actions, revenue and pending payments" },
      { src: "/projects/servicehub/job-card.webp", caption: "Job card: customer, device, diagnosis, parts and status" },
      { src: "/projects/servicehub/gst-invoice.webp", caption: "GST invoice with HSN/SAC codes, tax and payment summary" },
      { src: "/projects/servicehub/inventory.webp", caption: "Inventory: parts catalogue, stock levels, cost and selling price" },
    ],
  },
  {
    name: "MediCore",
    kind: "Hospital software · 62-bed hospital · team project",
    problem:
      "Reception, doctors, wards, the lab, the pharmacy and billing all work on the same patient, and the hospital must keep several registers by law.",
    built:
      "Most of the backend, as part of a team, for one system in English and Marathi: OPD, inpatients, lab, pharmacy, operation theatre, ICU, billing and insurance claims, with the right access for each of seven staff roles.",
    result: "The hospital has approved the first version. It runs on demo data today and is not in live use yet.",
    caseStudy: "/projects/medicore",
    gallery: [
      { src: "/projects/medicore/dashboard.webp", caption: "Owner's day book: beds, visits, collections and what needs attention" },
      { src: "/projects/medicore/bed-board.webp", caption: "Bed board by ward, on demo data" },
    ],
  },
  {
    name: "OmniPost",
    kind: "SaaS · social media agencies",
    problem:
      "Agencies need their clients to sign off on posts before anything goes live, then publish on time to Facebook, Instagram and LinkedIn.",
    built:
      "An approval workflow with no-login client approval links, deadlines and reminders; scheduled publishing designed never to post twice; team roles and a staff admin console.",
    result: "In active development for a client (code private).",
    caseStudy: "/projects/omnipost",
  },
  {
    name: "Kettle & Crumb",
    kind: "Website · café (demo)",
    problem:
      "Cafés pay delivery-app commission even on regulars, take bookings by phone, and their menu is hard to find online.",
    built:
      "A café site with a searchable menu and veg marks, QR codes on each table that open the menu with the table number filled in, a WhatsApp order cart, and table booking sent to WhatsApp, plus printable QR cards for staff.",
    result: "Live demo. Scan, order and book exactly as a guest would.",
    image: "/projects/kettle-and-crumb/shot-1.webp",
    live: "https://kettle-and-crumb-cafe.vercel.app/",
    more: { href: "/cafe-website", label: "For cafés and restaurants" },
  },
];

// Design samples: shown as small cards under the main projects.
const SAMPLES = [
  {
    name: "Véloura",
    kind: "E-commerce storefront",
    body: "Instant filtering with shareable links, rich product galleries and a slide-out cart.",
    image: "/projects/veloura/shot-1.webp",
    live: "https://veloura-commerce.vercel.app/",
  },
  {
    name: "StayNest",
    kind: "Hotel & stays booking",
    body: "Stay search and filters, photo carousels, a wishlist and a complete reservation flow.",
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

const FAQ = [
  {
    q: "How much will my project cost?",
    a: "It depends on scope, so every project gets a free call and then a fixed price in writing before any work starts. A business website costs much less than custom software, and you'll never get a surprise bill.",
  },
  {
    q: "How long does it take?",
    a: "A business website usually takes one to three weeks. Custom software or an MVP typically takes four to ten weeks, depending on features. The timeline is written into your quote.",
  },
  {
    q: "Do I own the code and the website?",
    a: "Yes. Once the final payment is made, the code, designs, domain and accounts are yours. I hand over the repository and every login.",
  },
  {
    q: "What happens after launch?",
    a: "Fixes for problems in what I delivered are included for a period stated in your quote. After that you can choose monthly maintenance or pay only for the updates you need.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I'm in India (IST, UTC+5:30). My mornings overlap with the UK and Europe, and I can take calls in my evening for clients in the US. International clients can pay by bank transfer or PayPal.",
  },
  {
    q: "How do we work together, and how do I pay?",
    a: "You can choose a fixed price for a defined project, an hourly rate for ongoing work, or a monthly retainer for maintenance and updates. Invoices are milestone-based. We talk by email, Slack or WhatsApp, you see a working demo at every milestone, and I'll sign an NDA before you share details if you need one.",
  },
  {
    q: "Can you work on an existing project or with my team?",
    a: "Yes. I can take over an existing codebase, fix speed or security problems, or work alongside your developers on backend and full-stack tasks.",
  },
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
        <header className="site-header fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between">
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
            {/* The wrapper carries the hide: .frost-btn sets its own display,
                which would beat Tailwind's .hidden on the link itself. */}
            <span className="hidden sm:inline-flex">
              <a
                href="#contact"
                data-track="quote:header"
                data-cursor="hover"
                className="frost-btn frost-btn--primary !py-1.5 !px-3 !text-xs whitespace-nowrap"
              >
                Get a free quote
              </a>
            </span>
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
                  I’m Saurabh, a full-stack developer in Pune, India, working with businesses and startups
                  worldwide. I take projects from the first call to launch, with the same engineering I use on
                  enterprise Java systems.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 fade-in-up" style={{ ["--d" as string]: "400ms" }}>
                  <a href="#contact" data-track="quote:hero" data-cursor="hover" data-magnetic className="frost-btn frost-btn--primary">
                    Get a free quote
                  </a>
                  <a href="#work" data-cursor="hover" data-magnetic className="frost-btn">
                    See my work
                  </a>
                  {BOOKING_URL && (
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-track="booking:hero" data-cursor="hover" className="frost-btn">
                      Book a 20-min call
                    </a>
                  )}
                </div>
                <p className="mt-6 text-sm text-ice-400 fade-in-up" style={{ ["--d" as string]: "520ms" }}>
                  Free quote · fixed scope and price in writing · you own the result
                </p>
                {PHOTO && (
                  <a
                    href="#about"
                    data-cursor="hover"
                    className="mt-7 inline-flex items-center gap-3 rounded-full bg-ink-1/90 border border-ink-3 py-1.5 pl-1.5 pr-5 fade-in-up"
                    style={{ ["--d" as string]: "620ms" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={PHOTO} alt="" width={44} height={44} className="w-11 h-11 rounded-full object-cover" />
                    <span className="text-left leading-tight">
                      <span className="block text-sm font-semibold text-ice-50">Saurabh Chaudhari</span>
                      <span className="block text-xs text-ice-400">
                        You work with me directly<span className="hidden sm:inline"> · Pune, India</span>
                      </span>
                    </span>
                  </a>
                )}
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

          {/* Industry pages */}
          <section id="industries" className="p-6 sm:p-10 md:p-14 py-20">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">{"// made for your business"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">Built for your kind of business</h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {INDUSTRIES.map((ind, i) => (
                  <Reveal key={ind.href} delay={i * 80}>
                    <Link
                      href={ind.href}
                      data-track={`industry:${ind.href.slice(1)}`}
                      data-cursor="hover"
                      className="group block h-full rounded-2xl bg-ink-1/90 border border-ink-3 p-6 sm:p-7 transition-colors hover:border-ice-500/60"
                    >
                      <p className="font-mono text-xs text-ice-400">{ind.kind}</p>
                      <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-ice-50">{ind.title}</h3>
                      <p className="mt-3 text-ice-200 leading-relaxed">{ind.body}</p>
                      <span className="mt-4 inline-block text-sm font-semibold text-ice-300 group-hover:text-ice-50 transition-colors">
                        {ind.cta} →
                      </span>
                    </Link>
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
                      <div className="mt-5 flex flex-wrap gap-3">
                        {w.live && (
                          <a
                            href={w.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-track={`demo:${w.name}`}
                            data-cursor="hover"
                            className="frost-btn"
                          >
                            Open live demo
                          </a>
                        )}
                        {w.caseStudy && (
                          <Link href={w.caseStudy} data-track={`case-study:${w.name}`} data-cursor="hover" className="frost-btn">
                            How it was built
                          </Link>
                        )}
                        {w.more && (
                          <Link href={w.more.href} data-track={`industry:${w.name}`} data-cursor="hover" className="frost-btn">
                            {w.more.label} →
                          </Link>
                        )}
                      </div>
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
                    {w.gallery && (
                      <div className="md:col-span-2 grid grid-cols-2 gap-3 sm:gap-4">
                        {w.gallery.map((g) => (
                          <a
                            key={g.src}
                            href={g.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-track={`shot:${w.name}`}
                            data-cursor="hover"
                            className="group block"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={g.src}
                              alt={`${w.name}: ${g.caption}`}
                              loading="lazy"
                              className="w-full aspect-[2/1] object-contain rounded-xl border border-ink-3 bg-[#eef0fb] transition-transform group-hover:-translate-y-0.5"
                            />
                            <span className="mt-2 block text-xs text-ice-400">{g.caption}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <p className="mt-12 font-mono text-sm text-ice-400">{"// more design samples"}</p>
              </Reveal>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SAMPLES.map((d, i) => (
                  <Reveal key={d.name} delay={i * 80}>
                    <a
                      href={d.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track={`demo:${d.name}`}
                      data-cursor="hover"
                      className="group flex h-full items-center gap-4 rounded-2xl bg-ink-1/90 border border-ink-3 p-4 transition-colors hover:border-ice-500/60"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={d.image}
                        alt={`${d.name} screenshot`}
                        loading="lazy"
                        className="w-28 sm:w-36 flex-none aspect-[16/10] object-cover object-top rounded-lg border border-ink-3"
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-ice-400">{d.kind}</p>
                        <h3 className="mt-1 text-lg font-semibold text-ice-50">{d.name}</h3>
                        <p className="mt-1 text-sm text-ice-200 leading-snug">{d.body}</p>
                        <p className="mt-2 text-sm font-semibold text-ice-300 group-hover:text-ice-50 transition-colors">
                          Open live demo →
                        </p>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials: hidden until TESTIMONIALS has real quotes */}
          {TESTIMONIALS.length > 0 && (
            <section id="testimonials" className="p-6 sm:p-10 md:p-14 py-20">
              <div className="max-w-6xl mx-auto">
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">{"// clients"}</p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">What clients say</h2>
                </Reveal>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TESTIMONIALS.map((t, i) => (
                    <Reveal key={t.name} delay={i * 80} as="figure" className="rounded-2xl bg-ink-1/90 border border-ink-3 p-6 sm:p-8">
                      <blockquote className="text-lg text-ice-100 leading-relaxed">“{t.quote}”</blockquote>
                      <figcaption className="mt-4 text-sm text-ice-400">
                        <span className="font-semibold text-ice-200">{t.name}</span> · {t.role}
                      </figcaption>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* About */}
          <section id="about" className="p-6 sm:p-10 md:p-14 py-20">
            <div className="max-w-6xl mx-auto">
              <Reveal className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-8 items-center rounded-2xl bg-ink-1/90 border border-ink-3 p-6 sm:p-10">
                {PHOTO ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PHOTO}
                    alt="Saurabh Chaudhari"
                    loading="lazy"
                    className="w-40 h-40 md:w-52 md:h-52 rounded-2xl object-cover border border-ink-3"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="w-40 h-40 md:w-52 md:h-52 rounded-2xl grid place-items-center font-mono text-6xl font-bold text-[#0a0b1e] bg-gradient-to-br from-[#a6acf2] to-[#5d64cc]"
                  >
                    SC
                  </div>
                )}
                <div>
                  <p className="font-mono text-sm text-ice-400 mb-3">{"// about"}</p>
                  <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ice-50 leading-[1.05]">
                    Hi, I’m Saurabh.
                  </h2>
                  <p className="mt-4 text-ice-200 leading-relaxed">
                    I’m a full-stack engineer from Pune with two years of building Java and Spring Boot systems for
                    enterprise teams. Alongside that, I take on a small number of client projects at a time, so each
                    one gets my full attention, from the first call to launch and after.
                  </p>
                  <p className="mt-3 text-ice-200 leading-relaxed">
                    I care about software that’s fast, secure and easy for your team to use, and I explain things in
                    plain words, not jargon.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="https://www.linkedin.com/in/saurabh-chaudhari18"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="about:linkedin"
                      data-cursor="hover"
                      className="frost-btn"
                    >
                      LinkedIn profile
                    </a>
                    <Link href="/" data-track="about:portfolio" data-cursor="hover" className="frost-btn">
                      Engineering portfolio
                    </Link>
                  </div>
                </div>
              </Reveal>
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

          {/* FAQ */}
          <section id="faq" className="p-6 sm:p-10 md:p-14 py-20">
            <div className="max-w-4xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">{"// faq"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]">Common questions</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {FAQ.map((f, i) => (
                  <Reveal key={f.q} delay={i * 50}>
                    <details className="faq group rounded-2xl bg-ink-1/90 border border-ink-3 px-6 py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ice-50" data-cursor="hover">
                        {f.q}
                        <span aria-hidden className="font-mono text-ice-400 transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-ice-200 leading-relaxed">{f.a}</p>
                    </details>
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
                <p className="mt-8 text-sm text-ice-400">Prefer WhatsApp, email or a call?</p>
                <div className="mt-3 flex flex-wrap justify-center gap-3">
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" data-track="whatsapp:contact" data-cursor="hover" className="frost-btn">
                    <WhatsAppIcon /> WhatsApp me
                  </a>
                  {BOOKING_URL && (
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-track="booking:contact" data-cursor="hover" className="frost-btn">
                      Book a 20-min call
                    </a>
                  )}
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

        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Saurabh on WhatsApp"
          data-track="whatsapp:float"
          data-cursor="hover"
          className="fixed bottom-5 right-5 z-50 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>
    </SmoothScroll>
  );
}
