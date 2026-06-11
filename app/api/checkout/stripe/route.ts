import { NextResponse } from "next/server";
import { assertStripe } from "@/lib/stripe";
import { createPendingOrder } from "@/lib/checkout";
import { markPaidAndDeliver } from "@/lib/delivery";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const order = await createPendingOrder({
      productId: body.productId,
      productSlug: body.productSlug,
      email: body.email,
      name: body.name,
      discountCode: body.discountCode,
      paymentMethod: "STRIPE",
    });

    // Free product (trial) — deliver immediately, no payment needed.
    if (order.amount <= 0) {
      await markPaidAndDeliver(order.orderId, "free");
      return NextResponse.json({
        url: `${siteConfig.url}/order-success?order=${order.orderId}`,
      });
    }

    const stripe = assertStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: body.email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: order.currency.toLowerCase(),
            unit_amount: Math.round(order.amount * 100),
            product_data: {
              name: `${order.productName} — IPTV Subscription`,
            },
          },
        },
      ],
      // payment_intent.succeeded carries this metadata for the webhook.
      payment_intent_data: {
        metadata: { orderId: order.orderId },
      },
      metadata: { orderId: order.orderId },
      success_url: `${siteConfig.url}/order-success?order=${order.orderId}`,
      cancel_url: `${siteConfig.url}/checkout/${order.productSlug}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (e: any) {
    console.error("[stripe checkout]", e);
    return NextResponse.json(
      { error: e.message || "Stripe checkout failed" },
      { status: 400 }
    );
  }
}
