import {
  keepPreviousData,
  queryOptions,
  useQuery,
} from "@tanstack/react-query";
import {
  DEFAULT_POKEMON_LIST_LIMIT,
  fetchPokemonList,
  pokemonListKeys,
} from "@/features/list/api/pokemon-list";

export type UsePokemonListQueryParams = {
  /** Zero-based page index. */
  page?: number;
  pageSize?: number;
};

export function pokemonListQueryOptions({
  page = 0,
  pageSize = DEFAULT_POKEMON_LIST_LIMIT,
}: UsePokemonListQueryParams = {}) {
  const params = { limit: pageSize, offset: page * pageSize };

  return queryOptions({
    queryKey: pokemonListKeys.page(params),
    queryFn: ({ signal }) => fetchPokemonList(params, signal),
    // Keeps the current page on screen while the next one loads instead of flashing a loading state.
    placeholderData: keepPreviousData,
    select: (data) => ({
      ...data,
      page,
      pageSize,
      totalPages: Math.ceil(data.count / pageSize),
      hasNextPage: data.next !== null,
      hasPreviousPage: data.previous !== null,
    }),
  });
}

export function usePokemonListQuery(params?: UsePokemonListQueryParams) {
  return useQuery(pokemonListQueryOptions(params));
}
