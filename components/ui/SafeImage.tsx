"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type SafeImageProps = ImageProps & {
  fallbackLabel?: string;
};

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  onError,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`absolute inset-0 bg-gradient-to-br from-primary/40 via-surface to-accent/30 ${className}`}
        aria-label={fallbackLabel ?? alt}
        role="img"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      unoptimized={typeof src === "string" && src.startsWith("/images/")}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      {...props}
    />
  );
}
