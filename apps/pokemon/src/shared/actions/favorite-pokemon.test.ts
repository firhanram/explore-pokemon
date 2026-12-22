import { updateTag } from "next/cache";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { addFavoritePokemon } from "@/shared/actions/add-favorite-pokemon";
import { removeFavoritePokemon } from "@/shared/actions/remove-favorite-pokemon";
import {
  deleteFavoritePokemon,
  saveFavoritePokemon,
} from "@/shared/api/favorite-pokemon-file";
import { getPokemonArtworkUrl } from "@/shared/utils/pokemon";

vi.mock("next/cache", () => ({ updateTag: vi.fn(), cacheTag: vi.fn() }));
vi.mock("@/shared/api/favorite-pokemon-file", () => ({
  saveFavoritePokemon: vi.fn(),
  deleteFavoritePokemon: vi.fn(),
}));

const pikachu = {
  key: "pokeapi-25",
  name: "Pikachu",
  label: "#0025",
  artworkUrl: getPokemonArtworkUrl(25),
  href: "/pokemon/pikachu",
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

describe("addFavoritePokemon", () => {
  it("saves the Pokémon and expires the cached favorites", async () => {
    await expect(addFavoritePokemon(pikachu)).resolves.toEqual({
      status: "success",
    });
    expect(saveFavoritePokemon).toHaveBeenCalledWith({
      ...pikachu,
      addedAt: expect.any(String),
    });
    expect(updateTag).toHaveBeenCalledWith("favorite-pokemon");
  });

  it.each([
    { href: "https://example.com" },
    { artworkUrl: "https://example.com/25.png" },
  ])("rejects a link or image from outside the app: %o", async (override) => {
    await expect(
      addFavoritePokemon({ ...pikachu, ...override }),
    ).resolves.toMatchObject({ status: "error" });
    expect(saveFavoritePokemon).not.toHaveBeenCalled();
  });
});

describe("removeFavoritePokemon", () => {
  it("removes the Pokémon and expires the cached favorites", async () => {
    await expect(removeFavoritePokemon("pokeapi-25")).resolves.toEqual({
      status: "success",
    });
    expect(deleteFavoritePokemon).toHaveBeenCalledWith("pokeapi-25");
    expect(updateTag).toHaveBeenCalledWith("favorite-pokemon");
  });

  it("returns an error when the file can't be written", async () => {
    vi.mocked(deleteFavoritePokemon).mockRejectedValueOnce(new Error("disk"));

    await expect(removeFavoritePokemon("pokeapi-25")).resolves.toMatchObject({
      status: "error",
    });
    expect(updateTag).not.toHaveBeenCalled();
  });
});
