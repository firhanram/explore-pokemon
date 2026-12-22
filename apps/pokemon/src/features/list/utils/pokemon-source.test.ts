import { describe, expect, it } from "vitest";
import {
  parsePokemonSourceParam,
  toPokemonSourceParam,
} from "@/features/list/utils/pokemon-source";

describe("parsePokemonSourceParam", () => {
  it.each([
    ["custom", "custom"],
    ["original", "original"],
    [undefined, "original"],
    ["all", "original"],
    [["custom", "original"], "custom"],
  ])("parses %j as %j", (value, expected) => {
    expect(parsePokemonSourceParam(value)).toBe(expected);
  });
});

describe("toPokemonSourceParam", () => {
  it("keeps only the custom source in the URL", () => {
    expect(toPokemonSourceParam("custom")).toBe("custom");
    expect(toPokemonSourceParam("original")).toBeUndefined();
  });
});
