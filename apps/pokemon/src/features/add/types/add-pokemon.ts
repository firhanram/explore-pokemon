import type { ServerFormState } from "@tanstack/react-form-nextjs";
import type {
  POKEMON_STATS,
  POKEMON_TYPES,
} from "@/features/add/utils/add-pokemon-schema";

export type PokemonType = (typeof POKEMON_TYPES)[number];

export type PokemonStatKey = (typeof POKEMON_STATS)[number]["key"];

export type AbilityValues = { name: string; isHidden: boolean };

/** Raw form state: a cleared number input is `null`. */
export type AddPokemonValues = {
  name: string;
  types: PokemonType[];
  abilities: AbilityValues[];
  stats: Record<PokemonStatKey, number | null>;
};

export type NewPokemon = {
  name: string;
  slug: string;
  types: string[];
  abilities: AbilityValues[];
  stats: { label: string; value: number }[];
  totalStats: number;
};

export type AddPokemonState =
  | { status: "idle" }
  | {
      status: "invalid";
      formState: ServerFormState<AddPokemonValues, undefined>;
    }
  | { status: "added"; pokemon: NewPokemon };
