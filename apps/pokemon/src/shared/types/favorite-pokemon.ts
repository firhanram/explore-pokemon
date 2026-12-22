import type { PokemonListItem } from "@/shared/types/pokemon-list-item";

export type FavoritePokemon = PokemonListItem & { addedAt: string };

export type FavoriteActionState =
  { status: "success" } | { status: "error"; message: string };
