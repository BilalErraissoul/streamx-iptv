import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { markPaidAndDeliver } from "@/lib/delivery";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { deliveryEmailHtml, deliveryEmailText } from "@/lib/email-templates";

export const runtime = "nodejs";

// Admin action: mark a (manual) order as paid and trigger auto-delivery,
// or resend the credentials email for an already-delivered order.
export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let resend = false;
  try {
    const body = await req.json();
    resend = !!body?.resend;
  } catch {
    /* no body */
  }

  try {
    if (resend) {
      const sub = await prisma.subscription.findFirst({
        where: { orderId: params.id },
        include: { product: true, order: true },
      });
      if (!sub) {
        return NextResponse.json(
          { error: "No subscription found to resend" },
          { status: 404 }
        );
      }
      const creds = JSON.parse(sub.credentials);
      await sendEmail({
        to: sub.order.customerEmail,
        subject: `🎉 Your ${sub.product.name} IPTV subscription (resent)`,
        html: deliveryEmailHtml({
          customerName: sub.order.customerName,
          productName: sub.product.name,
          orderId: sub.orderId,
          startDate: sub.startDate,
          endDate: sub.endDate,
          credentials: creds,
        }),
        text: deliveryEmailText({
          customerName: sub.order.customerName,
          productName: sub.product.name,
          orderId: sub.orderId,
          startDate: sub.startDate,
          endDate: sub.endDate,
          credentials: creds,
        }),
      });
      return NextResponse.json({ ok: true, delivered: true, resent: true });
    }

    const result = await markPaidAndDeliver(params.id, "manual-admin");
    return NextResponse.json({ ok: true, ...result });
  } catch (e: any) {
    console.error("[admin deliver]", e);
    return NextResponse.json(
      { error: e.message || "Delivery failed" },
      { status: 400 }
    );
  }
}
