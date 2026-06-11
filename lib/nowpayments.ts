import crypto from "crypto";

const NOWPAYMENTS_BASE = "https://api.nowpayments.io/v1";

export async function createCryptoInvoice(params: {
  orderId: string;
  amount: number;
  currency: string;
  description: string;
  successUrl: string;
  cancelUrl: string;
  ipnUrl: string;
}) {
  const apiKey = process.env.NOWPAYMENTS_API_KEY;
  if (!apiKey) {
    throw new Error("NOWPayments is not configured (missing API key).");
  }

  const res = await fetch(`${NOWPAYMENTS_BASE}/invoice`, {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      price_amount: params.amount,
      price_currency: params.currency.toLowerCase(),
      order_id: params.orderId,
      order_description: params.description,
      ipn_callback_url: params.ipnUrl,
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
    }),
  });

  if (!res.ok) {
    throw new Error(`NOWPayments invoice failed: ${await res.text()}`);
  }
  return res.json();
}

// Verify IPN signature: sorted JSON HMAC-SHA512 with IPN secret.
export function verifyNowPaymentsSignature(
  rawBody: string,
  signature: string | null
): boolean {
  const secret = process.env.NOWPAYMENTS_IPN_SECRET;
  if (!secret || !signature) return false;

  try {
    const parsed = JSON.parse(rawBody);
    const sorted = sortObject(parsed);
    const hmac = crypto.createHmac("sha512", secret);
    hmac.update(JSON.stringify(sorted));
    const digest = hmac.digest("hex");
    return digest === signature;
  } catch {
    return false;
  }
}

function sortObject(obj: any): any {
  if (Array.isArray(obj)) return obj.map(sortObject);
  if (obj && typeof obj === "object") {
    return Object.keys(obj)
      .sort()
      .reduce((acc: any, key) => {
        acc[key] = sortObject(obj[key]);
        return acc;
      }, {});
  }
  return obj;
}
