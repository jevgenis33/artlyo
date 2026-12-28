import "server-only";
import { after } from "next/server";
import nodemailer from "nodemailer";
import { COMPANY } from "@/lib/company";

export interface EmailContent {
  subject: string;
  paragraphs: string[];
  /** Label and value pairs, shown as a small table. */
  rows?: [string, string][];
  button?: { label: string; url: string };
}

const user = process.env.SMTP_USER;
const password = process.env.SMTP_PASSWORD;

const transport =
  user && password
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.hostinger.com",
        port: 465,
        secure: true,
        auth: { user, pass: password },
        connectionTimeout: 10_000,
        socketTimeout: 15_000,
      })
    : null;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const footer = `${COMPANY.name} · ${COMPANY.regNo} · ${COMPANY.address} · ${COMPANY.email} · ${COMPANY.phone}`;

function toText({ paragraphs, rows = [], button }: EmailContent) {
  return [
    ...paragraphs,
    rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    button ? `${button.label}: ${button.url}` : "",
    footer,
  ]
    .filter(Boolean)
    .join("\n\n");
}

function toHtml({ paragraphs, rows = [], button }: EmailContent) {
  const text = paragraphs
    .map((p) => `<p style="margin:0 0 16px;white-space:pre-line">${escapeHtml(p)}</p>`)
    .join("");
  const table = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#78716c;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;white-space:pre-line">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return `<div style="max-width:560px;margin:0 auto;padding:24px;font:16px/1.5 Arial,sans-serif;color:#1c1917">
<p style="margin:0 0 24px;font:24px Georgia,serif">Artlyo</p>
${text}
${table && `<table style="margin:0 0 24px;border-collapse:collapse;font-size:14px">${table}</table>`}
${button ? `<p style="margin:0 0 24px"><a href="${escapeHtml(button.url)}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#1c1917;color:#fff;text-decoration:none">${escapeHtml(button.label)}</a></p>` : ""}
<p style="margin:0;padding-top:16px;border-top:1px solid #e7e5e4;font-size:12px;color:#78716c">${escapeHtml(footer)}</p>
</div>`;
}

/** Sends after the response, so Stripe and buyers don't wait. Mail problems never break a payment. */
export function sendEmail(to: string, content: EmailContent) {
  if (!to) return;
  if (!transport) {
    console.warn(`Email is not set up. Not sent: "${content.subject}"`);
    return;
  }
  after(async () => {
    try {
      await transport.sendMail({
        from: { name: "Artlyo", address: user! },
        to,
        subject: content.subject,
        text: toText(content),
        html: toHtml(content),
      });
    } catch (error) {
      console.error(`Could not send "${content.subject}":`, error);
    }
  });
}
