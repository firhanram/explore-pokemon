import { describe, expect, it } from "vitest";
import {
  parseBerrySourceParam,
  toBerrySourceParam,
} from "@/features/list/utils/berry-source";

describe("parseBerrySourceParam", () => {
  it.each([
    ["custom", "custom"],
    ["original", "original"],
    [undefined, "original"],
    ["all", "original"],
    [["custom", "original"], "custom"],
  ])("parses %j as %j", (value, expected) => {
    expect(parseBerrySourceParam(value)).toBe(expected);
  });
});

describe("toBerrySourceParam", () => {
  it("keeps only the custom source in the URL", () => {
    expect(toBerrySourceParam("custom")).toBe("custom");
    expect(toBerrySourceParam("original")).toBeUndefined();
  });
});
