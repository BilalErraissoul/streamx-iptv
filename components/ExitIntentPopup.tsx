"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "exit_intent_shown";

export function ExitIntentPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setShow(true);
        sessionStorage.setItem(STORAGE_KEY, "1");
        document.removeEventListener("mouseleave", onLeave);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", onLeave);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-accent/30 bg-surface shadow-2xl animate-scale-in">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
        <div className="p-8 text-center">
          <button
            onClick={() => setShow(false)}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-muted hover:text-foreground"
            aria-label="Close"
          >
            ✕
          </button>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-3xl">
            🎁
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold">
            Wait! Don&apos;t miss{" "}
            <span className="gradient-text-gold">10% OFF</span>
          </h3>
          <p className="mt-2 text-sm text-muted">
            Use this exclusive code at checkout. Limited time — World Cup 2026
            offer.
          </p>
          <div className="my-6 rounded-2xl border-2 border-dashed border-accent/50 bg-accent/10 px-6 py-4">
            <p className="text-[10px] uppercase tracking-widest text-muted">
              Your discount code
            </p>
            <p className="mt-1 font-mono text-3xl font-black tracking-widest text-accent">
              WORLDCUP
            </p>
          </div>
          <Link
            href="/#pricing"
            onClick={() => setShow(false)}
            className="btn-hero btn-glow w-full"
          >
            Claim 10% Discount →
          </Link>
          <button
            onClick={() => setShow(false)}
            className="mt-4 text-xs text-muted hover:text-foreground"
          >
            No thanks, I&apos;ll pay full price
          </button>
        </div>
      </div>
    </div>
  );
}
