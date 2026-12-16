import { describe, expect, it } from "vitest";
import {
  createPokemonSearchMatcher,
  parsePokemonSearchParam,
  validatePokemonSearch,
} from "@/features/list/utils/pokemon-search";

describe("validatePokemonSearch", () => {
  it.each([
    "",
    "pikachu",
    "Mr. Mime",
    "Type: Null",
    "Farfetch'd",
    "#25",
    "Flabébé",
  ])("accepts %j", (query) => {
    expect(validatePokemonSearch(query)).toBeNull();
  });

  it("rejects disallowed characters", () => {
    expect(validatePokemonSearch("pika!")).toBe(
      "Use letters, numbers, spaces or hyphens.",
    );
  });

  it("rejects queries over 40 characters", () => {
    expect(validatePokemonSearch("a".repeat(40))).toBeNull();
    expect(validatePokemonSearch("a".repeat(41))).toBe(
      "Use 40 characters or fewer.",
    );
  });
});

describe("parsePokemonSearchParam", () => {
  it.each([
    [" pika ", "pika"],
    [["char", "squirtle"], "char"],
    [undefined, ""],
    ["<script>", ""],
  ])("parses %j as %j", (value, expected) => {
    expect(parsePokemonSearchParam(value)).toBe(expected);
  });
});

describe("createPokemonSearchMatcher", () => {
  const pokemon = (name: string, id = 0) => ({ name, id });

  it("matches part of the name, ignoring case", () => {
    const matches = createPokemonSearchMatcher("CHU");
    expect(matches(pokemon("pikachu"))).toBe(true);
    expect(matches(pokemon("bulbasaur"))).toBe(false);
  });

  it("matches display names against PokeAPI slugs", () => {
    expect(createPokemonSearchMatcher("Mr. Mime")(pokemon("mr-mime"))).toBe(
      true,
    );
    expect(createPokemonSearchMatcher("Farfetch'd")(pokemon("farfetchd"))).toBe(
      true,
    );
    expect(createPokemonSearchMatcher("Type: Null")(pokemon("type-null"))).toBe(
      true,
    );
    expect(createPokemonSearchMatcher("Flabébé")(pokemon("flabebe"))).toBe(
      true,
    );
  });

  it("matches a number against the dex number, ignoring # and leading zeros", () => {
    const matches = createPokemonSearchMatcher("#025");
    expect(matches(pokemon("pikachu", 25))).toBe(true);
    expect(matches(pokemon("eevee", 133))).toBe(false);
    expect(matches(pokemon("porygon2", 250))).toBe(true);
  });
});
