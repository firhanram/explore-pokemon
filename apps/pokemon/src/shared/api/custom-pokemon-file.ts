import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import type { CustomPokemon } from "@/shared/types/custom-pokemon";

const customPokemonSchema = z.array(
  z.object({
    slug: z.string().min(1),
    name: z.string().min(1),
    types: z.array(z.string()),
    abilities: z.array(z.object({ name: z.string(), isHidden: z.boolean() })),
    stats: z.array(z.object({ label: z.string(), value: z.number() })),
    createdAt: z.string(),
  }),
);

export class CustomPokemonExistsError extends Error {
  constructor(slug: string) {
    super(`A custom Pokémon with the slug "${slug}" already exists.`);
  }
}

/** Runtime data, not a build input, so file calls opt out of output tracing. */
function getFilePath() {
  return (
    process.env.CUSTOM_POKEMON_FILE ??
    path.join(process.cwd(), "data", "custom-pokemon.json")
  );
}

/** A missing file is an empty library; a malformed one throws rather than being overwritten. */
export async function readCustomPokemonFile(): Promise<CustomPokemon[]> {
  let text: string;
  try {
    text = await readFile(/*turbopackIgnore: true*/ getFilePath(), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
  return customPokemonSchema.parse(JSON.parse(text));
}

let pendingWrite: Promise<unknown> = Promise.resolve();

/**
 * Writes run one at a time so two saves can't both read the old list and drop
 * each other's entry, and go through a temp file so a crash never leaves half
 * a JSON file behind.
 */
export function saveCustomPokemon(pokemon: CustomPokemon) {
  const write = pendingWrite.then(async () => {
    const all = await readCustomPokemonFile();
    if (all.some(({ slug }) => slug === pokemon.slug)) {
      throw new CustomPokemonExistsError(pokemon.slug);
    }
    const filePath = getFilePath();
    const tempPath = `${filePath}.${process.pid}.tmp`;
    await mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), {
      recursive: true,
    });
    await writeFile(
      /*turbopackIgnore: true*/ tempPath,
      `${JSON.stringify([...all, pokemon], null, 2)}\n`,
    );
    await rename(/*turbopackIgnore: true*/ tempPath, filePath);
  });
  pendingWrite = write.catch(() => undefined);
  return write;
}
