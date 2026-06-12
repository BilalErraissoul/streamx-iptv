"use client";

import { useEffect, useState } from "react";
import { reviewStats } from "@/lib/content";

export function SocialProofStrip() {
  const [viewers, setViewers] = useState(847);
  const [ordersToday, setOrdersToday] = useState(312);

  useEffect(() => {
    const id = setInterval(() => {
      setViewers((v) => v + Math.floor(Math.random() * 5) - 2);
      if (Math.random() > 0.7) setOrdersToday((o) => o + 1);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="border-y border-white/5 bg-surface/40 py-4 backdrop-blur-sm">
      <div className="container-px flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
          <span className="text-muted">
            <strong className="text-foreground">{viewers}</strong> people viewing now
          </span>
        </div>
        <div className="hidden h-4 w-px bg-border sm:block" />
        <div className="flex items-center gap-1.5 text-accent">
          {"★★★★★"}
          <span className="ml-1 text-muted">
            <strong className="text-foreground">{reviewStats.average}/5</strong> from{" "}
            {reviewStats.total.toLocaleString()}+ verified reviews
          </span>
        </div>
        <div className="hidden h-4 w-px bg-border sm:block" />
        <div className="text-muted">
          🔥 <strong className="text-foreground">{ordersToday}</strong> orders today
        </div>
      </div>
    </section>
  );
}
