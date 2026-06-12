"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export interface PricingCardProduct {
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  duration: number;
  features: string[];
  highlighted?: boolean;
  badge?: string | null;
}

function durationLabel(days: number) {
  if (days <= 1) return "24 hours";
  if (days < 60) return `${Math.round(days / 30)} month`;
  return `${Math.round(days / 30)} months`;
}

function monthlyPrice(price: number, days: number) {
  if (price === 0 || days <= 1) return null;
  return (price / (days / 30)).toFixed(2);
}

function savingsPercent(price: number, days: number) {
  const cableMonthly = 89;
  const monthly = price / (days / 30);
  if (monthly >= cableMonthly) return null;
  return Math.round((1 - monthly / cableMonthly) * 100);
}

export function PricingCard({
  product,
  index = 0,
}: {
  product: PricingCardProduct;
  index?: number;
}) {
  const isFree = product.price === 0;
  const monthly = monthlyPrice(product.price, product.duration);
  const savings = savingsPercent(product.price, product.duration);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
      className={`relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
        product.highlighted
          ? "z-10 border-accent/60 bg-gradient-to-b from-accent/15 via-accent/5 to-surface shadow-2xl shadow-accent/25 ring-2 ring-accent/30 lg:scale-[1.05]"
          : "premium-card hover:border-primary/40 hover:shadow-xl hover:shadow-primary/15"
      }`}
    >
      {product.highlighted && (
        <>
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
        </>
      )}

      {product.badge && (
        <span
          className={`badge absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap ${
            product.highlighted
              ? "animate-pulse-glow bg-accent px-4 py-1.5 text-sm font-bold text-background shadow-lg shadow-accent/40"
              : "bg-primary text-white"
          }`}
        >
          {product.badge}
        </span>
      )}

      <div className="mt-2">
        <h3 className="font-display text-xl font-bold">{product.name}</h3>
        <p className="mt-0.5 text-sm text-muted">{durationLabel(product.duration)}</p>
      </div>

      <div className="mt-5">
        {savings && (
          <span className="badge mb-2 bg-success/15 text-success">
            Save {savings}% vs cable
          </span>
        )}
        <div className="flex items-baseline gap-1">
          <span className="font-display text-5xl font-bold tracking-tight">
            {isFree ? "Free" : `$${product.price.toFixed(2)}`}
          </span>
        </div>
        {monthly && (
          <p className="mt-1 text-sm text-accent">
            Just <strong>${monthly}/month</strong>
          </p>
        )}
        {!isFree && (
          <p className="mt-1 text-xs text-muted line-through">
            Cable equivalent ~$89/mo
          </p>
        )}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>

      <ul className="mt-6 flex flex-1 flex-col gap-2.5">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/20 text-[10px] font-bold text-success">
              ✓
            </span>
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-xl border border-success/20 bg-success/5 px-3 py-2 text-center text-[11px] font-medium text-success">
        ⚡ Instant email delivery · Setup in 5 min
      </div>

      <Link
        href={`/checkout/${product.slug}`}
        className={`mt-4 w-full ${
          product.highlighted ? "btn-hero btn-glow !py-3.5" : "btn-primary"
        }`}
      >
        {isFree ? "Start Free Trial →" : "Get Instant Access →"}
      </Link>
    </motion.div>
  );
}
