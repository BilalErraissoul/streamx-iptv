import { NextResponse } from "next/server";
import { assertStripe } from "@/lib/stripe";
import { markPaidAndDeliver } from "@/lib/delivery";
import type Stripe from "stripe";

export const runtime = "nodejs";
// Stripe requires the raw, unparsed body to verify the signature.
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !secret) {
    return NextResponse.json({ error: "Missing signature/secret" }, { status: 400 });
  }

  const rawBody = await req.text();
  const stripe = assertStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, secret);
  } catch (err: any) {
    console.error("[stripe webhook] signature verification failed", err.message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "payment_intent.succeeded": {
        const pi = event.data.object as Stripe.PaymentIntent;
        const orderId = pi.metadata?.orderId;
        if (orderId) await markPaidAndDeliver(orderId, pi.id);
        break;
      }
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const orderId = session.metadata?.orderId;
        if (orderId && session.payment_status === "paid") {
          await markPaidAndDeliver(orderId, session.payment_intent as string);
        }
        break;
      }
      default:
        break;
    }
  } catch (e) {
    console.error("[stripe webhook] handler error", e);
    // Return 200 so Stripe doesn't endlessly retry once the order is handled;
    // delivery is idempotent. Use 500 only for transient infra errors.
    return NextResponse.json({ received: true, warning: "handler error" });
  }

  return NextResponse.json({ received: true });
}
