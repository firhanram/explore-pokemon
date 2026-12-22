import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  deleteFavoritePokemon,
  readFavoritePokemonFile,
  saveFavoritePokemon,
} from "@/shared/api/favorite-pokemon-file";
import type { FavoritePokemon } from "@/shared/types/favorite-pokemon";

const favorite = (slug: string): FavoritePokemon => ({
  key: `custom-${slug}`,
  name: slug,
  label: "Custom",
  artworkUrl: null,
  href: `/pokemon/custom/${slug}`,
  addedAt: "2026-12-22T00:00:00.000Z",
});

let directory: string;
let filePath: string;

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "favorite-pokemon-"));
  filePath = path.join(directory, "nested", "favorite-pokemons.json");
  process.env.FAVORITE_POKEMON_FILE = filePath;
});

afterEach(async () => {
  delete process.env.FAVORITE_POKEMON_FILE;
  await rm(directory, { recursive: true, force: true });
});

describe("favorite Pokémon file", () => {
  it("reads a missing file as no favorites", async () => {
    await expect(readFavoritePokemonFile()).resolves.toEqual([]);
  });

  it("creates the file and ignores a Pokémon that is already a favorite", async () => {
    await saveFavoritePokemon(favorite("mossling"));
    await saveFavoritePokemon(favorite("emberkit"));
    await saveFavoritePokemon(favorite("mossling"));

    expect(JSON.parse(await readFile(filePath, "utf8"))).toEqual([
      favorite("mossling"),
      favorite("emberkit"),
    ]);
  });

  it("removes only the given Pokémon", async () => {
    await saveFavoritePokemon(favorite("mossling"));
    await saveFavoritePokemon(favorite("emberkit"));

    await deleteFavoritePokemon("custom-mossling");
    await deleteFavoritePokemon("custom-unknown");

    await expect(readFavoritePokemonFile()).resolves.toEqual([
      favorite("emberkit"),
    ]);
  });

  it("keeps every change when updates overlap", async () => {
    await saveFavoritePokemon(favorite("a"));
    await Promise.all([
      saveFavoritePokemon(favorite("b")),
      deleteFavoritePokemon("custom-a"),
      saveFavoritePokemon(favorite("c")),
    ]);

    await expect(readFavoritePokemonFile()).resolves.toEqual([
      favorite("b"),
      favorite("c"),
    ]);
  });

  it("throws on a malformed file and leaves it untouched", async () => {
    await saveFavoritePokemon(favorite("mossling"));
    await writeFile(filePath, '{"not": "a list"}');

    await expect(saveFavoritePokemon(favorite("emberkit"))).rejects.toThrow();
    await expect(readFile(filePath, "utf8")).resolves.toBe('{"not": "a list"}');
  });
});
