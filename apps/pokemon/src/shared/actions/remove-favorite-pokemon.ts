"use server";

import { updateTag } from "next/cache";
import { FAVORITE_POKEMON_TAG } from "@/shared/api/favorite-pokemon";
import { deleteFavoritePokemon } from "@/shared/api/favorite-pokemon-file";
import type { FavoriteActionState } from "@/shared/types/favorite-pokemon";

export async function removeFavoritePokemon(
  key: string,
): Promise<FavoriteActionState> {
  try {
    await deleteFavoritePokemon(key);
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "Couldn't remove from favorites. Try again.",
    };
  }
  updateTag(FAVORITE_POKEMON_TAG);
  return { status: "success" };
}
