import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createPendingOrder } from "@/lib/checkout";
import { createCryptoInvoice } from "@/lib/nowpayments";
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
      paymentMethod: "CRYPTO",
    });

    if (order.amount <= 0) {
      await markPaidAndDeliver(order.orderId, "free");
      return NextResponse.json({
        url: `${siteConfig.url}/order-success?order=${order.orderId}`,
      });
    }

    const invoice = await createCryptoInvoice({
      orderId: order.orderId,
      amount: order.amount,
      currency: order.currency,
      description: `${order.productName} IPTV Subscription`,
      successUrl: `${siteConfig.url}/order-success?order=${order.orderId}`,
      cancelUrl: `${siteConfig.url}/checkout/${order.productSlug}`,
      ipnUrl: `${siteConfig.url}/api/webhooks/nowpayments`,
    });

    await prisma.order.update({
      where: { id: order.orderId },
      data: { paymentId: String(invoice.id ?? invoice.invoice_id ?? "") },
    });

    return NextResponse.json({ url: invoice.invoice_url });
  } catch (e: any) {
    console.error("[crypto checkout]", e);
    return NextResponse.json(
      { error: e.message || "Crypto checkout failed" },
      { status: 400 }
    );
  }
}
