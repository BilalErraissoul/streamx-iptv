"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  target: Date;
  label?: string;
}

function diff(target: Date) {
  const total = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function CountdownTimer({ target, label }: CountdownTimerProps) {
  const [time, setTime] = useState(() => diff(target));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setTime(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { v: time.days, l: "Days" },
    { v: time.hours, l: "Hours" },
    { v: time.minutes, l: "Min" },
    { v: time.seconds, l: "Sec" },
  ];

  return (
    <div className="text-center">
      {label && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {label}
        </p>
      )}
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        {units.map((u) => (
          <div key={u.l} className="countdown-box">
            <span className="font-mono text-3xl font-bold text-foreground sm:text-4xl">
              {mounted ? String(u.v).padStart(2, "0") : "--"}
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
              {u.l}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
