import { describe, expect, it } from "vitest";
import { getPageHref, getPageItems, parsePageParam } from "./pagination";

describe("getPageItems", () => {
  it("lists every page when they fit in the slots", () => {
    expect(getPageItems(1, 1)).toEqual([1]);
    expect(getPageItems(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("shows the first five pages near the start", () => {
    expect(getPageItems(1, 20)).toEqual([1, 2, 3, 4, 5, "ellipsis-end", 20]);
    expect(getPageItems(4, 20)).toEqual([1, 2, 3, 4, 5, "ellipsis-end", 20]);
  });

  it("shows the last five pages near the end", () => {
    expect(getPageItems(17, 20)).toEqual([
      1,
      "ellipsis-start",
      16,
      17,
      18,
      19,
      20,
    ]);
    expect(getPageItems(20, 20)).toEqual([
      1,
      "ellipsis-start",
      16,
      17,
      18,
      19,
      20,
    ]);
  });

  it("centers a window on the current page in the middle", () => {
    expect(getPageItems(10, 20)).toEqual([
      1,
      "ellipsis-start",
      9,
      10,
      11,
      "ellipsis-end",
      20,
    ]);
  });

  it("always returns at most seven items", () => {
    for (let page = 1; page <= 50; page++) {
      expect(getPageItems(page, 50).length).toBeLessThanOrEqual(7);
    }
  });
});

describe("parsePageParam", () => {
  it.each([
    ["3", 3],
    [["5", "6"], 5],
    [undefined, 1],
    ["", 1],
    ["0", 1],
    ["-2", 1],
    ["1.5", 1],
    ["abc", 1],
    ["9007199254740993", 1],
  ])("parses %j as page %i", (value, expected) => {
    expect(parsePageParam(value)).toBe(expected);
  });
});

describe("getPageHref", () => {
  it("leaves the page param off page 1", () => {
    expect(getPageHref("/pokemon", 1)).toBe("/pokemon");
  });

  it("adds the page param after page 1", () => {
    expect(getPageHref("/pokemon", 2)).toBe("/pokemon?page=2");
  });

  it("keeps non-empty params and drops empty ones", () => {
    expect(
      getPageHref("/", 3, { q: "pika chu", empty: "", none: undefined }),
    ).toBe("/?q=pika+chu&page=3");
  });
});
