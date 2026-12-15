import { POKEAPI_BASE_URL } from "@repo/config/api";
import type {
  AbilityResponse,
  PokemonDetail,
  PokemonResponse,
} from "@/features/detail/types/pokemon-detail";
import {
  getAbilityDescription,
  toPokemonDetail,
} from "@/features/detail/utils/pokemon-detail";

export const pokemonDetailKeys = {
  all: ["pokemon", "detail"] as const,
  byName: (name: string) => [...pokemonDetailKeys.all, name] as const,
};

async function fetchPokemon(name: string, signal?: AbortSignal) {
  const response = await fetch(
    `${POKEAPI_BASE_URL}/pokemon/${encodeURIComponent(name)}/`,
    { signal },
  );
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(
      `Failed to fetch Pokémon "${name}": ${response.status} ${response.statusText}`,
    );
  }
  return (await response.json()) as PokemonResponse;
}

/** A missing description shouldn't fail the whole page, so errors become `null`. */
async function fetchAbilityDescription(url: string, signal?: AbortSignal) {
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) return null;
    return getAbilityDescription((await response.json()) as AbilityResponse);
  } catch {
    return null;
  }
}

/** Not found is `null`, not an error: errors streamed from the server reach the browser redacted. */
export async function fetchPokemonDetail(
  name: string,
  signal?: AbortSignal,
): Promise<PokemonDetail | null> {
  const pokemon = await fetchPokemon(name, signal);
  if (!pokemon) {
    return null;
  }
  const descriptions = await Promise.all(
    pokemon.abilities.map(({ ability }) =>
      fetchAbilityDescription(ability.url, signal),
    ),
  );
  return toPokemonDetail(pokemon, descriptions);
}
