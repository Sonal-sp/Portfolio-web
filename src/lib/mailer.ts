import nodemailer from "nodemailer";

export interface ContactEmailInput {
  name: string;
  email: string;
  subject: string | null;
  message: string;
}

export interface EmailSendResult {
  sent: boolean;
  reason?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeader(text: string): string {
  return text.replace(/[\r\n"<>]+/g, " ").trim();
}

export async function sendContactEmailToGmail(
  input: ContactEmailInput
): Promise<EmailSendResult> {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim();
  const recipientEmail =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    gmailUser ||
    "sonalparmar2697@gmail.com";

  if (!gmailUser || !gmailAppPassword) {
    return {
      sent: false,
      reason: "GMAIL_USER or GMAIL_APP_PASSWORD is not configured yet.",
    };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const safeName = sanitizeHeader(input.name);
  const safeSubject = input.subject
    ? sanitizeHeader(input.subject)
    : `New portfolio message from ${safeName}`;

  const htmlBody = `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #F5FAFF; border-radius: 16px; border: 1px solid #DBEAFE; color: #1E293B;">
      <div style="margin-bottom: 18px;">
        <span style="display: inline-block; padding: 4px 10px; border-radius: 999px; background: #EDE9FE; color: #6D28D9; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;">
          Contact Station • Digital World Portfolio
        </span>
        <h2 style="margin: 10px 0 4px; font-size: 20px; color: #0F172A;">New Message from ${escapeHtml(safeName)}</h2>
        <p style="margin: 0; font-size: 13px; color: #64748B;">Reply directly to this email to respond to <strong>${escapeHtml(input.email)}</strong>.</p>
      </div>
      <div style="background: #FFFFFF; padding: 18px; border-radius: 12px; border: 1px solid #E2E8F0; margin-bottom: 16px;">
        <p style="margin: 0 0 8px; font-size: 12px; color: #64748B;"><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
        <p style="margin: 0 0 8px; font-size: 12px; color: #64748B;"><strong>From:</strong> ${escapeHtml(safeName)} (${escapeHtml(input.email)})</p>
        <hr style="border: none; border-top: 1px solid #F1F5F9; margin: 12px 0;" />
        <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #1E293B;">${escapeHtml(input.message)}</p>
      </div>
      <p style="margin: 0; font-size: 11px; color: #94A3B8;">Stored securely in Supabase & forwarded via Sonal Parmar Portfolio.</p>
    </div>
  `;

  const textBody = [
    `New Portfolio Contact Message`,
    `From: ${safeName} <${input.email}>`,
    `Subject: ${safeSubject}`,
    ``,
    input.message,
  ].join("\n");

  await transporter.sendMail({
    from: `"Portfolio Digital World" <${gmailUser}>`,
    to: recipientEmail,
    replyTo: `"${safeName}" <${input.email}>`,
    subject: `[Portfolio] ${safeSubject}`,
    text: textBody,
    html: htmlBody,
  });

  return { sent: true };
}
