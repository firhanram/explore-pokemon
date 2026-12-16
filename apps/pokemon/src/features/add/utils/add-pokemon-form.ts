import { formOptions } from "@tanstack/react-form-nextjs";
import type {
  AbilityValues,
  AddPokemonState,
  AddPokemonValues,
  NewPokemon,
  PokemonStatKey,
  PokemonType,
} from "@/features/add/types/add-pokemon";
import {
  MAX_TYPES,
  POKEMON_STATS,
  POKEMON_TYPES,
  type ValidAddPokemon,
} from "@/features/add/utils/add-pokemon-schema";
import { formatPokemonName, toPokemonSlug } from "@/shared/utils/pokemon";

export const emptyAbility: AbilityValues = { name: "", isHidden: false };

const defaultValues: AddPokemonValues = {
  name: "",
  types: [],
  abilities: [emptyAbility],
  stats: {
    hp: null,
    attack: null,
    defense: null,
    specialAttack: null,
    specialDefense: null,
    speed: null,
  },
};

/** Shared by the client form and the server action so both see the same shape. */
export const addPokemonFormOptions = formOptions({ defaultValues });

export const initialAddPokemonState: AddPokemonState = { status: "idle" };

export const getStatFieldName = (key: PokemonStatKey) =>
  `stats.${key}` as const;

/** Tells the server how to decode FormData entries; anything unlisted stays a string. */
export const addPokemonFormDataInfo = {
  arrays: ["types", "abilities"],
  booleans: ["abilities.$.isHidden"],
  numbers: POKEMON_STATS.map(({ key }) => getStatFieldName(key)),
};

export const pokemonTypeOptions = POKEMON_TYPES.map((type) => ({
  value: type,
  label: formatPokemonName(type),
}));

/** Adds or removes a type, keeping the list in Pokédex order. */
export function toggleType(types: PokemonType[], type: PokemonType) {
  const next = types.includes(type)
    ? types.filter((selected) => selected !== type)
    : [...types, type];
  return POKEMON_TYPES.filter((option) => next.includes(option));
}

export function canPickType(types: PokemonType[], type: PokemonType) {
  return types.includes(type) || types.length < MAX_TYPES;
}

export function sumStats(stats: Record<PokemonStatKey, number | null>) {
  return Object.values(stats).reduce<number>(
    (total, value) => total + (value ?? 0),
    0,
  );
}

export function toNewPokemon(pokemon: ValidAddPokemon): NewPokemon {
  const stats = POKEMON_STATS.map(({ key, label }) => ({
    label,
    value: pokemon.stats[key],
  }));
  return {
    name: pokemon.name,
    slug: toPokemonSlug(pokemon.name),
    types: pokemon.types.map(formatPokemonName),
    abilities: pokemon.abilities,
    stats,
    totalStats: stats.reduce((total, { value }) => total + value, 0),
  };
}
