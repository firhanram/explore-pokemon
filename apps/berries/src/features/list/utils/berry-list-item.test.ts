import { describe, expect, it } from "vitest";
import {
  toBerryListItem,
  toCustomBerryListItem,
} from "@/features/list/utils/berry-list-item";

describe("toBerryListItem", () => {
  it("builds a list item from a PokeAPI list entry", () => {
    expect(
      toBerryListItem({
        name: "cheri",
        url: "https://pokeapi.co/api/v2/berry/1/",
      }),
    ).toEqual({
      key: "pokeapi-1",
      name: "Cheri",
      label: "#01",
      spriteUrl: expect.stringMatching(/\/cheri-berry\.png$/),
      href: "/cheri",
    });
  });
});

describe("toCustomBerryListItem", () => {
  it("labels the card Custom, drops the trailing Berry and links to the custom detail page", () => {
    expect(
      toCustomBerryListItem({
        slug: "dewdrop",
        name: "Dewdrop Berry",
        firmness: "Soft",
        size: 32,
        growthTime: 4,
        maxHarvest: 5,
        effect: { trigger: "When HP falls below 50%", description: "Heals." },
        flavors: [{ label: "Sweet", potency: 20 }],
        naturalGift: { type: "Water", power: 70 },
        createdAt: "2026-12-16T00:00:00.000Z",
      }),
    ).toEqual({
      key: "custom-dewdrop",
      name: "Dewdrop",
      label: "Custom",
      spriteUrl: null,
      href: "/custom/dewdrop",
    });
  });
});
