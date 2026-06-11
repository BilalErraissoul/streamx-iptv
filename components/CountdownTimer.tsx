"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  /** Target date to count down to */
  target: Date;
  label?: string;
}

function diff(target: Date) {
  const total = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);
  return { days, hours, minutes, seconds, total };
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
    { v: time.hours, l: "Hrs" },
    { v: time.minutes, l: "Min" },
    { v: time.seconds, l: "Sec" },
  ];

  return (
    <div className="text-center">
      {label && <p className="mb-2 text-xs uppercase tracking-widest text-accent">{label}</p>}
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        {units.map((u) => (
          <div
            key={u.l}
            className="flex min-w-[60px] flex-col items-center rounded-xl border border-border bg-surface px-3 py-2"
          >
            <span className="font-mono text-2xl font-bold text-foreground sm:text-3xl">
              {mounted ? String(u.v).padStart(2, "0") : "--"}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted">{u.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
