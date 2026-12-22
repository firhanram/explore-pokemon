import { cacheTag } from "next/cache";
import { readFavoritePokemonFile } from "@/shared/api/favorite-pokemon-file";

export const FAVORITE_POKEMON_TAG = "favorite-pokemon";

export async function getFavoritePokemonList() {
  "use cache";
  cacheTag(FAVORITE_POKEMON_TAG);

  const all = await readFavoritePokemonFile();
  return [...all].reverse();
}

export async function getFavoritePokemonKeys(): Promise<ReadonlySet<string>> {
  const all = await getFavoritePokemonList();
  return new Set(all.map(({ key }) => key));
}
