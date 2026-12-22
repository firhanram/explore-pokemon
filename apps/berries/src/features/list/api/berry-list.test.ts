import { beforeEach, describe, expect, it, vi } from "vitest";
import { getBerryList } from "@/features/list/api/berry-list";
import { getCustomBerryList } from "@/shared/api/custom-berry";
import type { CustomBerry } from "@/shared/types/custom-berry";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));
vi.mock("@/shared/api/custom-berry", () => ({ getCustomBerryList: vi.fn() }));

const customList = vi.mocked(getCustomBerryList);
const fetchMock = vi.fn<typeof fetch>();

function customBerry(slug: string, name: string): CustomBerry {
  return {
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
  };
}

function respondWith(count: number, names: string[]) {
  fetchMock.mockResolvedValue(
    Response.json({
      count,
      next: null,
      previous: null,
      results: names.map((name, index) => ({
        name,
        url: `https://pokeapi.co/api/v2/berry/${index + 1}/`,
      })),
    }),
  );
}

function requestedUrl() {
  expect(fetchMock).toHaveBeenCalledOnce();
  return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  customList.mockReset().mockResolvedValue([]);
});

describe("getBerryList with the original source", () => {
  it("asks the endpoint for one page with limit and offset", async () => {
    respondWith(68, ["cheri"]);

    const list = await getBerryList({ page: 3 });

    const url = requestedUrl();
    expect(url.pathname).toBe("/api/v2/berry");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      limit: "15",
      offset: "30",
    });
    expect(list).toMatchObject({ count: 68, totalPages: 5 });
    expect(list.items.map(({ key }) => key)).toEqual(["pokeapi-1"]);
  });

  it("filters the full list by name when searching", async () => {
    respondWith(2, ["oran", "cheri"]);

    const list = await getBerryList({ page: 1, query: "Cheri Berry" });

    const { searchParams } = requestedUrl();
    expect(searchParams.has("q")).toBe(false);
    expect(Number(searchParams.get("limit"))).toBeGreaterThan(10_000);
    expect(searchParams.get("offset")).toBe("0");
    expect(list).toMatchObject({ count: 1, totalPages: 1 });
    expect(list.items.map(({ key }) => key)).toEqual(["pokeapi-2"]);
  });

  it("splits the search matches into pages", async () => {
    respondWith(4, ["aa", "zz", "ab", "ac"]);

    const list = await getBerryList({ page: 2, limit: 2, query: "a" });

    expect(list).toMatchObject({ count: 3, totalPages: 2 });
    expect(list.items.map(({ key }) => key)).toEqual(["pokeapi-4"]);
  });

  it("is empty when no name matches", async () => {
    respondWith(1, ["oran"]);

    expect(await getBerryList({ page: 1, query: "zzz" })).toEqual({
      count: 0,
      items: [],
      totalPages: 0,
    });
  });

  it("leaves custom entries out", async () => {
    customList.mockResolvedValue([customBerry("dewdrop", "Dewdrop")]);
    respondWith(1, ["cheri"]);

    const { items } = await getBerryList({ page: 1 });

    expect(items.map(({ key }) => key)).toEqual(["pokeapi-1"]);
    expect(customList).not.toHaveBeenCalled();
  });

  it("throws when the endpoint fails", async () => {
    fetchMock.mockResolvedValue(
      new Response(null, { status: 503, statusText: "Unavailable" }),
    );

    await expect(getBerryList({ page: 1 })).rejects.toThrow(
      "Failed to fetch berry list: 503 Unavailable",
    );
  });
});

describe("getBerryList with the custom source", () => {
  it("filters by name without calling the endpoint", async () => {
    customList.mockResolvedValue([
      customBerry("dewdrop", "Dewdrop"),
      customBerry("mossling", "Mossling"),
    ]);

    const list = await getBerryList({
      page: 1,
      query: "MOSS",
      source: "custom",
    });

    expect(list).toMatchObject({ count: 1, totalPages: 1 });
    expect(list.items.map(({ key }) => key)).toEqual(["custom-mossling"]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("splits the matches into pages", async () => {
    customList.mockResolvedValue(
      ["a", "b", "c"].map((slug) => customBerry(slug, slug)),
    );

    const list = await getBerryList({ page: 2, limit: 2, source: "custom" });

    expect(list).toMatchObject({ count: 3, totalPages: 2 });
    expect(list.items.map(({ key }) => key)).toEqual(["custom-c"]);
  });

  it("is empty when nothing has been added", async () => {
    expect(await getBerryList({ page: 1, source: "custom" })).toEqual({
      count: 0,
      items: [],
      totalPages: 0,
    });
  });
});
