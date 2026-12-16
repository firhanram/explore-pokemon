import type {
  BerryDetail,
  BerryResponse,
  CustomBerryDetail,
  ItemResponse,
} from "@/features/detail/types/berry-detail";
import type { CustomBerry } from "@/shared/types/custom-berry";
import {
  formatBerryNumber,
  formatName,
  getBerrySpriteUrl,
  getDominantFlavors,
} from "@/shared/utils/berry";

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

  return {
    id: berry.id,
    name: `${formatName(berry.name)} Berry`,
    number: formatBerryNumber(berry.id),
    spriteUrl: getBerrySpriteUrl(berry.item.name),
    dominantFlavors: getDominantFlavors(flavors),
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

/** "When HP falls below 50%" → "Eaten when HP falls below 50%." */
export function describeTrigger(trigger: string) {
  return `Eaten ${trigger.charAt(0).toLowerCase()}${trigger.slice(1)}.`;
}

export function toCustomBerryDetail(berry: CustomBerry): CustomBerryDetail {
  const description = berry.effect.description.trim();
  const sentence = /[.!?]$/.test(description) ? description : `${description}.`;

  return {
    name: berry.name,
    spriteUrl: null,
    dominantFlavors: getDominantFlavors(berry.flavors),
    heldEffect: `${sentence} ${describeTrigger(berry.effect.trigger)}`,
    properties: [
      { label: "Firmness", value: berry.firmness },
      { label: "Size", value: `${berry.size} mm` },
      { label: "Growth time", value: `${berry.growthTime} h per stage` },
      { label: "Max harvest", value: `${berry.maxHarvest} per tree` },
    ],
    flavors: berry.flavors,
    naturalGift: berry.naturalGift,
  };
}
