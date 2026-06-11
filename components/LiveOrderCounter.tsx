"use client";

import { useEffect, useState } from "react";

const names = ["Liam", "Emma", "Mohammed", "Sofia", "Lucas", "Aïcha", "Noah", "Maria", "Yusuf", "Olivia"];
const countries = ["🇬🇧 UK", "🇺🇸 USA", "🇪🇸 Spain", "🇫🇷 France", "🇦🇪 UAE", "🇩🇪 Germany", "🇨🇦 Canada", "🇲🇦 Morocco"];
const plans = ["12 Months", "6 Months", "1 Month"];

export function LiveOrderCounter() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const loop = () => {
      const name = names[Math.floor(Math.random() * names.length)];
      const country = countries[Math.floor(Math.random() * countries.length)];
      const plan = plans[Math.floor(Math.random() * plans.length)];
      const mins = Math.floor(Math.random() * 30) + 1;
      setToast(`${name} from ${country} bought the ${plan} plan ${mins} min ago`);
      timeout = setTimeout(() => {
        setToast(null);
        timeout = setTimeout(loop, 4000);
      }, 5000);
    };
    timeout = setTimeout(loop, 3000);
    return () => clearTimeout(timeout);
  }, []);

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 left-5 z-30 hidden max-w-xs animate-fade-in items-center gap-3 rounded-xl border border-border bg-surface/95 p-3 shadow-xl backdrop-blur sm:flex">
      <span className="text-lg">🔥</span>
      <p className="text-xs text-foreground/90">{toast}</p>
    </div>
  );
}
