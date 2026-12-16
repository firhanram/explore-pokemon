import { z } from "zod";
import { MAX_BASE_STAT } from "@/shared/utils/pokemon";

export const POKEMON_NAME_MAX_LENGTH = 24;
export const ABILITY_NAME_MAX_LENGTH = 30;
export const MAX_TYPES = 2;
export const MAX_ABILITIES = 3;

export const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
] as const;

export const POKEMON_STATS = [
  { key: "hp", label: "HP" },
  { key: "attack", label: "Attack" },
  { key: "defense", label: "Defense" },
  { key: "specialAttack", label: "Sp. Atk" },
  { key: "specialDefense", label: "Sp. Def" },
  { key: "speed", label: "Speed" },
] as const;

const NAME_CHARACTERS = /^[\p{L}\d\s'.:-]*$/u;
const NAME_CHARACTERS_MESSAGE =
  "Use letters, numbers, spaces, hyphens, apostrophes, periods or colons.";
const HAS_LETTER = /\p{L}/u;

const baseStatMessage = `Enter a whole number from 1 to ${MAX_BASE_STAT}.`;
const baseStat = z
  .number({ error: baseStatMessage })
  .int(baseStatMessage)
  .min(1, baseStatMessage)
  .max(MAX_BASE_STAT, baseStatMessage);

const ability = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter an ability name.")
    .max(
      ABILITY_NAME_MAX_LENGTH,
      `Use ${ABILITY_NAME_MAX_LENGTH} characters or fewer.`,
    )
    .regex(NAME_CHARACTERS, NAME_CHARACTERS_MESSAGE),
  isHidden: z.boolean(),
});

/** Runs in the browser while typing and again on the server, which has the final say. */
export const addPokemonSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a name.")
    .max(
      POKEMON_NAME_MAX_LENGTH,
      `Use ${POKEMON_NAME_MAX_LENGTH} characters or fewer.`,
    )
    .regex(NAME_CHARACTERS, NAME_CHARACTERS_MESSAGE)
    .regex(HAS_LETTER, "Include at least one letter."),
  types: z
    .array(z.enum(POKEMON_TYPES, { error: "Pick types from the list." }))
    .min(1, "Pick at least one type.")
    .max(MAX_TYPES, `Pick up to ${MAX_TYPES} types.`)
    .refine((types) => new Set(types).size === types.length, {
      message: "Pick each type once.",
    }),
  abilities: z
    .array(ability)
    .min(1, "Add at least one ability.")
    .max(MAX_ABILITIES, `Add up to ${MAX_ABILITIES} abilities.`)
    .superRefine((abilities, context) => {
      const seen = new Set<string>();
      abilities.forEach(({ name }, index) => {
        const key = name.toLowerCase();
        if (key && seen.has(key)) {
          context.addIssue({
            code: "custom",
            path: [index, "name"],
            message: "Each ability needs a different name.",
          });
        }
        seen.add(key);
      });
    }),
  stats: z.object({
    hp: baseStat,
    attack: baseStat,
    defense: baseStat,
    specialAttack: baseStat,
    specialDefense: baseStat,
    speed: baseStat,
  }),
});

export type ValidAddPokemon = z.output<typeof addPokemonSchema>;
