import { toFormValidationError } from "@repo/form/form-errors";
import { describe, expect, it } from "vitest";
import { addBerrySchema } from "@/features/add/utils/add-berry-schema";

const valid = {
  name: "Dewdrop Berry",
  firmness: "soft",
  size: 32,
  growthTime: 4,
  maxHarvest: 5,
  trigger: "hp-below-half",
  effect: "Restores 20 HP and cures sleep.",
  flavors: { spicy: 0, dry: 10, sweet: 20, bitter: 0, sour: 5 },
  naturalGift: { type: "water", power: 70 },
};

function issuesFor(input: unknown) {
  const result = addBerrySchema.safeParse(input);
  return result.success
    ? {}
    : toFormValidationError(result.error.issues).fields;
}

describe("addBerrySchema", () => {
  it("accepts a complete berry and trims text", () => {
    const result = addBerrySchema.parse({
      ...valid,
      name: "  Dewdrop ",
      effect: " Cures sleep. ",
    });
    expect(result.name).toBe("Dewdrop");
    expect(result.effect).toBe("Cures sleep.");
  });

  it.each(["Dewdrop", "Sun-kissed", "Fée Berry", "O'Leary"])(
    "accepts the name %j",
    (name) => {
      expect(issuesFor({ ...valid, name })).toEqual({});
    },
  );

  it.each([
    ["", "Enter a name."],
    ["   ", "Enter a name."],
    ["a".repeat(25), "Use 24 characters or fewer."],
    ["Dew2", "Use letters, spaces, hyphens or apostrophes."],
    ["--", "Include at least one letter."],
    ["Berry", "Add a name before “Berry”."],
  ])("rejects the name %j", (name, message) => {
    expect(issuesFor({ ...valid, name }).name).toBe(message);
  });

  it("needs a firmness, trigger and type from the lists", () => {
    expect(
      issuesFor({
        ...valid,
        firmness: "",
        trigger: "on-sunday",
        naturalGift: { ...valid.naturalGift, type: "cosmic" },
      }),
    ).toEqual({
      firmness: "Pick a firmness.",
      trigger: "Pick a trigger.",
      "naturalGift.type": "Pick a type.",
    });
  });

  it.each([
    ["", "Describe what the berry does."],
    ["a".repeat(161), "Use 160 characters or fewer."],
  ])("rejects the effect %j", (effect, message) => {
    expect(issuesFor({ ...valid, effect }).effect).toBe(message);
  });

  it.each([
    ["size", 0, "Use 1 to 500."],
    ["size", 501, "Use 1 to 500."],
    ["size", null, "Use 1 to 500."],
    ["growthTime", 25, "Use 1 to 24."],
    ["maxHarvest", 2.5, "Use 1 to 50."],
  ])("rejects %s %j", (field, value, message) => {
    expect(issuesFor({ ...valid, [field]: value })).toEqual({
      [field]: message,
    });
  });

  it("rejects potencies outside 0 to 40 and an out-of-range power", () => {
    expect(
      issuesFor({
        ...valid,
        flavors: { ...valid.flavors, spicy: -1, sour: 41 },
        naturalGift: { ...valid.naturalGift, power: 0 },
      }),
    ).toEqual({
      "flavors.spicy": "Use 0 to 40.",
      "flavors.sour": "Use 0 to 40.",
      "naturalGift.power": "Use 1 to 100.",
    });
  });

  it("accepts numbers at both ends of each range", () => {
    expect(
      issuesFor({
        ...valid,
        size: 500,
        growthTime: 1,
        maxHarvest: 50,
        flavors: { spicy: 0, dry: 40, sweet: 0, bitter: 0, sour: 0 },
        naturalGift: { ...valid.naturalGift, power: 100 },
      }),
    ).toEqual({});
  });
});
