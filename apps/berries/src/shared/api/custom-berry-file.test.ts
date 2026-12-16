import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  CustomBerryExistsError,
  readCustomBerryFile,
  saveCustomBerry,
} from "@/shared/api/custom-berry-file";
import type { CustomBerry } from "@/shared/types/custom-berry";

const berry = (slug: string, name = slug): CustomBerry => ({
  slug,
  name,
  firmness: "Soft",
  size: 32,
  growthTime: 4,
  maxHarvest: 5,
  effect: { trigger: "When HP falls below 50%", description: "Heals." },
  flavors: [{ label: "Sweet", potency: 20 }],
  naturalGift: { type: "Water", power: 70 },
  createdAt: "2026-12-16T00:00:00.000Z",
});

let directory: string;
let filePath: string;

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "custom-berries-"));
  filePath = path.join(directory, "nested", "custom-berry.json");
  process.env.CUSTOM_BERRY_FILE = filePath;
});

afterEach(async () => {
  delete process.env.CUSTOM_BERRY_FILE;
  await rm(directory, { recursive: true, force: true });
});

describe("custom berry file", () => {
  it("reads a missing file as an empty library", async () => {
    await expect(readCustomBerryFile()).resolves.toEqual([]);
  });

  it("creates the file and appends entries in order", async () => {
    await saveCustomBerry(berry("dewdrop", "Dewdrop Berry"));
    await saveCustomBerry(berry("frostnip", "Frostnip Berry"));

    await expect(readCustomBerryFile()).resolves.toEqual([
      berry("dewdrop", "Dewdrop Berry"),
      berry("frostnip", "Frostnip Berry"),
    ]);
    expect(JSON.parse(await readFile(filePath, "utf8"))).toHaveLength(2);
  });

  it("keeps every entry when saves overlap", async () => {
    await Promise.all(
      ["a", "b", "c", "d"].map((slug) => saveCustomBerry(berry(slug))),
    );

    const slugs = (await readCustomBerryFile()).map(({ slug }) => slug);
    expect(slugs.sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("refuses a slug that is already saved, and keeps saving after", async () => {
    await saveCustomBerry(berry("dewdrop"));

    await expect(saveCustomBerry(berry("dewdrop"))).rejects.toBeInstanceOf(
      CustomBerryExistsError,
    );
    await saveCustomBerry(berry("frostnip"));
    await expect(readCustomBerryFile()).resolves.toHaveLength(2);
  });

  it("throws on a malformed file instead of treating it as empty", async () => {
    await saveCustomBerry(berry("dewdrop"));
    await writeFile(filePath, '{"not": "a list"}');

    await expect(readCustomBerryFile()).rejects.toThrow();
  });
});
