import { z } from "zod";
import { ARTWORK_BASE_URL } from "@/shared/utils/pokemon";

/** Server actions are public endpoints, so links and image URLs are limited to the ones the app builds itself. */
export const pokemonListItemSchema = z.object({
  key: z.string().regex(/^(pokeapi|custom)-.+$/),
  name: z.string().min(1),
  label: z.string().min(1),
  artworkUrl: z.string().startsWith(`${ARTWORK_BASE_URL}/`).nullable(),
  href: z.string().startsWith("/pokemon/"),
});

export const favoritePokemonListSchema = z.array(
  pokemonListItemSchema.extend({ addedAt: z.string() }),
);
