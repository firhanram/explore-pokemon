"use server";

import { updateTag } from "next/cache";
import { FAVORITE_POKEMON_TAG } from "@/shared/api/favorite-pokemon";
import { saveFavoritePokemon } from "@/shared/api/favorite-pokemon-file";
import type { FavoriteActionState } from "@/shared/types/favorite-pokemon";
import type { PokemonListItem } from "@/shared/types/pokemon-list-item";
import { pokemonListItemSchema } from "@/shared/utils/favorite-pokemon-schema";

export async function addFavoritePokemon(
  pokemon: PokemonListItem,
): Promise<FavoriteActionState> {
  try {
    await saveFavoritePokemon({
      ...pokemonListItemSchema.parse(pokemon),
      addedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "Couldn't add to favorites. Try again.",
    };
  }
  updateTag(FAVORITE_POKEMON_TAG);
  return { status: "success" };
}
