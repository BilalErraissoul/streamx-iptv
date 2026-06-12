"use client";

import { motion } from "framer-motion";
import { SafeImage } from "@/components/ui/SafeImage";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { showcaseCards } from "@/lib/images";

export function ContentShowcase() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-40" />
      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="badge glass text-primary">4K Ultra HD Library</span>
          <h2 className="section-title mt-4">
            Blockbusters. Sports. Series.{" "}
            <span className="gradient-text-gold">All in one place.</span>
          </h2>
        </motion.div>

        {/* Bento grid — hero card + supporting tiles */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          {showcaseCards.map((card, i) => {
            const isHero = i === 0;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 50, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50 ${
                  isHero
                    ? "min-h-[420px] lg:col-span-7 lg:row-span-2 lg:min-h-[520px]"
                    : "min-h-[240px] lg:col-span-5"
                }`}
              >
                {isHero ? (
                  <ParallaxImage
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0"
                    speed={0.4}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                ) : (
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition duration-[1.4s] ease-out group-hover:scale-110"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                )}

                <div className={`absolute inset-0 bg-gradient-to-t ${card.gradient}`} />
                <div className="image-overlay-light absolute inset-0" />

                <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="absolute inset-0 w-1/2 animate-tilt-shine bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="badge mb-3 bg-black/40 text-[10px] text-white backdrop-blur-md">
                    {card.tag}
                  </span>
                  <h3
                    className={`font-display font-bold text-white drop-shadow-xl ${isHero ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/90 sm:text-base">{card.subtitle}</p>
                  {isHero && (
                    <p className="mt-3 text-xs font-semibold text-accent">
                      ✓ Included in every plan
                    </p>
                  )}
                </div>

                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-red-600/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  Live
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
