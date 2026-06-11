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

export function PricingCard({
  product,
  index = 0,
}: {
  product: PricingCardProduct;
  index?: number;
}) {
  const isFree = product.price === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`relative flex flex-col rounded-2xl border p-6 ${
        product.highlighted
          ? "border-accent bg-surface shadow-xl shadow-accent/10 lg:scale-105"
          : "border-border bg-surface"
      }`}
    >
      {product.badge && (
        <span
          className={`badge absolute -top-3 left-1/2 -translate-x-1/2 ${
            product.highlighted
              ? "bg-accent text-background"
              : "bg-primary text-white"
          }`}
        >
          {product.badge}
        </span>
      )}

      <h3 className="font-display text-lg font-bold text-foreground">{product.name}</h3>
      <p className="mt-1 text-sm text-muted">{durationLabel(product.duration)}</p>

      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold text-foreground">
          {isFree ? "Free" : `$${product.price.toFixed(2)}`}
        </span>
        {!isFree && <span className="text-sm text-muted">/{durationLabel(product.duration)}</span>}
      </div>

      <p className="mt-3 text-sm text-muted">{product.description}</p>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
            <span className="mt-0.5 text-success">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/checkout/${product.slug}`}
        className={`mt-6 w-full ${product.highlighted ? "btn-accent" : "btn-primary"}`}
      >
        {isFree ? "Start Free Trial" : "Choose Plan"}
      </Link>
    </motion.div>
  );
}
