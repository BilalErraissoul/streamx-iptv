"use client";

import { CountdownTimer } from "@/components/CountdownTimer";
import { WORLD_CUP_FINAL } from "@/lib/config";
import { motion } from "framer-motion";
import Link from "next/link";

export function UrgencyBanner() {
  return (
    <div className="relative overflow-hidden border-b border-accent/30 bg-gradient-to-r from-accent/20 via-red-500/10 to-accent/20">
      <div className="shimmer-line absolute inset-0 animate-shimmer opacity-60" />
      <div className="container-px relative py-2.5 text-center text-xs font-semibold sm:text-sm">
        🔥 <span className="text-accent">FLASH SALE</span> — World Cup 2026 plans
        selling fast · Only{" "}
        <strong className="text-foreground">23 spots</strong> left at this price ·{" "}
        <Link href="/#pricing" className="underline hover:text-accent">
          Claim yours →
        </Link>
      </div>
    </div>
  );
}

export function CountdownSection() {
  return (
    <section className="container-px -mt-2 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="premium-card relative overflow-hidden p-8 text-center sm:p-12"
      >
        <div className="glow-blob left-1/2 top-0 h-40 w-80 -translate-x-1/2 bg-accent opacity-25" />
        <span className="badge glass text-accent">Don&apos;t miss a single match</span>
        <h2 className="relative mt-4 font-display text-2xl font-bold sm:text-3xl">
          ⚽ World Cup 2026 Final Countdown
        </h2>
        <p className="relative mt-2 text-sm text-muted">
          Subscribe now and be ready for every match, every goal, every moment in 4K.
        </p>
        <div className="relative mt-8">
          <CountdownTimer target={WORLD_CUP_FINAL} />
        </div>
        <Link href="/#pricing" className="btn-accent relative mt-8 inline-flex">
          Get World Cup Ready →
        </Link>
      </motion.div>
    </section>
  );
}
