import { NextResponse } from "next/server";
import { capturePayPalOrder } from "@/lib/paypal";
import { markPaidAndDeliver } from "@/lib/delivery";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";

// PayPal redirects the buyer here after approval:
//   /api/checkout/paypal/capture?orderId=<dbOrderId>&token=<paypalOrderId>&PayerID=...
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId");
  const token = searchParams.get("token"); // PayPal order id

  if (!orderId || !token) {
    return NextResponse.redirect(`${siteConfig.url}/pricing?error=paypal`);
  }

  try {
    const capture = await capturePayPalOrder(token);
    if (capture.status === "COMPLETED") {
      await markPaidAndDeliver(orderId, token);
      return NextResponse.redirect(
        `${siteConfig.url}/order-success?order=${orderId}`
      );
    }
    return NextResponse.redirect(
      `${siteConfig.url}/order-success?order=${orderId}&pending=1`
    );
  } catch (e) {
    console.error("[paypal capture]", e);
    return NextResponse.redirect(`${siteConfig.url}/pricing?error=paypal`);
  }
}

// Optional programmatic capture (e.g. from PayPal JS SDK buttons).
export async function POST(req: Request) {
  try {
    const { orderId, paypalOrderId } = await req.json();
    if (!orderId || !paypalOrderId) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }
    const capture = await capturePayPalOrder(paypalOrderId);
    if (capture.status === "COMPLETED") {
      await markPaidAndDeliver(orderId, paypalOrderId);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ ok: false, status: capture.status }, { status: 202 });
  } catch (e: any) {
    console.error("[paypal capture POST]", e);
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
