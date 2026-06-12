"use client";

import { SafeImage } from "@/components/ui/SafeImage";

type KenBurnsImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  duration?: number;
};

/** Slow cinematic zoom — Netflix-style hero motion */
export function KenBurnsImage({
  src,
  alt,
  className = "",
  priority,
  sizes = "100vw",
  duration = 22,
}: KenBurnsImageProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <SafeImage
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="animate-ken-burns object-cover will-change-transform"
        sizes={sizes}
        style={{ animationDuration: `${duration}s` }}
      />
    </div>
  );
}
