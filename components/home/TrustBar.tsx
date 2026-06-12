"use client";

import { motion } from "framer-motion";

const badges = [
  { icon: "🔒", label: "256-bit SSL", sub: "Secure checkout" },
  { icon: "💳", label: "Stripe & PayPal", sub: "Trusted payments" },
  { icon: "⚡", label: "Instant delivery", sub: "Under 60 seconds" },
  { icon: "✓", label: "7-day guarantee", sub: "Money-back" },
  { icon: "🌍", label: "Global coverage", sub: "100+ countries" },
  { icon: "💬", label: "24/7 support", sub: "WhatsApp & email" },
];

export function TrustBar() {
  return (
    <section className="border-b border-white/5 bg-background/80 py-8 backdrop-blur-sm">
      <div className="container-px">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {badges.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-lg ring-1 ring-primary/20">
                {b.icon}
              </div>
              <p className="mt-2 text-xs font-semibold text-foreground">{b.label}</p>
              <p className="text-[10px] text-muted">{b.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
