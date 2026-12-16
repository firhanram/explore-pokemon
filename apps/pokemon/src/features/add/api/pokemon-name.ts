import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";

async function resourceExists(path: string) {
  const response = await fetch(`${POKEAPI_BASE_URL}/${path}`, {
    method: "HEAD",
  });
  if (response.status === 404) {
    return false;
  }
  if (!response.ok) {
    throw new Error(
      `Failed to check ${path}: ${response.status} ${response.statusText}`,
    );
  }
  return true;
}

/**
 * Checks species as well as Pokémon, because some species only exist as forms
 * ("deoxys" is a species; its Pokémon are "deoxys-normal", "deoxys-attack", …).
 */
export async function isPokemonNameTaken(slug: string) {
  "use cache";
  cacheLife("days");

  const [isPokemon, isSpecies] = await Promise.all([
    resourceExists(`pokemon/${slug}`),
    resourceExists(`pokemon-species/${slug}`),
  ]);
  return isPokemon || isSpecies;
}
