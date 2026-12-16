import { toBerrySlug } from "@/shared/utils/berry";

export const BERRY_SEARCH_PARAM = "q";
export const BERRY_SEARCH_MAX_LENGTH = 40;

const ALLOWED_CHARACTERS = /^[\p{L}\s'-]*$/u;

/** Returns an error message, or null when the query can be searched. */
export function validateBerrySearch(query: string) {
  if (query.length > BERRY_SEARCH_MAX_LENGTH) {
    return `Use ${BERRY_SEARCH_MAX_LENGTH} characters or fewer.`;
  }
  if (!ALLOWED_CHARACTERS.test(query)) {
    return "Use letters, spaces or hyphens.";
  }
  return null;
}

/** An invalid or blank query means no search, so a hand-edited URL still lists everything. */
export function parseBerrySearchParam(value: string | string[] | undefined) {
  const query = (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
  return validateBerrySearch(query) === null ? query : "";
}

/** Matches on the berry's PokeAPI name, so "Cheri Berry" still finds "cheri". */
export function createBerrySearchMatcher(query: string) {
  const slug = toBerrySlug(query);
  return ({ name }: { name: string }) => name.includes(slug);
}
