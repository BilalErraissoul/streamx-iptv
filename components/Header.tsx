"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";

const navLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/setup", label: "Setup Guides" },
  { href: "/blog", label: "Blog" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container-px flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl font-bold">
          Stream<span className="text-primary">X</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted transition hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {session ? (
            <>
              <Link href="/dashboard" className="text-sm text-muted hover:text-foreground">
                Dashboard
              </Link>
              {(session.user as any)?.role === "ADMIN" && (
                <Link href="/admin" className="text-sm text-muted hover:text-foreground">
                  Admin
                </Link>
              )}
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-sm text-muted hover:text-foreground"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link href="/login" className="text-sm text-muted hover:text-foreground">
              Sign in
            </Link>
          )}
          <Link href="/pricing" className="btn-accent">
            Get Started
          </Link>
        </div>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-foreground" />
            <span className="block h-0.5 w-6 bg-foreground" />
            <span className="block h-0.5 w-6 bg-foreground" />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-px flex flex-col gap-3 py-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm text-muted"
              >
                {l.label}
              </Link>
            ))}
            {session ? (
              <Link href="/dashboard" onClick={() => setOpen(false)} className="py-1 text-sm text-muted">
                Dashboard
              </Link>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)} className="py-1 text-sm text-muted">
                Sign in
              </Link>
            )}
            <Link href="/pricing" onClick={() => setOpen(false)} className="btn-accent mt-2">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
