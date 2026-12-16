import { describe, expect, it } from "vitest";
import {
  formatFirmness,
  toBerryDisplayName,
  toNewBerry,
  toNumberValue,
} from "@/features/add/utils/add-berry-form";

describe("formatFirmness", () => {
  it.each([
    ["soft", "Soft"],
    ["very-soft", "Very soft"],
    ["super-hard", "Super hard"],
  ] as const)("formats %s as %s", (firmness, expected) => {
    expect(formatFirmness(firmness)).toBe(expected);
  });
});

describe("toNumberValue", () => {
  it("stores a cleared input as null", () => {
    expect(toNumberValue(Number.NaN)).toBeNull();
    expect(toNumberValue(0)).toBe(0);
  });
});

describe("toBerryDisplayName", () => {
  it("adds Berry only when the name doesn't end with it", () => {
    expect(toBerryDisplayName("Dewdrop")).toBe("Dewdrop Berry");
    expect(toBerryDisplayName("Dewdrop berry")).toBe("Dewdrop berry");
    expect(toBerryDisplayName("Strawberry")).toBe("Strawberry Berry");
  });
});

describe("toNewBerry", () => {
  it("labels the choices and picks the main flavors", () => {
    expect(
      toNewBerry({
        name: "Dewdrop",
        firmness: "very-soft",
        size: 32,
        growthTime: 4,
        maxHarvest: 5,
        trigger: "hp-below-half",
        effect: "Restores 20 HP.",
        flavors: { spicy: 0, dry: 20, sweet: 20, bitter: 0, sour: 5 },
        naturalGift: { type: "water", power: 70 },
      }),
    ).toEqual({
      name: "Dewdrop Berry",
      slug: "dewdrop",
      firmness: "Very soft",
      size: 32,
      growthTime: 4,
      maxHarvest: 5,
      effect: {
        trigger: "When HP falls below 50%",
        description: "Restores 20 HP.",
      },
      flavors: [
        { label: "Spicy", potency: 0 },
        { label: "Dry", potency: 20 },
        { label: "Sweet", potency: 20 },
        { label: "Bitter", potency: 0 },
        { label: "Sour", potency: 5 },
      ],
      dominantFlavors: ["Dry", "Sweet"],
      naturalGift: { type: "Water", power: 70 },
    });
  });
});
