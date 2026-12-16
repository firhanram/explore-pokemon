import { z } from "zod";
import { MAX_FLAVOR_POTENCY, toBerrySlug } from "@/shared/utils/berry";

export const BERRY_NAME_MAX_LENGTH = 24;
export const EFFECT_MAX_LENGTH = 160;

export const SIZE_RANGE = { min: 1, max: 500 };
export const GROWTH_TIME_RANGE = { min: 1, max: 24 };
export const MAX_HARVEST_RANGE = { min: 1, max: 50 };
export const NATURAL_GIFT_POWER_RANGE = { min: 1, max: 100 };
export const FLAVOR_POTENCY_RANGE = { min: 0, max: MAX_FLAVOR_POTENCY };

/** PokeAPI's berry-firmness names, softest first. */
export const BERRY_FIRMNESSES = [
  "very-soft",
  "soft",
  "hard",
  "very-hard",
  "super-hard",
] as const;

/** PokeAPI's berry-flavor names, in the order berries list them. */
export const BERRY_FLAVORS = [
  { key: "spicy", label: "Spicy" },
  { key: "dry", label: "Dry" },
  { key: "sweet", label: "Sweet" },
  { key: "bitter", label: "Bitter" },
  { key: "sour", label: "Sour" },
] as const;

export const EFFECT_TRIGGERS = [
  { value: "hp-below-half", label: "When HP falls below 50%" },
  { value: "hp-below-quarter", label: "When HP falls below 25%" },
  { value: "status-condition", label: "When it gets a status condition" },
  { value: "stat-lowered", label: "When a stat is lowered" },
  { value: "super-effective-hit", label: "When hit by a super-effective move" },
  { value: "move-out-of-pp", label: "When a move runs out of PP" },
] as const;

export const NATURAL_GIFT_TYPES = [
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

const NAME_CHARACTERS = /^[\p{L}\s'-]*$/u;
const HAS_LETTER = /\p{L}/u;

function wholeNumber({ min, max }: { min: number; max: number }) {
  const message = `Use ${min} to ${max}.`;
  return z
    .number({ error: message })
    .int(message)
    .min(min, message)
    .max(max, message);
}

const flavorPotency = wholeNumber(FLAVOR_POTENCY_RANGE);

/** Runs in the browser while typing and again on the server, which has the final say. */
export const addBerrySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a name.")
    .max(
      BERRY_NAME_MAX_LENGTH,
      `Use ${BERRY_NAME_MAX_LENGTH} characters or fewer.`,
    )
    .regex(NAME_CHARACTERS, "Use letters, spaces, hyphens or apostrophes.")
    .regex(HAS_LETTER, "Include at least one letter.")
    .refine((name) => HAS_LETTER.test(toBerrySlug(name)), {
      message: "Add a name before “Berry”.",
    }),
  firmness: z.enum(BERRY_FIRMNESSES, { error: "Pick a firmness." }),
  size: wholeNumber(SIZE_RANGE),
  growthTime: wholeNumber(GROWTH_TIME_RANGE),
  maxHarvest: wholeNumber(MAX_HARVEST_RANGE),
  trigger: z.enum(
    EFFECT_TRIGGERS.map(({ value }) => value),
    { error: "Pick a trigger." },
  ),
  effect: z
    .string()
    .trim()
    .min(1, "Describe what the berry does.")
    .max(EFFECT_MAX_LENGTH, `Use ${EFFECT_MAX_LENGTH} characters or fewer.`),
  flavors: z.object({
    spicy: flavorPotency,
    dry: flavorPotency,
    sweet: flavorPotency,
    bitter: flavorPotency,
    sour: flavorPotency,
  }),
  naturalGift: z.object({
    type: z.enum(NATURAL_GIFT_TYPES, { error: "Pick a type." }),
    power: wholeNumber(NATURAL_GIFT_POWER_RANGE),
  }),
});

export type ValidAddBerry = z.output<typeof addBerrySchema>;
