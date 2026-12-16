import { formOptions } from "@tanstack/react-form-nextjs";
import type { z } from "zod";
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
import {
  formatPokemonName,
  MAX_BASE_STAT,
  toPokemonSlug,
} from "@/shared/utils/pokemon";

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

export function getStatPercent(value: number | null) {
  if (value === null || Number.isNaN(value)) {
    return 0;
  }
  return Math.min(100, Math.max(0, (value / MAX_BASE_STAT) * 100));
}

export function sumStats(stats: Record<PokemonStatKey, number | null>) {
  return Object.values(stats).reduce<number>(
    (total, value) => total + (value ?? 0),
    0,
  );
}

/** Matches TanStack field names: ["abilities", 0, "name"] → "abilities[0].name". */
export function toFieldName(path: PropertyKey[]) {
  return path.reduce<string>((name, key) => {
    if (typeof key === "number") {
      return `${name}[${key}]`;
    }
    return name ? `${name}.${String(key)}` : String(key);
  }, "");
}

export type FormValidationError = {
  form?: string;
  fields: Record<string, string>;
};

/** Keeps the first message per field. */
export function toFormValidationError(
  issues: z.core.$ZodIssue[],
): FormValidationError {
  const fields: Record<string, string> = {};
  for (const issue of issues) {
    const field = toFieldName(issue.path);
    if (field) {
      fields[field] ??= issue.message;
    }
  }
  return { fields };
}

type FieldErrorMeta = {
  isTouched: boolean;
  errors: unknown[];
  errorMap: { onServer?: unknown };
};

/**
 * Server errors always show, since a no-JS submit returns them on fields the
 * user never touched; client errors wait until the field is touched.
 */
export function getFieldError({ isTouched, errors, errorMap }: FieldErrorMeta) {
  const error = errorMap.onServer ?? (isTouched ? errors[0] : undefined);
  if (typeof error === "string") {
    return error;
  }
  if (error && typeof error === "object" && "message" in error) {
    return String(error.message);
  }
  return undefined;
}

export function countFieldErrors(
  fieldMeta: Record<string, FieldErrorMeta | undefined>,
) {
  return Object.values(fieldMeta).filter(
    (meta) => meta && getFieldError(meta) !== undefined,
  ).length;
}

/** The banner above the form: a server problem, or how many fields still need fixing. */
export function getSaveAlert({
  formError,
  invalidFieldCount,
}: {
  formError: string | undefined;
  invalidFieldCount: number;
}) {
  if (formError) {
    return { title: "Couldn't save Pokémon", description: formError };
  }
  if (invalidFieldCount > 0) {
    const fields = invalidFieldCount === 1 ? "field" : "fields";
    return {
      title: "Couldn't save Pokémon",
      description: `Fix the ${invalidFieldCount} ${fields} below, then save again.`,
    };
  }
  return null;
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
