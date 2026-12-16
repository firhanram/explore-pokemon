import { describe, expect, it } from "vitest";
import {
  formatCount,
  formatDexNumber,
  formatPokemonName,
  getPokemonArtworkUrl,
  getPokemonHref,
  getPokemonId,
  toPokemonSlug,
} from "@/shared/utils/pokemon";

describe("getPokemonId", () => {
  it("reads the id from the last path segment, with or without a trailing slash", () => {
    expect(getPokemonId("https://pokeapi.co/api/v2/pokemon/25/")).toBe(25);
    expect(getPokemonId("https://pokeapi.co/api/v2/pokemon/10001")).toBe(10001);
  });
});

describe("formatPokemonName", () => {
  it.each([
    ["pikachu", "Pikachu"],
    ["mr-mime", "Mr Mime"],
    ["type-null", "Type Null"],
  ])("formats %s as %s", (name, expected) => {
    expect(formatPokemonName(name)).toBe(expected);
  });
});

describe("formatDexNumber", () => {
  it("pads to four digits", () => {
    expect(formatDexNumber(1)).toBe("#0001");
    expect(formatDexNumber(1025)).toBe("#1025");
    expect(formatDexNumber(10001)).toBe("#10001");
  });
});

describe("URLs", () => {
  it("builds the artwork URL from the id", () => {
    expect(getPokemonArtworkUrl(25)).toMatch(/\/official-artwork\/25\.png$/);
  });

  it("builds the detail href from the name", () => {
    expect(getPokemonHref("mr-mime")).toBe("/pokemon/mr-mime");
  });
});

describe("formatCount", () => {
  it("groups thousands", () => {
    expect(formatCount(1302)).toBe("1,302");
  });
});

describe("toPokemonSlug", () => {
  it.each([
    ["Pikachu", "pikachu"],
    [" Mr. Mime ", "mr-mime"],
    ["Farfetch'd", "farfetchd"],
    ["Type: Null", "type-null"],
    ["Flabébé", "flabebe"],
  ])("slugs %j as %j", (name, expected) => {
    expect(toPokemonSlug(name)).toBe(expected);
  });
});
