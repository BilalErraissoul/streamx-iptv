"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/#pricing", label: "Pricing" },
  { href: "/setup", label: "Setup" },
  { href: "/blog", label: "Blog" },
];

function PromoBar() {
  return (
    <div className="relative overflow-hidden border-b border-accent/20 bg-gradient-to-r from-accent/15 via-primary/10 to-accent/15 py-2 text-center text-xs font-medium sm:text-sm">
      <div className="shimmer-line absolute inset-0 animate-shimmer opacity-40" />
      <p className="relative">
        🏆 <strong className="text-accent">World Cup 2026</strong> — Lock in your
        plan now & save up to <strong className="text-foreground">90%</strong> vs
        cable ·{" "}
        <Link href="/checkout/trial-24h" className="underline hover:text-accent">
          Try free 24h →
        </Link>
      </p>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <PromoBar />
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-background/90 shadow-lg shadow-black/30 backdrop-blur-xl"
            : "bg-background/60 backdrop-blur-md"
        }`}
      >
        <div className="container-px flex h-16 items-center justify-between lg:h-[4.5rem]">
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-display text-xl font-bold lg:text-2xl"
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary to-sky-500 shadow-lg shadow-primary/40 ring-1 ring-white/25 transition group-hover:shadow-primary/60">
              <span className="text-sm font-black text-white">SX</span>
            </span>
            Stream
            <span className="bg-gradient-to-r from-primary to-sky-400 bg-clip-text text-transparent transition group-hover:from-accent group-hover:to-primary">
              X
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-4 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {session ? (
              <>
                {(session.user as { role?: string })?.role === "ADMIN" ? (
                  <Link
                    href="/admin"
                    className="rounded-xl bg-accent/15 px-4 py-2 text-sm font-semibold text-accent ring-1 ring-accent/30 transition hover:bg-accent/25"
                  >
                    Admin
                  </Link>
                ) : (
                  <Link
                    href="/dashboard"
                    className="rounded-lg px-4 py-2 text-sm text-muted hover:text-foreground"
                  >
                    My Account
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="rounded-lg px-3 py-2 text-sm text-muted hover:text-foreground"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-lg px-4 py-2 text-sm text-muted hover:text-foreground"
              >
                Sign in
              </Link>
            )}
            <Link href="/#pricing" className="btn-hero btn-glow !px-5 !py-2.5 !text-sm">
              Get Started →
            </Link>
          </div>

          <button
            className="rounded-lg p-2 md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <div className="flex w-6 flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-foreground transition ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 bg-foreground transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 bg-foreground transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-xl md:hidden"
            >
              <div className="container-px flex flex-col gap-1 py-4">
                {navLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-white/5"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  href="/#pricing"
                  onClick={() => setOpen(false)}
                  className="btn-hero btn-glow mt-2"
                >
                  Get Started →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
