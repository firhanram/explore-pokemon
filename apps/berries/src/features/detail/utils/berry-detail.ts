import type {
  BerryDetail,
  BerryResponse,
  ItemResponse,
} from "@/features/detail/types/berry-detail";
import {
  formatBerryNumber,
  formatName,
  getBerrySpriteUrl,
} from "@/shared/utils/berry";

/** Highest flavor potency any berry has; a full bar means this value. */
export const MAX_FLAVOR_POTENCY = 40;

/**
 * Prefers the newest English in-game text, which reads as a full sentence;
 * falls back to the effect summary without its "Held:" prefix.
 */
export function getHeldEffect(item: ItemResponse) {
  const flavorText = item.flavor_text_entries
    .filter((entry) => entry.language.name === "en")
    .at(-1)?.text;
  const text =
    flavorText ??
    item.effect_entries
      .find((entry) => entry.language.name === "en")
      ?.short_effect.replace(/^Held:\s*/, "");
  return text ? text.replace(/\s+/g, " ").trim() : null;
}

export function toBerryDetail(
  berry: BerryResponse,
  heldEffect: string | null,
): BerryDetail {
  const flavors = berry.flavors.map(({ flavor, potency }) => ({
    label: formatName(flavor.name),
    potency,
  }));
  const maxPotency = Math.max(0, ...flavors.map(({ potency }) => potency));

  return {
    id: berry.id,
    name: `${formatName(berry.name)} Berry`,
    number: formatBerryNumber(berry.id),
    spriteUrl: getBerrySpriteUrl(berry.item.name),
    dominantFlavors:
      maxPotency > 0
        ? flavors
            .filter(({ potency }) => potency === maxPotency)
            .map(({ label }) => label)
        : [],
    heldEffect,
    properties: [
      { label: "Firmness", value: formatName(berry.firmness.name) },
      { label: "Size", value: `${berry.size} mm` },
      { label: "Smoothness", value: String(berry.smoothness) },
      { label: "Growth time", value: `${berry.growth_time} h per stage` },
      { label: "Max harvest", value: `${berry.max_harvest} per tree` },
      { label: "Soil dryness", value: String(berry.soil_dryness) },
    ],
    flavors,
    naturalGift: {
      type: formatName(berry.natural_gift_type.name),
      power: berry.natural_gift_power,
    },
  };
}
