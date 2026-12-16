import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import type { CustomBerry } from "@/shared/types/custom-berry";

const customBerrySchema = z.array(
  z.object({
    slug: z.string().min(1),
    name: z.string().min(1),
    firmness: z.string(),
    size: z.number(),
    growthTime: z.number(),
    maxHarvest: z.number(),
    effect: z.object({ trigger: z.string(), description: z.string() }),
    flavors: z.array(z.object({ label: z.string(), potency: z.number() })),
    naturalGift: z.object({ type: z.string(), power: z.number() }),
    createdAt: z.string(),
  }),
);

export class CustomBerryExistsError extends Error {
  constructor(slug: string) {
    super(`A custom berry with the slug "${slug}" already exists.`);
  }
}

/** Runtime data, not a build input, so file calls opt out of output tracing. */
function getFilePath() {
  return (
    process.env.CUSTOM_BERRY_FILE ??
    path.join(process.cwd(), "data", "custom-berries.json")
  );
}

/** A missing file is an empty library; a malformed one throws rather than being overwritten. */
export async function readCustomBerryFile(): Promise<CustomBerry[]> {
  let text: string;
  try {
    text = await readFile(/*turbopackIgnore: true*/ getFilePath(), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
  return customBerrySchema.parse(JSON.parse(text));
}

let pendingWrite: Promise<unknown> = Promise.resolve();

/**
 * Writes run one at a time so two saves can't both read the old list and drop
 * each other's entry, and go through a temp file so a crash never leaves half
 * a JSON file behind.
 */
export function saveCustomBerry(berry: CustomBerry) {
  const write = pendingWrite.then(async () => {
    const all = await readCustomBerryFile();
    if (all.some(({ slug }) => slug === berry.slug)) {
      throw new CustomBerryExistsError(berry.slug);
    }
    const filePath = getFilePath();
    const tempPath = `${filePath}.${process.pid}.tmp`;
    await mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), {
      recursive: true,
    });
    await writeFile(
      /*turbopackIgnore: true*/ tempPath,
      `${JSON.stringify([...all, berry], null, 2)}\n`,
    );
    await rename(/*turbopackIgnore: true*/ tempPath, filePath);
  });
  pendingWrite = write.catch(() => undefined);
  return write;
}
