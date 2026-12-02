"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface FallbackImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  fallbackSrc?: string;
}

const DEFAULT_FALLBACK = "/assets/images/gallery/st1.jpg";

export default function FallbackImage({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  alt,
  ...rest
}: FallbackImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const trimmedSrc = src?.trim() ?? "";
  const activeSrc = trimmedSrc && failedSrc !== trimmedSrc ? trimmedSrc : fallbackSrc;
  const isRemote = activeSrc.startsWith("http://") || activeSrc.startsWith("https://");

  return (
    <Image
      {...rest}
      src={activeSrc}
      alt={alt}
      unoptimized={isRemote}
      onError={() => {
        if (trimmedSrc && failedSrc !== trimmedSrc) {
          setFailedSrc(trimmedSrc);
        }
      }}
    />
  );
}
