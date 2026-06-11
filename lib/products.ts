import { prisma } from "@/lib/db";
import type { Product } from "@prisma/client";

// Fallback catalogue used when the database is unreachable (e.g. during a
// build without DATABASE_URL). Keeps the marketing pages renderable.
export const FALLBACK_PRODUCTS: Pick<
  Product,
  | "id"
  | "slug"
  | "name"
  | "description"
  | "duration"
  | "price"
  | "currency"
  | "features"
  | "highlighted"
  | "badge"
  | "sortOrder"
  | "stock"
  | "active"
>[] = [
  {
    id: "fallback-trial",
    slug: "trial-24h",
    name: "Free Trial",
    description: "24-hour full-access trial. Test every channel before you commit.",
    duration: 1,
    price: 0,
    currency: "USD",
    highlighted: false,
    badge: null,
    sortOrder: 0,
    stock: 9999,
    active: true,
    features: [
      "10,000+ Live Channels",
      "Full VOD library access",
      "4K / FHD / HD quality",
      "1 connection",
      "24h access",
    ],
  },
  {
    id: "fallback-1m",
    slug: "1-month",
    name: "1 Month",
    description: "Perfect for trying premium IPTV with full features for 30 days.",
    duration: 30,
    price: 14.99,
    currency: "USD",
    highlighted: false,
    badge: null,
    sortOrder: 1,
    stock: 9999,
    active: true,
    features: [
      "10,000+ Live Channels",
      "60,000+ Movies & Series (VOD)",
      "4K / FHD / HD quality",
      "1 connection",
      "Anti-freeze technology",
      "24/7 support",
    ],
  },
  {
    id: "fallback-6m",
    slug: "6-months",
    name: "6 Months",
    description: "Best value. Save big and stay covered through the World Cup 2026.",
    duration: 180,
    price: 49.99,
    currency: "USD",
    highlighted: true,
    badge: "Best Value",
    sortOrder: 2,
    stock: 9999,
    active: true,
    features: [
      "10,000+ Live Channels",
      "60,000+ Movies & Series (VOD)",
      "4K / FHD / HD quality",
      "2 connections",
      "Anti-freeze technology",
      "All sports & PPV events",
      "Priority 24/7 support",
    ],
  },
  {
    id: "fallback-12m",
    slug: "12-months",
    name: "12 Months",
    description: "Maximum savings. One full year of uninterrupted premium streaming.",
    duration: 365,
    price: 79.99,
    currency: "USD",
    highlighted: false,
    badge: "Most Popular",
    sortOrder: 3,
    stock: 9999,
    active: true,
    features: [
      "10,000+ Live Channels",
      "60,000+ Movies & Series (VOD)",
      "4K / FHD / HD quality",
      "3 connections",
      "Anti-freeze technology",
      "All sports & PPV events",
      "VIP 24/7 support",
      "Free setup assistance",
    ],
  },
];

export async function getProducts() {
  try {
    const products = await prisma.product.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
    });
    if (products.length === 0) return FALLBACK_PRODUCTS;
    return products;
  } catch {
    return FALLBACK_PRODUCTS;
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const product = await prisma.product.findUnique({ where: { slug } });
    if (product) return product;
  } catch {
    // ignore and fall through to fallback
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
}
