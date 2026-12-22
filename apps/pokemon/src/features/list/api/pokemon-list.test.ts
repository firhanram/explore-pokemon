import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPokemonList } from "@/features/list/api/pokemon-list";
import { getCustomPokemonList } from "@/shared/api/custom-pokemon";
import type { CustomPokemon } from "@/shared/types/custom-pokemon";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));
vi.mock("@/shared/api/custom-pokemon", () => ({
  getCustomPokemonList: vi.fn(),
}));

const customList = vi.mocked(getCustomPokemonList);
const fetchMock = vi.fn<typeof fetch>();

function customPokemon(slug: string, name: string): CustomPokemon {
  return {
    slug,
    name,
    types: ["Grass"],
    abilities: [{ name: "Moss Coat", isHidden: false }],
    stats: [{ label: "HP", value: 55 }],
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
        url: `https://pokeapi.co/api/v2/pokemon/${index + 1}/`,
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

describe("getPokemonList with the original source", () => {
  it("asks the endpoint for one page with limit and offset", async () => {
    respondWith(68, ["bulbasaur"]);

    const list = await getPokemonList({ page: 3 });

    const url = requestedUrl();
    expect(url.pathname).toBe("/api/v2/pokemon");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      limit: "15",
      offset: "30",
    });
    expect(list).toMatchObject({ count: 68, totalPages: 5 });
    expect(list.items.map(({ key }) => key)).toEqual(["pokeapi-1"]);
  });

  it("filters the full list by name when searching", async () => {
    respondWith(2, ["bulbasaur", "mr-mime"]);

    const list = await getPokemonList({ page: 1, query: "Mr. Mime" });

    const { searchParams } = requestedUrl();
    expect(searchParams.has("q")).toBe(false);
    expect(Number(searchParams.get("limit"))).toBeGreaterThan(10_000);
    expect(searchParams.get("offset")).toBe("0");
    expect(list).toMatchObject({ count: 1, totalPages: 1 });
    expect(list.items.map(({ key }) => key)).toEqual(["pokeapi-2"]);
  });

  it("splits the search matches into pages", async () => {
    respondWith(4, ["aa", "zz", "ab", "ac"]);

    const list = await getPokemonList({ page: 2, limit: 2, query: "a" });

    expect(list).toMatchObject({ count: 3, totalPages: 2 });
    expect(list.items.map(({ key }) => key)).toEqual(["pokeapi-4"]);
  });

  it("is empty when no name matches", async () => {
    respondWith(1, ["bulbasaur"]);

    expect(await getPokemonList({ page: 1, query: "zzz" })).toEqual({
      count: 0,
      items: [],
      totalPages: 0,
    });
  });

  it("leaves custom entries out", async () => {
    customList.mockResolvedValue([customPokemon("dewdrop", "Dewdrop")]);
    respondWith(1, ["bulbasaur"]);

    const { items } = await getPokemonList({ page: 1 });

    expect(items.map(({ key }) => key)).toEqual(["pokeapi-1"]);
    expect(customList).not.toHaveBeenCalled();
  });

  it("throws when the endpoint fails", async () => {
    fetchMock.mockResolvedValue(
      new Response(null, { status: 503, statusText: "Unavailable" }),
    );

    await expect(getPokemonList({ page: 1 })).rejects.toThrow(
      "Failed to fetch Pokémon list: 503 Unavailable",
    );
  });
});

describe("getPokemonList with the custom source", () => {
  it("filters by name without calling the endpoint", async () => {
    customList.mockResolvedValue([
      customPokemon("dewdrop", "Dewdrop"),
      customPokemon("mossling", "Mossling"),
    ]);

    const list = await getPokemonList({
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
      ["a", "b", "c"].map((slug) => customPokemon(slug, slug)),
    );

    const list = await getPokemonList({ page: 2, limit: 2, source: "custom" });

    expect(list).toMatchObject({ count: 3, totalPages: 2 });
    expect(list.items.map(({ key }) => key)).toEqual(["custom-c"]);
  });

  it("is empty when nothing has been added", async () => {
    expect(await getPokemonList({ page: 1, source: "custom" })).toEqual({
      count: 0,
      items: [],
      totalPages: 0,
    });
  });
});
