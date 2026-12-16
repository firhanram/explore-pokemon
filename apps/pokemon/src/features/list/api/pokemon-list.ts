import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";
import type {
  PokemonListPage,
  PokemonListResponse,
} from "@/features/list/types/pokemon-list";
import {
  type PokemonListItem,
  toCustomPokemonListItem,
  toPokemonListItem,
} from "@/features/list/utils/pokemon-list-item";
import { createPokemonSearchMatcher } from "@/features/list/utils/pokemon-search";
import type { PokemonSource } from "@/features/list/utils/pokemon-source";
import { getCustomPokemonList } from "@/shared/api/custom-pokemon";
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

type ListEntry = {
  /** The slug, which search matches against. */
  name: string;
  id?: number;
  toItem: () => PokemonListItem;
};

/** Custom Pokémon come first, so a new entry is on page 1 of "All" too. */
async function getListEntries(source: PokemonSource): Promise<ListEntry[]> {
  const [custom, pokeapi] = await Promise.all([
    getCustomPokemonList(),
    source === "custom" ? [] : getAllPokemon(),
  ]);
  return [
    ...custom.map((pokemon) => ({
      name: pokemon.slug,
      toItem: () => toCustomPokemonListItem(pokemon),
    })),
    ...pokeapi.map((resource) => ({
      name: resource.name,
      id: resource.id,
      toItem: () => toPokemonListItem(resource),
    })),
  ];
}

export async function getPokemonList({
  page,
  query = "",
  source = "all",
  limit = DEFAULT_POKEMON_LIST_LIMIT,
}: {
  page: number;
  query?: string;
  source?: PokemonSource;
  limit?: number;
}): Promise<PokemonListPage> {
  const all = await getListEntries(source);
  const matches = query ? all.filter(createPokemonSearchMatcher(query)) : all;
  const offset = (page - 1) * limit;

  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map((entry) => entry.toItem()),
    totalPages: Math.ceil(matches.length / limit),
  };
}
