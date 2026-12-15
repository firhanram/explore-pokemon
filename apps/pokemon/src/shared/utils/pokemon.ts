const ARTWORK_BASE_URL =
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

export const formatCount = new Intl.NumberFormat("en-US").format;
