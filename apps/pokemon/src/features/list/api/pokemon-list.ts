import { POKEAPI_BASE_URL } from "@repo/config/api";
import type {
  PokemonListParams,
  PokemonListResponse,
} from "@/features/list/types/pokemon-list";

export const DEFAULT_POKEMON_LIST_LIMIT = 20;

export const pokemonListKeys = {
  all: ["pokemon", "list"] as const,
  page: (params: PokemonListParams) =>
    [...pokemonListKeys.all, params] as const,
};

export async function fetchPokemonList(
  { limit, offset }: PokemonListParams,
  signal?: AbortSignal,
): Promise<PokemonListResponse> {
  const url = new URL(`${POKEAPI_BASE_URL}/pokemon/`);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(
      `Failed to fetch Pokémon list: ${response.status} ${response.statusText}`,
    );
  }
  return response.json();
}
