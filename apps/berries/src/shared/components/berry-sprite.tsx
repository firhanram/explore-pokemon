"use client";

import { Cherry } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

/**
 * Item sprites are 30px pixel art, so they skip the image optimizer, which
 * would only blur them, and are scaled up with crisp edges instead.
 */
export function BerrySprite({
  src,
  size,
  priority,
}: {
  src: string;
  size: number;
  priority?: boolean;
}) {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return <Cherry aria-hidden />;
  }
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      unoptimized
      priority={priority}
      className="[image-rendering:pixelated]"
      onError={() => setHasFailed(true)}
    />
  );
}
