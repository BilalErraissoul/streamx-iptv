"use client";

import { usePathname } from "next/navigation";

export function MainWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  return (
    <main className={isAdmin ? "min-h-screen" : "min-h-screen pb-24 pt-24 md:pb-0 lg:pt-28"}>
      {children}
    </main>
  );
}
