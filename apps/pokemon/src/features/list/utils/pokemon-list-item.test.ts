import { describe, expect, it } from "vitest";
import { toPokemonListItem } from "@/features/list/utils/pokemon-list-item";

describe("toPokemonListItem", () => {
  it("builds a list item from a PokeAPI list entry", () => {
    expect(
      toPokemonListItem({
        name: "mr-mime",
        url: "https://pokeapi.co/api/v2/pokemon/122/",
      }),
    ).toEqual({
      id: 122,
      name: "Mr Mime",
      dexNumber: "#0122",
      artworkUrl: expect.stringMatching(/\/122\.png$/),
      href: "/pokemon/mr-mime",
    });
  });
});
