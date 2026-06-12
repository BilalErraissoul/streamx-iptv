"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const rows = [
  {
    feature: "Monthly cost",
    cable: "$89–120",
    others: "$25–40",
    streamx: "From $6.67",
    streamxHighlight: true,
  },
  {
    feature: "Live channels",
    cable: "200–500",
    others: "3,000–5,000",
    streamx: "10,000+",
    streamxHighlight: true,
  },
  {
    feature: "4K / UHD quality",
    cable: "Limited",
    others: "Sometimes",
    streamx: "✓ Full 4K",
    streamxHighlight: true,
  },
  {
    feature: "World Cup & PPV",
    cable: "Extra fees",
    others: "Unstable",
    streamx: "✓ Included",
    streamxHighlight: true,
  },
  {
    feature: "Instant delivery",
    cable: "—",
    others: "Manual",
    streamx: "✓ 60 seconds",
    streamxHighlight: true,
  },
  {
    feature: "Money-back guarantee",
    cable: "—",
    others: "Rare",
    streamx: "✓ 7 days",
    streamxHighlight: true,
  },
];

export function CompareSection() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 spotlight" />
      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="badge glass text-success">Why StreamX wins</span>
          <h2 className="section-title mt-4">
            Stop overpaying for{" "}
            <span className="gradient-text">cable TV</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            See why 50,000+ subscribers switched. Same content — fraction of the
            price, zero contracts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-surface/80">
                  <th className="p-5 text-left font-semibold text-muted">Feature</th>
                  <th className="p-5 text-center font-semibold text-muted/70">
                    Cable TV
                  </th>
                  <th className="p-5 text-center font-semibold text-muted/70">
                    Other IPTV
                  </th>
                  <th className="relative p-5 text-center">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
                    <span className="font-display text-lg font-bold gradient-text-gold">
                      StreamX
                    </span>
                    <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-accent">
                      Recommended
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"}
                  >
                    <td className="p-5 font-medium text-foreground">{row.feature}</td>
                    <td className="p-5 text-center text-muted/60 line-through decoration-muted/40">
                      {row.cable}
                    </td>
                    <td className="p-5 text-center text-muted/80">{row.others}</td>
                    <td className="bg-primary/5 p-5 text-center font-bold text-success">
                      {row.streamx}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-10 text-center">
          <Link href="#pricing" className="btn-hero btn-glow">
            Switch to StreamX — Save 90% →
          </Link>
          <p className="mt-3 text-xs text-muted">
            No contract · Cancel anytime · Instant activation
          </p>
        </div>
      </div>
    </section>
  );
}
