import { describe, expect, it } from "vitest";
import {
  canPickType,
  countFieldErrors,
  getFieldError,
  getSaveAlert,
  getStatPercent,
  sumStats,
  toFieldName,
  toggleType,
  toNewPokemon,
} from "@/features/add/utils/add-pokemon-form";

describe("toggleType", () => {
  it("adds a type in Pokédex order and removes it again", () => {
    expect(toggleType(["fairy"], "grass")).toEqual(["grass", "fairy"]);
    expect(toggleType(["grass", "fairy"], "grass")).toEqual(["fairy"]);
  });
});

describe("canPickType", () => {
  it("allows a third type only to unpick one already chosen", () => {
    expect(canPickType(["grass"], "fairy")).toBe(true);
    expect(canPickType(["grass", "fairy"], "fire")).toBe(false);
    expect(canPickType(["grass", "fairy"], "grass")).toBe(true);
  });
});

describe("getStatPercent", () => {
  it.each([
    [null, 0],
    [Number.NaN, 0],
    [0, 0],
    [51, 20],
    [255, 100],
    [400, 100],
  ])("maps %j to %j%%", (value, expected) => {
    expect(getStatPercent(value)).toBe(expected);
  });
});

describe("sumStats", () => {
  it("adds the stats, counting empty ones as zero", () => {
    expect(
      sumStats({
        hp: 55,
        attack: 40,
        defense: null,
        specialAttack: 70,
        specialDefense: 75,
        speed: 35,
      }),
    ).toBe(275);
  });
});

describe("toFieldName", () => {
  it.each([
    [["name"], "name"],
    [["stats", "hp"], "stats.hp"],
    [["abilities", 1, "name"], "abilities[1].name"],
    [["types", 0], "types[0]"],
  ])("names %j as %j", (path, expected) => {
    expect(toFieldName(path)).toBe(expected);
  });
});

describe("getFieldError", () => {
  const issue = { message: "Enter a name." };

  it("hides client errors until the field is touched", () => {
    expect(
      getFieldError({ isTouched: false, errors: [issue], errorMap: {} }),
    ).toBeUndefined();
    expect(
      getFieldError({ isTouched: true, errors: [issue], errorMap: {} }),
    ).toBe("Enter a name.");
  });

  it("always shows a server error", () => {
    expect(
      getFieldError({
        isTouched: false,
        errors: [],
        errorMap: { onServer: "Pikachu is already a Pokémon." },
      }),
    ).toBe("Pikachu is already a Pokémon.");
  });
});

describe("countFieldErrors", () => {
  it("counts only fields with a visible error", () => {
    expect(
      countFieldErrors({
        name: { isTouched: true, errors: ["Enter a name."], errorMap: {} },
        types: { isTouched: false, errors: ["Pick one."], errorMap: {} },
        "stats.hp": { isTouched: true, errors: [], errorMap: {} },
        "stats.speed": undefined,
      }),
    ).toBe(1);
  });
});

describe("getSaveAlert", () => {
  it("prefers a server problem over the field count", () => {
    expect(
      getSaveAlert({ formError: "Try again.", invalidFieldCount: 2 }),
    ).toEqual({ title: "Couldn't save Pokémon", description: "Try again." });
  });

  it("says how many fields need fixing", () => {
    expect(
      getSaveAlert({ formError: undefined, invalidFieldCount: 1 })?.description,
    ).toBe("Fix the 1 field below, then save again.");
    expect(
      getSaveAlert({ formError: undefined, invalidFieldCount: 2 })?.description,
    ).toBe("Fix the 2 fields below, then save again.");
  });

  it("shows nothing when the form is valid", () => {
    expect(
      getSaveAlert({ formError: undefined, invalidFieldCount: 0 }),
    ).toBeNull();
  });
});

describe("toNewPokemon", () => {
  it("formats types, labels stats and totals them", () => {
    const abilities = [{ name: "Moss Coat", isHidden: false }];
    expect(
      toNewPokemon({
        name: "Mr. Sprout",
        types: ["grass", "fairy"],
        abilities,
        stats: {
          hp: 10,
          attack: 20,
          defense: 30,
          specialAttack: 40,
          specialDefense: 50,
          speed: 60,
        },
      }),
    ).toEqual({
      name: "Mr. Sprout",
      slug: "mr-sprout",
      types: ["Grass", "Fairy"],
      abilities,
      stats: [
        { label: "HP", value: 10 },
        { label: "Attack", value: 20 },
        { label: "Defense", value: 30 },
        { label: "Sp. Atk", value: 40 },
        { label: "Sp. Def", value: 50 },
        { label: "Speed", value: 60 },
      ],
      totalStats: 210,
    });
  });
});
