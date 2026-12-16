import type { CustomBerry } from "@/shared/types/custom-berry";
import type { NamedApiResource } from "@/shared/types/pokeapi";
import {
  formatBerryNumber,
  formatName,
  getBerryHref,
  getBerryId,
  getBerryItemName,
  getBerrySpriteUrl,
  getCustomBerryHref,
} from "@/shared/utils/berry";

export type BerryListItem = {
  key: string;
  name: string;
  /** The berry number, or "Custom" for a berry the user added. */
  label: string;
  spriteUrl: string | null;
  href: string;
};

export function toBerryListItem({
  name,
  url,
}: NamedApiResource): BerryListItem {
  const id = getBerryId(url);
  return {
    key: `pokeapi-${id}`,
    name: formatName(name),
    label: formatBerryNumber(id),
    spriteUrl: getBerrySpriteUrl(getBerryItemName(name)),
    href: getBerryHref(name),
  };
}

/** Cards drop the trailing "Berry", as PokeAPI cards do ("Cheri", not "Cheri Berry"). */
export function toCustomBerryListItem({
  slug,
  name,
}: CustomBerry): BerryListItem {
  return {
    key: `custom-${slug}`,
    name: name.replace(/\s+berry$/i, ""),
    label: "Custom",
    spriteUrl: null,
    href: getCustomBerryHref(slug),
  };
}
