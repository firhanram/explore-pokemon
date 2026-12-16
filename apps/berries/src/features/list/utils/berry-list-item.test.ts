import { describe, expect, it } from "vitest";
import { toBerryListItem } from "@/features/list/utils/berry-list-item";

describe("toBerryListItem", () => {
  it("builds a list item from a PokeAPI list entry", () => {
    expect(
      toBerryListItem({
        name: "cheri",
        url: "https://pokeapi.co/api/v2/berry/1/",
      }),
    ).toEqual({
      id: 1,
      name: "Cheri",
      number: "#01",
      spriteUrl: expect.stringMatching(/\/cheri-berry\.png$/),
      href: "/cheri",
    });
  });
});
