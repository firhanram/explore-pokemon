import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";
import type {
  PokemonListPage,
  PokemonListResponse,
} from "@/features/list/types/pokemon-list";
import { toPokemonListItem } from "@/features/list/utils/pokemon-list-item";
import { createPokemonSearchMatcher } from "@/features/list/utils/pokemon-search";
import { getPokemonId } from "@/shared/utils/pokemon";

/** Larger than the whole Pokédex, so one request returns every entry. */
const ALL_POKEMON_LIMIT = 100_000;

/** PokeAPI has no search endpoint, so every name is fetched once and filtered here. */
async function getAllPokemon() {
  "use cache";
  cacheLife("days");

  const url = new URL(`${POKEAPI_BASE_URL}/pokemon/`);
  url.searchParams.set("limit", String(ALL_POKEMON_LIMIT));

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch Pokémon list: ${response.status} ${response.statusText}`,
    );
  }
  const { results }: PokemonListResponse = await response.json();
  return results.map((resource) => ({
    ...resource,
    id: getPokemonId(resource.url),
  }));
}

export async function getPokemonList({
  page,
  query = "",
  limit = DEFAULT_POKEMON_LIST_LIMIT,
}: {
  page: number;
  query?: string;
  limit?: number;
}): Promise<PokemonListPage> {
  "use cache";
  cacheLife("days");

  const all = await getAllPokemon();
  const matches = query ? all.filter(createPokemonSearchMatcher(query)) : all;
  const offset = (page - 1) * limit;

  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map(toPokemonListItem),
    totalPages: Math.ceil(matches.length / limit),
  };
}
