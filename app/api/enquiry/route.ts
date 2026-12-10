import { NextResponse } from "next/server";

// Project enquiry endpoint for the /work-with-me form. Validates input,
// filters obvious bots, and emails the enquiry via Resend's REST API with the
// visitor's address as Reply-To. Configuration (set in Vercel → Settings →
// Environment Variables):
//   RESEND_API_KEY  required  API key from resend.com
//   ENQUIRY_TO      required  where enquiries are delivered (your inbox)
//   ENQUIRY_FROM    optional  sender; defaults to Resend's shared test sender,
//                             which can only deliver to your Resend account email
// Without RESEND_API_KEY / ENQUIRY_TO the endpoint answers 503 and the form
// falls back to a pre-filled email link.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PROJECT_TYPES = [
  "Business website",
  "Custom business software",
  "SaaS / MVP",
  "Backend / API / integration",
  "Something else",
] as const;

type Enquiry = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
};

const LIMITS = { name: 100, email: 200, phone: 40, budget: 100, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 3000; // humans take longer than this to fill the form

// Best-effort per-IP limit. Serverless instances don't share memory, so this
// only slows down a burst hitting one instance, which is enough for a
// portfolio form; Resend's own limits are the backstop.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validate(body: Record<string, unknown>): { data?: Enquiry; error?: string } {
  const data: Enquiry = {
    name: str(body.name),
    email: str(body.email),
    phone: str(body.phone),
    projectType: str(body.projectType),
    budget: str(body.budget),
    message: str(body.message),
  };
  if (!data.name) return { error: "Please enter your name." };
  if (!EMAIL_RE.test(data.email)) return { error: "Please enter a valid email address." };
  if (!(PROJECT_TYPES as readonly string[]).includes(data.projectType)) {
    return { error: "Please choose a project type." };
  }
  if (data.message.length < 10) return { error: "Please tell me a little about the project." };
  for (const [k, max] of Object.entries(LIMITS)) {
    if (data[k as keyof Enquiry].length > max) return { error: "One of the fields is too long." };
  }
  return { data };
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bots: the hidden "website" field must stay empty, and the form must not
  // be submitted faster than a person could fill it. Pretend success so bots
  // get no signal.
  const startedAt = Number(body.startedAt);
  if (str(body.website) || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries from this connection. Please email me instead." },
      { status: 429 }
    );
  }

  const { data, error } = validate(body);
  if (!data) return NextResponse.json({ ok: false, error }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  if (!apiKey || !to) {
    return NextResponse.json(
      { ok: false, error: "The form isn't connected yet.", code: "not_configured" },
      { status: 503 }
    );
  }
  const from = process.env.ENQUIRY_FROM || "Portfolio enquiry <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone / WhatsApp", data.phone || "—"],
    ["Project type", data.projectType],
    ["Budget", data.budget || "—"],
  ];
  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nMessage:\n${data.message}\n`;
  const html =
    `<h2 style="margin:0 0 12px">New project enquiry</h2><table cellpadding="4">` +
    rows.map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`).join("") +
    `</table><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>` +
    `<p style="color:#888;font-size:12px">Sent from saurabhbuilds.co.in/work-with-me. Reply to this email to answer ${escapeHtml(data.name)} directly.</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Project enquiry: ${data.projectType} — ${data.name}`.slice(0, 180),
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error("enquiry: resend responded", res.status, await res.text().catch(() => ""));
      return NextResponse.json(
        { ok: false, error: "Couldn't send right now. Please email me instead." },
        { status: 502 }
      );
    }
  } catch (e) {
    console.error("enquiry: send failed", e);
    return NextResponse.json(
      { ok: false, error: "Couldn't send right now. Please email me instead." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
