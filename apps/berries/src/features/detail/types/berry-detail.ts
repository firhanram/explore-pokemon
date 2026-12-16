import type { NamedApiResource } from "@/shared/types/pokeapi";

export type BerryResponse = {
  id: number;
  name: string;
  growth_time: number;
  max_harvest: number;
  natural_gift_power: number;
  size: number;
  smoothness: number;
  soil_dryness: number;
  firmness: NamedApiResource;
  flavors: { potency: number; flavor: NamedApiResource }[];
  item: NamedApiResource;
  natural_gift_type: NamedApiResource;
};

export type ItemResponse = {
  effect_entries: { short_effect: string; language: NamedApiResource }[];
  flavor_text_entries: { text: string; language: NamedApiResource }[];
};

export type BerryDetail = {
  id: number;
  name: string;
  number: string;
  spriteUrl: string | null;
  dominantFlavors: string[];
  heldEffect: string | null;
  properties: { label: string; value: string }[];
  flavors: { label: string; potency: number }[];
  naturalGift: { type: string; power: number };
};

export type CustomBerryDetail = Omit<BerryDetail, "id" | "number">;
