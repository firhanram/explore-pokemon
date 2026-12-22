import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";
import { DEFAULT_BERRY_LIST_LIMIT } from "@/features/list/constants";
import type {
  BerryListPage,
  BerryListResponse,
} from "@/features/list/types/berry-list";
import {
  toBerryListItem,
  toCustomBerryListItem,
} from "@/features/list/utils/berry-list-item";
import { createBerrySearchMatcher } from "@/features/list/utils/berry-search";
import type { BerrySource } from "@/features/list/utils/berry-source";
import { getCustomBerryList } from "@/shared/api/custom-berry";

type ListRequest = { offset: number; limit: number; query: string };

/** Larger than the whole list, so one request returns every entry. */
const ALL_LIMIT = 100_000;

async function fetchOriginalBerry(
  offset: number,
  limit: number,
): Promise<BerryListResponse> {
  "use cache";
  cacheLife("days");

  const url = new URL(`${POKEAPI_BASE_URL}/berry`);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch berry list: ${response.status} ${response.statusText}`,
    );
  }
  return response.json();
}

/** pokeapi.co has no search, so a search filters the full list, which is cached once for every query. */
async function getOriginalItems({ offset, limit, query }: ListRequest) {
  if (!query) {
    const { count, results } = await fetchOriginalBerry(offset, limit);
    return { count, items: results.map(toBerryListItem) };
  }

  const { results } = await fetchOriginalBerry(0, ALL_LIMIT);
  const matchesQuery = createBerrySearchMatcher(query);
  const matches = results.filter(({ name }) => matchesQuery({ slug: name }));
  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map(toBerryListItem),
  };
}

async function getCustomItems({ offset, limit, query }: ListRequest) {
  const all = await getCustomBerryList();
  const matches = all.filter(createBerrySearchMatcher(query));
  return {
    count: matches.length,
    items: matches.slice(offset, offset + limit).map(toCustomBerryListItem),
  };
}

export async function getBerryList({
  page,
  query = "",
  source = "original",
  limit = DEFAULT_BERRY_LIST_LIMIT,
}: {
  page: number;
  query?: string;
  source?: BerrySource;
  limit?: number;
}): Promise<BerryListPage> {
  const getItems = source === "custom" ? getCustomItems : getOriginalItems;
  const { count, items } = await getItems({
    offset: (page - 1) * limit,
    limit,
    query,
  });
  return { count, items, totalPages: Math.ceil(count / limit) };
}
