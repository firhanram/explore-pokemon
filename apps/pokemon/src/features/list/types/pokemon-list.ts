import type { NamedApiResource } from "@/shared/types/pokeapi";
import type { PokemonListItem } from "@/shared/types/pokemon-list-item";

export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedApiResource[];
};

export type PokemonListPage = {
  count: number;
  items: PokemonListItem[];
  totalPages: number;
};
