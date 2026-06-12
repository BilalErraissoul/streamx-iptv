"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SafeImage } from "@/components/ui/SafeImage";
import { deviceImages } from "@/lib/images";

function DeviceCard({
  device,
  index,
}: {
  device: (typeof deviceImages)[0];
  index: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 18 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <Link
        href={`/setup/${device.slug}`}
        className="group relative block overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40 transition hover:border-primary/40 hover:shadow-primary/25"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <SafeImage
            src={device.image}
            alt={`Setup IPTV on ${device.name}`}
            fill
            className="object-cover transition duration-[1.2s] ease-out group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
            <div className="absolute inset-0 w-1/2 animate-tilt-shine bg-gradient-to-r from-transparent via-white/12 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
            <div>
              <h3 className="font-display text-xl font-bold">{device.name}</h3>
              <p className="mt-1 text-sm text-accent opacity-0 transition group-hover:opacity-100">
                5-min setup guide →
              </p>
            </div>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg text-white shadow-lg shadow-primary/50 transition group-hover:scale-110">
              →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function DeviceGallery() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 spotlight opacity-30" />
      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="badge glass text-accent">Works everywhere</span>
          <h2 className="section-title mt-4">
            Your screen. <span className="gradient-text">Your rules.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Smart TV, Firestick, phone, tablet or PC — stunning 4K on every device.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {deviceImages.map((d, i) => (
            <DeviceCard key={d.slug} device={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
