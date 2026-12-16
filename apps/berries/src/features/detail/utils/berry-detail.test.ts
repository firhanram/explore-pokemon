import { describe, expect, it } from "vitest";
import type {
  BerryResponse,
  ItemResponse,
} from "@/features/detail/types/berry-detail";
import {
  getHeldEffect,
  toBerryDetail,
} from "@/features/detail/utils/berry-detail";

const en = { name: "en", url: "" };
const ja = { name: "ja", url: "" };
const resource = (name: string) => ({ name, url: "" });

describe("getHeldEffect", () => {
  it("prefers the newest English flavor text, with whitespace collapsed", () => {
    const item: ItemResponse = {
      effect_entries: [{ short_effect: "Held: Effect.", language: en }],
      flavor_text_entries: [
        { text: "Old text.", language: en },
        { text: "Heals\nparalysis.\f ", language: en },
        { text: "日本語", language: ja },
      ],
    };
    expect(getHeldEffect(item)).toBe("Heals paralysis.");
  });

  it("falls back to the English effect summary without its Held: prefix", () => {
    const item: ItemResponse = {
      effect_entries: [
        { short_effect: "Held:  Consumed to cure paralysis.", language: en },
      ],
      flavor_text_entries: [{ text: "日本語", language: ja }],
    };
    expect(getHeldEffect(item)).toBe("Consumed to cure paralysis.");
  });

  it("returns null without English text", () => {
    expect(
      getHeldEffect({ effect_entries: [], flavor_text_entries: [] }),
    ).toBeNull();
  });
});

describe("toBerryDetail", () => {
  const berry: BerryResponse = {
    id: 1,
    name: "cheri",
    growth_time: 3,
    max_harvest: 5,
    natural_gift_power: 60,
    size: 20,
    smoothness: 25,
    soil_dryness: 15,
    firmness: resource("soft"),
    flavors: [
      { potency: 10, flavor: resource("spicy") },
      { potency: 0, flavor: resource("dry") },
      { potency: 10, flavor: resource("sweet") },
    ],
    item: resource("cheri-berry"),
    natural_gift_type: resource("fire"),
  };

  it("maps the PokeAPI response to the detail view", () => {
    expect(toBerryDetail(berry, "Cures paralysis.")).toEqual({
      id: 1,
      name: "Cheri Berry",
      number: "#01",
      spriteUrl: expect.stringMatching(/\/cheri-berry\.png$/),
      dominantFlavors: ["Spicy", "Sweet"],
      heldEffect: "Cures paralysis.",
      properties: [
        { label: "Firmness", value: "Soft" },
        { label: "Size", value: "20 mm" },
        { label: "Smoothness", value: "25" },
        { label: "Growth time", value: "3 h per stage" },
        { label: "Max harvest", value: "5 per tree" },
        { label: "Soil dryness", value: "15" },
      ],
      flavors: [
        { label: "Spicy", potency: 10 },
        { label: "Dry", potency: 0 },
        { label: "Sweet", potency: 10 },
      ],
      naturalGift: { type: "Fire", power: 60 },
    });
  });

  it("has no dominant flavor when every potency is zero", () => {
    const detail = toBerryDetail(
      {
        ...berry,
        flavors: [{ potency: 0, flavor: resource("spicy") }],
      },
      null,
    );
    expect(detail.dominantFlavors).toEqual([]);
  });

  it("has no dominant flavor without flavors", () => {
    expect(
      toBerryDetail({ ...berry, flavors: [] }, null).dominantFlavors,
    ).toEqual([]);
  });
});
