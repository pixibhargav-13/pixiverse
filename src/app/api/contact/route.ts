import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/lib/content";

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the form fields", issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const data = parsed.data;
  if (data.website) return NextResponse.json({ ok: true }); // bot filled the honeypot

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO ?? site.email;
  const from = process.env.EMAIL_FROM ?? "Pixiverse Website <onboarding@resend.dev>";

  if (!apiKey) {
    console.info("[contact] RESEND_API_KEY not set. Enquiry received:", { ...data, message: data.message.slice(0, 200) });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company || "-"],
    ["Enquiry", data.type],
    ["Service", data.service || "-"],
    ["Budget", data.budget || "-"],
  ];
  const html = `<h2>New website enquiry</h2><table>${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#6b7280">${k}</td><td>${escape(v)}</td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${escape(data.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: data.email, subject: `Enquiry: ${data.type} from ${data.name}`, html }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "We could not send your message. Please email us directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
