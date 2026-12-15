import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateEnquiry, type EnquiryInput } from "@/lib/utils/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Light in-memory throttle (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const FAIL = "We could not send your message. Please try again, or contact us by phone or WhatsApp.";

export async function POST(req: Request) {
  let body: Partial<EnquiryInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const input: EnquiryInput = {
    type: body.type === "quote" ? "quote" : "contact",
    name: String(body.name ?? ""),
    phone: String(body.phone ?? ""),
    email: String(body.email ?? ""),
    service: String(body.service ?? ""),
    location: String(body.location ?? ""),
    message: String(body.message ?? ""),
    propertyType: body.propertyType ? String(body.propertyType) : undefined,
    timeline: body.timeline ? String(body.timeline) : undefined,
    website: body.website ? String(body.website) : "",
  };

  if (input.website) return NextResponse.json({ ok: true }); // honeypot

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, message: "Too many submissions. Please try again later or contact us on WhatsApp." }, { status: 429 });

  const errors = validateEnquiry(input);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });

  const label = input.type === "quote" ? "Quote request" : "Website enquiry";
  const rows: [string, string][] = [
    ["Name", input.name], ["Phone", input.phone], ["Email", input.email], ["Service", input.service], ["Project location", input.location],
    ...(input.propertyType ? ([["Property type", input.propertyType]] as [string, string][]) : []),
    ...(input.timeline ? ([["Timeline", input.timeline]] as [string, string][]) : []),
    ["Description", input.message],
  ];
  const subject = `${label}: ${input.service} (${input.name})`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,sans-serif;color:#2E2E2E"><h2 style="color:#D94B35">${label}</h2><table cellpadding="8" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;font-weight:bold;vertical-align:top">${esc(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table></div>`;

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const to = (process.env.ENQUIRY_TO_EMAIL || smtpUser || "").split(",").map((s) => s.trim()).filter(Boolean);

  // Option A: SMTP (e.g. a Gmail account with an App Password). Works for any inbox, no domain needed.
  if (smtpUser && smtpPass && to.length) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({ from: `"Mupha Website" <${smtpUser}>`, to, replyTo: input.email.trim(), subject, text, html });
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[enquiry] SMTP error", err);
      return NextResponse.json({ ok: false, message: FAIL }, { status: 502 });
    }
  }

  // Option B: Resend API (needs a verified sending domain to reach any inbox).
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (apiKey && from && to.length) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: input.email.trim(), subject, html, text }),
      });
      if (!res.ok) {
        console.error("[enquiry] Resend error", res.status, await res.text());
        return NextResponse.json({ ok: false, message: FAIL }, { status: 502 });
      }
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[enquiry] Resend network error", err);
      return NextResponse.json({ ok: false, message: FAIL }, { status: 502 });
    }
  }

  console.error("[enquiry] Email is not configured. Set SMTP_USER + SMTP_PASS (+ ENQUIRY_TO_EMAIL), or the Resend variables.");
  return NextResponse.json({ ok: false, message: "Our online form is temporarily unavailable. Please contact us directly by phone or WhatsApp." }, { status: 503 });
}