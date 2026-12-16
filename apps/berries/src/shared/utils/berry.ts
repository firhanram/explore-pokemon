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

export const formatCount = new Intl.NumberFormat("en-US").format;
