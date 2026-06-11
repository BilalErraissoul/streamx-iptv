import { NextResponse } from "next/server";
import { createPendingOrder } from "@/lib/checkout";
import { sendEmail } from "@/lib/email";

export const runtime = "nodejs";

// Creates a PENDING manual order. Admin marks it paid later, which triggers
// auto-delivery. We also notify the admin so they can watch for the transfer.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const order = await createPendingOrder({
      productId: body.productId,
      productSlug: body.productSlug,
      email: body.email,
      name: body.name,
      discountCode: body.discountCode,
      paymentMethod: "MANUAL",
    });

    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      try {
        await sendEmail({
          to: adminEmail,
          subject: `🕒 New MANUAL order pending — ${order.productName}`,
          html: `<p>A manual/bank-transfer order is awaiting payment.</p>
                 <p><strong>Order:</strong> ${order.orderId}<br/>
                 <strong>Email:</strong> ${body.email}<br/>
                 <strong>Plan:</strong> ${order.productName}<br/>
                 <strong>Amount:</strong> ${order.amount.toFixed(2)} ${order.currency}</p>
                 <p>Mark it as paid in the admin panel once funds arrive to auto-deliver.</p>`,
        });
      } catch (e) {
        console.error("[manual] admin notify failed", e);
      }
    }

    return NextResponse.json({
      orderId: order.orderId,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (e: any) {
    console.error("[manual checkout]", e);
    return NextResponse.json(
      { error: e.message || "Could not create order" },
      { status: 400 }
    );
  }
}
