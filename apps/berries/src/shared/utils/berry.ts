/** Highest flavor potency any berry has; a full bar means this value. */
export const MAX_FLAVOR_POTENCY = 40;

const ITEM_SPRITE_BASE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items";

/** PokeAPI list entries have no id field; it is the last path segment of `url`. */
export function getBerryId(url: string) {
  return Number(url.split("/").filter(Boolean).at(-1));
}

export function formatName(name: string) {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatBerryNumber(id: number) {
  return `#${String(id).padStart(2, "0")}`;
}

/** `itemName` is the berry's item, e.g. "cheri-berry". */
export function getBerrySpriteUrl(itemName: string) {
  return `${ITEM_SPRITE_BASE_URL}/${itemName}.png`;
}

/** Berry items are named "<berry>-berry", so the list can build sprite URLs without fetching each item. */
export function getBerryItemName(berryName: string) {
  return `${berryName}-berry`;
}

/** `name` is the PokeAPI name, e.g. "cheri". Relative to the app's `/berries` base path. */
export function getBerryHref(name: string) {
  return `/${name}`;
}

/** `slug` is the custom berry's slug, e.g. "dewdrop". Relative to the app's `/berries` base path. */
export function getCustomBerryHref(slug: string) {
  return `/custom/${encodeURIComponent(slug)}`;
}

export const formatCount = new Intl.NumberFormat("en-US").format;

/**
 * Turns a display name into a PokeAPI berry name ("Dewdrop Berry" → "dewdrop"):
 * accents and apostrophes are dropped, spaces become hyphens, and a trailing
 * "berry" word is dropped, since PokeAPI names berries without it.
 */
export function toBerrySlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/'/g, "")
    .replace(/\s+/g, "-")
    .replace(/(?:^|-)berry$/, "");
}

/** The flavors tied for the highest potency; none when every potency is 0. */
export function getDominantFlavors(
  flavors: { label: string; potency: number }[],
) {
  const maxPotency = Math.max(0, ...flavors.map(({ potency }) => potency));
  if (maxPotency === 0) {
    return [];
  }
  return flavors
    .filter(({ potency }) => potency === maxPotency)
    .map(({ label }) => label);
}
