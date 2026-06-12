"use client";

import { useEffect, useState } from "react";

const names = [
  "Liam", "Emma", "Mohammed", "Sofia", "Lucas", "Aïcha", "Noah", "Maria", "Yusuf", "Olivia",
];
const countries = [
  "🇬🇧 UK", "🇺🇸 USA", "🇪🇸 Spain", "🇫🇷 France", "🇦🇪 UAE", "🇩🇪 Germany", "🇨🇦 Canada", "🇲🇦 Morocco",
];
const plans = ["12 Months", "6 Months", "1 Month"];

export function LiveOrderCounter() {
  const [toast, setToast] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const loop = () => {
      const name = names[Math.floor(Math.random() * names.length)];
      const country = countries[Math.floor(Math.random() * countries.length)];
      const plan = plans[Math.floor(Math.random() * plans.length)];
      const mins = Math.floor(Math.random() * 25) + 1;
      setToast(`${name} from ${country} just bought ${plan}`);
      setVisible(true);
      timeout = setTimeout(() => {
        setVisible(false);
        timeout = setTimeout(loop, 3000 + Math.random() * 4000);
      }, 5000);
    };
    timeout = setTimeout(loop, 4000);
    return () => clearTimeout(timeout);
  }, []);

  if (!toast || !visible) return null;

  return (
    <div className="fixed bottom-20 left-4 z-40 max-w-[280px] animate-fade-in md:bottom-6 md:left-6 md:max-w-xs">
      <div className="flex items-center gap-3 rounded-2xl border border-success/30 bg-surface/95 p-3.5 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/15 text-lg">
          ✓
        </div>
        <div>
          <p className="text-xs font-semibold text-foreground">{toast}</p>
          <p className="text-[10px] text-muted">Verified purchase · Just now</p>
        </div>
      </div>
    </div>
  );
}
