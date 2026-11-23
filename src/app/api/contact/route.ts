import { CONTACT_EMAIL } from "@/content/site";
import { type ContactInput, type ContactResponse, validateContact } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;

// Per-instance memory only. On serverless hosts each instance keeps its own count;
// put a shared store (or the host's firewall rules) in front for stronger limits.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

const json = (body: ContactResponse, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const str = (v: unknown, max = 5000) => (typeof v === "string" ? v.slice(0, max) : "");

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, code: "bad_request", message: "Unsupported request." }, 415);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, code: "bad_request", message: "We couldn't read that request." }, 400);
  }

  // Honeypot and fill-time checks. Never report success here: a real person caught by autofill
  // or a very fast submit must know the message wasn't sent.
  const startedAt = Number(body.startedAt);
  if (str(body.website).trim() !== "" || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json(
      { ok: false, code: "bad_request", message: `We couldn't send that message. Please try again in a moment, or email ${CONTACT_EMAIL}.` },
      400,
    );
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json(
      { ok: false, code: "rate_limited", message: `Too many messages in a short time. Please wait a few minutes, or email ${CONTACT_EMAIL}.` },
      429,
    );
  }

  const input: ContactInput = {
    name: str(body.name).trim(),
    email: str(body.email).trim(),
    phone: str(body.phone).trim(),
    business: str(body.business).trim(),
    trade: str(body.trade).trim(),
    topic: str(body.topic).trim(),
    message: str(body.message).trim(),
  };

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) return json({ ok: false, code: "invalid", errors }, 422);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Delivery is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return json(
      {
        ok: false,
        code: "not_configured",
        message: `Our contact form isn't connected yet, so your message hasn't been sent. Please email ${CONTACT_EMAIL} instead.`,
      },
      503,
    );
  }

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Phone", input.phone || "Not given"],
    ["Business", input.business || "Not given"],
    ["Trade", input.trade || "Not given"],
    ["Topic", input.topic],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${input.message}`;
  const html = `<table>${rows
    .map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0">${k}</th><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: input.email,
        subject: `Website enquiry: ${input.topic} from ${input.name.replace(/[\r\n]+/g, " ")}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend responded", res.status, await res.text().catch(() => ""));
      throw new Error(`Resend ${res.status}`);
    }
  } catch (error) {
    console.error("[contact] Delivery failed", error);
    return json(
      {
        ok: false,
        code: "delivery_failed",
        message: `Something went wrong and your message wasn't sent. Please try again, or email ${CONTACT_EMAIL}.`,
      },
      502,
    );
  }

  return json({ ok: true });
}
