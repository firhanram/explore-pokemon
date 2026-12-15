import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import {
  fetchPokemonDetail,
  pokemonDetailKeys,
} from "@/features/detail/api/pokemon-detail";

export function pokemonDetailQueryOptions(name: string) {
  const normalizedName = name.toLowerCase();

  return queryOptions({
    queryKey: pokemonDetailKeys.byName(normalizedName),
    queryFn: ({ signal }) => fetchPokemonDetail(normalizedName, signal),
  });
}

export function usePokemonDetailQuery(name: string) {
  return useSuspenseQuery(pokemonDetailQueryOptions(name));
}
