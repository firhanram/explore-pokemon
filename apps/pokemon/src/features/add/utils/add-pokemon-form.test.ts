import { describe, expect, it } from "vitest";
import {
  canPickType,
  sumStats,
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
