import { cacheTag } from "next/cache";
import { readCustomBerryFile } from "@/shared/api/custom-berry-file";

/** Expire it with `updateTag` after every write so the list and detail pages read the new entry. */
export const CUSTOM_BERRY_TAG = "custom-berries";

/** Newest first. */
export async function getCustomBerryList() {
  "use cache";
  cacheTag(CUSTOM_BERRY_TAG);

  const all = await readCustomBerryFile();
  return [...all].reverse();
}

export async function getCustomBerry(slug: string) {
  const all = await getCustomBerryList();
  return all.find((berry) => berry.slug === slug) ?? null;
}

export async function isCustomBerrySlugTaken(slug: string) {
  return (await getCustomBerry(slug)) !== null;
}
