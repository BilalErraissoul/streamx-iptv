"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { filmstripImages } from "@/lib/images";

export function CinematicFilmstrip() {
  const items = [...filmstripImages, ...filmstripImages];

  return (
    <section className="relative overflow-hidden py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent sm:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent sm:w-40" />

      <div className="mb-6 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
          🔴 Live & exclusive on StreamX right now
        </p>
      </div>

      <div className="flex animate-marquee-slow gap-5">
        {items.map((item, i) => (
          <div
            key={`${item.label}-${i}`}
            className="group relative h-[280px] w-[420px] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60 sm:h-[320px] sm:w-[480px]"
          >
            <SafeImage
              src={item.image}
              alt={item.label}
              fill
              className="object-cover transition duration-[1.5s] group-hover:scale-110"
              sizes="480px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute left-4 top-4">
              {"badge" in item && item.badge && (
                <span className="rounded-md bg-red-600/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {item.badge}
                </span>
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
              <div>
                <p className="font-display text-lg font-bold text-white">{item.label}</p>
                <p className="text-xs text-accent">Included · Watch in 4K</p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-emerald-600/90 px-2.5 py-1 text-[10px] font-bold text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                LIVE
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
