import type { PokemonListItem } from "@/features/list/utils/pokemon-list-item";
import type { NamedApiResource } from "@/shared/types/pokeapi";

export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedApiResource[];
};

export type PokemonListParams = {
  limit: number;
  offset: number;
};

export type PokemonListPage = {
  count: number;
  items: PokemonListItem[];
  totalPages: number;
};
