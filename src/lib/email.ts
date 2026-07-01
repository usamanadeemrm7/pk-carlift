import { Resend } from "resend";
import type { ContactFormData } from "@/lib/validations/contact";
import { CONTACT } from "@/lib/constants";

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  return new Resend(apiKey);
}

export async function sendContactEmail(data: ContactFormData) {
  const resend = getResend();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "PK Carlift <onboarding@resend.dev>";

  const html = `
    <!DOCTYPE html>
    <html>
      <head><meta charset="utf-8"></head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #1F2937;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #006B2E; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">New Booking Inquiry</h1>
            <p style="margin: 8px 0 0; opacity: 0.9;">PK Carlift – Frontline Passengers</p>
          </div>
          <div style="background: #F8FAFC; padding: 24px; border: 1px solid #E5E7EB; border-top: none; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; font-weight: bold; width: 160px;">Full Name</td><td style="padding: 8px 0;">${escapeHtml(data.fullName)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Phone</td><td style="padding: 8px 0;"><a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a></td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Pickup Location</td><td style="padding: 8px 0;">${escapeHtml(data.pickupLocation)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Drop-off Location</td><td style="padding: 8px 0;">${escapeHtml(data.dropoffLocation)}</td></tr>
              ${data.companyName ? `<tr><td style="padding: 8px 0; font-weight: bold;">Company</td><td style="padding: 8px 0;">${escapeHtml(data.companyName)}</td></tr>` : ""}
              <tr><td style="padding: 8px 0; font-weight: bold;">Preferred Route</td><td style="padding: 8px 0;">${escapeHtml(data.preferredRoute)}</td></tr>
            </table>
            <div style="margin-top: 20px; padding: 16px; background: white; border-radius: 8px; border-left: 4px solid #006B2E;">
              <p style="margin: 0 0 8px; font-weight: bold;">Message</p>
              <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  await resend.emails.send({
    from: fromEmail,
    to: [...CONTACT.emails],
    replyTo: data.email,
    subject: `New Booking Inquiry — ${data.fullName}`,
    html,
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
