"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SafeImage } from "@/components/ui/SafeImage";
import { visualMosaic } from "@/lib/images";

function MosaicTile({
  item,
  index,
}: {
  item: (typeof visualMosaic)[0];
  index: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const isHero = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative min-h-[220px] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50 ${item.span}`}
    >
      <SafeImage
        src={item.image}
        alt={item.title}
        fill
        className="object-cover transition duration-[1.2s] ease-out group-hover:scale-110"
        sizes={isHero ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${item.accent} via-background/20 to-background/60`} />
      <div className="image-overlay-light absolute inset-0" />

      {/* Shine sweep on hover */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 w-1/2 animate-tilt-shine bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        {isHero && (
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-red-600/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            Live Now
          </span>
        )}
        <h3 className={`font-display font-bold text-white drop-shadow-lg ${isHero ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}>
          {item.title}
        </h3>
        <p className="mt-1 text-sm text-white/85">{item.desc}</p>
        <p className="mt-2 text-xs font-semibold text-accent opacity-0 transition-all group-hover:opacity-100">
          Included in your plan →
        </p>
      </div>

      <div className="absolute right-3 top-3 rounded-lg bg-black/40 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
        4K
      </div>
    </motion.div>
  );
}

export function VisualExperience() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-60" />
      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="badge glass text-accent">Your content universe</span>
          <h2 className="section-title mt-4">
            Everything you want.{" "}
            <span className="gradient-text-gold">Already here.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Sports, movies, series, concerts, kids, documentaries — one
            subscription unlocks it all in stunning 4K.
          </p>
        </motion.div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-1 gap-4 sm:auto-rows-[220px] sm:grid-cols-2 lg:grid-cols-4">
          {visualMosaic.map((item, i) => (
            <MosaicTile key={item.title} item={item} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link href="#pricing" className="btn-hero btn-glow">
            Unlock All Content →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
