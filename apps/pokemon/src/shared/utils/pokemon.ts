/** Highest base stat any Pokémon can have; a full bar means this value. */
export const MAX_BASE_STAT = 255;

export const ARTWORK_BASE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

/** PokeAPI list entries have no id field; it is the last path segment of `url`. */
export function getPokemonId(url: string) {
  return Number(url.split("/").filter(Boolean).at(-1));
}

export function formatPokemonName(name: string) {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatDexNumber(id: number) {
  return `#${String(id).padStart(4, "0")}`;
}

export function getPokemonArtworkUrl(id: number) {
  return `${ARTWORK_BASE_URL}/${id}.png`;
}

/** `name` is the PokeAPI name, e.g. "mr-mime". */
export function getPokemonHref(name: string) {
  return `/pokemon/${name}`;
}

export function getCustomPokemonHref(slug: string) {
  return `/pokemon/custom/${encodeURIComponent(slug)}`;
}

export const formatCount = new Intl.NumberFormat("en-US").format;

/**
 * Turns a display name into a PokeAPI-style slug ("Mr. Mime" → "mr-mime"):
 * accents and display punctuation are dropped and spaces become hyphens.
 */
export function toPokemonSlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/['.:]/g, "")
    .replace(/\s+/g, "-");
}
