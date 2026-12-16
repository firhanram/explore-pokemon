import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import { DEFAULT_BERRY_LIST_LIMIT } from "@/features/list/constants";
import type {
  BerryListPage,
  BerryListResponse,
} from "@/features/list/types/berry-list";
import { toBerryListItem } from "@/features/list/utils/berry-list-item";
import { createBerrySearchMatcher } from "@/features/list/utils/berry-search";

/** Larger than every berry there is, so one request returns them all. */
const ALL_BERRIES_LIMIT = 10_000;

/** PokeAPI has no search endpoint, so every name is fetched once and filtered here. */
async function getAllBerries() {
  "use cache";
  cacheLife("days");

  const url = new URL(`${POKEAPI_BASE_URL}/berry/`);
  url.searchParams.set("limit", String(ALL_BERRIES_LIMIT));

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch berry list: ${response.status} ${response.statusText}`,
    );
  }
  const { results }: BerryListResponse = await response.json();
  return results;
}

export async function getBerryList({
  page,
  query = "",
  limit = DEFAULT_BERRY_LIST_LIMIT,
}: {
  page: number;
  query?: string;
  limit?: number;
}): Promise<BerryListPage> {
  "use cache";
  cacheLife("days");

  const all = await getAllBerries();
  const matches = query ? all.filter(createBerrySearchMatcher(query)) : all;
  const offset = (page - 1) * limit;

  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map(toBerryListItem),
    totalPages: Math.ceil(matches.length / limit),
  };
}
