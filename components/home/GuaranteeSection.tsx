"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function GuaranteeSection() {
  return (
    <section className="section container-px">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-success/30 bg-gradient-to-br from-success/10 via-surface/80 to-primary/10 p-10 text-center sm:p-16"
      >
        <div className="glow-blob left-1/2 top-0 h-48 w-96 -translate-x-1/2 bg-success opacity-20" />
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/15 text-4xl ring-2 ring-success/30">
          🛡️
        </div>
        <h2 className="relative mt-6 font-display text-3xl font-bold sm:text-4xl">
          7-Day{" "}
          <span className="text-success">Money-Back Guarantee</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-muted">
          Try StreamX risk-free. If you&apos;re not 100% satisfied within 7 days,
          we&apos;ll refund you — no questions asked. That&apos;s how confident we
          are in our service.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
          {["Instant refund", "No hidden fees", "24/7 WhatsApp support"].map(
            (t) => (
              <span key={t} className="badge glass text-success">
                ✓ {t}
              </span>
            )
          )}
        </div>
        <Link href="#pricing" className="btn-accent relative mt-8 inline-flex">
          Start Risk-Free Today →
        </Link>
      </motion.div>
    </section>
  );
}
