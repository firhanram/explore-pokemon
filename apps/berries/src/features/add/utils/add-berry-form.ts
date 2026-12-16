import { formOptions } from "@tanstack/react-form-nextjs";
import type {
  AddBerryState,
  AddBerryValues,
  BerryFirmness,
  BerryFlavorKey,
  NewBerry,
} from "@/features/add/types/add-berry";
import {
  BERRY_FIRMNESSES,
  BERRY_FLAVORS,
  EFFECT_TRIGGERS,
  NATURAL_GIFT_TYPES,
  type ValidAddBerry,
} from "@/features/add/utils/add-berry-schema";
import {
  formatName,
  getDominantFlavors,
  toBerrySlug,
} from "@/shared/utils/berry";

const defaultValues: AddBerryValues = {
  name: "",
  firmness: "",
  size: null,
  growthTime: null,
  maxHarvest: null,
  trigger: "",
  effect: "",
  flavors: { spicy: 0, dry: 0, sweet: 0, bitter: 0, sour: 0 },
  naturalGift: { type: "", power: null },
};

/** Shared by the client form and the server action so both see the same shape. */
export const addBerryFormOptions = formOptions({ defaultValues });

export const initialAddBerryState: AddBerryState = { status: "idle" };

export const getFlavorFieldName = (key: BerryFlavorKey) =>
  `flavors.${key}` as const;

/** Tells the server how to decode FormData entries; anything unlisted stays a string. */
export const addBerryFormDataInfo = {
  numbers: [
    "size",
    "growthTime",
    "maxHarvest",
    "naturalGift.power",
    ...BERRY_FLAVORS.map(({ key }) => getFlavorFieldName(key)),
  ],
};

/** "very-soft" → "Very soft", matching the design's sentence case. */
export function formatFirmness(firmness: BerryFirmness) {
  const words = firmness.replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export const firmnessOptions = BERRY_FIRMNESSES.map((firmness) => ({
  value: firmness,
  label: formatFirmness(firmness),
}));

export const triggerOptions = EFFECT_TRIGGERS.map(({ value, label }) => ({
  value,
  label,
}));

export const naturalGiftTypeOptions = NATURAL_GIFT_TYPES.map((type) => ({
  value: type,
  label: formatName(type),
}));

/** A cleared or half-typed number input reads as NaN; the form stores that as `null`. */
export function toNumberValue(value: number) {
  return Number.isNaN(value) ? null : value;
}

/** Adds "Berry" unless the name already ends with it, as every PokeAPI berry is named. */
export function toBerryDisplayName(name: string) {
  return /\bberry$/i.test(name) ? name : `${name} Berry`;
}

export function toNewBerry(berry: ValidAddBerry): NewBerry {
  const flavors = BERRY_FLAVORS.map(({ key, label }) => ({
    label,
    potency: berry.flavors[key],
  }));
  const trigger = EFFECT_TRIGGERS.find(({ value }) => value === berry.trigger);

  return {
    name: toBerryDisplayName(berry.name),
    slug: toBerrySlug(berry.name),
    firmness: formatFirmness(berry.firmness),
    size: berry.size,
    growthTime: berry.growthTime,
    maxHarvest: berry.maxHarvest,
    effect: {
      trigger: trigger?.label ?? berry.trigger,
      description: berry.effect,
    },
    flavors,
    dominantFlavors: getDominantFlavors(flavors),
    naturalGift: {
      type: formatName(berry.naturalGift.type),
      power: berry.naturalGift.power,
    },
  };
}
