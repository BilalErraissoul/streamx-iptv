"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/ui/SafeImage";
import { trendingExclusive } from "@/lib/images";

export function TrendingExclusive() {
  return (
    <section className="section relative overflow-hidden bg-surface/30">
      <div className="absolute inset-0 mesh-bg opacity-50" />
      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="badge glass text-red-400 ring-1 ring-red-500/30">
              🔥 Trending & Exclusive
            </span>
            <h2 className="section-title mt-4">
              Watch what everyone&apos;s{" "}
              <span className="gradient-text-gold">talking about</span>
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              World Cup 2026, UFC PPV, F1, blockbusters & trending series — all
              included. No extra fees. No waiting.
            </p>
          </div>
          <Link href="#pricing" className="btn-hero btn-glow shrink-0 self-start sm:self-auto">
            Get Access →
          </Link>
        </motion.div>

        {/* Netflix-style horizontal row */}
        <div className="mt-10 -mx-4 overflow-x-auto px-4 pb-4 scrollbar-thin sm:-mx-0 sm:px-0">
          <div className="flex gap-4 sm:gap-5" style={{ width: "max-content" }}>
            {trendingExclusive.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative h-[320px] w-[240px] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50 sm:h-[360px] sm:w-[280px]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="image-overlay-light absolute inset-0" />

                {/* Badges */}
                <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg ${item.badgeClass}`}
                  >
                    {item.hot && (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    )}
                    {item.badge}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-base font-bold leading-tight text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-white/85">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold text-accent opacity-0 transition group-hover:opacity-100">
                    ✓ Included in your plan
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          Swipe to explore → All content included with every StreamX subscription
        </p>
      </div>
    </section>
  );
}
