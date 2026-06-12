"use client";

import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { KenBurnsImage } from "@/components/ui/KenBurnsImage";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images, trendingExclusive } from "@/lib/images";

const stats = [
  { value: "10,000+", label: "Live Channels" },
  { value: "60,000+", label: "Movies & Series" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "<60s", label: "Delivery" },
];

const avatars = [
  "/images/reviews/james.jpg",
  "/images/reviews/sofia.jpg",
  "/images/reviews/karim.jpg",
  "/images/reviews/youssef.jpg",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const mockupScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <section ref={sectionRef} className="relative min-h-[100vh] overflow-hidden">
      {/* Cinematic Ken Burns background */}
      <div className="absolute inset-0">
        <KenBurnsImage
          src={images.heroBg}
          alt="Premium IPTV streaming on TV"
          priority
          duration={28}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/45 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/40" />
        <div className="absolute inset-0 mesh-bg opacity-50" />
        <div className="glow-blob left-[-10%] top-[5%] h-[600px] w-[600px] bg-primary" />
        <div className="glow-blob right-[-10%] top-[20%] h-[500px] w-[500px] bg-accent" />
      </div>

      <motion.div
        style={{ opacity: textOpacity }}
        className="container-px relative z-10 flex min-h-[100vh] flex-col items-center justify-center pb-8 pt-32 lg:flex-row lg:gap-16 lg:pb-12 lg:pt-36"
      >
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-3 lg:items-start"
          >
            <span className="badge glass inline-flex gap-2 ring-1 ring-accent/40">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              #1 Rated IPTV · World Cup 2026 Exclusive
            </span>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-accent">★★★★★</span>
              <span className="text-muted">
                Trusted by <strong className="text-foreground">50,000+</strong> streamers
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-display text-[2.75rem] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            The Ultimate{" "}
            <span className="gradient-text-gold">4K IPTV</span>
            <br />
            Experience Starts Here
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
          >
            Every sport. Every movie. Every series.{" "}
            <strong className="text-foreground">10,000+ channels in 4K</strong> —
            delivered in 60 seconds. No cable. No contract.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <span className="text-lg text-muted line-through">Cable $89/mo</span>
            <span className="text-2xl font-bold text-accent">→ $14.99/mo</span>
            <span className="badge bg-success/15 text-success">Save 83%</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Link href="#pricing" className="btn-hero btn-glow w-full sm:w-auto">
              Start Watching Now →
            </Link>
            <Link href="/checkout/trial-24h" className="btn-outline w-full sm:w-auto">
              Free 24h Trial
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-4 lg:items-start"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {avatars.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.08 }}
                    className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-background"
                  >
                    <SafeImage src={a} alt="" fill className="object-cover photo-natural" sizes="36px" />
                  </motion.div>
                ))}
              </div>
              <p className="text-xs text-muted">
                <strong className="text-foreground">847</strong> bought today
              </p>
            </div>
          </motion.div>
        </div>

        {/* Parallax TV mockup */}
        <motion.div
          style={{ y: mockupY, scale: mockupScale }}
          initial={{ opacity: 0, scale: 0.85, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-14 w-full max-w-xl flex-1 lg:mt-0"
        >
          <div className="animate-float relative">
            <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-r from-primary/50 via-accent/35 to-primary/50 blur-3xl" />
            <div className="premium-card relative overflow-hidden rounded-2xl shadow-2xl shadow-primary/40">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={images.heroScreen}
                  alt="4K IPTV on screen"
                  fill
                  priority
                  className="animate-ken-burns object-cover"
                  sizes="(max-width: 1024px) 100vw, 576px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16">
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {trendingExclusive.slice(0, 4).map((item, i) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/20"
                      >
                        <SafeImage src={item.image} alt={item.title} fill className="object-cover" sizes="96px" />
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="absolute left-4 top-4">
                  <div className="glass rounded-lg px-3 py-1.5 text-xs font-bold">
                    <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" />
                    LIVE 4K
                  </div>
                </div>
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="glass-strong absolute -left-6 top-10 rounded-2xl px-5 py-3 shadow-2xl"
            >
              <div className="text-2xl font-bold text-success">4K</div>
              <div className="text-[10px] text-muted">Ultra HD</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              className="glass-strong absolute -right-4 bottom-20 rounded-2xl px-5 py-3 shadow-2xl"
            >
              <div className="text-2xl font-bold text-accent">10K+</div>
              <div className="text-[10px] text-muted">Channels</div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="container-px relative z-10 pb-14"
      >
        <div className="premium-card mx-auto grid max-w-5xl grid-cols-2 gap-1 p-1 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              className={`px-4 py-6 text-center ${i < 3 ? "sm:border-r sm:border-white/10" : ""}`}
            >
              <div className="font-display text-2xl font-bold gradient-text-gold sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
