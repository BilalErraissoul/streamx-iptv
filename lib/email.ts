import { Resend } from "resend";
import nodemailer from "nodemailer";

const resendKey = process.env.RESEND_API_KEY;
const resend = resendKey ? new Resend(resendKey) : null;

const FROM = process.env.FROM_EMAIL || "StreamX <[email protected]>";

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

/**
 * Sends an email using Resend if configured, otherwise falls back to SMTP
 * (Nodemailer). If neither is configured, logs and resolves (dev mode).
 */
export async function sendEmail(params: SendEmailParams): Promise<void> {
  const { to, subject, html, text } = params;

  if (resend) {
    const { error } = await resend.emails.send({
      from: FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      text,
    });
    if (error) throw new Error(`Resend error: ${JSON.stringify(error)}`);
    return;
  }

  if (process.env.SMTP_HOST) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    await transporter.sendMail({ from: FROM, to, subject, html, text });
    return;
  }

  // No provider configured — useful in local dev so delivery doesn't crash.
  console.warn(
    `[email] No provider configured. Would send "${subject}" to ${to}`
  );
}
