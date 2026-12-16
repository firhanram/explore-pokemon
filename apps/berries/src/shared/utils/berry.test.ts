import { describe, expect, it } from "vitest";
import {
  formatBerryNumber,
  formatCount,
  formatName,
  getBerryHref,
  getBerryId,
  getBerryItemName,
  getBerrySpriteUrl,
  getDominantFlavors,
  toBerrySlug,
} from "@/shared/utils/berry";

describe("getBerryId", () => {
  it("reads the id from the last path segment, with or without a trailing slash", () => {
    expect(getBerryId("https://pokeapi.co/api/v2/berry/1/")).toBe(1);
    expect(getBerryId("https://pokeapi.co/api/v2/berry/64")).toBe(64);
  });
});

describe("formatName", () => {
  it.each([
    ["cheri", "Cheri"],
    ["very-hard", "Very Hard"],
  ])("formats %s as %s", (name, expected) => {
    expect(formatName(name)).toBe(expected);
  });
});

describe("formatBerryNumber", () => {
  it("pads to two digits", () => {
    expect(formatBerryNumber(1)).toBe("#01");
    expect(formatBerryNumber(64)).toBe("#64");
    expect(formatBerryNumber(100)).toBe("#100");
  });
});

describe("names and URLs", () => {
  it("derives the item name from the berry name", () => {
    expect(getBerryItemName("cheri")).toBe("cheri-berry");
  });

  it("builds the sprite URL from the item name", () => {
    expect(getBerrySpriteUrl("cheri-berry")).toMatch(
      /\/sprites\/items\/cheri-berry\.png$/,
    );
  });

  it("builds the detail href relative to the base path", () => {
    expect(getBerryHref("cheri")).toBe("/cheri");
  });
});

describe("formatCount", () => {
  it("groups thousands", () => {
    expect(formatCount(1234)).toBe("1,234");
  });
});

describe("toBerrySlug", () => {
  it.each([
    ["Dewdrop Berry", "dewdrop"],
    [" Fée  berry ", "fee"],
    ["O'Leary", "oleary"],
    ["Sun-kissed", "sun-kissed"],
    ["Strawberry", "strawberry"],
    ["Berry", ""],
  ])("turns %j into %j", (name, expected) => {
    expect(toBerrySlug(name)).toBe(expected);
  });
});

describe("getDominantFlavors", () => {
  it("returns every flavor tied for the highest potency", () => {
    expect(
      getDominantFlavors([
        { label: "Spicy", potency: 10 },
        { label: "Dry", potency: 10 },
        { label: "Sweet", potency: 5 },
      ]),
    ).toEqual(["Spicy", "Dry"]);
  });

  it("returns none when every potency is 0", () => {
    expect(getDominantFlavors([{ label: "Spicy", potency: 0 }])).toEqual([]);
  });
});
