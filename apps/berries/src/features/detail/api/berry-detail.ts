import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import type {
  BerryDetail,
  BerryResponse,
  ItemResponse,
} from "@/features/detail/types/berry-detail";
import {
  getHeldEffect,
  toBerryDetail,
} from "@/features/detail/utils/berry-detail";

async function fetchBerry(name: string) {
  const response = await fetch(
    `${POKEAPI_BASE_URL}/berry/${encodeURIComponent(name)}/`,
  );
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(
      `Failed to fetch berry "${name}": ${response.status} ${response.statusText}`,
    );
  }
  return (await response.json()) as BerryResponse;
}

/** Throws instead of returning `null` on failure, so a failed request isn't cached. */
async function fetchItem(url: string) {
  "use cache";
  cacheLife("weeks");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch item: ${response.status}`);
  }
  return (await response.json()) as ItemResponse;
}

/** A missing effect shouldn't fail the whole page, so errors become `null`. */
async function fetchHeldEffect(url: string) {
  try {
    return getHeldEffect(await fetchItem(url));
  } catch {
    return null;
  }
}

async function fetchBerryDetail(name: string): Promise<BerryDetail | null> {
  "use cache";
  cacheLife("days");

  const berry = await fetchBerry(name);
  if (!berry) {
    return null;
  }
  return toBerryDetail(berry, await fetchHeldEffect(berry.item.url));
}

/** Not found is `null`, not an error, so the page can show the not-found state. */
export function getBerryDetail(name: string) {
  return fetchBerryDetail(name.toLowerCase());
}
