"use client";

import { ItemCard } from "@repo/ui/item-card";
import { Bookmark, ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { addFavoritePokemon } from "@/shared/actions/add-favorite-pokemon";
import { removeFavoritePokemon } from "@/shared/actions/remove-favorite-pokemon";
import type { FavoriteActionState } from "@/shared/types/favorite-pokemon";
import type { PokemonListItem } from "@/shared/types/pokemon-list-item";

type PokemonCardProps = {
  pokemon: PokemonListItem;
  isFavorite: boolean;
};

export function PokemonCard({ pokemon, isFavorite }: PokemonCardProps) {
  // Some alternate forms have no official artwork; fall back to the placeholder.
  const [hasArtwork, setHasArtwork] = useState(true);
  const [state, formAction, isPending] = useActionState<
    FavoriteActionState | undefined
  >(
    () =>
      isFavorite
        ? removeFavoritePokemon(pokemon.key)
        : addFavoritePokemon(pokemon),
    undefined,
  );

  return (
    <>
      <div className="group relative isolate">
        {/* Covers the card instead of wrapping it: a link can't contain the favorite button. */}
        <Link
          href={pokemon.href}
          aria-label={pokemon.name}
          className="absolute inset-0 z-10 rounded-lg focus-visible:outline-2 focus-visible:outline-text-primary focus-visible:outline-offset-2"
        />
        <ItemCard
          number={pokemon.label}
          name={pokemon.name}
          placeholderIcon={<ImageIcon aria-hidden />}
          action={
            <form action={formAction} className="relative z-20 flex shrink-0">
              <button
                type="submit"
                disabled={isPending}
                aria-label={
                  isFavorite
                    ? `Remove ${pokemon.name} from favorites`
                    : `Add ${pokemon.name} to favorites`
                }
                className="cursor-pointer rounded-full border border-border p-1 text-text-primary transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-text-primary focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Bookmark
                  aria-hidden
                  className={`size-4 ${isFavorite ? "fill-current" : ""}`}
                />
              </button>
            </form>
          }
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
      </div>
      {state?.status === "error" && (
        <p role="alert" className="mt-2 text-danger text-sm">
          {state.message}
        </p>
      )}
    </>
  );
}
