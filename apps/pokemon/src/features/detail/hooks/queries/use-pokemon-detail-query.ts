import { isServer, queryOptions, useQuery } from "@tanstack/react-query";
import {
  fetchPokemonDetail,
  PokemonNotFoundError,
  pokemonDetailKeys,
} from "@/features/detail/api/pokemon-detail";

/** Shared by the server prefetch and the client hook so their cache keys match. */
export function pokemonDetailQueryOptions(name: string) {
  const normalizedName = name.toLowerCase();

  return queryOptions({
    queryKey: pokemonDetailKeys.byName(normalizedName),
    queryFn: ({ signal }) => fetchPokemonDetail(normalizedName, signal),
    // Keeps TanStack's defaults (no retries on the server, 3 in the browser) but never retries a 404.
    retry: (failureCount, error) =>
      !isServer && !(error instanceof PokemonNotFoundError) && failureCount < 3,
  });
}

export function usePokemonDetailQuery(name: string) {
  return useQuery(pokemonDetailQueryOptions(name));
}
