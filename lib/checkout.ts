import { prisma } from "@/lib/db";
import { getProductBySlug } from "@/lib/products";
import type { PaymentMethod } from "@prisma/client";

const DISCOUNTS: Record<string, number> = { WORLDCUP: 0.1 };

export interface CheckoutInput {
  productId?: string;
  productSlug?: string;
  email: string;
  name?: string;
  discountCode?: string | null;
  paymentMethod: PaymentMethod;
}

export interface PendingOrderResult {
  orderId: string;
  amount: number;
  currency: string;
  productName: string;
  productSlug: string;
}

/**
 * Resolves the product, applies any discount, ensures the DB product exists
 * (creating it from fallback data if needed), links/creates the customer user,
 * and creates a PENDING order. Returns the data needed by each payment provider.
 */
export async function createPendingOrder(
  input: CheckoutInput
): Promise<PendingOrderResult> {
  const email = input.email.trim().toLowerCase();
  if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    throw new Error("A valid email is required.");
  }

  const slug = input.productSlug || input.productId;
  if (!slug) throw new Error("Product is required.");

  const product = await getProductBySlug(slug);
  if (!product) throw new Error("Product not found.");

  // Ensure a real DB product row exists (fallback ids are not persisted).
  const dbProduct = await prisma.product.upsert({
    where: { slug: product.slug },
    update: {},
    create: {
      slug: product.slug,
      name: product.name,
      description: product.description,
      duration: product.duration,
      price: product.price,
      currency: product.currency,
      features: product.features,
      highlighted: (product as any).highlighted ?? false,
      badge: (product as any).badge ?? null,
      sortOrder: (product as any).sortOrder ?? 0,
      stock: (product as any).stock ?? 9999,
    },
  });

  const code = input.discountCode?.trim().toUpperCase() || null;
  const discount = code && DISCOUNTS[code] ? DISCOUNTS[code] : 0;
  const amount = Math.max(0, +(dbProduct.price * (1 - discount)).toFixed(2));

  // Link to an existing user account if one matches the email.
  const user = await prisma.user.findUnique({ where: { email } });

  const order = await prisma.order.create({
    data: {
      productId: dbProduct.id,
      userId: user?.id ?? null,
      customerEmail: email,
      customerName: input.name?.trim() || user?.name || null,
      status: "PENDING",
      paymentMethod: input.paymentMethod,
      totalAmount: amount,
      currency: dbProduct.currency,
      discountCode: code,
    },
  });

  return {
    orderId: order.id,
    amount,
    currency: dbProduct.currency,
    productName: dbProduct.name,
    productSlug: dbProduct.slug,
  };
}
