"use client";

import { ItemCard } from "@repo/ui/item-card";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PokemonListItem } from "@/features/list/utils/pokemon-list-item";

export function PokemonCard({ pokemon }: { pokemon: PokemonListItem }) {
  // Some alternate forms have no official artwork; fall back to the placeholder.
  const [hasArtwork, setHasArtwork] = useState(true);

  return (
    <Link
      href={pokemon.href}
      className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-text-primary focus-visible:outline-offset-2"
    >
      <ItemCard
        number={pokemon.label}
        name={pokemon.name}
        placeholderIcon={<ImageIcon aria-hidden />}
        image={
          pokemon.artworkUrl && hasArtwork ? (
            <Image
              src={pokemon.artworkUrl}
              alt=""
              fill
              sizes="(min-width: 1280px) 240px, (min-width: 640px) 33vw, 100vw"
              className="object-contain p-4"
              onError={() => setHasArtwork(false)}
            />
          ) : undefined
        }
      />
    </Link>
  );
}
