"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function StickyMobileCTA() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const isMarketing =
    !pathname.startsWith("/admin") &&
    !pathname.startsWith("/dashboard") &&
    !pathname.startsWith("/checkout");

  useEffect(() => {
    if (!isMarketing) return;
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMarketing]);

  if (!isMarketing || !visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/95 p-3 backdrop-blur-xl md:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-foreground">
            World Cup 2026 ready
          </p>
          <p className="text-[10px] text-accent">From $14.99 · Instant delivery</p>
        </div>
        <Link href="/pricing" className="btn-hero shrink-0 !px-5 !py-2.5 !text-sm">
          Get Started
        </Link>
      </div>
    </div>
  );
}
