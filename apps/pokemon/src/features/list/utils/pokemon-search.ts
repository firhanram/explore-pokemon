import { toPokemonSlug } from "@/shared/utils/pokemon";

export const POKEMON_SEARCH_PARAM = "q";
export const POKEMON_SEARCH_MAX_LENGTH = 40;

const ALLOWED_CHARACTERS = /^[\p{L}\d\s'.:#-]*$/u;

/** Returns an error message, or null when the query can be searched. */
export function validatePokemonSearch(query: string) {
  if (query.length > POKEMON_SEARCH_MAX_LENGTH) {
    return `Use ${POKEMON_SEARCH_MAX_LENGTH} characters or fewer.`;
  }
  if (!ALLOWED_CHARACTERS.test(query)) {
    return "Use letters, numbers, spaces or hyphens.";
  }
  return null;
}

/** An invalid or blank query means no search, so a hand-edited URL still lists everything. */
export function parsePokemonSearchParam(value: string | string[] | undefined) {
  const query = (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
  return validatePokemonSearch(query) === null ? query : "";
}

/**
 * PokeAPI names are slugs ("mr-mime", "farfetchd", "type-null"), so display
 * punctuation is dropped and spaces become hyphens. A query of only digits,
 * optionally with "#", matches the National Dex number instead, which
 * custom Pokémon don't have.
 */
export function createPokemonSearchMatcher(query: string) {
  const normalized = toPokemonSlug(query);

  const dexNumber = normalized.replace(/^#/, "");
  if (/^\d+$/.test(dexNumber)) {
    const target = String(Number(dexNumber));
    return ({ id }: { id?: number }) =>
      id !== undefined && String(id).includes(target);
  }
  return ({ name }: { name: string }) => name.includes(normalized);
}
