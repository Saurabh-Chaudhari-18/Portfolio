"use client";

import { useRef, useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

const PROJECT_TYPES = [
  "Business website",
  "Custom business software",
  "SaaS / MVP",
  "Backend / API / integration",
  "Something else",
];

const inputClass =
  "w-full rounded-xl bg-ink-0/80 border border-ink-3 px-4 py-3 text-ice-50 placeholder:text-ice-500 focus:outline-none focus:border-ice-400 focus:ring-2 focus:ring-ice-400/30 transition-colors";
const labelClass = "block text-sm font-medium text-ice-200 mb-1.5";

// Project enquiry form: posts to /api/enquiry, which emails it to me. No
// account or login needed. If the endpoint isn't configured or fails, the
// visitor is offered the pre-filled email link instead, so no lead is lost.
export default function EnquiryForm({
  fallbackMailto,
  defaultProjectType = "",
}: {
  fallbackMailto: string;
  /** Pre-selects a project type, e.g. on an industry page. Must match PROJECT_TYPES. */
  defaultProjectType?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const startedAt = useRef<number>(0);

  const markStarted = () => {
    if (!startedAt.current) startedAt.current = Date.now();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload: Record<string, unknown> = {
      ...Object.fromEntries(new FormData(form).entries()),
      startedAt: startedAt.current || Date.now(),
    };
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Couldn't send right now.");
      setStatus("sent");
      form.reset();
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag === "function") {
        gtag("event", "enquiry_submitted", { project_type: String(payload.projectType ?? "") });
      }
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Couldn't send right now.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-ink-1/90 border border-ice-500/40 p-8 text-center">
        <p className="text-2xl font-semibold text-ice-50">Thanks — your enquiry is on its way.</p>
        <p className="mt-2 text-ice-200">I’ll reply by email with next steps and a free quote.</p>
        <button type="button" onClick={() => setStatus("idle")} className="frost-btn mt-6" data-cursor="hover">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={markStarted}
      className="relative rounded-2xl bg-ink-1/90 border border-ink-3 p-6 sm:p-8 text-left grid grid-cols-1 sm:grid-cols-2 gap-5"
    >
      <div>
        <label htmlFor="enq-name" className={labelClass}>Your name *</label>
        <input id="enq-name" name="name" required maxLength={100} autoComplete="name" className={inputClass} />
      </div>
      <div>
        <label htmlFor="enq-email" className={labelClass}>Email *</label>
        <input id="enq-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
      </div>
      <div>
        <label htmlFor="enq-phone" className={labelClass}>Phone / WhatsApp</label>
        <input id="enq-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Optional" className={inputClass} />
      </div>
      <div>
        <label htmlFor="enq-type" className={labelClass}>Project type *</label>
        <select
          id="enq-type"
          name="projectType"
          required
          defaultValue={PROJECT_TYPES.includes(defaultProjectType) ? defaultProjectType : ""}
          className={inputClass}
        >
          <option value="" disabled>Choose one</option>
          {PROJECT_TYPES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enq-budget" className={labelClass}>Budget range</label>
        <input id="enq-budget" name="budget" maxLength={100} placeholder="Optional, e.g. ₹50k–₹1L, $1k–$3k or “not sure”" className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enq-message" className={labelClass}>What do you want to build? *</label>
        <textarea
          id="enq-message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
          placeholder="A few lines about your business, what you need, and any timeline or examples you like."
          className={inputClass}
        />
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[10000px] w-px h-px overflow-hidden">
        <label htmlFor="enq-website">Website</label>
        <input id="enq-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          data-cursor="hover"
          className="frost-btn frost-btn--primary disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-xs text-ice-400">No account needed. Your details are only used to reply to you.</p>
      </div>

      {status === "error" && (
        <p role="alert" className="sm:col-span-2 text-sm text-ice-100 rounded-xl border border-ice-500/40 bg-ink-2/80 px-4 py-3">
          {error}{" "}
          <a href={fallbackMailto} className="underline underline-offset-4" data-track="quote:fallback">
            Email me directly instead
          </a>
          .
        </p>
      )}
    </form>
  );
}
