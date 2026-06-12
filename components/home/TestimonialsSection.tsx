"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { motion } from "framer-motion";
import type { Testimonial } from "@/lib/content";
import { reviewStats } from "@/lib/content";

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? "opacity-100" : "opacity-25"}>
          ★
        </span>
      ))}
    </div>
  );
}

function SourceBadge({ source }: { source: "Google" | "Trustpilot" }) {
  if (source === "Google") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-bold text-blue-600">
          G
        </span>
        Google Review
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted">
      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#00B67A] text-[8px] font-bold text-white">
        ★
      </span>
      Trustpilot
    </span>
  );
}

function ReviewCard({ t, index }: { t: Testimonial; index: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="premium-card flex h-full flex-col p-5 sm:p-6"
    >
      {/* Header — casual Google-style photo */}
      <div className="flex items-start gap-3">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/5">
          <SafeImage
            src={t.avatar}
            alt={t.name}
            fill
            className="object-cover photo-natural"
            sizes="40px"
          />
        </div>
        <div className="min-w-0 flex-1">
          <figcaption className="truncate text-sm font-semibold text-foreground">
            {t.name}
          </figcaption>
          <p className="truncate text-xs text-muted">{t.location}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <StarRow rating={t.rating} />
            <span className="text-[10px] text-muted">· {t.date}</span>
          </div>
        </div>
      </div>

      {/* Verified purchase */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-md bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success ring-1 ring-success/20">
          <svg viewBox="0 0 16 16" className="h-3 w-3 fill-current" aria-hidden>
            <path d="M6.5 10.5L3.5 7.5L2 9l4.5 4.5L14 5.5L12.5 4z" />
          </svg>
          Verified Purchase · {t.plan}
        </span>
      </div>

      {/* Review body */}
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">
        {t.text}
      </blockquote>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
        <SourceBadge source={t.source} />
        <span className="text-[10px] text-muted/60">Helpful 👍</span>
      </div>
    </motion.figure>
  );
}

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 spotlight opacity-50" />
      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="badge glass text-success">Verified customer reviews</span>
          <h2 className="section-title mt-4">
            Real people. <span className="gradient-text">Real results.</span>
          </h2>
        </motion.div>

        {/* Aggregate rating panel — Google/Trustpilot style */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="premium-card mx-auto mt-10 max-w-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-12">
            <div className="text-center">
              <div className="font-display text-5xl font-bold text-foreground">
                {reviewStats.average}
              </div>
              <StarRow rating={5} />
              <p className="mt-2 text-sm text-muted">
                Based on <strong className="text-foreground">{reviewStats.total.toLocaleString()}</strong> reviews
              </p>
            </div>
            <div className="w-full max-w-xs space-y-1.5">
              {reviewStats.breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-2 text-xs">
                  <span className="w-3 text-muted">{row.stars}</span>
                  <span className="text-amber-400">★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-amber-400/80"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-muted">{row.percent}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-white/5 pt-5">
            <SourceBadge source="Google" />
            <SourceBadge source="Trustpilot" />
            <span className="text-xs text-muted">Reviews from verified buyers only</span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <ReviewCard key={`${t.name}-${i}`} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
