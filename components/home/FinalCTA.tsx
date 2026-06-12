"use client";

import Link from "next/link";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import { whatsappLink } from "@/lib/config";

export function FinalCTA() {
  return (
    <section className="section container-px">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative min-h-[420px] overflow-hidden rounded-3xl border border-primary/40 shadow-2xl shadow-primary/25 sm:min-h-[480px]"
      >
        <ParallaxImage
          src={images.ctaBg}
          alt="Cinema streaming"
          className="absolute inset-0"
          speed={0.35}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-primary/25" />
        <div className="relative flex min-h-[420px] flex-col items-center justify-center px-8 py-20 text-center sm:min-h-[480px] sm:px-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="badge glass text-accent"
          >
            Limited time offer
          </motion.span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl lg:text-6xl">
            Your next binge starts{" "}
            <span className="gradient-text-gold">in 60 seconds</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            10,000+ channels. 60,000+ movies. World Cup 2026. All yours — instantly.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/#pricing" className="btn-hero btn-glow min-w-[240px]">
              Get Instant Access →
            </Link>
            <a
              href={whatsappLink("Hi! I want to subscribe to IPTV.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline min-w-[240px]"
            >
              💬 WhatsApp Support
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
