import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  CustomPokemonExistsError,
  readCustomPokemonFile,
  saveCustomPokemon,
} from "@/shared/api/custom-pokemon-file";
import type { CustomPokemon } from "@/shared/types/custom-pokemon";

const pokemon = (slug: string, name = slug): CustomPokemon => ({
  slug,
  name,
  types: ["Grass"],
  abilities: [{ name: "Moss Coat", isHidden: false }],
  stats: [{ label: "HP", value: 55 }],
  createdAt: "2026-12-16T00:00:00.000Z",
});

let directory: string;
let filePath: string;

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "custom-pokemon-"));
  filePath = path.join(directory, "nested", "custom-pokemon.json");
  process.env.CUSTOM_POKEMON_FILE = filePath;
});

afterEach(async () => {
  delete process.env.CUSTOM_POKEMON_FILE;
  await rm(directory, { recursive: true, force: true });
});

describe("custom Pokémon file", () => {
  it("reads a missing file as an empty library", async () => {
    await expect(readCustomPokemonFile()).resolves.toEqual([]);
  });

  it("creates the file and appends entries in order", async () => {
    await saveCustomPokemon(pokemon("mossling", "Mossling"));
    await saveCustomPokemon(pokemon("emberkit", "Emberkit"));

    await expect(readCustomPokemonFile()).resolves.toEqual([
      pokemon("mossling", "Mossling"),
      pokemon("emberkit", "Emberkit"),
    ]);
    expect(JSON.parse(await readFile(filePath, "utf8"))).toHaveLength(2);
  });

  it("keeps every entry when saves overlap", async () => {
    await Promise.all(
      ["a", "b", "c", "d"].map((slug) => saveCustomPokemon(pokemon(slug))),
    );

    const slugs = (await readCustomPokemonFile()).map(({ slug }) => slug);
    expect(slugs.sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("refuses a slug that is already saved, and keeps saving after", async () => {
    await saveCustomPokemon(pokemon("mossling"));

    await expect(saveCustomPokemon(pokemon("mossling"))).rejects.toBeInstanceOf(
      CustomPokemonExistsError,
    );
    await saveCustomPokemon(pokemon("emberkit"));
    await expect(readCustomPokemonFile()).resolves.toHaveLength(2);
  });

  it("throws on a malformed file instead of treating it as empty", async () => {
    await saveCustomPokemon(pokemon("mossling"));
    await writeFile(filePath, '{"not": "a list"}');

    await expect(readCustomPokemonFile()).rejects.toThrow();
  });
});
