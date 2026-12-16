import { describe, expect, it } from "vitest";
import type {
  AbilityResponse,
  PokemonResponse,
} from "@/features/detail/types/pokemon-detail";
import {
  getAbilityDescription,
  toCustomPokemonDetail,
  toPokemonDetail,
} from "@/features/detail/utils/pokemon-detail";

const en = { name: "en", url: "" };
const ja = { name: "ja", url: "" };
const resource = (name: string) => ({ name, url: "" });

describe("getAbilityDescription", () => {
  it("prefers the newest English flavor text, with whitespace collapsed", () => {
    const ability: AbilityResponse = {
      effect_entries: [{ short_effect: "Effect.", language: en }],
      flavor_text_entries: [
        { flavor_text: "Old text.", language: en },
        { flavor_text: "New\ntext.\f ", language: en },
        { flavor_text: "日本語", language: ja },
      ],
    };
    expect(getAbilityDescription(ability)).toBe("New text.");
  });

  it("falls back to the English effect summary", () => {
    const ability: AbilityResponse = {
      effect_entries: [
        { short_effect: "Kein Text.", language: resource("de") },
        { short_effect: "Boosts  speed.", language: en },
      ],
      flavor_text_entries: [{ flavor_text: "日本語", language: ja }],
    };
    expect(getAbilityDescription(ability)).toBe("Boosts speed.");
  });

  it("returns null without English text", () => {
    expect(
      getAbilityDescription({ effect_entries: [], flavor_text_entries: [] }),
    ).toBeNull();
  });
});

describe("toPokemonDetail", () => {
  const pokemon: PokemonResponse = {
    id: 6,
    name: "charizard",
    sprites: {
      other: { "official-artwork": { front_default: "https://art/6.png" } },
    },
    types: [
      { slot: 2, type: resource("flying") },
      { slot: 1, type: resource("fire") },
    ],
    abilities: [
      { slot: 1, is_hidden: false, ability: resource("blaze") },
      { slot: 3, is_hidden: true, ability: resource("solar-power") },
    ],
    stats: [
      { base_stat: 78, effort: 0, stat: resource("hp") },
      { base_stat: 109, effort: 3, stat: resource("special-attack") },
      { base_stat: 10, effort: 0, stat: resource("custom-stat") },
    ],
  };

  it("maps the PokeAPI response to the detail view", () => {
    expect(toPokemonDetail(pokemon, ["Powers up Fire moves.", null])).toEqual({
      id: 6,
      name: "Charizard",
      dexNumber: "#0006",
      artworkUrl: "https://art/6.png",
      types: ["Fire", "Flying"],
      abilities: [
        {
          name: "Blaze",
          isHidden: false,
          description: "Powers up Fire moves.",
        },
        { name: "Solar Power", isHidden: true, description: null },
      ],
      stats: [
        { label: "HP", value: 78 },
        { label: "Sp. Atk", value: 109 },
        { label: "Custom Stat", value: 10 },
      ],
      totalStats: 197,
    });
  });

  it("does not reorder the response's types", () => {
    toPokemonDetail(pokemon, []);
    expect(pokemon.types.map(({ slot }) => slot)).toEqual([2, 1]);
  });

  it("handles missing artwork, hidden flags and descriptions", () => {
    const detail = toPokemonDetail(
      {
        ...pokemon,
        sprites: {},
        abilities: [{ slot: 1, ability: resource("blaze") }],
      },
      [],
    );
    expect(detail.artworkUrl).toBeNull();
    expect(detail.abilities).toEqual([
      { name: "Blaze", isHidden: false, description: null },
    ]);
  });
});

describe("toCustomPokemonDetail", () => {
  it("has no artwork or ability descriptions and sums the stats", () => {
    expect(
      toCustomPokemonDetail({
        slug: "mossling",
        name: "Mossling",
        types: ["Grass", "Fairy"],
        abilities: [{ name: "Rain Dish", isHidden: true }],
        stats: [
          { label: "HP", value: 55 },
          { label: "Attack", value: 40 },
        ],
        createdAt: "2026-12-16T00:00:00.000Z",
      }),
    ).toEqual({
      name: "Mossling",
      artworkUrl: null,
      types: ["Grass", "Fairy"],
      abilities: [{ name: "Rain Dish", isHidden: true, description: null }],
      stats: [
        { label: "HP", value: 55 },
        { label: "Attack", value: 40 },
      ],
      totalStats: 95,
    });
  });
});
