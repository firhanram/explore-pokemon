import { cacheTag } from "next/cache";
import { readCustomPokemonFile } from "@/shared/api/custom-pokemon-file";

/** Expire it with `updateTag` after every write so the list and detail pages read the new entry. */
export const CUSTOM_POKEMON_TAG = "custom-pokemon";

/** Newest first. */
export async function getCustomPokemonList() {
  "use cache";
  cacheTag(CUSTOM_POKEMON_TAG);

  const all = await readCustomPokemonFile();
  return [...all].reverse();
}

export async function getCustomPokemon(slug: string) {
  const all = await getCustomPokemonList();
  return all.find((pokemon) => pokemon.slug === slug) ?? null;
}

export async function isCustomPokemonSlugTaken(slug: string) {
  return (await getCustomPokemon(slug)) !== null;
}
