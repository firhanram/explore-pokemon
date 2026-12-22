import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";
import type {
  PokemonListPage,
  PokemonListResponse,
} from "@/features/list/types/pokemon-list";
import {
  toCustomPokemonListItem,
  toPokemonListItem,
} from "@/features/list/utils/pokemon-list-item";
import { createPokemonSearchMatcher } from "@/features/list/utils/pokemon-search";
import type { PokemonSource } from "@/features/list/utils/pokemon-source";
import { getCustomPokemonList } from "@/shared/api/custom-pokemon";

type ListRequest = { offset: number; limit: number; query: string };

/** Larger than the whole list, so one request returns every entry. */
const ALL_LIMIT = 100_000;

async function fetchOriginalPokemon(
  offset: number,
  limit: number,
): Promise<PokemonListResponse> {
  "use cache";
  cacheLife("days");

  const url = new URL(`${POKEAPI_BASE_URL}/pokemon`);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch Pokémon list: ${response.status} ${response.statusText}`,
    );
  }
  return response.json();
}

/** pokeapi.co has no search, so a search filters the full list, which is cached once for every query. */
async function getOriginalItems({ offset, limit, query }: ListRequest) {
  if (!query) {
    const { count, results } = await fetchOriginalPokemon(offset, limit);
    return { count, items: results.map(toPokemonListItem) };
  }

  const { results } = await fetchOriginalPokemon(0, ALL_LIMIT);
  const matchesQuery = createPokemonSearchMatcher(query);
  const matches = results.filter(({ name }) => matchesQuery({ slug: name }));
  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map(toPokemonListItem),
  };
}

async function getCustomItems({ offset, limit, query }: ListRequest) {
  const all = await getCustomPokemonList();
  const matches = all.filter(createPokemonSearchMatcher(query));
  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map(toCustomPokemonListItem),
  };
}

export async function getPokemonList({
  page,
  query = "",
  source = "original",
  limit = DEFAULT_POKEMON_LIST_LIMIT,
}: {
  page: number;
  query?: string;
  source?: PokemonSource;
  limit?: number;
}): Promise<PokemonListPage> {
  const getItems = source === "custom" ? getCustomItems : getOriginalItems;
  const { count, items } = await getItems({
    offset: (page - 1) * limit,
    limit,
    query,
  });
  return { count, items, totalPages: Math.ceil(count / limit) };
}
