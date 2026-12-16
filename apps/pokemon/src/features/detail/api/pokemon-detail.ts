import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import type {
  AbilityResponse,
  PokemonDetail,
  PokemonResponse,
} from "@/features/detail/types/pokemon-detail";
import {
  getAbilityDescription,
  toPokemonDetail,
} from "@/features/detail/utils/pokemon-detail";

async function fetchPokemon(name: string) {
  const response = await fetch(
    `${POKEAPI_BASE_URL}/pokemon/${encodeURIComponent(name)}/`,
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

/** Throws instead of returning `null` on failure, so a failed request isn't cached. */
async function fetchAbility(url: string) {
  "use cache";
  cacheLife("weeks");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ability: ${response.status}`);
  }
  return (await response.json()) as AbilityResponse;
}

/** A missing description shouldn't fail the whole page, so errors become `null`. */
async function fetchAbilityDescription(url: string) {
  try {
    return getAbilityDescription(await fetchAbility(url));
  } catch {
    return null;
  }
}

async function fetchPokemonDetail(name: string): Promise<PokemonDetail | null> {
  "use cache";
  cacheLife("days");

  const pokemon = await fetchPokemon(name);
  if (!pokemon) {
    return null;
  }
  const descriptions = await Promise.all(
    pokemon.abilities.map(({ ability }) =>
      fetchAbilityDescription(ability.url),
    ),
  );
  return toPokemonDetail(pokemon, descriptions);
}

/** Not found is `null`, not an error, so the page can show the not-found state. */
export function getPokemonDetail(name: string) {
  return fetchPokemonDetail(name.toLowerCase());
}
