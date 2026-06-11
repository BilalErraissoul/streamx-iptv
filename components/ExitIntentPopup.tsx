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
    }, 4000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center shadow-2xl animate-fade-in">
        <button
          onClick={() => setShow(false)}
          className="absolute right-4 top-4 text-muted hover:text-foreground"
          aria-label="Close"
        >
          ✕
        </button>
        <div className="text-4xl">⚡</div>
        <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
          Wait! Get 10% off
        </h3>
        <p className="mt-2 text-sm text-muted">
          Don&apos;t leave empty-handed. Use this code at checkout and save on any plan.
        </p>
        <div className="my-5 rounded-xl border border-dashed border-accent bg-accent/10 px-4 py-3 font-mono text-xl font-bold tracking-widest text-accent">
          WORLDCUP
        </div>
        <Link href="/pricing" onClick={() => setShow(false)} className="btn-accent w-full">
          Claim my discount
        </Link>
        <button
          onClick={() => setShow(false)}
          className="mt-3 text-xs text-muted hover:text-foreground"
        >
          No thanks, I&apos;ll pay full price
        </button>
      </div>
    </div>
  );
}
