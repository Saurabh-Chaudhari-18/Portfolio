"use client";

import Link from "next/link";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SeasonPicker from "@/components/SeasonPicker";
import EnquiryForm from "@/components/EnquiryForm";
import CopyEmail from "@/components/CopyEmail";
import { siWhatsapp } from "simple-icons";
import type { NicheContent } from "@/lib/niches";

// Industry page for one kind of business owner (service centers, cafés).
// Same look as /work-with-me, but lighter: a real screenshot instead of the 3D
// keyboard, so it loads quickly on the phones these owners use.

const EMAIL = "saurabh@saurabhbuilds.co.in";
const PHONE = { display: "+91 79726 37505", tel: "+917972637505" };

const whatsappLink = (text: string) =>
  `https://wa.me/${PHONE.tel.replace("+", "")}?text=${encodeURIComponent(text)}`;

const mailtoLink = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const card = "rounded-2xl bg-ink-1/90 border border-ink-3";
const kickerClass = "font-mono text-sm text-ice-400 mb-3";
const h2Class = "text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1]";
const section = "p-6 sm:p-10 md:p-14 py-20";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={siWhatsapp.path} />
    </svg>
  );
}

function Shot({ src, alt, fit, eager = false }: { src: string; alt: string; fit: "contain" | "cover"; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={`w-full aspect-[2/1] rounded-xl border border-ink-3 ${
        fit === "contain" ? "object-contain bg-[#eef0fb]" : "object-cover object-top"
      }`}
    />
  );
}

export default function NichePage({ content: c }: { content: NicheContent }) {
  const whatsapp = whatsappLink(c.whatsappText);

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
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/work-with-me"
              data-track={`nav:${c.slug}`}
              data-cursor="hover"
              className="hidden sm:inline text-sm text-ice-300 hover:text-ice-50 transition-colors"
            >
              All services
            </Link>
            <SeasonPicker />
          </div>
        </header>

        <main className="relative z-10">
          {/* Hero */}
          <section className="min-h-[92vh] flex items-center p-6 sm:p-10 md:p-14 pt-28">
            <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 items-center">
              <div>
                <p className="font-mono text-sm text-ice-300 mb-5 fade-in-up" style={{ ["--d" as string]: "0ms" }}>
                  {c.kicker}
                  <span className="caret" aria-hidden />
                </p>
                <h1
                  className="text-[2.4rem] sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-ice-50 leading-[1.04] fade-in-up"
                  style={{ ["--d" as string]: "120ms" }}
                >
                  {c.titleBefore}
                  <span className="text-ice-400">{c.titleAccent}</span>
                  {c.titleAfter}
                </h1>
                <p className="mt-6 text-base sm:text-lg text-ice-200 max-w-xl leading-relaxed fade-in-up" style={{ ["--d" as string]: "260ms" }}>
                  {c.intro}
                </p>
                <div className="mt-8 flex flex-wrap gap-3 fade-in-up" style={{ ["--d" as string]: "400ms" }}>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`whatsapp:${c.slug}-hero`}
                    data-cursor="hover"
                    data-magnetic
                    className="frost-btn frost-btn--primary"
                  >
                    <WhatsAppIcon /> WhatsApp me
                  </a>
                  <a
                    href={c.demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`demo:${c.slug}-hero`}
                    data-cursor="hover"
                    data-magnetic
                    className="frost-btn"
                  >
                    {c.demo.label}
                  </a>
                  <a href="#contact" data-track={`quote:${c.slug}-hero`} data-cursor="hover" className="frost-btn">
                    Get a free quote
                  </a>
                </div>
                <p className="mt-6 text-sm text-ice-400 fade-in-up" style={{ ["--d" as string]: "520ms" }}>
                  {c.trust}
                </p>
              </div>
              <div className="fade-in-up" style={{ ["--d" as string]: "300ms" }}>
                <Shot src={c.hero.src} alt={c.hero.alt} fit={c.hero.fit} eager />
              </div>
            </div>
          </section>

          {/* Pains */}
          <section id="problems" className={section}>
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className={kickerClass}>{"// the problem"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className={h2Class}>{c.painsHeading}</h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {c.pains.map((p, i) => (
                  <Reveal key={p.title} delay={i * 80} className={`${card} p-6 sm:p-7`}>
                    <h3 className="text-xl font-semibold text-ice-50">{p.title}</h3>
                    <p className="mt-2 text-ice-200 leading-relaxed">{p.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Features */}
          <section id="features" className={section}>
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className={kickerClass}>{"// the fix"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className={h2Class}>{c.featuresHeading}</h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {c.features.map((f, i) => (
                  <Reveal key={f.title} delay={i * 60} className={`${card} p-6`}>
                    <h3 className="text-lg font-semibold text-ice-50">{f.title}</h3>
                    <p className="mt-2 text-ice-200 leading-relaxed">{f.body}</p>
                  </Reveal>
                ))}
              </div>
              {c.featuresNote && (
                <Reveal delay={120}>
                  <p className="mt-6 text-sm text-ice-300 leading-relaxed max-w-3xl">{c.featuresNote}</p>
                </Reveal>
              )}
            </div>
          </section>

          {/* Gallery + demo */}
          <section id="demo" className={section}>
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className={kickerClass}>{"// see it"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className={h2Class}>{c.galleryHeading}</h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {c.gallery.map((g, i) => (
                  <Reveal key={g.src} delay={i * 60}>
                    <a
                      href={g.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track={`shot:${c.slug}`}
                      data-cursor="hover"
                      className="group block transition-transform hover:-translate-y-0.5"
                    >
                      <Shot src={g.src} alt={g.caption} fit={g.fit} />
                      <span className="mt-2 block text-xs text-ice-400">{g.caption}</span>
                    </a>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={120} className={`${card} mt-8 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between`}>
                <p className="text-ice-200 leading-relaxed max-w-2xl">{c.demo.note}</p>
                <a
                  href={c.demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track={`demo:${c.slug}`}
                  data-cursor="hover"
                  className="frost-btn shrink-0"
                >
                  {c.demo.label}
                </a>
              </Reveal>
            </div>
          </section>

          {/* Who it's for */}
          <section className={section}>
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className={kickerClass}>{"// made for"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className={h2Class}>{c.fitsHeading}</h2>
              </Reveal>
              <Reveal delay={160}>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {c.fits.map((f) => (
                    <li key={f} className="rounded-full border border-ink-3 bg-ink-1/90 px-4 py-2 text-sm text-ice-100">
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>

          {/* Steps */}
          <section id="process" className={section}>
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className={kickerClass}>{"// process"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className={h2Class}>How it works</h2>
              </Reveal>
              <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {c.steps.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 80} className={`${card} p-6`}>
                    <p className="font-mono text-3xl text-ice-400">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 text-lg font-semibold text-ice-50">{s.title}</h3>
                    <p className="mt-2 text-sm text-ice-200 leading-relaxed">{s.body}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className={section}>
            <div className="max-w-4xl mx-auto">
              <Reveal>
                <p className={kickerClass}>{"// faq"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className={h2Class}>Common questions</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {c.faq.map((f, i) => (
                  <Reveal key={f.q} delay={i * 50}>
                    <details className={`faq group ${card} px-6 py-5`}>
                      <summary
                        className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ice-50"
                        data-cursor="hover"
                      >
                        {f.q}
                        <span aria-hidden className="font-mono text-ice-400 transition-transform group-open:rotate-45">
                          +
                        </span>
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
                <p className={kickerClass}>{"// let's talk"}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-ice-50 leading-[1.05]">{c.contactHeading}</h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-5 text-ice-200 leading-relaxed">{c.contactBody}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`whatsapp:${c.slug}-contact`}
                    data-cursor="hover"
                    className="frost-btn frost-btn--primary"
                  >
                    <WhatsAppIcon /> WhatsApp me
                  </a>
                  <a href={`tel:${PHONE.tel}`} data-track={`phone:${c.slug}`} data-cursor="hover" className="frost-btn">
                    Call · {PHONE.display}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-10 text-sm text-ice-400">Or send the details here:</p>
                <div className="mt-4">
                  <EnquiryForm
                    fallbackMailto={mailtoLink(`Enquiry: ${c.serviceName}`)}
                    defaultProjectType={c.projectType}
                  />
                </div>
                <div className="mt-6 flex justify-center">
                  <CopyEmail email={EMAIL} className="frost-btn">
                    {EMAIL}
                  </CopyEmail>
                </div>
              </Reveal>
              <Reveal delay={320}>
                <p className="mt-14 text-sm text-ice-400">
                  Need something else?{" "}
                  <Link
                    href="/work-with-me"
                    data-track={`nav:${c.slug}-footer`}
                    className="underline underline-offset-4 decoration-ice-600 hover:text-ice-200"
                  >
                    See everything I build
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
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Saurabh on WhatsApp"
          data-track={`whatsapp:${c.slug}-float`}
          data-cursor="hover"
          className="fixed bottom-5 right-5 z-50 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>
    </SmoothScroll>
  );
}
