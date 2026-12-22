import { describe, expect, it } from "vitest";
import {
  createBerrySearchMatcher,
  parseBerrySearchParam,
  validateBerrySearch,
} from "@/features/list/utils/berry-search";

describe("validateBerrySearch", () => {
  it.each(["", "cheri", "Cheri Berry", "pomeg-berry", "Pinap's", "Rindó"])(
    "accepts %j",
    (query) => {
      expect(validateBerrySearch(query)).toBeNull();
    },
  );

  it.each(["cheri1", "#1", "cheri!"])("rejects %j", (query) => {
    expect(validateBerrySearch(query)).toBe("Use letters, spaces or hyphens.");
  });

  it("rejects queries over 40 characters", () => {
    expect(validateBerrySearch("a".repeat(40))).toBeNull();
    expect(validateBerrySearch("a".repeat(41))).toBe(
      "Use 40 characters or fewer.",
    );
  });
});

describe("parseBerrySearchParam", () => {
  it.each([
    [" oran ", "oran"],
    [["sitrus", "lum"], "sitrus"],
    [undefined, ""],
    ["123", ""],
  ])("parses %j as %j", (value, expected) => {
    expect(parseBerrySearchParam(value)).toBe(expected);
  });
});

describe("createBerrySearchMatcher", () => {
  const berry = (slug: string) => ({ slug });

  it("matches part of the name, ignoring case", () => {
    const matches = createBerrySearchMatcher("ITR");
    expect(matches(berry("sitrus"))).toBe(true);
    expect(matches(berry("oran"))).toBe(false);
  });

  it("ignores a trailing berry", () => {
    expect(createBerrySearchMatcher("Cheri Berry")(berry("cheri"))).toBe(true);
    expect(createBerrySearchMatcher("cheri-berry")(berry("cheri"))).toBe(true);
    expect(createBerrySearchMatcher("berry")(berry("oran"))).toBe(true);
  });

  it("drops accents and apostrophes and turns spaces into hyphens", () => {
    expect(createBerrySearchMatcher("Rindó")(berry("rindo"))).toBe(true);
    expect(createBerrySearchMatcher("Pin'ap")(berry("pinap"))).toBe(true);
    expect(createBerrySearchMatcher("a b")(berry("a-b"))).toBe(true);
  });
});
