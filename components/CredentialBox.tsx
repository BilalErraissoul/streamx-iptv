"use client";

import { useState } from "react";

interface CredentialBoxProps {
  label: string;
  value: string;
}

export function CredentialBox({ label, value }: CredentialBoxProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <div className="mb-1 text-[11px] uppercase tracking-wider text-muted">{label}</div>
      <div className="flex items-center gap-2">
        <code className="flex-1 break-all font-mono text-sm text-foreground">{value}</code>
        <button
          onClick={copy}
          className="shrink-0 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-primary hover:text-foreground"
          aria-label={`Copy ${label}`}
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
