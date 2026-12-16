import { describe, expect, it } from "vitest";
import { toFormValidationError } from "@/features/add/utils/add-pokemon-form";
import { addPokemonSchema } from "@/features/add/utils/add-pokemon-schema";

const valid = {
  name: "Mossling",
  types: ["grass", "fairy"],
  abilities: [
    { name: "Moss Coat", isHidden: false },
    { name: "Rain Dish", isHidden: true },
  ],
  stats: {
    hp: 55,
    attack: 40,
    defense: 60,
    specialAttack: 70,
    specialDefense: 75,
    speed: 35,
  },
};

function issuesFor(input: unknown) {
  const result = addPokemonSchema.safeParse(input);
  return result.success
    ? {}
    : toFormValidationError(result.error.issues).fields;
}

describe("addPokemonSchema", () => {
  it("accepts a complete Pokémon and trims names", () => {
    const result = addPokemonSchema.parse({
      ...valid,
      name: "  Mossling ",
      abilities: [{ name: " Moss Coat ", isHidden: false }],
    });
    expect(result.name).toBe("Mossling");
    expect(result.abilities[0]?.name).toBe("Moss Coat");
  });

  it.each(["Mr. Sprout", "Type: Leaf", "Farfetch'd Jr", "Flabébé-2"])(
    "accepts the name %j",
    (name) => {
      expect(issuesFor({ ...valid, name })).toEqual({});
    },
  );

  it.each([
    ["", "Enter a name."],
    ["   ", "Enter a name."],
    ["a".repeat(25), "Use 24 characters or fewer."],
    [
      "Sprout!",
      "Use letters, numbers, spaces, hyphens, apostrophes, periods or colons.",
    ],
    ["123", "Include at least one letter."],
  ])("rejects the name %j", (name, message) => {
    expect(issuesFor({ ...valid, name }).name).toBe(message);
  });

  it.each([
    [[], "Pick at least one type."],
    [["grass", "fairy", "fire"], "Pick up to 2 types."],
    [["grass", "grass"], "Pick each type once."],
  ])("rejects the types %j", (types, message) => {
    expect(issuesFor({ ...valid, types }).types).toBe(message);
  });

  it("rejects a type that isn't in the list", () => {
    expect(issuesFor({ ...valid, types: ["cosmic"] })).toEqual({
      "types[0]": "Pick types from the list.",
    });
  });

  it("needs one to three abilities", () => {
    expect(issuesFor({ ...valid, abilities: [] }).abilities).toBe(
      "Add at least one ability.",
    );
    const four = ["A", "B", "C", "D"].map((name) => ({
      name,
      isHidden: false,
    }));
    expect(issuesFor({ ...valid, abilities: four }).abilities).toBe(
      "Add up to 3 abilities.",
    );
  });

  it("flags an empty or repeated ability on that row", () => {
    expect(
      issuesFor({
        ...valid,
        abilities: [
          { name: "Moss Coat", isHidden: false },
          { name: "", isHidden: false },
          { name: "moss coat", isHidden: true },
        ],
      }),
    ).toEqual({
      "abilities[1].name": "Enter an ability name.",
      "abilities[2].name": "Each ability needs a different name.",
    });
  });

  it.each([null, 0, 256, 1.5, Number.NaN])("rejects the stat %j", (hp) => {
    expect(issuesFor({ ...valid, stats: { ...valid.stats, hp } })).toEqual({
      "stats.hp": "Enter a whole number from 1 to 255.",
    });
  });

  it("accepts stats at both ends of the range", () => {
    expect(
      issuesFor({ ...valid, stats: { ...valid.stats, hp: 1, speed: 255 } }),
    ).toEqual({});
  });
});
