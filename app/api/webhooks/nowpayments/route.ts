import { NextResponse } from "next/server";
import { verifyNowPaymentsSignature } from "@/lib/nowpayments";
import { markPaidAndDeliver } from "@/lib/delivery";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// NOWPayments IPN. We only deliver when payment_status === "finished"
// (or "confirmed" for some flows). The order_id we set maps to our DB order.
export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-nowpayments-sig");

  if (!verifyNowPaymentsSignature(rawBody, signature)) {
    console.error("[nowpayments] invalid signature");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const data = JSON.parse(rawBody);
    const status: string = data.payment_status;
    const orderId: string | undefined = data.order_id;

    if (orderId && (status === "finished" || status === "confirmed")) {
      await markPaidAndDeliver(orderId, String(data.payment_id ?? ""));
    }
    // Other statuses (waiting, confirming, partially_paid, failed) are ignored.

    return NextResponse.json({ received: true });
  } catch (e) {
    console.error("[nowpayments] handler error", e);
    return NextResponse.json({ error: "Bad payload" }, { status: 400 });
  }
}
