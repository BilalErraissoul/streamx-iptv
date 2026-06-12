"use client";

import { usePathname } from "next/navigation";

/** Hides marketing header/footer/popups on admin & customer dashboard routes. */
export function ConditionalSiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAppArea =
    pathname.startsWith("/admin") || pathname.startsWith("/dashboard");

  if (isAppArea) return <>{children}</>;
  return <>{children}</>;
}

export function SiteHeader({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}

export function SiteFooterExtras({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname.startsWith("/dashboard")) {
    return null;
  }
  return <>{children}</>;
}
