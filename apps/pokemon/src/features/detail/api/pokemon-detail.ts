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

export class PokemonNotFoundError extends Error {
  constructor(name: string) {
    super(`No Pokémon named "${name}"`);
    this.name = "PokemonNotFoundError";
  }
}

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
    throw new PokemonNotFoundError(name);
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

/** Accepts a PokeAPI name or id. Throws `PokemonNotFoundError` on 404. */
export async function fetchPokemonDetail(
  name: string,
  signal?: AbortSignal,
): Promise<PokemonDetail> {
  const pokemon = await fetchPokemon(name, signal);
  const descriptions = await Promise.all(
    pokemon.abilities.map(({ ability }) =>
      fetchAbilityDescription(ability.url, signal),
    ),
  );
  return toPokemonDetail(pokemon, descriptions);
}
