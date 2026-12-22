import { buttonClassName } from "@repo/ui/button";
import { ErrorState } from "@repo/ui/error-state";
import { Bookmark } from "lucide-react";
import Link from "next/link";
import { PokemonCard } from "@/shared/components/pokemon-card";
import { PokemonGrid } from "@/shared/components/pokemon-grid";
import type { FavoritePokemon } from "@/shared/types/favorite-pokemon";

export function FavoritePokemonList({
  favorites,
}: {
  favorites: FavoritePokemon[];
}) {
  if (favorites.length === 0) {
    return (
      <ErrorState
        className="mb-30"
        icon={<Bookmark />}
        title="No favorite Pokémon yet"
        description="Use the bookmark button on a Pokémon to save it here."
        action={
          <Link href="/" className={buttonClassName()}>
            Browse Pokémon
          </Link>
        }
      />
    );
  }

  return (
    <div className="pb-18">
      <PokemonGrid>
        {favorites.map((pokemon) => (
          <li key={pokemon.key}>
            <PokemonCard pokemon={pokemon} isFavorite />
          </li>
        ))}
      </PokemonGrid>
    </div>
  );
}
