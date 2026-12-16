import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";
import type {
  PokemonListPage,
  PokemonListParams,
  PokemonListResponse,
} from "@/features/list/types/pokemon-list";
import { toPokemonListItem } from "@/features/list/utils/pokemon-list-item";

async function fetchPokemonList({
  limit,
  offset,
}: PokemonListParams): Promise<PokemonListResponse> {
  const url = new URL(`${POKEAPI_BASE_URL}/pokemon/`);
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

export async function getPokemonList({
  page,
  limit = DEFAULT_POKEMON_LIST_LIMIT,
}: {
  page: number;
  limit?: number;
}): Promise<PokemonListPage> {
  "use cache";
  cacheLife("days");

  const response = await fetchPokemonList({
    limit,
    offset: (page - 1) * limit,
  });
  return {
    count: response.count,
    items: response.results.map(toPokemonListItem),
    totalPages: Math.ceil(response.count / limit),
  };
}
