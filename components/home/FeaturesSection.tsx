"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    icon: "⚽",
    title: "All Sports & PPV",
    desc: "Every league, every match — World Cup 2026, UFC, F1, NBA in 4K.",
    color: "from-emerald-500/25 to-transparent",
    stat: "500+ sports",
  },
  {
    icon: "🎬",
    title: "60,000+ Movies & Series",
    desc: "Massive on-demand library updated daily. Binge in 4K.",
    color: "from-purple-500/25 to-transparent",
    stat: "Daily updates",
  },
  {
    icon: "📡",
    title: "Anti-Freeze Servers",
    desc: "Load-balanced lines with backups. Zero buffering guarantee.",
    color: "from-blue-500/25 to-transparent",
    stat: "99.9% uptime",
  },
  {
    icon: "⚡",
    title: "Instant Delivery",
    desc: "Credentials emailed automatically within 60 seconds of payment.",
    color: "from-amber-500/25 to-transparent",
    stat: "<60 sec",
  },
  {
    icon: "🌍",
    title: "Worldwide Channels",
    desc: "US, UK, EU, MENA, LATAM & more — all regions included.",
    color: "from-cyan-500/25 to-transparent",
    stat: "100+ countries",
  },
  {
    icon: "🔒",
    title: "Secure Payments",
    desc: "Card, PayPal & crypto — fully encrypted. 7-day money-back.",
    color: "from-rose-500/25 to-transparent",
    stat: "100% secure",
  },
];

export function FeaturesGrid({ siteName }: { siteName: string }) {
  return (
    <section className="section relative overflow-hidden bg-surface/30">
      <div className="absolute inset-0 mesh-bg opacity-50" />
      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="badge glass text-primary">Premium technology</span>
          <h2 className="section-title mt-4">
            Built to be the{" "}
            <span className="gradient-text">#1 IPTV</span> in 2026
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            {siteName} is engineered for reliability, speed and the best viewing
            experience on any device.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -8 }}
              className="premium-card group p-6 transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 transition group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl ring-1 ring-primary/20">
                    {f.icon}
                  </div>
                  <span className="badge glass text-[10px] text-accent">{f.stat}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Pick your plan",
      desc: "Choose the subscription that fits you. Start with a free 24h trial.",
      icon: "📋",
    },
    {
      n: "02",
      title: "Pay securely",
      desc: "Card, PayPal or crypto. Fully encrypted. Takes 30 seconds.",
      icon: "💳",
    },
    {
      n: "03",
      title: "Start watching",
      desc: "Credentials in your inbox instantly. Load on any device. Enjoy.",
      icon: "📺",
    },
  ];

  return (
    <section className="section mesh-bg">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="badge glass text-accent">Simple process</span>
          <h2 className="section-title mt-4">Live in 3 easy steps</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            From payment to streaming in under a minute. No tech skills needed.
          </p>
        </motion.div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-16 hidden h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent md:block" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="premium-card relative p-8 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-2xl ring-1 ring-white/10">
                {s.icon}
              </div>
              <div className="mt-2 font-mono text-xs font-bold text-accent">{s.n}</div>
              <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="#pricing" className="btn-accent">
            Get Started Now →
          </Link>
        </div>
      </div>
    </section>
  );
}
