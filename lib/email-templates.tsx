import { siteConfig, whatsappLink } from "@/lib/config";

export interface DeliveryCredentials {
  m3uUrl: string;
  xtreamUser: string;
  xtreamPass: string;
  xtreamHost: string;
  portalUrl?: string | null;
}

interface DeliveryEmailParams {
  customerName?: string | null;
  productName: string;
  orderId: string;
  startDate: Date;
  endDate: Date;
  credentials: DeliveryCredentials;
}

const COLORS = {
  bg: "#080B14",
  surface: "#0F1420",
  border: "#1E2A3B",
  primary: "#2563EB",
  accent: "#F59E0B",
  text: "#F8FAFC",
  muted: "#94A3B8",
};

function fmt(d: Date) {
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function credRow(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid ${COLORS.border};">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:${COLORS.muted};margin-bottom:4px;">${label}</div>
        <div style="font-family:'JetBrains Mono',Consolas,monospace;font-size:14px;color:${COLORS.text};word-break:break-all;">${value}</div>
      </td>
    </tr>`;
}

/**
 * Professional dark-themed HTML email delivered to the customer.
 * Inline styles only (max email-client compatibility).
 */
export function deliveryEmailHtml(params: DeliveryEmailParams): string {
  const { customerName, productName, orderId, startDate, endDate, credentials } =
    params;
  const setupUrl = `${siteConfig.url}/setup`;
  const wa = whatsappLink(`Hi, I need help with my IPTV subscription (Order ${orderId})`);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your ${siteConfig.name} subscription is ready</title>
</head>
<body style="margin:0;padding:0;background:${COLORS.bg};color:${COLORS.text};font-family:Arial,Helvetica,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;">Your IPTV credentials are inside — start watching in minutes.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.bg};padding:24px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr><td style="padding:8px 24px 24px;">
          <span style="font-size:24px;font-weight:bold;color:${COLORS.text};">Stream<span style="color:${COLORS.primary};">X</span></span>
        </td></tr>

        <!-- Hero -->
        <tr><td style="background:${COLORS.surface};border:1px solid ${COLORS.border};border-radius:16px;padding:32px 24px;">
          <h1 style="margin:0 0 8px;font-size:22px;color:${COLORS.text};">🎉 Your subscription is active!</h1>
          <p style="margin:0;color:${COLORS.muted};font-size:15px;line-height:1.6;">
            Hi ${customerName || "there"}, thank you for your purchase. Your
            <strong style="color:${COLORS.accent};">${productName}</strong> plan is ready.
            Use the credentials below to start watching 10,000+ channels in 4K.
          </p>

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;border:1px solid ${COLORS.border};border-radius:12px;overflow:hidden;background:${COLORS.bg};">
            ${credRow("M3U Playlist URL", credentials.m3uUrl)}
            ${credRow("Xtream Server / Host", credentials.xtreamHost)}
            ${credRow("Xtream Username", credentials.xtreamUser)}
            ${credRow("Xtream Password", credentials.xtreamPass)}
            ${credentials.portalUrl ? credRow("Portal URL (MAG / MAC devices)", credentials.portalUrl) : ""}
          </table>

          <p style="margin:14px 0 0;font-size:12px;color:${COLORS.muted};">
            Tip: copy the M3U URL exactly. For MAG/MAC devices, register your MAC address with us via WhatsApp.
          </p>
        </td></tr>

        <!-- Subscription details -->
        <tr><td style="padding:20px 4px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="color:${COLORS.muted};font-size:13px;">Order ID</td>
              <td align="right" style="color:${COLORS.text};font-size:13px;font-family:monospace;">${orderId}</td>
            </tr>
            <tr>
              <td style="color:${COLORS.muted};font-size:13px;padding-top:6px;">Start date</td>
              <td align="right" style="color:${COLORS.text};font-size:13px;padding-top:6px;">${fmt(startDate)}</td>
            </tr>
            <tr>
              <td style="color:${COLORS.muted};font-size:13px;padding-top:6px;">Expires</td>
              <td align="right" style="color:${COLORS.accent};font-size:13px;padding-top:6px;">${fmt(endDate)}</td>
            </tr>
          </table>
        </td></tr>

        <!-- Quick start -->
        <tr><td style="background:${COLORS.surface};border:1px solid ${COLORS.border};border-radius:16px;padding:24px;">
          <h2 style="margin:0 0 12px;font-size:16px;color:${COLORS.text};">⚡ Quick start (3 steps)</h2>
          <ol style="margin:0;padding-left:18px;color:${COLORS.muted};font-size:14px;line-height:1.8;">
            <li>Install an IPTV player (IPTV Smarters, TiviMate, or Smart STB).</li>
            <li>Choose "Xtream Codes API" and paste your host, username & password — or load the M3U URL.</li>
            <li>Enjoy 10,000+ live channels, movies and series.</li>
          </ol>
          <a href="${setupUrl}" style="display:inline-block;margin-top:16px;background:${COLORS.primary};color:#fff;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 20px;border-radius:10px;">Open device setup guides →</a>
        </td></tr>

        <!-- Support -->
        <tr><td style="padding:24px 4px;text-align:center;">
          <p style="margin:0 0 12px;color:${COLORS.muted};font-size:14px;">Need help? We're online 24/7.</p>
          <a href="${wa}" style="display:inline-block;background:${COLORS.accent};color:#080B14;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 22px;border-radius:10px;">💬 Chat on WhatsApp</a>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:16px 24px;text-align:center;border-top:1px solid ${COLORS.border};">
          <p style="margin:0;color:${COLORS.muted};font-size:12px;line-height:1.6;">
            ${siteConfig.name} · <a href="${siteConfig.url}" style="color:${COLORS.primary};text-decoration:none;">${siteConfig.url.replace(/^https?:\/\//, "")}</a><br/>
            You received this email because you purchased a subscription.
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function deliveryEmailText(params: DeliveryEmailParams): string {
  const { productName, orderId, endDate, credentials } = params;
  return [
    `${siteConfig.name} — Your subscription is active!`,
    ``,
    `Plan: ${productName}`,
    `Order ID: ${orderId}`,
    `Expires: ${fmt(endDate)}`,
    ``,
    `--- Credentials ---`,
    `M3U URL: ${credentials.m3uUrl}`,
    `Xtream Host: ${credentials.xtreamHost}`,
    `Xtream Username: ${credentials.xtreamUser}`,
    `Xtream Password: ${credentials.xtreamPass}`,
    credentials.portalUrl ? `Portal URL: ${credentials.portalUrl}` : ``,
    ``,
    `Setup guides: ${siteConfig.url}/setup`,
    `Support: ${whatsappLink()}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function adminNotificationHtml(params: {
  orderId: string;
  productName: string;
  customerEmail: string;
  amount: number;
  currency: string;
  paymentMethod: string;
}): string {
  return `<!DOCTYPE html>
<html><body style="font-family:Arial,sans-serif;background:#0F1420;color:#F8FAFC;padding:24px;">
  <h2 style="margin:0 0 16px;">✅ New delivered order</h2>
  <table cellpadding="6" style="font-size:14px;">
    <tr><td style="color:#94A3B8;">Order</td><td>${params.orderId}</td></tr>
    <tr><td style="color:#94A3B8;">Product</td><td>${params.productName}</td></tr>
    <tr><td style="color:#94A3B8;">Customer</td><td>${params.customerEmail}</td></tr>
    <tr><td style="color:#94A3B8;">Amount</td><td>${params.amount.toFixed(2)} ${params.currency}</td></tr>
    <tr><td style="color:#94A3B8;">Method</td><td>${params.paymentMethod}</td></tr>
  </table>
</body></html>`;
}
