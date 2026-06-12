"use client";

import { channelLogos } from "@/lib/images";

export function ChannelMarquee() {
  const items = [...channelLogos, ...channelLogos];

  return (
    <section className="overflow-hidden border-y border-white/10 bg-surface/50 py-6 backdrop-blur-sm">
      <p className="container-px mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">
        Includes channels from
      </p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="flex animate-marquee gap-4 whitespace-nowrap">
          {items.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="mx-1 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-foreground/80 shadow-sm backdrop-blur-sm"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
