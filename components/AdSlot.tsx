"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/config";

interface AdSlotProps {
  /** AdSense data-ad-slot id */
  slot: string;
  format?: string;
  responsive?: boolean;
  className?: string;
}

/**
 * Reusable Google AdSense slot. Renders a labelled placeholder when no
 * AdSense client is configured (e.g. local dev) so layout stays intact.
 * Do NOT place on checkout or dashboard — keep conversion pages ad-free.
 */
export function AdSlot({
  slot,
  format = "auto",
  responsive = true,
  className = "",
}: AdSlotProps) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!siteConfig.adsenseClient) return;
    try {
      // @ts-expect-error adsbygoogle is injected by the AdSense script
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ignore */
    }
  }, []);

  if (!siteConfig.adsenseClient) {
    return (
      <div
        className={`flex h-24 items-center justify-center rounded-xl border border-dashed border-border text-xs text-muted ${className}`}
        aria-hidden="true"
      >
        Advertisement
      </div>
    );
  }

  return (
    <ins
      ref={ref}
      className={`adsbygoogle block ${className}`}
      style={{ display: "block" }}
      data-ad-client={siteConfig.adsenseClient}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={responsive ? "true" : "false"}
    />
  );
}
