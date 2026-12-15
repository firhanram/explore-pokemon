import { infiniteQueryOptions, useInfiniteQuery } from "@tanstack/react-query";
import {
  DEFAULT_POKEMON_LIST_LIMIT,
  fetchPokemonList,
  pokemonListKeys,
} from "@/features/list/api/pokemon-list";
import { toPokemonListItem } from "@/features/list/utils/pokemon-list-item";

/** Shared by the server prefetch and the client hook so their cache keys match. */
export function pokemonListQueryOptions(pageSize = DEFAULT_POKEMON_LIST_LIMIT) {
  return infiniteQueryOptions({
    queryKey: pokemonListKeys.infinite(pageSize),
    queryFn: ({ pageParam, signal }) =>
      fetchPokemonList({ limit: pageSize, offset: pageParam }, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _allPages, lastOffset) =>
      lastPage.next === null ? undefined : lastOffset + pageSize,
    select: (data) => ({
      count: data.pages[0]?.count ?? 0,
      items: data.pages.flatMap((page) => page.results.map(toPokemonListItem)),
    }),
  });
}

export function usePokemonListQuery(pageSize?: number) {
  return useInfiniteQuery(pokemonListQueryOptions(pageSize));
}
