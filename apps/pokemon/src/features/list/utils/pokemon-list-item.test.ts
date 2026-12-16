import { describe, expect, it } from "vitest";
import {
  toCustomPokemonListItem,
  toPokemonListItem,
} from "@/features/list/utils/pokemon-list-item";

describe("toPokemonListItem", () => {
  it("builds a list item from a PokeAPI list entry", () => {
    expect(
      toPokemonListItem({
        name: "mr-mime",
        url: "https://pokeapi.co/api/v2/pokemon/122/",
      }),
    ).toEqual({
      key: "pokeapi-122",
      name: "Mr Mime",
      label: "#0122",
      artworkUrl: expect.stringMatching(/\/122\.png$/),
      href: "/pokemon/mr-mime",
    });
  });
});

describe("toCustomPokemonListItem", () => {
  it("labels the card Custom and links to the custom detail page", () => {
    expect(
      toCustomPokemonListItem({
        slug: "mossling",
        name: "Mossling",
        types: ["Grass"],
        abilities: [{ name: "Moss Coat", isHidden: false }],
        stats: [{ label: "HP", value: 55 }],
        createdAt: "2026-12-16T00:00:00.000Z",
      }),
    ).toEqual({
      key: "custom-mossling",
      name: "Mossling",
      label: "Custom",
      artworkUrl: null,
      href: "/pokemon/custom/mossling",
    });
  });
});
