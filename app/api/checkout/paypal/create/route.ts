import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createPendingOrder } from "@/lib/checkout";
import { createPayPalOrder, findApproveLink } from "@/lib/paypal";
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
      paymentMethod: "PAYPAL",
    });

    if (order.amount <= 0) {
      await markPaidAndDeliver(order.orderId, "free");
      return NextResponse.json({
        url: `${siteConfig.url}/order-success?order=${order.orderId}`,
      });
    }

    const returnUrl = `${siteConfig.url}/api/checkout/paypal/capture?orderId=${order.orderId}`;
    const cancelUrl = `${siteConfig.url}/checkout/${order.productSlug}`;

    const paypalOrder = await createPayPalOrder({
      amount: order.amount,
      currency: order.currency,
      referenceId: order.orderId,
      description: `${order.productName} IPTV Subscription`,
      returnUrl,
      cancelUrl,
    });

    // Store the PayPal order id for reconciliation.
    await prisma.order.update({
      where: { id: order.orderId },
      data: { paymentId: paypalOrder.id },
    });

    const approve = findApproveLink(paypalOrder);
    if (!approve) throw new Error("No PayPal approval link returned.");

    return NextResponse.json({ url: approve });
  } catch (e: any) {
    console.error("[paypal create]", e);
    return NextResponse.json(
      { error: e.message || "PayPal checkout failed" },
      { status: 400 }
    );
  }
}
