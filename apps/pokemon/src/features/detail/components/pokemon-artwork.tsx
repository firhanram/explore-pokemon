"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function PokemonArtwork({ src }: { src: string | null }) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <div className="relative flex aspect-[560/520] w-full items-center justify-center overflow-hidden rounded-lg bg-surface text-text-tertiary lg:w-140 lg:shrink-0">
      {src && !hasFailed ? (
        <Image
          src={src}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-contain p-10"
          onError={() => setHasFailed(true)}
        />
      ) : (
        <ImageIcon aria-hidden className="size-10" />
      )}
    </div>
  );
}
