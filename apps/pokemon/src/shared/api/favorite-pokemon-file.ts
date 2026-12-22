import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { FavoritePokemon } from "@/shared/types/favorite-pokemon";
import { favoritePokemonListSchema } from "@/shared/utils/favorite-pokemon-schema";

function getFilePath() {
  return (
    process.env.FAVORITE_POKEMON_FILE ??
    path.join(process.cwd(), "data", "favorite-pokemons.json")
  );
}

export async function readFavoritePokemonFile(): Promise<FavoritePokemon[]> {
  let text: string;
  try {
    text = await readFile(/*turbopackIgnore: true*/ getFilePath(), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
  return favoritePokemonListSchema.parse(JSON.parse(text));
}

let pendingWrite: Promise<unknown> = Promise.resolve();

function updateFavoritePokemonFile(
  update: (all: FavoritePokemon[]) => FavoritePokemon[],
) {
  const write = pendingWrite.then(async () => {
    const all = await readFavoritePokemonFile();
    const updated = update(all);
    if (updated.length === all.length) {
      return;
    }
    const filePath = getFilePath();
    const tempPath = `${filePath}.${process.pid}.tmp`;
    await mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), {
      recursive: true,
    });
    await writeFile(
      /*turbopackIgnore: true*/ tempPath,
      `${JSON.stringify(updated, null, 2)}\n`,
    );
    await rename(/*turbopackIgnore: true*/ tempPath, filePath);
  });
  pendingWrite = write.catch(() => undefined);
  return write;
}

export function saveFavoritePokemon(pokemon: FavoritePokemon) {
  return updateFavoritePokemonFile((all) =>
    all.some(({ key }) => key === pokemon.key) ? all : [...all, pokemon],
  );
}

export function deleteFavoritePokemon(key: string) {
  return updateFavoritePokemonFile((all) =>
    all.filter((pokemon) => pokemon.key !== key),
  );
}
