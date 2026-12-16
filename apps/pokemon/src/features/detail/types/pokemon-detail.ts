import type { NamedApiResource } from "@/shared/types/pokeapi";

export type PokemonResponse = {
  id: number;
  name: string;
  sprites: {
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: { slot: number; type: NamedApiResource }[];
  abilities: { is_hidden?: boolean; slot: number; ability: NamedApiResource }[];
  stats: { base_stat: number; effort: number; stat: NamedApiResource }[];
};

export type AbilityResponse = {
  effect_entries: { short_effect: string; language: NamedApiResource }[];
  flavor_text_entries: { flavor_text: string; language: NamedApiResource }[];
};

export type PokemonDetail = {
  id: number;
  name: string;
  dexNumber: string;
  artworkUrl: string | null;
  types: string[];
  abilities: {
    name: string;
    isHidden: boolean;
    description: string | null;
  }[];
  stats: { label: string; value: number }[];
  totalStats: number;
};

export type CustomPokemonDetail = Omit<PokemonDetail, "id" | "dexNumber">;
