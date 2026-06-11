import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import {
  deliveryEmailHtml,
  deliveryEmailText,
  adminNotificationHtml,
  DeliveryCredentials,
} from "@/lib/email-templates";
import { siteConfig } from "@/lib/config";

function hostFromM3u(m3uUrl: string): string {
  try {
    const u = new URL(m3uUrl);
    return `${u.protocol}//${u.host}`;
  } catch {
    return m3uUrl;
  }
}

/**
 * Core fulfilment routine. Idempotent: calling it twice for the same order
 * will not double-deliver or create duplicate subscriptions.
 *
 * Steps:
 *  1. Load order + product
 *  2. Assign credentials (from the credential pool, falling back to product defaults)
 *  3. Email the customer the credentials (Resend → SMTP fallback)
 *  4. Mark the order DELIVERED
 *  5. Create the Subscription record with start/end dates
 *  6. Notify the admin
 */
export async function deliverSubscription(orderId: string): Promise<{
  delivered: boolean;
  reason?: string;
}> {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { product: true, subscription: true },
  });

  if (!order) return { delivered: false, reason: "Order not found" };
  if (order.status === "DELIVERED" || order.subscription) {
    return { delivered: false, reason: "Already delivered" };
  }

  const product = order.product;

  // 1) Try to assign a credential from the pool, atomically.
  let creds: DeliveryCredentials | null = null;

  const poolItem = await prisma.credentialPool.findFirst({
    where: { productId: product.id, assigned: false },
  });

  if (poolItem) {
    const claimed = await prisma.credentialPool.updateMany({
      where: { id: poolItem.id, assigned: false },
      data: { assigned: true },
    });
    if (claimed.count === 1) {
      creds = {
        m3uUrl: poolItem.m3uUrl,
        xtreamUser: poolItem.xtreamUser,
        xtreamPass: poolItem.xtreamPass,
        xtreamHost: hostFromM3u(poolItem.m3uUrl),
        portalUrl: poolItem.portalUrl ?? product.portalUrl,
      };
    }
  }

  // 2) Fallback to the product's default credentials.
  if (!creds) {
    if (!product.m3uUrl || !product.xtreamUser || !product.xtreamPass) {
      return {
        delivered: false,
        reason: "No credentials available for this product",
      };
    }
    creds = {
      m3uUrl: product.m3uUrl,
      xtreamUser: product.xtreamUser,
      xtreamPass: product.xtreamPass,
      xtreamHost: hostFromM3u(product.m3uUrl),
      portalUrl: product.portalUrl,
    };
  }

  const startDate = new Date();
  const endDate = new Date(
    startDate.getTime() + product.duration * 24 * 60 * 60 * 1000
  );

  // 3) Send the credentials email to the customer.
  await sendEmail({
    to: order.customerEmail,
    subject: `🎉 Your ${product.name} IPTV subscription is ready`,
    html: deliveryEmailHtml({
      customerName: order.customerName,
      productName: product.name,
      orderId: order.id,
      startDate,
      endDate,
      credentials: creds,
    }),
    text: deliveryEmailText({
      customerName: order.customerName,
      productName: product.name,
      orderId: order.id,
      startDate,
      endDate,
      credentials: creds,
    }),
  });

  // 4 & 5) Mark delivered + create the subscription in a transaction.
  await prisma.$transaction([
    prisma.order.update({
      where: { id: order.id },
      data: { status: "DELIVERED", deliveredAt: new Date() },
    }),
    prisma.subscription.create({
      data: {
        userId: order.userId,
        productId: product.id,
        orderId: order.id,
        startDate,
        endDate,
        status: "ACTIVE",
        credentials: JSON.stringify(creds),
      },
    }),
  ]);

  // 6) Notify the admin (non-blocking failure).
  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail) {
    try {
      await sendEmail({
        to: adminEmail,
        subject: `✅ Order delivered — ${product.name} (${order.customerEmail})`,
        html: adminNotificationHtml({
          orderId: order.id,
          productName: product.name,
          customerEmail: order.customerEmail,
          amount: order.totalAmount,
          currency: order.currency,
          paymentMethod: order.paymentMethod,
        }),
      });
    } catch (e) {
      console.error("[delivery] admin notification failed", e);
    }
  }

  return { delivered: true };
}

/**
 * Marks an order PAID (if not already) and then delivers it.
 * Used by all payment success handlers.
 */
export async function markPaidAndDeliver(
  orderId: string,
  paymentId?: string
) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) throw new Error(`Order ${orderId} not found`);

  if (order.status === "PENDING") {
    await prisma.order.update({
      where: { id: orderId },
      data: { status: "PAID", paymentId: paymentId ?? order.paymentId },
    });
  }

  return deliverSubscription(orderId);
}

// Re-export for convenience
export { siteConfig };
