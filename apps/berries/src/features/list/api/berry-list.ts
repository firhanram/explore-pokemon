import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import { DEFAULT_BERRY_LIST_LIMIT } from "@/features/list/constants";
import type {
  BerryListPage,
  BerryListResponse,
} from "@/features/list/types/berry-list";
import {
  type BerryListItem,
  toBerryListItem,
  toCustomBerryListItem,
} from "@/features/list/utils/berry-list-item";
import { createBerrySearchMatcher } from "@/features/list/utils/berry-search";
import type { BerrySource } from "@/features/list/utils/berry-source";
import { getCustomBerryList } from "@/shared/api/custom-berry";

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

type ListEntry = {
  /** The slug, which search matches against. */
  name: string;
  toItem: () => BerryListItem;
};

/** Custom berries come first, so a new entry is on page 1 of "All" too. */
async function getListEntries(source: BerrySource): Promise<ListEntry[]> {
  const [custom, pokeapi] = await Promise.all([
    getCustomBerryList(),
    source === "custom" ? [] : getAllBerries(),
  ]);
  return [
    ...custom.map((berry) => ({
      name: berry.slug,
      toItem: () => toCustomBerryListItem(berry),
    })),
    ...pokeapi.map((resource) => ({
      name: resource.name,
      toItem: () => toBerryListItem(resource),
    })),
  ];
}

export async function getBerryList({
  page,
  query = "",
  source = "all",
  limit = DEFAULT_BERRY_LIST_LIMIT,
}: {
  page: number;
  query?: string;
  source?: BerrySource;
  limit?: number;
}): Promise<BerryListPage> {
  const all = await getListEntries(source);
  const matches = query ? all.filter(createBerrySearchMatcher(query)) : all;
  const offset = (page - 1) * limit;

  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map((entry) => entry.toItem()),
    totalPages: Math.ceil(matches.length / limit),
  };
}
