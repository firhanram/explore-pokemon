import { beforeEach, describe, expect, it, vi } from "vitest";
import { addPokemon } from "@/features/add/actions/add-pokemon";
import { isPokemonNameTaken } from "@/features/add/api/pokemon-name";
import { initialAddPokemonState } from "@/features/add/utils/add-pokemon-form";
import { isCustomPokemonSlugTaken } from "@/shared/api/custom-pokemon";
import { saveCustomPokemon } from "@/shared/api/custom-pokemon-file";

vi.mock("next/cache", () => ({ updateTag: vi.fn() }));
vi.mock("@/features/add/api/pokemon-name", () => ({
  isPokemonNameTaken: vi.fn(),
}));
vi.mock("@/shared/api/custom-pokemon", () => ({
  CUSTOM_POKEMON_TAG: "custom-pokemon",
  isCustomPokemonSlugTaken: vi.fn(),
}));
vi.mock("@/shared/api/custom-pokemon-file", () => ({
  saveCustomPokemon: vi.fn(),
}));

const nameTaken = vi.mocked(isPokemonNameTaken);
const customSlugTaken = vi.mocked(isCustomPokemonSlugTaken);
const save = vi.mocked(saveCustomPokemon);

const stats = {
  "stats.hp": "55",
  "stats.attack": "40",
  "stats.defense": "60",
  "stats.specialAttack": "70",
  "stats.specialDefense": "75",
  "stats.speed": "35",
};

/** Built the way the browser posts the form: unchecked boxes are left out. */
function toFormData(entries: [string, string][]) {
  const formData = new FormData();
  for (const [key, value] of entries) {
    formData.append(key, value);
  }
  return formData;
}

const validEntries: [string, string][] = [
  ["name", "Mossling"],
  ["types", "grass"],
  ["types", "fairy"],
  ["abilities[0].name", "Moss Coat"],
  ["abilities[1].name", "Rain Dish"],
  ["abilities[1].isHidden", "on"],
  ...Object.entries(stats),
];

describe("addPokemon", () => {
  beforeEach(() => {
    nameTaken.mockReset().mockResolvedValue(false);
    customSlugTaken.mockReset().mockResolvedValue(false);
    save.mockReset().mockResolvedValue(undefined);
  });

  it("saves the new Pokémon to the library and expires the cached list", async () => {
    const { updateTag } = await import("next/cache");

    await addPokemon(initialAddPokemonState, toFormData(validEntries));

    expect(save).toHaveBeenCalledWith({
      slug: "mossling",
      name: "Mossling",
      types: ["Grass", "Fairy"],
      abilities: [
        { name: "Moss Coat", isHidden: false },
        { name: "Rain Dish", isHidden: true },
      ],
      stats: expect.arrayContaining([{ label: "HP", value: 55 }]),
      createdAt: expect.any(String),
    });
    expect(updateTag).toHaveBeenCalledWith("custom-pokemon");
  });

  it("rejects a name already in the library without asking the Pokédex", async () => {
    customSlugTaken.mockResolvedValue(true);

    const state = await addPokemon(
      initialAddPokemonState,
      toFormData(validEntries),
    );

    expect(nameTaken).not.toHaveBeenCalled();
    expect(save).not.toHaveBeenCalled();
    expect(state).toMatchObject({
      status: "invalid",
      formState: {
        errorMap: {
          onServer: {
            fields: { name: "Mossling is already in your library." },
          },
        },
      },
    });
  });

  it("decodes the FormData and returns the new Pokémon when every check passes", async () => {
    const state = await addPokemon(
      initialAddPokemonState,
      toFormData(validEntries),
    );

    expect(nameTaken).toHaveBeenCalledWith("mossling");
    expect(state).toMatchObject({
      status: "added",
      pokemon: {
        name: "Mossling",
        types: ["Grass", "Fairy"],
        abilities: [
          { name: "Moss Coat", isHidden: false },
          { name: "Rain Dish", isHidden: true },
        ],
        totalStats: 335,
      },
    });
  });

  it("returns field errors and the submitted values when the input is invalid", async () => {
    const state = await addPokemon(
      initialAddPokemonState,
      toFormData([
        ["name", ""],
        ["abilities[0].name", "Moss Coat"],
        ...Object.entries({ ...stats, "stats.hp": "", "stats.speed": "300" }),
      ]),
    );

    expect(nameTaken).not.toHaveBeenCalled();
    expect(state.status).toBe("invalid");
    if (state.status !== "invalid") return;
    expect(state.formState.errorMap.onServer).toEqual({
      fields: {
        name: "Enter a name.",
        types: "Pick at least one type.",
        "stats.hp": "Enter a whole number from 1 to 255.",
        "stats.speed": "Enter a whole number from 1 to 255.",
      },
    });
    expect(state.formState.values).toMatchObject({
      name: "",
      types: [],
      abilities: [{ name: "Moss Coat", isHidden: false }],
      stats: { hp: null, attack: 40, speed: 300 },
    });
  });

  it("rejects a name that is already in the Pokédex", async () => {
    nameTaken.mockResolvedValue(true);

    const state = await addPokemon(
      initialAddPokemonState,
      toFormData([["name", "Pikachu"], ...validEntries.slice(1)]),
    );

    expect(state).toMatchObject({
      status: "invalid",
      formState: {
        errorMap: {
          onServer: { fields: { name: "Pikachu is already a Pokémon." } },
        },
      },
    });
  });

  it("returns a form error when the Pokédex can't be reached", async () => {
    nameTaken.mockRejectedValue(new Error("network down"));

    const state = await addPokemon(
      initialAddPokemonState,
      toFormData(validEntries),
    );

    expect(state).toMatchObject({
      status: "invalid",
      formState: {
        errorMap: {
          onServer: {
            form: "Couldn't check the name against the Pokédex. Try again.",
          },
        },
      },
    });
  });
});
